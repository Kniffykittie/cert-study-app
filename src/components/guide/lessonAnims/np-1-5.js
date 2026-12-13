'use client'
// Chapter 1.5 (transmission media and transceivers) shared drawings. Source of truth: docs/video-plans/network-plus-1-5.md
// (APPROVED v3), "Shared drawings (np-1-5.js)". The scenes live in np-1-5a.js … np-1-5d.js and import these, so a callback
// is literally the same picture. Every drawing is presentational: it takes opacities / progress values (0..1) that the
// scene computes from its cues, and never reads cues itself.
// - Whiteboard + DockChip + wbGeo: Dana's board with four story cards, and a docked card as a one-line chip
// - FiveQs + fiveQsGeo: the five questions (column, compact badge, folded line, one-row callback chip)
// - LinkPath + linkPathGeo: one copper run switch → PC (two label lanes, two bracket tiers, x1, stretch, phone column)
// - PairRun + Scope: a twisted pair seen from the side (twist, EMI) and the receiver's three-lane scope
// - CableEnd: cable cross-sections (utp, stp, coax, twinax, fiber) with leader labels
// - FiberRun, Hallway, FiberArc (+ pulseTrain): fiber seen from the side, the runners analogy, a gentle bend
// - Plug: connector end views ported from GuideDiagram.js ConnectorShape (rj45, rj11, ftype, bnc, sc, lc, st, mpo)
// - Optic, Dac, SwitchFace + switchFaceGeo: transceivers, DAC / AOC / breakout cables, a switch faceplate with cages
// - AnnexMap + annexSlots + annexPoints: the clinic, the parking lot and the annex (VpcMap-style slots, `scale`)
// - Section + sectionGeo + CableRun: a two-floor building cut-away for plenum (return air, riser, wall cavity)
// - OrbitView + orbitGeo: Earth, the LEO band, GEO, the four legs, counter and two stopwatches
// - RowTable: the ladder tables (categories, optics family, Wi-Fi standards with band slots)
// - Swatch + SWATCH: the one exception to CSS variables (real-world jacket / polish colours, named in text)
// LabStrip (two-line variant) lives in np-1-4.js; Glyph and Appl in np-1-2.js; MediaIcon and TicketCard in KIT.
// Never scale text: a `scale` prop scales shapes only and labels are drawn outside the scaled group at full size.
// Text on phones is ≥ 19 units (content), desktop ≥ 19–20, and stays ≥ 24 units from the frame edge at the default slots.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Device, Pill, Check, tint, clamp, mix } = KIT

const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dflt = (v, d = 1) => (v == null ? d : v)
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const glowRect = (x, y, w, h, k, rx = 12) => (k > 0.001 ? <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={rx + 4} fill="var(--warning)" opacity={0.3 * k} /> : null)

// ====================================================================================================================
// Swatch (real-world colours: the one exception to CSS variables; every swatch prints its colour name)
// ====================================================================================================================
export const SWATCH = { yellow: '#f5c518', orange: '#f08a24', aqua: '#2ec4c9', lime: '#9ad81e', blue: '#2f6fdf', green: '#26a65b' }
// fill: a SWATCH key or a colour; name: printed beside it (side 'right' | 'left' | 'below'); outline: 2-unit
// --text-primary (amber when warn > 0); pulse 0..1 = a soft glow ring.
export function Swatch({ x, y, name, fill = 'yellow', w = 36, h = 36, s = 19, side = 'right', o = 1, warn = 0, pulse = 0, nameO = 1, nameW = 700 }) {
  if (o <= 0.001) return null
  const f = SWATCH[fill] || fill
  const tx = side === 'right' ? x + w + 12 : side === 'left' ? x - 12 : x + w / 2
  const ty = side === 'below' ? y + h + s + 4 : y + h / 2 + s * 0.36
  return (
    <g opacity={o} data-obj={`swatch ${name || ''}`}>
      {pulse > 0.001 && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="10" fill="var(--warning)" opacity={0.35 * pulse} />}
      <rect x={x} y={y} width={w} height={h} rx="6" fill={f} stroke={warn > 0.001 ? 'var(--warning)' : 'var(--text-primary)'} strokeWidth={warn > 0.001 ? 3 : 2} />
      {name && <Txt x={tx} y={ty} s={s} w={nameW} anchor={side === 'right' ? 'start' : side === 'left' ? 'end' : 'middle'} o={nameO}>{name}</Txt>}
    </g>
  )
}

// ====================================================================================================================
// Whiteboard + DockChip
// ====================================================================================================================
export const WB_CARDS = [
  { id: 'room', title: 'Exam room 4', sub: 'only 100 Mbps', fault: true },
  { id: 'annex', title: 'Kennel annex', sub: '250 m away' },
  { id: 'backup', title: 'Backup internet', sub: 'main line was cut', fault: true },
  { id: 'wifi', title: 'Exam-room Wi-Fi', sub: 'make it faster' },
]
// Card slots. Desktop: board x 40–600, y 70–480; cards 262 × 170. Phone: board x 24–516, y 70–390; cards 234 × 136 (the
// plan's 150 made rows 1 and 2 overlap by 8 units: 96 + 150 > 238).
export function wbGeo(P) {
  return P ? {
    board: [24, 70, 492, 320], tab: [24, 44, 216, 26], cards: [[34, 96], [272, 96], [34, 238], [272, 238]], cw: 234, ch: 136,
    tx: 20, title: 32, ts: 21, sub: 58, subLh: 22, ans: [88, 112], check: [218, 22], cs: 0.75,
  } : {
    board: [40, 70, 560, 410], tab: [40, 40, 236, 30], cards: [[56, 104], [322, 104], [56, 294], [322, 294]], cw: 262, ch: 170,
    tx: 24, title: 34, ts: 22, sub: 62, subLh: 24, ans: [98, 122], check: [242, 26], cs: 0.95,
  }
}
function CarIcon({ x, y, s = 1, c = 'var(--text-secondary)' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M -18 4 L -18 -3 L -12 -4 L -7 -11 L 8 -11 L 13 -4 L 18 -3 L 18 4 Z" />
      <circle cx="-10" cy="6" r="4" fill="var(--surface)" /><circle cx="10" cy="6" r="4" fill="var(--surface)" />
    </g>
  )
}
function CalendarIcon({ x, y, s = 1, c = 'var(--text-secondary)' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.3" strokeLinejoin="round">
      <rect x="-10" y="-9" width="20" height="18" rx="3" /><line x1="-10" y1="-3" x2="10" y2="-3" /><path d="M -5 -12 L -5 -7 M 5 -12 L 5 -7" />
    </g>
  )
}
// a line with a red ✕ on it (the cut main line)
function CutLineIcon({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="-18" y1="0" x2="18" y2="0" stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
      <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke={FAULT} strokeWidth="3.4" strokeLinecap="round" />
    </g>
  )
}
// Chapter 1.6 card art (Component change 1): a small tilted polaroid with a faint scribble of an old map (40 × 34), an
// X-ray film with three rib arcs (30 × 24). Exported so np-1-6.js's story glyphs draw the same pictures.
export function PhotoIcon({ x, y, s = 1, rot = -8 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x="-20" y="-17" width="40" height="34" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x="-16" y="-13" width="32" height="20" fill={tint('var(--text-secondary)', 18)} />
      <path d="M -12 2 L -4 -7 L 4 -2 L 12 -9 M -4 -7 L -6 4 M 4 -2 L 6 4" fill="none" stroke="var(--text-secondary)" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <circle cx="0" cy="-17" r="2.6" fill="var(--warning)" />
    </g>
  )
}
export function FilmIcon({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-15" y="-12" width="30" height="24" rx="2" fill="var(--text-secondary)" opacity="0.55" />
      <rect x="-15" y="-12" width="30" height="24" rx="2" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <line x1="0" y1="-9" x2="0" y2="9" stroke="var(--background)" strokeWidth="1.8" />
      {[-5, 0, 5].map(dy => <path key={dy} d={`M -10 ${dy + 2} Q -5 ${dy - 3} -1 ${dy} M 10 ${dy + 2} Q 5 ${dy - 3} 1 ${dy}`} fill="none" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  )
}
// One story card. card: { title, sub (string | [l1, l2]), fault, o, hi, done (0..1), subP, titleP, answer: [l1, l2],
// answerP: [p1, p2], icons: { car, cutLine, calendar, stubs: { o, cut } } }. The ✓ replaces the cut-line icon.
// Chapter 1.6 additions (all optional): pSub (phone sub, replaces sub on phones), subO [o1, o2] (per-line sub opacity),
// photo 0..1 (the tilted polaroid; desktop card-local (237, 63), phone (204, 104); photoAt [x, y] overrides) with
// photoTag { text, o } (amber, end-anchored; desktop (254, 102), phone (176, 110)), film 0..1 (X-ray film at the
// bottom right) and rack 0..1 (a tiny rack glyph beside it).
export function WbCard({ P, x, y, card, s = 1, contentO = 1 }) {
  const G = wbGeo(P)
  const o = dflt(card.o)
  if (o <= 0.001) return null
  const W = G.cw, H = G.ch
  const done = clamp(card.done || 0)
  const subSrc = P && card.pSub != null ? card.pSub : card.sub
  const subLines = Array.isArray(subSrc) ? subSrc : subSrc ? [subSrc] : []
  const subO = card.subO || []
  const subFill = card.fault && done < 0.5 ? FAULT_TEXT : 'var(--text-secondary)'
  const ic = card.icons || {}
  const ans = card.answer || []
  const ansP = card.answerP || []
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} data-obj={`card ${card.title}`}>
      {glowRect(0, 0, W, H, card.hi || 0, 8)}
      <rect x="3" y="4" width={W} height={H} rx="6" fill="var(--background)" opacity="0.5" />
      <rect width={W} height={H} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <rect width="9" height={H} rx="3" fill={done > 0.5 ? 'var(--purple-text)' : 'var(--text-secondary)'} />
      <g opacity={contentO}>
        <Txt x={G.tx} y={G.title} s={G.ts} w={800} anchor="start">{typ(card.title, dflt(card.titleP))}</Txt>
        {subLines.map((l, i) => dflt(subO[i]) > 0.001 && <Txt key={i} x={G.tx} y={G.sub + i * G.subLh} s={19} w={600} anchor="start" fill={subFill} o={dflt(subO[i])}>{typ(l, dflt(card.subP))}</Txt>)}
        {ans.map((l, i) => <Txt key={`a${i}`} x={G.tx} y={G.ans[i]} s={19} w={700} anchor="start">{typ(l, dflt(ansP[i]))}</Txt>)}
        {(ic.car || 0) > 0.001 && <g opacity={ic.car}><CarIcon x={W - (P ? 36 : 44)} y={H - (P ? 26 : 30)} s={P ? 0.9 : 1} /></g>}
        {(ic.cutLine || 0) > 0.001 && done < 0.999 && <g opacity={ic.cutLine * (1 - done)}><CutLineIcon x={G.check[0]} y={G.check[1]} s={P ? 0.8 : 0.9} /></g>}
        {(ic.calendar || 0) > 0.001 && (
          <g opacity={ic.calendar}>
            <CalendarIcon x={G.tx + 10} y={G.ans[0] - 6} s={P ? 0.9 : 1} />
            <Txt x={G.tx + 28} y={G.ans[0]} s={19} w={700} anchor="start" fill="var(--text-secondary)">bookings: 0</Txt>
          </g>
        )}
        {ic.stubs && (ic.stubs.o || 0) > 0.001 && (() => {
          const xs = P ? [200, 214] : [216, 238]
          const y0 = P ? 62 : 70, y1 = P ? 124 : 150
          return (
            <g opacity={ic.stubs.o}>
              {xs.map((sx, i) => <line key={i} x1={sx} y1={y0} x2={sx} y2={y1} stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" strokeDasharray={i === 0 && (ic.stubs.cut || 0) > 0.5 ? '6 5' : undefined} />)}
              {(ic.stubs.cut || 0) > 0.001 && <path d={`M ${xs[0] - 6} ${(y0 + y1) / 2 - 6} l 12 12 m 0 -12 l -12 12`} stroke={FAULT} strokeWidth="3.4" strokeLinecap="round" opacity={ic.stubs.cut} />}
              {(ic.stubs.ok || 0) > 0.001 && <path d={`M ${xs[1] - 6} ${(y0 + y1) / 2} l 4 5 l 8 -10`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={ic.stubs.ok} />}
            </g>
          )
        })()}
        {(card.photo || 0) > 0.001 && (() => {
          const [px, py] = card.photoAt || (P ? [204, 104] : [237, 63])
          return <g opacity={card.photo}><PhotoIcon x={px} y={py} /></g>
        })()}
        {card.photoTag && dflt(card.photoTag.o) > 0.001 && <Txt x={P ? 176 : 254} y={P ? 110 : 102} s={19} w={800} anchor="end" fill="var(--warning)" o={dflt(card.photoTag.o)}>{typ(card.photoTag.text, dflt(card.photoTag.p))}</Txt>}
        {(card.film || 0) > 0.001 && <g opacity={card.film}><FilmIcon x={W - (P ? 30 : 34)} y={H - (P ? 24 : 28)} /></g>}
        {(card.rack || 0) > 0.001 && <g opacity={card.rack} transform={`translate(${W - (P ? 66 : 72)} ${H - (P ? 24 : 28)}) scale(0.75)`}><Glyph kind="rack" c="var(--text-secondary)" /></g>}
        {done > 0.001 && <Check x={G.check[0]} y={G.check[1]} s={G.cs * mix(0.6, 1, clamp(done * 1.4))} o={done} />}
      </g>
    </g>
  )
}

// The dock chip: one full-size line (status mark + text). mark 'fault' (red dot) | 'open' (neutral dot) | 'done' (✓, or a
// purple dot when the text already ends with its own ✓).
// red: a substring drawn in red (e.g. '100 Mbps'). Desktop start-anchored at x 40, y 30–64 (20 units); phone end-anchored
// at x 506, y 30–62 (19 units). x / y / anchor override. Width is estimated from the text.
export function dockChipBox(P, text, x, anchor) {
  const s = P ? 19 : 20
  const W = Math.round(tw(text, s, 0.5) + (P ? 50 : 54))
  const H = P ? 32 : 34
  const an = anchor || (P ? 'end' : 'start')
  const ax = x ?? (P ? 506 : 40)
  const x0 = an === 'end' ? ax - W : an === 'middle' ? ax - W / 2 : ax
  return { x0, W, H, s }
}
export function DockChip({ P, text, red, mark = 'open', o = 1, x, y, anchor, hi = 0, p = 1 }) {
  if (o <= 0.001 || !text) return null
  const { x0, W, H, s } = dockChipBox(P, text, x, anchor)
  const y0 = y ?? 30
  const cy = y0 + H / 2
  const shown = typ(text, p)
  const k = red ? shown.indexOf(red) : -1
  return (
    <g opacity={o} data-obj="dock chip">
      {glowRect(x0, y0, W, H, hi, H / 2)}
      <rect x={x0} y={y0} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {mark === 'done' && !String(text).includes('✓')
        ? <Txt x={x0 + 20} y={cy + 7} s={s} w={900} fill="var(--purple-text)">✓</Txt>
        : <circle cx={x0 + 20} cy={cy} r="6" fill={mark === 'fault' ? FAULT : mark === 'done' ? 'var(--purple-text)' : 'var(--text-secondary)'} />}
      <text x={x0 + 36} y={cy + s * 0.36} fontSize={s} fontWeight={800} fill="var(--text-primary)" textAnchor="start">
        {k >= 0 ? <>{shown.slice(0, k)}<tspan fill={FAULT_TEXT}>{shown.slice(k, k + red.length)}</tspan>{shown.slice(k + red.length)}</> : shown}
      </text>
    </g>
  )
}

// Dana's whiteboard. cards: up to four overrides merged over WB_CARDS (by index), or over `deck` when given (chapter 1.6:
// deck replaces WB_CARDS, so none of 1.5's icons come along). frameO: the board frame + tab.
// dock: { card: index, k: 0..1, text, red, mark } — the card → chip morph (the card shrinks toward the chip while its
// text fades; at k = 1 only the chip is drawn). tab: the "Dana's whiteboard" tab text.
export function Whiteboard({ P, o = 1, frameO = 1, cards = [], deck, dock, tab = 'Dana’s whiteboard', tabO = 1 }) {
  if (o <= 0.001) return null
  const G = wbGeo(P)
  const list = (deck || WB_CARDS).map((c, i) => ({ ...c, ...(cards[i] || {}) }))
  const [bx, by, bw, bh] = G.board
  const dk = dock && dock.card != null ? clamp(dock.k ?? 1) : null
  return (
    <g opacity={o}>
      {frameO > 0.001 && (
        <g opacity={frameO} data-obj="whiteboard">
          <rect x={bx} y={by} width={bw} height={bh} rx="10" fill={tint('var(--text-secondary)', 5)} stroke="var(--text-secondary)" strokeWidth="2" />
          {tabO > 0.001 && <g opacity={tabO}>
            <path d={`M ${G.tab[0]} ${by} L ${G.tab[0]} ${G.tab[1] + 8} Q ${G.tab[0]} ${G.tab[1]} ${G.tab[0] + 8} ${G.tab[1]} L ${G.tab[0] + G.tab[2] - 8} ${G.tab[1]} Q ${G.tab[0] + G.tab[2]} ${G.tab[1]} ${G.tab[0] + G.tab[2]} ${G.tab[1] + 8} L ${G.tab[0] + G.tab[2]} ${by}`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <Txt x={G.tab[0] + 14} y={G.tab[1] + (P ? 19 : 21)} s={19} w={800} anchor="start" fill="var(--text-secondary)">{tab}</Txt>
          </g>}
        </g>
      )}
      {list.map((c, i) => {
        const [cx, cy] = G.cards[i]
        if (dk != null && dock.card === i) {
          if (dk >= 0.999) return null
          const box = dockChipBox(P, dock.text || c.title, dock.x, dock.anchor)
          const sc = mix(1, box.H / G.ch, dk)
          const tx = mix(cx, box.x0, dk), ty = mix(cy, dock.y ?? 30, dk)
          return <WbCard key={i} P={P} x={tx} y={ty} s={sc} card={{ ...c, o: dflt(c.o) * (1 - dk * 0.6) }} contentO={1 - clamp(dk * 2)} />
        }
        return <WbCard key={i} P={P} x={cx} y={cy} card={c} />
      })}
      {dk != null && dk > 0.5 && <DockChip P={P} text={dock.text} red={dock.red} mark={dock.mark} x={dock.x} y={dock.y} anchor={dock.anchor} o={clamp(dk * 2 - 1)} hi={dock.hi || 0} />}
    </g>
  )
}

// ====================================================================================================================
// FiveQs
// ====================================================================================================================
export const FIVE_QS = ['How far?', 'How fast?', 'What’s nearby?', 'Does it move?', 'What does it cost?']
export function fiveQsGeo(P) {
  return P
    ? { rows: [0, 1, 2, 3, 4].map(n => 452 + 40 * n), ix: 52, tx: 84, ts: 21, note: { x: 506, dy: 0, anchor: 'end' }, heading: [34, 414], compact: [270, 630], fold: [270, 420] }
    : { rows: [160, 246, 310, 374, 438], ix: 664, tx: 700, ts: 22, note: { x: 700, dy: 24, anchor: 'start' }, note2dy: 46, heading: [628, 104], compact: [780, 470], fold: [780, 104] }
}
function QIcon({ n, x, y, s = 1, part = [1, 1] }) {
  const c = 'var(--text-primary)'
  const st = { fill: 'none', stroke: c, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let body = null
  if (n === 0) body = <g {...st}><rect x="-16" y="-6" width="32" height="12" rx="2" /><path d="M -10 -6 L -10 -1 M -4 -6 L -4 -2 M 2 -6 L 2 -1 M 8 -6 L 8 -2" /></g>
  if (n === 1) body = <g {...st}><path d="M -15 6 A 15 15 0 0 1 15 6" /><path d="M 0 6 L 9 -6" /><circle cx="0" cy="6" r="2.4" fill={c} stroke="none" /></g>
  if (n === 2) body = (
    <g>
      <path d="M -6 -14 L -14 1 L -7 1 L -11 14 L 2 -3 L -5 -3 L 0 -14 Z" fill={c} opacity={part[0]} />
      <path d="M 10 13 C 3 13 2 5 6 0 C 7 4 9 4 10 2 C 10 -3 12 -7 15 -10 C 15 -3 20 1 19 7 C 18 11 14 13 10 13 Z" fill="none" stroke={c} strokeWidth="2.4" strokeLinejoin="round" opacity={part[1]} />
    </g>
  )
  if (n === 3) body = <Glyph kind="tablet" c={c} />
  if (n === 4) body = (
    <g>
      <g opacity={part[0]}><circle cx="-7" cy="0" r="10" fill="none" stroke={c} strokeWidth="2.6" /><path d="M -3.5 -4 Q -7 -7 -10 -4 Q -11 -1 -7 0 Q -3 1 -4 4 Q -7 7 -10.5 4 M -7 -8 L -7 8" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" /></g>
      <path d="M 6 12 L 15 3 M 13 -1 A 6 6 0 1 0 19 5 L 16 5 L 13 2 Z" fill="none" stroke={c} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" opacity={part[1]} />
    </g>
  )
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{body}</g>
}
// rows: [{ o, p (text typing), note, noteP, note2, note2P, pNote (phone note, else note), iconO (or [a, b] for the
// two-part icons of rows 2 and 4), walk (row 3: 0..1, the tablet walks across the row and back), lit (glow) }].
// heading: { text, o, p } (desktop start at (628, 104) 20 units; phone (34, 414) 21). compact 0..1 folds the column into
// a "5 questions" badge (badgeTag: { text, o }, flip 0..1 turns it once with a mask on its back face); fold 0..1 folds it
// into the one-line "5 questions ✓"; chip: n draws row n alone as a callback chip at chipAt [x, y, anchor] (chipO).
// slots: 0..1 draws the five empty question slots (the open's b3).
export function FiveQs({ P, o = 1, rows = [], heading, compact = 0, badgeTag, flip = 0, fold = 0, foldP = 1, chip, chipAt, chipO = 1, slots = 0 }) {
  if (o <= 0.001) return null
  const G = fiveQsGeo(P)
  const colO = 1 - clamp(Math.max(compact, fold) * 1.6)
  const target = compact > fold ? G.compact : G.fold
  const k = Math.max(compact, fold)
  if (chip != null) {
    const n = chip
    const text = FIVE_QS[n]
    const s = P ? 19 : 20
    const W = tw(text, s) + 70, H = P ? 34 : 36
    const [ax, ay, an] = chipAt || (P ? [24, 46, 'start'] : [920, 50, 'end'])
    const x0 = an === 'end' ? ax - W : an === 'middle' ? ax - W / 2 : ax
    const y0 = ay - H / 2
    return (
      <g opacity={o * chipO} data-obj="question chip">
        <rect x={x0} y={y0} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2" />
        <QIcon n={n} x={x0 + 26} y={ay} s={0.8} />
        <Txt x={x0 + 48} y={ay + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="five questions">
      {heading && dflt(heading.o) > 0.001 && <Txt x={G.heading[0]} y={G.heading[1]} s={P ? 21 : 20} w={800} anchor="start" o={dflt(heading.o) * colO}>{typ(heading.text, dflt(heading.p))}</Txt>}
      {slots > 0.001 && colO > 0.001 && G.rows.map((y, n) => (
        <rect key={`s${n}`} x={P ? 34 : 640} y={y - (P ? 22 : 26)} width={P ? 472 : 280} height={P ? 32 : 36} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="6 5" opacity={slots * colO * (1 - dflt(rows[n]?.o, 0))} />
      ))}
      {colO > 0.001 && G.rows.map((y, n) => {
        const r = rows[n] || {}
        const ro = dflt(r.o, 0)
        if (ro <= 0.001) return null
        const ty = mix(y, target[1], easeK(k)), tx = mix(0, target[0] - (P ? 200 : 780), easeK(k))
        const iconO = Array.isArray(r.iconO) ? r.iconO : [dflt(r.iconO), dflt(r.iconO)]
        // the walking tablet steps down onto the empty note line while it walks, so it never crosses the row's text
        const walkK = n === 3 && r.walk ? Math.sin(Math.PI * clamp(r.walk)) : 0
        // (phones: the icon stays and a second tablet walks the empty right half of the row, x 320–480)
        const walkX = P ? 0 : walkK * 200, walkY = P ? 0 : Math.min(1, walkK * 4) * 22
        const note = P ? (r.pNote ?? r.note) : r.note
        return (
          <g key={n} opacity={ro * colO} transform={`translate(${tx} ${ty - y})`}>
            {(r.lit || 0) > 0.001 && <rect x={P ? 30 : 636} y={y - (P ? 24 : 28)} width={P ? 480 : 288} height={P ? 34 : 38} rx="9" fill="var(--warning)" opacity={0.3 * r.lit} />}
            <g opacity={Math.max(iconO[0], iconO[1])}><QIcon n={n} x={G.ix + walkX} y={y - (P ? 7 : 8) + walkY} s={P ? 0.85 : 1} part={iconO} /></g>
            {P && walkK > 0.001 && <g opacity={Math.min(1, walkK * 5)}><QIcon n={3} x={320 + 160 * walkK} y={y - 7} s={0.85} /></g>}
            <Txt x={G.tx} y={y} s={G.ts} w={800} anchor="start">{typ(FIVE_QS[n], dflt(r.p))}</Txt>
            {note && <Txt x={G.note.x} y={y + G.note.dy} s={19} w={600} anchor={G.note.anchor} fill="var(--text-secondary)">{typ(note, dflt(r.noteP))}</Txt>}
            {!P && r.note2 && <Txt x={G.note.x} y={y + G.note2dy} s={19} w={600} anchor="start" fill="var(--text-secondary)">{typ(r.note2, dflt(r.note2P))}</Txt>}
          </g>
        )
      })}
      {compact > 0.001 && (() => {
        const [cx, cy] = G.compact
        const text = '5 questions'
        const W = tw(text, 20) + 56, H = 34
        const sx = Math.cos(Math.PI * 2 * clamp(flip))
        const back = sx < 0
        return (
          <g opacity={clamp(compact * 2 - 0.6)} data-obj="five questions badge">
            <g transform={`translate(${cx} ${cy}) scale(${Math.abs(sx) < 0.05 ? 0.05 : Math.abs(sx)} 1)`}>
              <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2.2" />
              {back
                ? <g fill="none" stroke="var(--text-primary)" strokeWidth="2.4"><path d="M -22 -6 Q 0 -14 22 -6 Q 20 10 0 9 Q -20 10 -22 -6 Z" /><circle cx="-9" cy="-1" r="3.5" /><circle cx="9" cy="-1" r="3.5" /></g>
                : <><QIcon n={0} x={-W / 2 + 22} y={-1} s={0.7} /><Txt x={8} y={7} s={20} w={800}>{text}</Txt></>}
            </g>
            {badgeTag && dflt(badgeTag.o) > 0.001 && <Txt x={cx} y={P ? cy - 28 : cy + 36} s={19} w={700} fill="var(--text-secondary)" o={badgeTag.o}>{typ(badgeTag.text, dflt(badgeTag.p))}</Txt>}
          </g>
        )
      })()}
      {fold > 0.001 && (
        <g opacity={clamp(fold * 2 - 0.6)} data-obj="five questions done">
          <Txt x={G.fold[0]} y={G.fold[1]} s={P ? 21 : 22} w={800}>{typ('5 questions ✓', foldP)}</Txt>
        </g>
      )}
    </g>
  )
}
const easeK = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)

// ====================================================================================================================
// LinkPath
// ====================================================================================================================
const LP_SEGS = ['sw', 'c1', 'panel', 'wall', 'jack', 'c2', 'pc']
export const LP_NAMES = { sw: 'switch', c1: 'patch cord', panel: 'patch panel', wall: 'wall cable', jack: 'wall jack', c2: 'patch cord', pc: 'PC' }
const LP_LANE = { sw: 'A', panel: 'A', jack: 'A', pc: 'A', c1: 'B', wall: 'B', c2: 'B' }
// Desktop: horizontal at y; switch x 60–150, cord 150–230, panel 230–262, wall 262–640, jack 640–668, cord 668–800,
// PC 800–900; x1 moves the right end (every x past 150 scales by (x1 − 150) / 750); stretch (units, ≤ 60) lengthens the
// wall and pushes the jack, cord and PC right. Phone: vertical along px (default 150) from py (default 110), every y
// scaled by `scale` about the switch: switch 110, cord 140–190, panel 190–210, wall 210–420, jack 420–436, cord 436–500,
// PC 540; labels at px + 46·scale with FIXED centres (switch 110, cord 1 144 / 166, panel 204, wall 315 / 339, jack 428,
// cord 2 468 / 492, PC 540 — the second number is a bracket's label, the segment label's second line).
// Returns { segs: { name: { a, b, mid } } (desktop: x range; phone: y range), y | px, lab: { name: [x, y] }, sub: {…} }.
export function linkPathGeo(P, { y = 300, x1 = 900, stretch = 0, px = 150, py = 110, scale = 1 } = {}) {
  if (P) {
    const Y = v => py + (v - 110) * scale
    const R = { sw: [92, 128], c1: [140, 190], panel: [190, 210], wall: [210, 420], jack: [420, 436], c2: [436, 500], pc: [516, 564] }
    const segs = Object.fromEntries(Object.entries(R).map(([k, [a, b]]) => [k, { a: Y(a), b: Y(b), mid: Y((a + b) / 2) }]))
    const L = { sw: 110, c1: 144, panel: 204, wall: 315, jack: 428, c2: 468, pc: 540 }
    const L2 = { c1: 166, wall: 339, c2: 492 }
    const lx = px + 46 * scale
    return { P, px, scale, segs, lab: Object.fromEntries(Object.entries(L).map(([k, v]) => [k, [lx, Y(v) + 7]])), sub: Object.fromEntries(Object.entries(L2).map(([k, v]) => [k, [lx, Y(v) + 7]])), whole: [px - 116, Y(92), Y(564)], segX: px - 86, total: [270, 600] }
  }
  const f = v => (v <= 150 ? v : 150 + ((v - 150) * (x1 - 150)) / 750)
  const st = clamp(stretch, 0, 60)
  const R = { sw: [60, 150], c1: [150, 230], panel: [230, 262], wall: [262, 640], jack: [640, 668], c2: [668, 800], pc: [800, 900] }
  const segs = {}
  for (const [k, [a, b]] of Object.entries(R)) {
    const sa = k === 'jack' || k === 'c2' || k === 'pc' ? st : 0
    const sb = k === 'wall' || sa ? st : 0
    segs[k] = { a: f(a) + sa, b: f(b) + sb }
    segs[k].mid = (segs[k].a + segs[k].b) / 2
  }
  const lab = Object.fromEntries(LP_SEGS.map(k => [k, [segs[k].mid, y + (LP_LANE[k] === 'A' ? -34 : -62)]]))
  return { P, y, segs, lab, mark90: f(640), tier1: y + 40, tier1L: y + 66, tier2: y + 96, tier2L: y + 122 }
}
// labels: { seg: text } overrides LP_NAMES (null hides one); lbl: { seg: opacity } (default 1); sub (phone): { seg: text }
// second lines; o: { seg: opacity } per part; hi: { seg: 0..1 } glow per part; state: { seg: 'ok' | 'weak' | 'bad' };
// glow 0..1 = the whole path; closet 0..1 = an outline around the switch and the panel; tier1: [{ seg | segs: [a, b],
// label, o, red }] (desktop brackets under the path; phone: brackets at x px − 86, their label = sub text); tier2:
// { label, o } (desktop: whole path; phone: the bracket at x px − 116 + the one-line total at y 600, text = label);
// stretch: desktop only (the wall past the 90 m mark turns dashed red).
export function LinkPath({ P, y = 300, x1 = 900, stretch = 0, px = 150, py = 110, scale = 1, oAll = 1, labels = {}, lbl = {}, sub = {}, subO = {}, o = {}, hi = {}, state = {}, glow = 0, closet = 0, tier1 = [], tier2, lblAll = 1 }) {
  if (oAll <= 0.001) return null
  const G = linkPathGeo(P, { y, x1, stretch, px, py, scale })
  const S = G.segs
  const N = { ...LP_NAMES, ...labels }
  const OO = k => dflt(o[k])
  const strokeFor = k => (state[k] === 'bad' ? FAULT : 'var(--text-primary)')
  const widthFor = (k, w) => (state[k] === 'weak' ? Math.max(1.5, w * 0.4) : w)
  const g = (k, x, yy, w, h, r = 10) => (hi[k] || 0) > 0.001 && <rect x={x - 6} y={yy - 6} width={w + 12} height={h + 12} rx={r} fill="var(--warning)" opacity={0.3 * hi[k]} />
  const parts = []
  if (!P) {
    const yy = y
    const sw = S.sw, c1 = S.c1, pn = S.panel, wl = S.wall, jk = S.jack, c2 = S.c2, pc = S.pc
    if (glow > 0.001) parts.push(<rect key="glow" x={sw.a - 8} y={yy - 26} width={pc.b - sw.a + 16} height="52" rx="16" fill="var(--warning)" opacity={0.22 * glow} />)
    if (closet > 0.001) parts.push(<rect key="closet" x={sw.a - 12} y={yy - 29} width={pn.b - sw.a + 24} height="62" rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" opacity={closet} />)
    const cord = (k, s0) => OO(k) > 0.001 && (
      <g key={k} opacity={OO(k)}>{g(k, s0.a, yy - 10, s0.b - s0.a, 20)}
        <path d={`M ${s0.a} ${yy} C ${s0.a + (s0.b - s0.a) * 0.3} ${yy + 14}, ${s0.a + (s0.b - s0.a) * 0.7} ${yy + 14}, ${s0.b} ${yy}`} fill="none" stroke={strokeFor(k)} strokeWidth={widthFor(k, 4)} strokeLinecap="round" strokeDasharray={state[k] === 'bad' ? '7 5' : undefined} />
      </g>
    )
    parts.push(cord('c1', c1), cord('c2', c2))
    if (OO('wall') > 0.001) {
      const ext = wl.b > G.mark90 + 0.5
      parts.push(
        <g key="wall" opacity={OO('wall')}>{g('wall', wl.a, yy - 10, wl.b - wl.a, 20)}
          <line x1={wl.a} y1={yy} x2={ext ? G.mark90 : wl.b} y2={yy} stroke={strokeFor('wall')} strokeWidth={widthFor('wall', 7)} strokeLinecap="round" strokeDasharray={state.wall === 'bad' ? '9 6' : undefined} />
          {ext && <line x1={G.mark90} y1={yy} x2={wl.b} y2={yy} stroke={FAULT} strokeWidth="7" strokeDasharray="9 6" />}
          {ext && <line x1={G.mark90} y1={yy - 14} x2={G.mark90} y2={yy + 14} stroke="var(--text-secondary)" strokeWidth="2.5" />}
        </g>,
      )
    }
    if (OO('sw') > 0.001) parts.push(
      <g key="sw" opacity={OO('sw')} data-obj="switch">{g('sw', sw.a, yy - 20, sw.b - sw.a, 40)}
        <rect x={sw.a} y={yy - 20} width={sw.b - sw.a} height="40" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
        {[0, 1, 2, 3].map(i => <rect key={i} x={sw.a + 12 + i * 18} y={yy - 2} width="12" height="10" rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />)}
        <circle cx={sw.a + 14} cy={yy - 10} r="3" fill="var(--success)" />
      </g>,
    )
    if (OO('panel') > 0.001) parts.push(
      <g key="panel" opacity={OO('panel')} data-obj="patch panel">{g('panel', pn.a, yy - 26, pn.b - pn.a, 52)}
        <rect x={pn.a} y={yy - 26} width={pn.b - pn.a} height="52" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
        {[-14, -2, 10].map(d => <rect key={d} x={pn.mid - 7} y={yy + d} width="14" height="8" rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />)}
      </g>,
    )
    if (OO('jack') > 0.001) parts.push(
      <g key="jack" opacity={OO('jack')} data-obj="wall jack">{g('jack', jk.a, yy - 22, jk.b - jk.a, 44)}
        <rect x={jk.a} y={yy - 22} width={jk.b - jk.a} height="44" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
        <rect x={jk.mid - 7} y={yy - 6} width="14" height="12" rx="2" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      </g>,
    )
    if (OO('pc') > 0.001) parts.push(<g key="pc" opacity={OO('pc')}>{g('pc', pc.a, yy - 30, pc.b - pc.a, 60)}<Device type="pc" x={pc.mid} y={yy} s={0.85} /></g>)
    // labels (two lanes)
    for (const k of LP_SEGS) {
      const t = N[k]
      const lo = dflt(lbl[k]) * lblAll * OO(k)
      if (!t || lo <= 0.001) continue
      parts.push(<Txt key={`l${k}`} x={G.lab[k][0]} y={G.lab[k][1]} s={20} w={700} o={lo}>{t}</Txt>)
    }
    // brackets
    const br = (key, a, b, by, ly, label, bo, red) => bo > 0.001 && (
      <g key={key} opacity={bo}>
        <path d={`M ${a + 3} ${by - 9} L ${a + 3} ${by} L ${b - 3} ${by} L ${b - 3} ${by - 9}`} fill="none" stroke={red ? FAULT : 'var(--text-secondary)'} strokeWidth="2.5" strokeLinejoin="round" />
        {label && <Txt x={(a + b) / 2} y={ly} s={20} w={700} fill={red ? FAULT_TEXT : 'var(--text-primary)'}>{label}</Txt>}
      </g>
    )
    tier1.forEach((t, i) => {
      const [s0, s1] = t.segs || [t.seg, t.seg]
      parts.push(br(`t1${i}`, S[s0].a, S[s1].b, G.tier1, G.tier1L, t.label, dflt(t.o), t.red))
    })
    if (tier2) parts.push(br('t2', S.sw.a, S.pc.b, G.tier2, G.tier2L, tier2.label, dflt(tier2.o), tier2.red))
    return <g opacity={oAll} data-obj="link path">{parts}</g>
  }
  // ---- phone: vertical column
  const X = px, sc = scale
  const seg = k => S[k]
  if (glow > 0.001) parts.push(<rect key="glow" x={X - 30 * sc} y={S.sw.a - 10} width={60 * sc} height={S.pc.b - S.sw.a + 20} rx="16" fill="var(--warning)" opacity={0.22 * glow} />)
  if (closet > 0.001) parts.push(<rect key="closet" x={X - 48 * sc} y={S.sw.a - 12} width={88 * sc} height={S.panel.b - S.sw.a + 24} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" opacity={closet} />)
  const vcord = (k, s0) => OO(k) > 0.001 && (
    <g key={k} opacity={OO(k)}>{g(k, X - 12, s0.a, 24, s0.b - s0.a)}
      <path d={`M ${X} ${s0.a} C ${X + 12 * sc} ${s0.a + (s0.b - s0.a) * 0.3}, ${X + 12 * sc} ${s0.a + (s0.b - s0.a) * 0.7}, ${X} ${s0.b}`} fill="none" stroke={strokeFor(k)} strokeWidth={widthFor(k, 4)} strokeLinecap="round" strokeDasharray={state[k] === 'bad' ? '7 5' : undefined} />
    </g>
  )
  parts.push(vcord('c1', seg('c1')), vcord('c2', seg('c2')))
  if (OO('wall') > 0.001) parts.push(<g key="wall" opacity={OO('wall')}>{g('wall', X - 12, S.wall.a, 24, S.wall.b - S.wall.a)}<line x1={X} y1={S.wall.a} x2={X} y2={S.wall.b} stroke={strokeFor('wall')} strokeWidth={widthFor('wall', 7)} strokeLinecap="round" strokeDasharray={state.wall === 'bad' ? '9 6' : undefined} /></g>)
  if (OO('sw') > 0.001) parts.push(
    <g key="sw" opacity={OO('sw')} data-obj="switch">{g('sw', X - 38 * sc, S.sw.a, 76 * sc, S.sw.b - S.sw.a)}
      <rect x={X - 38 * sc} y={S.sw.a} width={76 * sc} height={S.sw.b - S.sw.a} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      {[0, 1, 2].map(i => <rect key={i} x={X - 24 * sc + i * 18 * sc} y={S.sw.mid - 2} width={12 * sc} height={9 * sc} rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />)}
    </g>,
  )
  if (OO('panel') > 0.001) parts.push(
    <g key="panel" opacity={OO('panel')} data-obj="patch panel">{g('panel', X - 30 * sc, S.panel.a, 60 * sc, S.panel.b - S.panel.a)}
      <rect x={X - 30 * sc} y={S.panel.a} width={60 * sc} height={S.panel.b - S.panel.a} rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      {[-16, -2, 12].map(d => <rect key={d} x={X + d * sc - 5} y={S.panel.mid - 4} width="10" height="8" rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />)}
    </g>,
  )
  if (OO('jack') > 0.001) parts.push(
    <g key="jack" opacity={OO('jack')} data-obj="wall jack">{g('jack', X - 20 * sc, S.jack.a, 40 * sc, S.jack.b - S.jack.a)}
      <rect x={X - 20 * sc} y={S.jack.a} width={40 * sc} height={S.jack.b - S.jack.a} rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
    </g>,
  )
  if (OO('pc') > 0.001) parts.push(<g key="pc" opacity={OO('pc')}>{g('pc', X - 34 * sc, S.pc.a, 68 * sc, S.pc.b - S.pc.a)}<Device type="pc" x={X} y={S.pc.mid} s={0.75 * sc} /></g>)
  for (const k of LP_SEGS) {
    const t = N[k]
    const lo = dflt(lbl[k]) * lblAll * OO(k)
    if (t && lo > 0.001) parts.push(<Txt key={`l${k}`} x={G.lab[k][0]} y={G.lab[k][1]} s={19} w={700} anchor="start" o={lo}>{t}</Txt>)
    if (sub[k] && G.sub[k] && dflt(subO[k]) * lblAll > 0.001) parts.push(<Txt key={`s${k}`} x={G.sub[k][0]} y={G.sub[k][1]} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={dflt(subO[k]) * lblAll}>{sub[k]}</Txt>)
  }
  const vbr = (key, bx, a, b, bo, red) => bo > 0.001 && <path key={key} d={`M ${bx + 9} ${a + 3} L ${bx} ${a + 3} L ${bx} ${b - 3} L ${bx + 9} ${b - 3}`} fill="none" stroke={red ? FAULT : 'var(--text-secondary)'} strokeWidth="2.5" strokeLinejoin="round" opacity={bo} />
  tier1.forEach((t, i) => {
    const [s0, s1] = t.segs || [t.seg, t.seg]
    parts.push(vbr(`t1${i}`, G.segX, S[s0].a, S[s1].b, dflt(t.o), t.red))
  })
  if (tier2) {
    parts.push(vbr('t2', G.whole[0], G.whole[1], G.whole[2], dflt(tier2.o), tier2.red))
    if (tier2.label) parts.push(<Txt key="t2l" x={G.total[0]} y={G.total[1]} s={19} w={700} fill={tier2.red ? FAULT_TEXT : 'var(--text-primary)'} o={dflt(tier2.o)}>{tier2.label}</Txt>)
  }
  return <g opacity={oAll} data-obj="link path">{parts}</g>
}

// ====================================================================================================================
// PairRun + Scope
// ====================================================================================================================
// Desktop: pair x 100–700 at y 250 (amplitude 14, period 64; tight 2 → period 36), motor at (400, 118), scope x 730–920,
// y 140–410. Phone: pair x 40–500 at y 200, motor (160, 104), scope x 24–516, y 270–560.
export function pairGeo(P) {
  return P
    ? { x0: 40, x1: 500, y: 200, amp: 12, period: 60, motor: [160, 104], scope: { x: 24, y: 270, w: 492, h: 290, head: 292, lane0: 302, lane: 86, lx: 40, tx0: 200, tx1: 500 } }
    : { x0: 100, x1: 700, y: 250, amp: 14, period: 64, motor: [400, 118], scope: { x: 730, y: 140, w: 190, h: 270, head: 162, lane0: 170, lane: 80, lx: 740, tx0: 745, tx1: 910 } }
}
// twist 0 = two straight parallel wires (the solid one on top, nearer the motor), 1 = twisted; tight 1..2 = more
// crossings (period 64 → 36). jacket 0..1 = the cable outline; wires 0..1; crossings: how many crossing marks are lit
// (left to right, may be fractional); motor 0..1; emi: { o, p (strokes travel 0..1), stick } — jagged strokes from the
// motor to the pair (at the crossings when twisted, to the top wire when straight); emiTag 0..1 ("EMI" beside the motor).
// x0 / x1 / y override the slots (twist's b0 jacket uses the same run).
export function PairRun({ P, x0, x1, y, twist = 1, tight = 1, jacket = 0, wires = 1, crossings = 0, motor = 0, emi, emiTag = 0, o = 1, pulse }) {
  if (o <= 0.001) return null
  const G = pairGeo(P)
  const X0 = x0 ?? G.x0, X1 = x1 ?? G.x1, Y = y ?? G.y
  const per = mix(G.period, P ? 34 : 36, clamp(tight - 1))
  const sep = P ? 9 : 10
  const n = 90
  const wire = sign => Array.from({ length: n + 1 }, (_, i) => {
    const x = X0 + ((X1 - X0) * i) / n
    const th = (2 * Math.PI * (x - X0)) / per
    return `${x.toFixed(1)},${(Y + sign * (twist * G.amp * Math.sin(th) - (1 - twist) * sep)).toFixed(1)}`
  }).join(' ')
  const xs = []
  for (let x = X0 + per / 2; x < X1 - 4; x += per / 2) xs.push(x)
  const [mx, my] = G.motor
  return (
    <g opacity={o} data-obj="twisted pair">
      {jacket > 0.001 && <rect x={X0 - 14} y={Y - (P ? 26 : 30)} width={X1 - X0 + 28} height={P ? 52 : 60} rx={P ? 26 : 30} fill={tint('var(--text-secondary)', 6)} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={jacket} />}
      {wires > 0.001 && (
        <g opacity={wires} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points={wire(-1)} stroke="var(--text-primary)" strokeWidth="3.5" />
          <polyline points={wire(1)} stroke="var(--text-secondary)" strokeWidth="3.5" strokeDasharray="8 6" />
        </g>
      )}
      {crossings > 0.001 && twist > 0.5 && xs.map((x, i) => i < crossings && <circle key={i} cx={x} cy={Y} r="5" fill="var(--warning)" opacity={0.85 * clamp(crossings - i)} />)}
      {pulse && dflt(pulse.o) > 0.001 && <g opacity={pulse.o}><circle cx={mix(X0, X1, clamp(pulse.p))} cy={Y} r="9" fill="var(--text-primary)" opacity="0.25" /></g>}
      {motor > 0.001 && (
        <g opacity={motor} data-obj="motor">
          <rect x={mx - 30} y={my - 22} width="60" height="44" rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <g transform={`translate(${mx} ${my}) scale(1.15)`}><Glyph kind="motor" c="var(--text-primary)" /></g>
          {emiTag > 0.001 && <Txt x={mx + 44} y={my + 7} s={20} w={800} anchor="start" o={emiTag}>EMI</Txt>}
        </g>
      )}
      {emi && dflt(emi.o) > 0.001 && (() => {
        const targets = twist > 0.5 ? [0.12, 0.3, 0.5, 0.7, 0.88].map(f => xs[Math.round(f * (xs.length - 1))]) : [X0 + (X1 - X0) * 0.3, X0 + (X1 - X0) * 0.5, X0 + (X1 - X0) * 0.7]
        const ty = twist > 0.5 ? Y : Y - sep
        return (
          <g opacity={emi.o} fill="none" stroke={FAULT} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            {targets.map((tx, i) => {
              const k = Number.isFinite(dflt(emi.p)) ? clamp(dflt(emi.p)) : 1
              const ex = mix(mx, tx, k), ey = mix(my + 24, ty - 4, k)
              const pts = Array.from({ length: 7 }, (_, j) => { const q = j / 6; const x = mix(mx, ex, q), yy = mix(my + 24, ey, q); return `${(x + (j % 2 ? 6 : -6)).toFixed(1)},${yy.toFixed(1)}` }).join(' ')
              return <polyline key={i} points={pts} opacity={0.85} />
            })}
          </g>
        )
      })()}
    </g>
  )
}
// The receiver's scope: heading "Receiver" (typed by headP), three lanes "Wire 1" (solid sample), "Wire 2" (dashed),
// "Difference" (double), each with a trace { p (draw 0..1), step (+1 up / −1 down / 2 double-tall, 0 none), spike (height,
// +up), spikeAt (0..1), noise (0..1 jagged residue), ok (✓ 0..1) }. minus 0..1 = a "−" between lanes 1 and 2.
// lanesO: [o, o, o]; x / y / w override the slot (dac's mini trace uses lane 3 alone with `only: 2`).
export function Scope({ P, o = 1, headP = 1, headO = 1, lanesO = [1, 1, 1], traces = [], minus = 0, only, x, y, w, laneH }) {
  if (o <= 0.001) return null
  const G = pairGeo(P).scope
  const SX = x ?? G.x, SY = y ?? G.y
  const dx = SX - G.x, dy = SY - G.y
  const lanes = only != null ? [only] : [0, 1, 2]
  const LH = laneH ?? G.lane
  const H = only != null ? LH + 10 : G.h
  const Wd = w ?? G.w
  const tx0 = G.tx0 + dx, tx1 = (w ? SX + w - 10 : G.tx1 + dx)
  const names = ['Wire 1', 'Wire 2', 'Difference']
  return (
    <g opacity={o} data-obj="receiver scope">
      <rect x={SX} y={SY} width={Wd} height={H} rx="12" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {only == null && headO > 0.001 && <Txt x={G.lx + dx} y={G.head + dy} s={19} w={800} anchor="start" o={headO}>{typ('Receiver', headP)}</Txt>}
      {lanes.map((li, k) => {
        const ly = only != null ? SY + 4 : G.lane0 + dy + li * LH
        const lo = dflt(lanesO[li])
        if (lo <= 0.001) return null
        const T = traces[li] || {}
        const lblY = ly + 20
        const cy = P ? ly + 52 : ly + 54
        const half = P ? 20 : 18
        const sample = li === 0 ? <line x1={G.lx + dx} y1={lblY - 6} x2={G.lx + dx + 24} y2={lblY - 6} stroke="var(--text-primary)" strokeWidth="3" />
          : li === 1 ? <line x1={G.lx + dx} y1={lblY - 6} x2={G.lx + dx + 24} y2={lblY - 6} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 4" />
            : <g><line x1={G.lx + dx} y1={lblY - 9} x2={G.lx + dx + 24} y2={lblY - 9} stroke="var(--text-primary)" strokeWidth="2" /><line x1={G.lx + dx} y1={lblY - 3} x2={G.lx + dx + 24} y2={lblY - 3} stroke="var(--text-primary)" strokeWidth="2" /></g>
        const px0 = P ? tx0 : G.lx + dx + 5, px1 = tx1
        const TY = P ? ly + 40 : cy
        const N = 60
        const pts = []
        const pp = clamp(dflt(T.p, 0))
        for (let i = 0; i <= N * pp; i++) {
          const q = i / N
          let v = 0
          if (T.step) v += (q > 0.25 ? 1 : q > 0.2 ? (q - 0.2) / 0.05 : 0) * T.step * 0.5
          if (T.spike) { const d = (q - dflt(T.spikeAt, 0.62)) / 0.035; v += T.spike * Math.exp(-d * d) * 0.9 }
          if (T.noise) v += T.noise * 0.25 * Math.sin(q * 90) * Math.exp(-(((q - dflt(T.spikeAt, 0.62)) / 0.06) ** 2))
          pts.push(`${mix(px0, px1, q).toFixed(1)},${(TY - v * half).toFixed(1)}`)
        }
        const dbl = li === 2
        return (
          <g key={li} opacity={lo}>
            {only == null && <>{sample}<Txt x={G.lx + dx + 30} y={lblY} s={19} w={700} anchor="start">{names[li]}</Txt></>}
            <line x1={px0} y1={TY} x2={px1} y2={TY} stroke="var(--border)" strokeWidth="1.5" />
            {pts.length > 1 && (dbl
              ? <><polyline points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="5" strokeLinejoin="round" /><polyline points={pts.join(' ')} fill="none" stroke="var(--surface)" strokeWidth="1.6" strokeLinejoin="round" /></>
              : <polyline points={pts.join(' ')} fill="none" stroke={li === 0 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="3" strokeDasharray={li === 1 ? '6 4' : undefined} strokeLinejoin="round" />)}
            {(T.ok || 0) > 0.001 && <Check x={px1 - 12} y={TY - (P ? 24 : 22)} s={0.7} o={T.ok} />}
          </g>
        )
      })}
      {minus > 0.001 && only == null && <g opacity={minus}><circle cx={SX + Wd - 22} cy={G.lane0 + dy + LH} r="13" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" /><Txt x={SX + Wd - 22} y={G.lane0 + dy + LH + 8} s={24} w={900}>−</Txt></g>}
    </g>
  )
}

// ====================================================================================================================
// CableEnd (a cable seen end-on)
// ====================================================================================================================
// Layer radii as a fraction of r, per kind. fiber: the cladding (125 µm) is 0.55 r and the core is drawn to its scale
// (core 9 → 0.04 r, 50 → 0.22 r, 62.5 → 0.275 r).
function cableLayers(kind, r, core = 9) {
  if (kind === 'coax') return { jacket: r, braid: 0.83 * r, foil: 0.72 * r, insulation: 0.62 * r, conductor: 0.14 * r }
  if (kind === 'twinax') return { jacket: r, shield: 0.8 * r, insulation: 0.62 * r, conductor: 0.12 * r }
  if (kind === 'fiber') return { jacket: r, coating: 0.75 * r, cladding: 0.55 * r, core: 0.55 * r * (core / 125) }
  return { jacket: r, foil: 0.8 * r, braid: 0.9 * r, pairs: 0.45 * r }
}
// kind 'utp' | 'stp' | 'coax' | 'twinax' | 'fiber'. o: per-layer opacity { jacket, pairs, fill (utp copper fill), foil,
// braid, insulation, conductor, shield, coating, cladding, core, axis } (missing = 1; stp shows foil, utp doesn't).
// hi: per-layer glow 0..1. labels: [[layer, text, o?]]; labelSide 'right' (desktop default: one 30-unit lane each from
// x + r + 40; phone: lane x 330–516 with horizontal leaders) | 'below' (phone default: centred, 30-unit pitch) | 'none'.
// labelX overrides the lane's x. conductorsLit (twinax) / centreLit (coax) 0..1. light 0..1 (fiber core glows).
export function CableEnd({ P, x, y, r, kind = 'utp', core = 9, o = {}, hi = {}, labels = [], labelSide, labelX, labelY, oAll = 1, light = 0, scaleShapes = 1 }) {
  if (oAll <= 0.001) return null
  const R = (r ?? (P ? 80 : 90)) * scaleShapes
  const Lr = cableLayers(kind, R, core)
  const O = k => dflt(o[k])
  const H = k => (hi[k] || 0)
  const side = labelSide || (P ? 'below' : 'right')
  const ring = (k, rr, props = {}) => O(k) > 0.001 && (
    <g key={k} opacity={O(k)}>
      {H(k) > 0.001 && <circle cx={x} cy={y} r={rr} fill="none" stroke="var(--warning)" strokeWidth="12" opacity={0.35 * H(k)} />}
      <circle cx={x} cy={y} r={rr} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" {...props} />
    </g>
  )
  const parts = []
  // jacket: a thick ring
  if (O('jacket') > 0.001) parts.push(
    <g key="jacket" opacity={O('jacket')}>
      {H('jacket') > 0.001 && <circle cx={x} cy={y} r={R} fill="none" stroke="var(--warning)" strokeWidth="16" opacity={0.35 * H('jacket')} />}
      <circle cx={x} cy={y} r={R} fill={tint('var(--text-secondary)', 8)} stroke="var(--text-secondary)" strokeWidth="3" />
      <circle cx={x} cy={y} r={R * 0.92} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
    </g>,
  )
  if (kind === 'utp' || kind === 'stp') {
    if (kind === 'stp') {
      parts.push(ring('braid', Lr.braid, { strokeDasharray: '3 4', strokeWidth: 3 }))
      parts.push(ring('foil', Lr.foil, { strokeWidth: 4 }))
    }
    const pr = R * (kind === 'stp' ? 0.13 : 0.15)
    const po = O('pairs'), fo = dflt(o.fill)
    const pairsN = Math.min(4, Math.ceil(dflt(o.pairsN, 4)))
    ;[45, 135, 225, 315].slice(0, pairsN).forEach((a, i) => {
      const cx = x + Lr.pairs * Math.cos((a * Math.PI) / 180), cy = y + Lr.pairs * Math.sin((a * Math.PI) / 180)
      const ang = a + 90
      const d = pr * 1.05
      const p1 = [cx + d * Math.cos((ang * Math.PI) / 180), cy + d * Math.sin((ang * Math.PI) / 180)]
      const p2 = [cx - d * Math.cos((ang * Math.PI) / 180), cy - d * Math.sin((ang * Math.PI) / 180)]
      if (po <= 0.001) return
      parts.push(
        <g key={`p${i}`} opacity={po * clamp(dflt(o.pairsN, 4) - i)}>
          {H('pairs') > 0.001 && <circle cx={cx} cy={cy} r={pr * 2.4} fill="var(--warning)" opacity={0.3 * H('pairs')} />}
          <circle cx={p1[0]} cy={p1[1]} r={pr} fill={fo > 0.5 ? 'var(--text-primary)' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2.5" />
          <circle cx={p2[0]} cy={p2[1]} r={pr} fill={fo > 0.5 ? tint('var(--text-secondary)', 55) : 'var(--surface)'} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="4 3" />
        </g>,
      )
    })
  }
  if (kind === 'coax') {
    parts.push(ring('braid', Lr.braid, { strokeDasharray: '3 4', strokeWidth: 4 }))
    parts.push(ring('foil', Lr.foil, { strokeWidth: 4 }))
    if (O('insulation') > 0.001) parts.push(<g key="ins" opacity={O('insulation')}>{H('insulation') > 0.001 && <circle cx={x} cy={y} r={Lr.insulation} fill="var(--warning)" opacity={0.3 * H('insulation')} />}<circle cx={x} cy={y} r={Lr.insulation} fill={tint('var(--text-secondary)', 14)} stroke="var(--text-secondary)" strokeWidth="2" /></g>)
    if (O('conductor') > 0.001) parts.push(<g key="cond" opacity={O('conductor')}>{H('conductor') > 0.001 && <circle cx={x} cy={y} r={Lr.conductor * 2.2} fill="var(--warning)" opacity={0.4 * H('conductor')} />}<circle cx={x} cy={y} r={Lr.conductor} fill="var(--text-primary)" /></g>)
  }
  if (kind === 'twinax') {
    parts.push(ring('shield', Lr.shield, { strokeWidth: 4, strokeDasharray: '3 4' }))
    if (O('insulation') > 0.001) parts.push(<g key="ins" opacity={O('insulation')}><ellipse cx={x} cy={y} rx={Lr.insulation} ry={Lr.insulation * 0.6} fill={tint('var(--text-secondary)', 14)} stroke="var(--text-secondary)" strokeWidth="2" /></g>)
    if (O('conductor') > 0.001) parts.push(
      <g key="cond" opacity={O('conductor')}>
        {[-1, 1].map(sg => <g key={sg}>{H('conductor') > 0.001 && <circle cx={x + sg * R * 0.28} cy={y} r={Lr.conductor * 2.2} fill="var(--warning)" opacity={0.4 * H('conductor')} />}<circle cx={x + sg * R * 0.28} cy={y} r={Lr.conductor} fill="var(--text-primary)" /></g>)}
      </g>,
    )
  }
  if (kind === 'fiber') {
    parts.push(ring('coating', Lr.coating, { strokeWidth: 3 }))
    if (O('cladding') > 0.001) parts.push(<g key="clad" opacity={O('cladding')}>{H('cladding') > 0.001 && <circle cx={x} cy={y} r={Lr.cladding + 4} fill="var(--warning)" opacity={0.3 * H('cladding')} />}<circle cx={x} cy={y} r={Lr.cladding} fill={tint('var(--text-secondary)', 16)} stroke="var(--text-secondary)" strokeWidth="2" /></g>)
    if (O('core') > 0.001) parts.push(
      <g key="core" opacity={O('core')}>
        {light > 0.001 && <circle cx={x} cy={y} r={Math.max(Lr.core, 3) * 2.4} fill="var(--text-primary)" opacity={0.18 * light} />}
        <circle cx={x} cy={y} r={Math.max(Lr.core, 2.5)} fill={light > 0.5 ? 'var(--text-primary)' : 'var(--background)'} stroke="var(--text-primary)" strokeWidth="2" />
      </g>,
    )
  }
  if (O('axis') > 0.001 && o.axis != null) parts.push(
    <g key="axis" opacity={O('axis')} stroke="var(--text-primary)" strokeWidth="1.8" strokeDasharray="6 5">
      <line x1={x - R - 14} y1={y} x2={x + R + 14} y2={y} /><line x1={x} y1={y - R - 14} x2={x} y2={y + R + 14} />
    </g>,
  )
  // leader labels
  const rFor = k => (k === 'pairs' ? Lr.pairs : k === 'conductor' ? (kind === 'twinax' ? R * 0.28 : Lr.conductor) : Lr[k] ?? R)
  if (side !== 'none' && labels.length) {
    labels.forEach(([k, text, lo], i) => {
      const lop = dflt(lo)
      if (lop <= 0.001) return
      if (side === 'below') {
        const ly = (labelY ?? y + R + 30) + i * 30
        parts.push(<Txt key={`l${i}`} x={labelX ?? x} y={ly} s={19} w={700} o={lop}>{text}</Txt>)
        return
      }
      const n = labels.length
      const lx = labelX ?? (P ? 330 : x + R + 40)
      const ly = (labelY ?? y - ((n - 1) * 30) / 2) + i * 30
      const rr = rFor(k)
      // anchor on the layer's ring at the label's height when the ring reaches it (a straight horizontal leader),
      // else at the ring's point nearest the label's line
      const dyl = clamp(ly - 6 - y, -rr * 0.92, rr * 0.92)
      const ax = x + Math.sqrt(Math.max(0, rr * rr - dyl * dyl)), ay = y + dyl
      parts.push(
        <g key={`l${i}`} opacity={lop}>
          <polyline points={`${ax.toFixed(1)},${ay.toFixed(1)} ${Math.max(ax + 10, lx - 30).toFixed(1)},${(ly - 6).toFixed(1)} ${(lx - 8).toFixed(1)},${(ly - 6).toFixed(1)}`} fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />
          <circle cx={ax} cy={ay} r="3" fill="var(--text-secondary)" />
          <Txt x={lx} y={ly} s={P ? 19 : 20} w={700} anchor="start">{text}</Txt>
        </g>,
      )
    })
  }
  return <g opacity={oAll} data-obj={`${kind} cable end`}>{parts}</g>
}

// ====================================================================================================================
// FiberRun, Hallway, FiberArc
// ====================================================================================================================
// FiberRun: desktop x 80–880 (receiver strip x 800–880), cladding band 110 tall, core 14 (single) / 60 (multi); phone
// x 30–510 (strip 440–510), band 90, core 12 / 50. Two runs stack at y 170 / 330 on both.
export function fiberGeo(P, kind = 'single', y = 170) {
  const band = P ? 90 : 110
  const core = kind === 'multi' ? (P ? 50 : 60) : P ? 12 : 14
  return P ? { x0: 30, x1: 510, xr: 440, y, band, core } : { x0: 80, x1: 880, xr: 800, y, band, core }
}
// light pulses that travel the run forever: n dots, `speed` 1 or 0.5 (half speed), t = seconds. Returns [{ p, o }].
export function pulseTrain(t, { speed = 1, n = 3, gap = 0.33, reduced } = {}) {
  if (reduced) return Array.from({ length: n }, (_, i) => ({ p: (i + 0.5) / n, o: 1 }))
  return Array.from({ length: n }, (_, i) => { const p = (t * 0.18 * speed + i * gap) % 1; return { p, o: clamp(Math.min(p, 1 - p) * 12) } })
}
// zigzag points of a ray inside a core of half-height hc, from x0 to x at the given angle (deg), starting at offset y0
function rayPoints(x0, x, y, hc, angle, y0 = 0) {
  if (!angle) return [[x0, y + y0], [x, y + y0]]
  const k = Math.tan((angle * Math.PI) / 180)
  const pts = [[x0, y + y0]]
  let cx = x0, cy = y0, dir = -1
  while (cx < x) {
    const target = dir < 0 ? -hc : hc
    const dx = Math.abs(target - cy) / k
    if (cx + dx >= x) { pts.push([x, y + cy + dir * k * (x - cx)]); break }
    cx += dx; cy = target; pts.push([cx, y + cy]); dir = -dir
  }
  return pts
}
// kind 'single' | 'multi'; o; cladO, coreO; boundary 0..1 (the core edges glow); hi 0..1 (the whole run glows);
// label { text, o, glow } (above the band at x0); nts 0..1 ("not to scale", end-anchored above the band); rays:
// [{ angle (deg, 0 = straight), p (0..1 how far it has travelled), o, y0 (start offset), stray (a ray that strays into
// the cladding and bends back), bright (0..1), num (a tag such as '1' beside the ray's head) }]; pulses: [{ p, o }] (see pulseTrain); receiver: { o, n (pulses),
// smear 0..1, blur 0..1 (overlaps turn red), sharp (✓ 0..1), bits: ['1','0','1'], bitsQ 0..1 (bits turn into "?") };
// tags: [{ text, at: 'core' | 'cladding' | 'boundary', x, o }] below the band with a leader.
export function FiberRun({ P, kind = 'single', y, o = 1, cladO = 1, coreO = 1, boundary = 0, hi = 0, label, nts = 0, rays = [], pulses = [], receiver, tags = [] }) {
  if (o <= 0.001) return null
  const G = fiberGeo(P, kind, y ?? 170)
  const Y = G.y, hb = G.band / 2, hc = G.core / 2
  return (
    <g opacity={o} data-obj={`${kind} fiber run`}>
      {hi > 0.001 && <rect x={G.x0 - 8} y={Y - hb - 8} width={G.x1 - G.x0 + 16} height={G.band + 16} rx="16" fill="var(--warning)" opacity={0.25 * hi} />}
      {cladO > 0.001 && <rect x={G.x0} y={Y - hb} width={G.xr - G.x0} height={G.band} rx="10" fill={tint('var(--text-secondary)', 12)} stroke="var(--text-secondary)" strokeWidth="2" opacity={cladO} />}
      {coreO > 0.001 && (
        <g opacity={coreO}>
          <rect x={G.x0} y={Y - hc} width={G.xr - G.x0} height={G.core} fill="var(--surface)" />
          <line x1={G.x0} y1={Y - hc} x2={G.xr} y2={Y - hc} stroke="var(--text-primary)" strokeWidth="2" />
          <line x1={G.x0} y1={Y + hc} x2={G.xr} y2={Y + hc} stroke="var(--text-primary)" strokeWidth="2" />
          {boundary > 0.001 && <g opacity={boundary} stroke="var(--warning)" strokeWidth="6" strokeOpacity="0.55"><line x1={G.x0} y1={Y - hc} x2={G.xr} y2={Y - hc} /><line x1={G.x0} y1={Y + hc} x2={G.xr} y2={Y + hc} /></g>}
        </g>
      )}
      {rays.map((r, i) => {
        const ro = dflt(r.o)
        if (ro <= 0.001) return null
        const xEnd = mix(G.x0 + 4, G.xr - 4, clamp(dflt(r.p)))
        if (r.stray) {
          const xa = G.x0 + 40, xb = G.x0 + (G.xr - G.x0) * 0.42, peak = hc + (hb - hc) * 0.55
          const k = clamp(dflt(r.p))
          const n = 30, pts = []
          for (let j = 0; j <= n * k; j++) { const q = j / n; pts.push(`${mix(xa, xb, q).toFixed(1)},${(Y - peak * Math.sin(Math.PI * q)).toFixed(1)}`) }
          return pts.length > 1 && <polyline key={i} points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" opacity={ro} />
        }
        const pts = rayPoints(G.x0 + 4, xEnd, Y, hc - 2, r.angle || 0, r.y0 || 0)
        const last = pts[pts.length - 1]
        return (
          <g key={i} opacity={ro}>
            <polyline points={pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth={r.bright ? 3.5 : 2.6} strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={last[0]} cy={last[1]} r="5" fill="var(--text-primary)" />
            {r.num && <Txt x={Math.min(G.xr - 14, last[0] + 4)} y={last[1] < Y ? last[1] - 12 : last[1] + 26} s={19} w={800}>{r.num}</Txt>}
          </g>
        )
      })}
      {pulses.map((q, i) => dflt(q.o) > 0.001 && (
        <g key={`p${i}`} opacity={q.o}>
          <circle cx={mix(G.x0 + 6, G.xr - 6, q.p)} cy={Y} r={Math.max(hc + 4, 9)} fill="var(--text-primary)" opacity="0.2" />
          <circle cx={mix(G.x0 + 6, G.xr - 6, q.p)} cy={Y} r={Math.min(hc, 6) + 1} fill="var(--text-primary)" />
        </g>
      ))}
      {receiver && dflt(receiver.o) > 0.001 && (() => {
        const R = receiver
        const x0 = G.xr + 6, x1 = G.x1, w = x1 - x0
        const base = Y + hb - 12, top = Y - hb + 14
        const n = R.n || 3
        const sm = clamp(R.smear || 0)
        const sig = mix(2.5, w / (n + 0.4), sm)
        const cs = Array.from({ length: n }, (_, i) => x0 + (w * (i + 0.5)) / n)
        const N = 40, pts = []
        for (let j = 0; j <= N; j++) {
          const xx = x0 + (w * j) / N
          const v = cs.reduce((a, c) => a + Math.exp(-(((xx - c) / sig) ** 2)), 0)
          pts.push(`${xx.toFixed(1)},${(base - Math.min(1.25, v) * (base - top - 12) * mix(1, 0.7, sm)).toFixed(1)}`)
        }
        return (
          <g opacity={R.o} data-obj="receiver strip">
            <rect x={x0 - 2} y={Y - hb} width={w + 2} height={G.band} rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            {(R.blur || 0) > 0.001 && cs.slice(1).map((c, i) => <rect key={i} x={(cs[i] + c) / 2 - sig * 0.5} y={top} width={sig} height={base - top} fill={FAULT} opacity={0.35 * R.blur} />)}
            <polyline points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1={x0 + 2} y1={base} x2={x1 - 4} y2={base} stroke="var(--border)" strokeWidth="1.5" />
            {R.bits && R.bits.map((b, i) => <Txt key={i} x={cs[i]} y={Y - hb - 10} s={19} w={800} fill={(R.bitsQ || 0) > 0.5 ? FAULT_TEXT : 'var(--text-primary)'}>{(R.bitsQ || 0) > 0.5 ? '?' : b}</Txt>)}
            {(R.sharp || 0) > 0.001 && <Check x={x1 - 14} y={Y - hb + 16} s={0.65} o={R.sharp} />}
          </g>
        )
      })()}
      {label && dflt(label.o) > 0.001 && (
        <g opacity={label.o}>
          {(label.glow || 0) > 0.001 && <rect x={G.x0 - 6} y={Y - hb - 36} width={tw(label.text, 20) + 12} height="30" rx="8" fill="var(--warning)" opacity={0.3 * label.glow} />}
          <Txt x={G.x0} y={Y - hb - 14} s={20} w={800} anchor="start">{label.text}</Txt>
        </g>
      )}
      {nts > 0.001 && <Txt x={G.xr} y={Y - hb - 14} s={19} w={600} anchor="end" fill="var(--text-secondary)" o={nts}>not to scale</Txt>}
      {tags.map((tg, i) => {
        const to = dflt(tg.o)
        if (to <= 0.001) return null
        const tx = tg.x ?? mix(G.x0, G.xr, 0.2 + i * 0.3)
        const ty0 = tg.at === 'core' ? Y + hc : tg.at === 'boundary' ? Y + hc : Y + hb - 6
        const ly = Y + hb + 30
        return (
          <g key={`t${i}`} opacity={to}>
            <line x1={tx} y1={ty0} x2={tx} y2={ly - 20} stroke="var(--text-secondary)" strokeWidth="1.8" />
            <circle cx={tx} cy={ty0} r="3" fill="var(--text-secondary)" />
            <Txt x={tx} y={ly} s={P ? 19 : 20} w={700}>{tg.text}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// Hallway: the runners analogy drawn on a run (top-down). wide = the multimode hallway (desktop 120 / phone 100 tall),
// else one person wide (40 / 36). mode 'file' (three runners in single file, 30 apart, arriving 30 apart) or 'abreast'
// (three start together: one straight down the middle, two weaving wall to wall, arriving spread out). run 0..1 = time
// (1 = the leader reaches the finish); runners: how many are shown (1..3, fractional fades the next in); weavePath 0..1
// draws the weaving paths faintly; brackets 0..1: two bars under the hallway, "straight" vs "weaving: longer".
export function Hallway({ P, y, x0, x1, wide = false, o = 1, run = 0, mode, runners = 3, tiles = 1, weavePath = 0, brackets = 0, bracketY }) {
  if (o <= 0.001) return null
  const X0 = x0 ?? (P ? 30 : 80), X1 = x1 ?? (P ? 440 : 800)
  const Y = y ?? (wide ? 330 : 170)
  const h = wide ? (P ? 100 : 120) : P ? 36 : 40
  const md = mode || (wide ? 'abreast' : 'file')
  const fin = X1 - 20
  const start = X0 + (P ? 60 : 80)
  const rr = P ? 9 : 10
  const amp = h / 2 - rr - 4
  const L = fin - start
  const pos = i => {
    if (md === 'file') return [start - 30 * i + clamp(run) * L, Y]
    const f = [1, 0.8, 0.66][i]
    const q = clamp(run) * f
    return [start + q * L, i === 0 ? Y : Y + amp * Math.sin(2 * Math.PI * (i === 1 ? 3 : 4) * q) * (i === 1 ? 1 : -1)]
  }
  const head = (i, x, yy) => {
    if (md === 'file' || i === 0) return [x + rr + 3, yy]
    const f = [1, 0.8, 0.66][i]
    const q = clamp(run) * f
    const dy = amp * Math.cos(2 * Math.PI * (i === 1 ? 3 : 4) * q) * (i === 1 ? 1 : -1) * 2 * Math.PI * (i === 1 ? 3 : 4) / L
    const a = Math.atan(dy)
    return [x + (rr + 3) * Math.cos(a), yy + (rr + 3) * Math.sin(a)]
  }
  return (
    <g opacity={o} data-obj={wide ? 'wide hallway' : 'narrow hallway'}>
      <rect x={X0} y={Y - h / 2} width={X1 - X0} height={h} fill="var(--surface)" />
      {tiles > 0.001 && <g opacity={tiles * 0.6} stroke="var(--border)" strokeWidth="1.5">{Array.from({ length: Math.floor((X1 - X0) / 40) }, (_, i) => <line key={i} x1={X0 + 40 * (i + 1)} y1={Y - h / 2} x2={X0 + 40 * (i + 1)} y2={Y + h / 2} />)}{wide && <line x1={X0} y1={Y} x2={X1} y2={Y} strokeDasharray="4 6" />}</g>}
      <line x1={X0} y1={Y - h / 2} x2={X1} y2={Y - h / 2} stroke="var(--text-primary)" strokeWidth="4" />
      <line x1={X0} y1={Y + h / 2} x2={X1} y2={Y + h / 2} stroke="var(--text-primary)" strokeWidth="4" />
      <line x1={fin} y1={Y - h / 2} x2={fin} y2={Y + h / 2} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray="5 4" />
      {weavePath > 0.001 && md === 'abreast' && [1, 2].map(i => {
        const pts = Array.from({ length: 81 }, (_, j) => { const q = j / 80; return `${(start + q * L).toFixed(1)},${(Y + amp * Math.sin(2 * Math.PI * (i === 1 ? 3 : 4) * q) * (i === 1 ? 1 : -1)).toFixed(1)}` }).join(' ')
        return <polyline key={i} points={pts} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 5" opacity={weavePath} />
      })}
      {[0, 1, 2].map(i => {
        const ro = clamp(runners - i)
        if (ro <= 0.001) return null
        const [x, yy] = pos(i)
        if (x < X0 + 4) return null
        const [hx, hy] = head(i, x, yy)
        return (
          <g key={i} opacity={ro}>
            <circle cx={x} cy={yy} r={rr} fill="var(--text-primary)" />
            <circle cx={hx} cy={hy} r={rr * 0.5} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          </g>
        )
      })}
      {brackets > 0.001 && (() => {
        const by = bracketY ?? Y + h / 2 + (P ? 26 : 30)
        const lw = L * 1.32
        const bar = (yy, len, text) => (
          <g>
            <path d={`M ${start} ${yy - 7} L ${start} ${yy} L ${start + len} ${yy} L ${start + len} ${yy - 7}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
            <Txt x={Math.min(start + len + 10, P ? 300 : 700)} y={yy + 7} s={19} w={700} anchor="start">{text}</Txt>
          </g>
        )
        return <g opacity={brackets}>{bar(by, L * 0.6, 'straight')}{bar(by + (P ? 30 : 32), Math.min(lw * 0.6, L * 0.82), 'weaving: longer')}</g>
      })()}
    </g>
  )
}

// FiberArc: a static gentle arc of one run with a ray that follows the curve (fiber-light b1 only). Desktop chord
// x 80–880 at y 260 bulging up 80 (radius 1040); phone x 30–510 at y 250 bulging 60 (radius 510). p 0..1 = how far the ray
// has travelled; bounces = how many times it touches the core walls.
export function FiberArc({ P, o = 1, p = 1, y, kind = 'single', bounces = 7 }) {
  if (o <= 0.001) return null
  const X0 = P ? 30 : 80, X1 = P ? 510 : 880, Y = y ?? (P ? 250 : 260), sag = P ? 60 : 80
  const half = (X1 - X0) / 2
  const R = (half * half + sag * sag) / (2 * sag)
  const cx = (X0 + X1) / 2, cy = Y - sag + R
  const band = P ? 90 : 110, core = kind === 'multi' ? (P ? 50 : 60) : P ? 12 : 14
  const a0 = Math.atan2(Y - cy, X0 - cx), a1 = Math.atan2(Y - cy, X1 - cx)
  const arc = rr => { const s = [cx + rr * Math.cos(a0), cy + rr * Math.sin(a0)], e = [cx + rr * Math.cos(a1), cy + rr * Math.sin(a1)]; return `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${rr} ${rr} 0 0 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}` }
  const n = 160, pts = []
  const hc = core / 2 - 2
  for (let i = 0; i <= n * clamp(p); i++) {
    const q = i / n
    const a = mix(a0, a1, q)
    const tri = 2 * Math.abs(((q * bounces) % 2) - 1) - 1
    const rr = R + hc * tri
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`)
  }
  return (
    <g opacity={o} data-obj="fiber bend">
      <path d={arc(R)} fill="none" stroke={tint('var(--text-secondary)', 12)} strokeWidth={band} />
      <path d={arc(R - band / 2)} fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      <path d={arc(R + band / 2)} fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      <path d={arc(R)} fill="none" stroke="var(--surface)" strokeWidth={core} />
      <path d={arc(R - core / 2)} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
      <path d={arc(R + core / 2)} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
      {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" />}
    </g>
  )
}

// ====================================================================================================================
// Plug (connector end views, ported from GuideDiagram.js ConnectorShape; 1 CSS px = s units, default s 2)
// ====================================================================================================================
// kind: rj45 | rj11 | ftype | bnc | sc | lc | st | mpo. o; silhouette 0..1 (1 = the plain outline only); slots 0..1 (the
// contact positions outlined); contacts 0..1 (the fitted contacts drawn); lit: how many contacts are lit, in order
// (rj45 1→8; rj11 the middle two, then the outer two of four); n (lc: 1 or 2 plugs side by side); rows (mpo: 1 or 2
// rows of 12 fibers); rot (deg: ftype thread marks / bnc and st collar); slide 0..1 (the plug moves 12 units up, `click`);
// latch 0..1 (lc tab pressed); flash 0..1 (a click flash ring); pin 0..1 (ftype / bnc centre pin glows: "the wire is the
// pin"); jack: true draws an RJ45 SOCKET (8 sprung pins) instead, with touch [pin indices glowing] and tilt 0..1 (the
// outer pins bend, amber). The colours follow the video's rules: outlines --text-secondary, contacts --text-primary.
export function Plug({ kind = 'rj45', x, y, s = 2, o = 1, silhouette = 0, slots = 1, contacts = 1, lit = 0, n = 1, rows = 1, rot = 0, slide = 0, latch = 0, flash = 0, pin = 0, jack = false, touch = [], tilt = 0, hi = 0, contactsN }) {
  if (o <= 0.001) return null
  const line = 'var(--text-secondary)'
  const inner = 1 - clamp(silhouette)
  const sw = 1.3
  const bodyFill = 'var(--surface)'
  let body = null
  const pinRow = (N, w, y0, h, fitted, order) => {
    const total = N * w + (N - 1) * 3
    return Array.from({ length: N }, (_, i) => {
      const px = -total / 2 + i * (w + 3)
      const fit = fitted.includes(i)
      const rank = order.indexOf(i)
      const isLit = rank >= 0 && rank < lit
      return (
        <g key={i}>
          {slots > 0.001 && <rect x={px - 0.4} y={y0 - 0.5} width={w + 0.8} height={h + 1} rx="0.5" fill="none" stroke={line} strokeWidth="0.6" opacity={slots * inner} />}
          {fit && contacts > 0.001 && <rect x={px} y={y0} width={w} height={h} rx="0.6" fill={isLit ? 'var(--text-primary)' : tint('var(--text-secondary)', 45)} opacity={contacts * inner} />}
          {isLit && <rect x={px - 1.5} y={y0 - 1.5} width={w + 3} height={h + 3} rx="1.2" fill="var(--warning)" opacity={0.35 * inner} />}
        </g>
      )
    })
  }
  if (jack) {
    const pins = Array.from({ length: 8 }, (_, i) => -18.5 + i * 5 + 1)
    body = (
      <g>
        <rect x="-30" y="-26" width="60" height="52" rx="6" fill={bodyFill} stroke={line} strokeWidth={sw} />
        <rect x="-24" y="-18" width="48" height="36" rx="3" fill="var(--background)" stroke={line} strokeWidth={sw} />
        <rect x="-8" y="16" width="16" height="6" rx="1" fill="var(--background)" stroke={line} strokeWidth={sw * 0.8} />
        {pins.map((px, i) => {
          const outer = i < 2 || i > 5
          const a = outer ? (i < 4 ? -1 : 1) * 28 * clamp(tilt) : 0
          const tch = touch.includes(i)
          return (
            <g key={i} transform={`rotate(${a} ${px} -18)`}>
              {tch && <rect x={px - 2.5} y="-19" width="5" height="15" rx="1.5" fill="var(--warning)" opacity="0.45" />}
              <path d={`M ${px} -18 L ${px} -12 L ${px + 1.2} -6`} fill="none" stroke={outer && tilt > 0.05 ? 'var(--warning)' : 'var(--text-primary)'} strokeWidth="1.1" strokeLinecap="round" />
            </g>
          )
        })}
      </g>
    )
  } else if (kind === 'rj45' || kind === 'rj11') {
    const r45 = kind === 'rj45'
    const W = r45 ? 48 : 34, Hh = r45 ? 36 : 32
    const N = r45 ? 8 : 6
    const cn = contactsN ?? (r45 ? 8 : 4)
    const fitted = r45 ? [0, 1, 2, 3, 4, 5, 6, 7] : cn <= 2 ? [2, 3] : [1, 2, 3, 4]
    const order = r45 ? [0, 1, 2, 3, 4, 5, 6, 7] : [2, 3, 1, 4]
    body = (
      <g>
        <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx="4" fill={bodyFill} stroke={line} strokeWidth={sw} />
        {inner > 0.001 && pinRow(N, 2, -Hh / 2 + 6, 10, fitted, order)}
        <rect x={-W * 0.22} y={Hh / 2 - 1} width={W * 0.44} height="5" rx="1.5" fill={bodyFill} stroke={line} strokeWidth={sw * 0.8} opacity={inner} />
      </g>
    )
  } else if (kind === 'ftype') {
    body = (
      <g>
        <circle r="24" fill={bodyFill} stroke={line} strokeWidth={sw} />
        <circle r="18.5" fill="var(--background)" stroke={line} strokeWidth={sw} opacity={inner} />
        <g transform={`rotate(${rot})`} opacity={inner}>{Array.from({ length: 12 }, (_, i) => <line key={i} x1="19.5" y1="0" x2="23" y2="0" transform={`rotate(${i * 30})`} stroke={line} strokeWidth="1" />)}</g>
        {pin > 0.001 && <circle r="6" fill="var(--warning)" opacity={0.45 * pin} />}
        <circle r="2.2" fill="var(--text-primary)" opacity={inner} />
      </g>
    )
  } else if (kind === 'bnc') {
    body = (
      <g>
        <rect x="-23" y="-4" width="8" height="8" rx="2" fill={line} opacity={inner} />
        <rect x="15" y="-4" width="8" height="8" rx="2" fill={line} opacity={inner} />
        <g transform={`rotate(${rot})`}>
          <circle r="18" fill={bodyFill} stroke={line} strokeWidth={sw} />
          <path d="M -5 -18 L -5 -13 L 5 -13 L 5 -18 M -5 18 L -5 13 L 5 13 L 5 18" fill="none" stroke={line} strokeWidth="1" opacity={inner} />
        </g>
        <circle r="10" fill="var(--background)" stroke={line} strokeWidth="1" opacity={inner} />
        {pin > 0.001 && <circle r="7" fill="var(--warning)" opacity={0.45 * pin} />}
        <circle r="3" fill="var(--text-primary)" opacity={inner} />
      </g>
    )
  } else if (kind === 'sc') {
    body = <g><rect x="-18" y="-18" width="36" height="36" rx="3" fill={bodyFill} stroke={line} strokeWidth={sw} /><circle r="7" fill="var(--background)" stroke={line} strokeWidth="0.8" opacity={inner} /><circle r="4" fill="var(--text-primary)" opacity={inner} /></g>
  } else if (kind === 'lc') {
    const one = dx => (
      <g key={dx} transform={`translate(${dx} 0)`}>
        <rect x="-2.5" y={-20 + 2 * clamp(latch)} width="5" height="7" rx="1" fill={latch > 0.05 ? 'var(--text-primary)' : line} />
        <rect x="-10" y="-12" width="20" height="24" rx="3" fill={bodyFill} stroke={line} strokeWidth={sw} />
        <circle r="4.5" fill="var(--background)" stroke={line} strokeWidth="0.7" opacity={inner} />
        <circle r="2.5" fill="var(--text-primary)" opacity={inner} />
      </g>
    )
    body = <g>{n >= 2 ? [-11.5, 11.5].map(one) : one(0)}</g>
  } else if (kind === 'st') {
    body = (
      <g>
        <g transform={`rotate(${rot})`}>
          <rect x="-2.5" y="-25" width="5" height="8" fill={line} />
          <circle r="18" fill={bodyFill} stroke={line} strokeWidth={sw} />
        </g>
        <circle r="7" fill="var(--background)" stroke={line} strokeWidth="0.8" opacity={inner} />
        <circle r="4" fill="var(--text-primary)" opacity={inner} />
      </g>
    )
  } else if (kind === 'mpo') {
    const rws = rows >= 2 ? [-3.5, 3.5] : [0]
    body = (
      <g>
        <rect x="-37" y={rows >= 2 ? -15 : -13} width="74" height={rows >= 2 ? 30 : 26} rx="3" fill={bodyFill} stroke={line} strokeWidth={sw} />
        <rect x="-35" y="-2" width="4" height="4" fill={line} opacity={inner} />
        <rect x="31" y="-2" width="4" height="4" fill={line} opacity={inner} />
        {rws.map((ry, k) => <g key={k} opacity={inner * (k === 1 ? clamp(rows - 1) : 1)}>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-27.5 + i * 5} cy={ry} r="1.6" fill="var(--text-primary)" />)}</g>)}
      </g>
    )
  }
  return (
    <g opacity={o} transform={`translate(${x} ${y - 12 * clamp(slide)}) scale(${s})`} data-obj={`${jack ? 'rj45 jack' : kind} plug`}>
      {hi > 0.001 && <circle r="34" fill="var(--warning)" opacity={0.25 * hi} />}
      {body}
      {flash > 0.001 && flash < 0.999 && <circle r={20 + 20 * flash} fill="none" stroke="var(--text-primary)" strokeWidth="1.5" opacity={1 - flash} />}
    </g>
  )
}

// ====================================================================================================================
// Optic, Dac, SwitchFace
// ====================================================================================================================
export const OPTIC_SIZE = { sfp: [40, 112], qsfp: [64, 120] }
// A transceiver seen from above, front (port face + bail) at the bottom. kind 'sfp' | 'qsfp'; face 'lc' | 'mpo' |
// 'rj45' | 'none' (a DAC / AOC end); lanes: how many of a QSFP's four lane stripes are lit (0..4); mark 'A' | 'B' (a
// generic maker mark: triangle / circle; the "Maker A" text is the scene's tag); s scales the shape (no text on it);
// rot (deg, about the centre); hi glow; dim 0..1 greys it; light 0..1 = flashes at the port face.
export function Optic({ x, y, kind = 'sfp', face = 'lc', s = 1, rot = 0, o = 1, lanes = 0, mark, hi = 0, dim = 0, light = 0, dashed }) {
  if (o <= 0.001) return null
  const [w, h] = OPTIC_SIZE[kind] || OPTIC_SIZE.sfp
  const st = dashed ? { strokeDasharray: '6 5', fill: 'none' } : { fill: 'var(--surface)' }
  return (
    <g opacity={o * (1 - 0.55 * clamp(dim))} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} data-obj={`${kind} optic`}>
      {hi > 0.001 && <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 34} rx="12" fill="var(--warning)" opacity={0.3 * hi} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" stroke="var(--text-secondary)" strokeWidth="2.5" {...st} />
      {!dashed && <g stroke="var(--text-secondary)" strokeWidth="1.5">{Array.from({ length: kind === 'qsfp' ? 7 : 4 }, (_, i) => <line key={i} x1={-w / 2 + 8 + i * 8} y1={-h / 2 + 4} x2={-w / 2 + 8 + i * 8} y2={-h / 2 + 12} />)}</g>}
      {kind === 'qsfp' && [0, 1, 2, 3].map(i => <rect key={i} x={-24 + i * 14} y={-h / 2 + 20} width="6" height={h - 56} rx="2" fill={i < lanes ? 'var(--text-primary)' : 'none'} stroke="var(--text-secondary)" strokeWidth="1.4" opacity={i < lanes ? clamp(lanes - i) * 0.9 + 0.1 : 0.6} />)}
      {mark === 'A' && <path d={`M 0 ${-h / 2 + 18} L 8 ${-h / 2 + 32} L -8 ${-h / 2 + 32} Z`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2" />}
      {mark === 'B' && <circle cx="0" cy={-h / 2 + 26} r="7" fill="none" stroke="var(--text-primary)" strokeWidth="2.2" />}
      {face === 'lc' && [-1, 1].map(sg => <rect key={sg} x={sg * 9 - 5} y={h / 2 - 22} width="10" height="12" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.8" />)}
      {face === 'mpo' && <rect x="-18" y={h / 2 - 20} width="36" height="9" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.8" />}
      {face === 'rj45' && <rect x="-13" y={h / 2 - 26} width="26" height="18" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.8" />}
      {face !== 'none' && <path d={`M ${-w / 2 + 5} ${h / 2} L ${-w / 2 + 5} ${h / 2 + 15} L ${w / 2 - 5} ${h / 2 + 15} L ${w / 2 - 5} ${h / 2}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinejoin="round" />}
      {light > 0.001 && [-1, 1].map(sg => <circle key={sg} cx={sg * 9} cy={h / 2 + 30} r="6" fill="var(--text-primary)" opacity={0.6 * light} />)}
    </g>
  )
}
// The point where a cable leaves an optic's front (local (0, h/2 + 4), after rotation and scale)
export function opticFront(end) {
  const [, h] = OPTIC_SIZE[end.kind || 'sfp'] || OPTIC_SIZE.sfp
  const s = end.s ?? 1, a = ((end.rot || 0) * Math.PI) / 180
  const ly = (h / 2 + 4) * s
  return [end.x - ly * Math.sin(a), end.y + ly * Math.cos(a)]
}
// A DAC / AOC / breakout: ends [{ x, y, rot, kind, s, o }] (end 0 = the first end; with more than two ends, end 0 fans
// out to every other end: a breakout); cable 'twinax' (thick copper) | 'fiber' (AOC: a thin line with a light dot);
// p 0..1 draws the cable from end 0; joint 0..1 glows where the cable meets each module ("built in"); sag: how far the
// cable droops (units); dim 0..1.
export function Dac({ ends = [], cable = 'twinax', o = 1, p = 1, joint = 0, sag = 60, dim = 0, t = 0 }) {
  if (o <= 0.001 || ends.length < 2) return null
  const a = opticFront(ends[0])
  return (
    <g opacity={o * (1 - 0.55 * clamp(dim))} data-obj={cable === 'fiber' ? 'aoc cable' : 'dac cable'}>
      {ends.slice(1).map((e, i) => {
        const b = opticFront(e)
        const d = `M ${a[0]} ${a[1]} C ${a[0]} ${a[1] + sag}, ${b[0]} ${b[1] + sag}, ${b[0]} ${b[1]}`
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + 2 * sag
        const dash = p < 0.999 ? { strokeDasharray: `${len * p} ${len}` } : {}
        return cable === 'fiber'
          ? <g key={i}><path d={d} fill="none" stroke="var(--text-primary)" strokeWidth="3" {...dash} />{p >= 0.999 && <circle cx={mix(a[0], b[0], (t * 0.4) % 1)} cy={mix(a[1], b[1], (t * 0.4) % 1) + sag * 0.75 * Math.sin(Math.PI * ((t * 0.4) % 1))} r="4" fill="var(--text-primary)" opacity="0.6" />}</g>
          : <g key={i}><path d={d} fill="none" stroke="var(--text-secondary)" strokeWidth="9" strokeLinecap="round" {...dash} /><path d={d} fill="none" stroke="var(--surface)" strokeWidth="3.5" strokeLinecap="round" {...dash} /></g>
      })}
      {ends.map((e, i) => <Optic key={i} x={e.x} y={e.y} rot={e.rot} kind={e.kind || 'sfp'} s={e.s ?? 1} face="none" o={dflt(e.o)} hi={e.hi || 0} />)}
      {joint > 0.001 && ends.map((e, i) => { const f = opticFront(e); return <circle key={`j${i}`} cx={f[0]} cy={f[1]} r="12" fill="var(--warning)" opacity={0.4 * joint} /> })}
    </g>
  )
}
// Faceplate slots. Desktop x 120–840, y 120–200: 8 copper ports (x 150–414), 4 SFP cages 46 wide (x 464–672) and 2 QSFP
// cages 68 wide (x 688–832; the plan's x 730–820 is narrower than one 64-unit QSFP). Phone x 24–516, y 110–180: 4 copper
// (x 40–154), 3 SFP cages (x 254–408, so one sits at x ≥ 380) and 1 QSFP (x 432–500).
export function switchFaceGeo(P) {
  const mk = (x0, n, w, pitch, y, hh) => Array.from({ length: n }, (_, i) => ({ x: x0 + i * pitch, y, w, h: hh, cx: x0 + i * pitch + w / 2 }))
  return P
    ? { face: [24, 110, 492, 70], copper: mk(40, 4, 24, 30, 130, 26), sfp: mk(254, 3, 46, 54, 124, 44), qsfp: mk(432, 1, 68, 76, 124, 44) }
    : { face: [120, 120, 720, 80], copper: mk(150, 8, 26, 34, 146, 28), sfp: mk(464, 4, 46, 54, 136, 50), qsfp: mk(688, 2, 68, 76, 136, 50) }
}
// The centre y of an optic seated in a cage (k = 1) or pulled out below it (k = 0 → `out` units lower)
export function opticSeat(cage, kind = 'sfp', k = 1, out = 150) {
  const [, h] = OPTIC_SIZE[kind] || OPTIC_SIZE.sfp
  return { x: cage.cx, y: cage.y + h / 2 + 6 + (1 - clamp(k)) * out }
}
// o; t (copper port lights blink); bright 0..1 (the faceplate brightens); copperO; cages: { sfp: [{ o, hi, light: 'on' |
// 'off' | 'bad' }], qsfp: [...] } (missing = drawn empty, light off); glowCages 0..1 (all cages glow); tag 0..1 ("no laser
// inside" is the scene's text).
export function SwitchFace({ P, o = 1, t = 0, reduced, bright = 0, copperO = 1, cages = {}, glowCages = 0, blink = true }) {
  if (o <= 0.001) return null
  const G = switchFaceGeo(P)
  const [fx, fy, fw, fh] = G.face
  const led = (x, y, state, k) => <circle key={k} cx={x} cy={y} r="4" fill={state === 'on' ? 'var(--success)' : state === 'bad' ? FAULT : 'var(--border)'} />
  const cage = (c, info = {}, k) => (
    <g key={k} opacity={dflt(info.o)}>
      {((info.hi || 0) + glowCages) > 0.001 && <rect x={c.x - 6} y={c.y - 6} width={c.w + 12} height={c.h + 12} rx="6" fill="var(--warning)" opacity={0.32 * clamp((info.hi || 0) + glowCages)} />}
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="3" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.2" />
      <line x1={c.x + 4} y1={c.y + c.h - 6} x2={c.x + c.w - 4} y2={c.y + c.h - 6} stroke="var(--text-secondary)" strokeWidth="1.4" />
      {led(c.cx, c.y - 8 + (P ? 2 : 0), info.light, `l${k}`)}
    </g>
  )
  return (
    <g opacity={o} data-obj="switch faceplate">
      {bright > 0.001 && <rect x={fx - 6} y={fy - 6} width={fw + 12} height={fh + 12} rx="12" fill="var(--warning)" opacity={0.2 * bright} />}
      <rect x={fx} y={fy} width={fw} height={fh} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <g opacity={copperO}>
        {G.copper.map((c, i) => (
          <g key={i}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
            <rect x={c.x + c.w * 0.3} y={c.y + c.h} width={c.w * 0.4} height="4" fill="var(--text-secondary)" />
            <circle cx={c.cx} cy={c.y - 8} r="3.5" fill="var(--success)" opacity={!blink || reduced ? 0.9 : 0.35 + 0.65 * (Math.sin(t * 7 + i * 1.7) > -0.2 ? 1 : 0)} />
          </g>
        ))}
      </g>
      {G.sfp.map((c, i) => cage(c, (cages.sfp || [])[i], `s${i}`))}
      {G.qsfp.map((c, i) => cage(c, (cages.qsfp || [])[i], `q${i}`))}
    </g>
  )
}

// ====================================================================================================================
// AnnexMap (the running thread: clinic · parking lot · annex)
// ====================================================================================================================
// Fixed slots (unscaled). Desktop: ground y 380; clinic x 40–270, y 150–380 with a closet inset (x 150–262, y 250–378;
// closet switch (202, 296), LC panel (206, 344)); lot x 270–650 (cars at y 360); conduit under the lot at y 410 from the
// clinic panel to the annex panel; annex x 650–920, y 170–380 (plenum band y 176–232, ceiling line 232, annex switch
// (706, 300), annex panel (706, 350), office desk (870, 350)). Phone (vertical): clinic x 24–300, y 80–230 (switch
// (210, 150), panel (210, 205)); lot band y 240–460 (cars at x 70); conduit at x 162; annex x 24–300, y 470–640 (plenum
// band 476–512, switch (110, 570), panel (210, 600), desk (262, 622): moved right from the plan's (240, 620) so the desk
// top clears the panel; the annex's name sits just above its roof at (174, 463) and "parking lot" at (174, 290), right of
// the conduit, so neither the desk run nor the scaled conduit crosses them); the label
// lane x 320–516 on the right, one label per fixed y.
export function annexSlots(P) {
  return P ? {
    clinic: [24, 80, 276, 150], closet: [150, 118, 140, 106], sw: [210, 150], panel: [210, 205],
    lot: [24, 240, 276, 200], cars: [[70, 330], [70, 400]], conduit: [[210, 205], [162, 205], [162, 600], [210, 600]],
    annex: [24, 470, 276, 170], ceil: 512, plenum: [476, 512], asw: [110, 570], apanel: [210, 600], desk: [262, 622],
    deskRun: [[132, 558], [132, 494], [262, 494], [262, 610]], ruler: { x: 312, y0: 230, y1: 470, tick: 326 }, ground: null,
    link: [162, 380], ref: 80,
    labels: {
      clinicName: [36, 104, 'start'], annexName: [174, 463, 'start'], lot: [174, 290, 'start'], closet: null,
      ruler: [320, 297, 'start'], tick100: [320, 333, 'start'], conduit: [320, 375, 'start'], cable: [320, 411, 'start'], cable2: [320, 439, 'start'],
      clinicOptic: [320, 157, 'start'], clinicPanel: [320, 212, 'start'], ceiling: [320, 501, 'start'], annexOptic: [320, 555, 'start'],
      annexPanel: [320, 583, 'start'], deskRun: [320, 617, 'start'], desk: [40, 630, 'start'], clinicCage: [144, 157, 'end'], annexCage: [90, 549, 'middle'],
    },
  } : {
    clinic: [40, 150, 230, 230], closet: [150, 250, 112, 128], sw: [202, 296], panel: [206, 344],
    lot: [270, 300, 380, 80], cars: [[400, 360], [520, 360]], conduit: [[206, 352], [206, 410], [706, 410], [706, 358]],
    annex: [650, 170, 270, 210], ceil: 232, plenum: [176, 232], asw: [706, 300], apanel: [706, 350], desk: [870, 350],
    deskRun: [[684, 288], [684, 226], [900, 226], [900, 336], [893, 342]], ruler: { y: 136, x0: 206, x1: 706, tick: 422 }, ground: 380,
    link: [600, 392], ref: 105,
    labels: {
      clinicName: [52, 176, 'start'], annexName: [785, 160, 'middle'], lot: [460, 322, 'middle'], closet: [154, 243, 'start'],
      ruler: [456, 120, 'middle'], tick100: [422, 162, 'middle'], conduit: null, cable: [456, 440, 'middle'], cable2: null,
      clinicOptic: [155, 214, 'middle'], clinicPanel: [192, 372, 'end'], ceiling: [785, 206, 'middle'], annexOptic: [785, 262, 'middle'],
      annexPanel: [746, 356, 'start'], deskRun: [912, 376, 'end'], desk: [888, 318, 'end'], clinicCage: [144, 302, 'end'], annexCage: [744, 305, 'start'],
    },
  }
}
// The scaled transform: shapes are drawn inside translate(dx dy) scale(s); labels are placed at the mapped point at full
// size. Desktop scales about (480, −80) (0.7 → x 172–788, the ruler label at y 60); phone about (24, 0). `top` moves the
// map so its top (desktop: the ruler label's top, y 105; phone: the clinic's top, y 80) lands at that y.
export function annexTransform(P, scale = 1, origin, top) {
  const S = annexSlots(P)
  const [ox, oy] = origin || (P ? [24, 0] : [480, -80])
  let dx = ox * (1 - scale), dy = oy * (1 - scale)
  if (top != null) dy = top - S.ref * scale
  return { s: scale, dx, dy, map: (x, y) => [x * scale + dx, y * scale + dy] }
}
export function annexPoints(P, scale = 1, origin, top) {
  const S = annexSlots(P)
  const T = annexTransform(P, scale, origin, top)
  const m = p => T.map(p[0], p[1])
  const c = S.conduit
  return { T, sw: m(S.sw), panel: m(S.panel), asw: m(S.asw), apanel: m(S.apanel), desk: m(S.desk), link: m(S.link), conduitMid: m(P ? [162, 350] : [456, 410]), conduit: c.map(m), clinicTop: m(P ? [162, 80] : [155, 150]), annexTop: m(P ? [162, 470] : [785, 170]), ceiling: m(P ? [162, 494] : [785, 204]), lot: m(P ? [90, 360] : [460, 360]) }
}
const ANNEX_ALWAYS = new Set(['clinicName', 'annexName', 'lot', 'closet', 'desk'])
// The label list after the minimum-pitch rule: any two visible labels whose boxes overlap horizontally stay ≥ 26 units
// apart vertically (the lower one is pushed down), so scaled-down lane pairs (28 units at 1.0) never touch.
export function annexLabelLayout(P, { scale = 1, origin, top, names = {}, lbl = {}, o = {} } = {}) {
  const S = annexSlots(P)
  const T = annexTransform(P, scale, origin, top)
  const N = { clinicName: 'Clinic', annexName: 'Kennel annex', lot: 'parking lot', closet: 'closet', ruler: '250 m', tick100: '100 m', conduit: 'conduit', clinicPanel: 'LC', annexPanel: P ? 'LC panel' : 'LC', desk: 'office desk', clinicCage: 'SFP+', annexCage: 'SFP+', ...names }
  const parent = { clinicName: 'clinic', closet: 'closet', annexName: 'annex', lot: 'lot', desk: 'desk', ruler: 'ruler', tick100: 'tick100', clinicCage: 'sw', annexCage: 'sw' }
  const out = []
  for (const [k, pos] of Object.entries(S.labels)) {
    if (!pos || !N[k]) continue
    // the closet and office-desk names stay off by default once the map is scaled down (no room beside the shapes)
    const always = ANNEX_ALWAYS.has(k) && !(scale < 0.95 && (k === 'closet' || k === 'desk'))
    const lo = (lbl[k] ?? (always ? 1 : 0)) * dflt(o[parent[k]] ?? 1)
    if (lo <= 0.001) continue
    let [x, y] = T.map(pos[0], pos[1])
    // phone: the annex's full-size name keeps 8 units above the scaled roof
    if (P && k === 'annexName') y = T.map(0, S.annex[1])[1] - 8
    const s = P ? 19 : (k === 'lot' || k === 'closet' || scale < 0.95 ? 19 : 20)
    // a building-lane label wider than its scaled building wraps onto two lines (desktop "10GBASE-LR SFP+" at 0.7)
    const room = k === 'clinicOptic' ? S.clinic[2] * scale - 10 : k === 'annexOptic' ? S.annex[2] * scale - 10 : Infinity
    let lines = [N[k]]
    if (tw(N[k], s, 0.55) > room && String(N[k]).includes(' ')) { const t = String(N[k]); const i = t.lastIndexOf(' '); lines = [t.slice(0, i), t.slice(i + 1)] }
    const w = Math.max(...lines.map(l => tw(l, s, 0.55)))
    const x0 = pos[2] === 'start' ? x : pos[2] === 'end' ? x - w : x - w / 2
    out.push({ k, text: N[k], lines, x, y, anchor: pos[2], o: lo, s, x0, x1: x0 + w })
  }
  out.sort((a, b) => a.y - b.y)
  const LH = 22
  for (let j = 0; j < out.length; j++) for (let i = 0; i < j; i++) {
    const a = out[i], b = out[j]
    const aB = a.y + (a.lines.length - 1) * LH
    if (Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > -6 && b.y - aB < 26 && b.y >= a.y) b.y = aB + 26
  }
  return out
}
// o: per part (default: clinic, annex, lot, closet, sw, panels, desk, ceiling 1; conduit, fiber, ruler, tick100, deskRun,
// plenum, optics, cages 0). lbl: per label (default: clinicName, annexName, lot, closet, desk 1; the rest 0). names: label
// texts { ruler, tick100, conduit (phone only), cable, cable2 (phone second line), clinicOptic, annexOptic, clinicPanel,
// annexPanel, ceiling, desk, deskRun, clinicCage, annexCage, … }. hi: glows { conduit, sw, asw, panel, apanel, ceiling,
// desk, cable }. air 0..1: return-air arrows in the annex plenum band. fiberP 0..1 draws the fiber along the conduit.
// link: { o, state: 'q' | 'down' | 'ok' } on the conduit. scale / origin / top: see annexTransform. children: overlays in
// the SCALED shape group (use annexPoints for full-size overlays outside it).
export function AnnexMap({ P, t = 0, reduced, scale = 1, origin, top, oAll = 1, o = {}, lbl = {}, names = {}, hi = {}, air = 0, fiberP = 1, link, children }) {
  if (oAll <= 0.001) return null
  const S = annexSlots(P)
  const T = annexTransform(P, scale, origin, top)
  const O = k => dflt(o[k], ['conduit', 'fiber', 'ruler', 'tick100', 'deskRun', 'plenum', 'optics', 'cages'].includes(k) ? 0 : 1)
  const H = k => hi[k] || 0
  const labels = annexLabelLayout(P, { scale, origin, top, names, lbl, o })
  const poly = pts => pts.map(p => p.join(',')).join(' ')
  const swBox = (x, y, k) => (
    <g key={k} data-obj={k === 'sw' ? 'closet switch' : 'annex switch'}>
      {H(k) > 0.001 && <rect x={x - 38} y={y - 18} width="76" height="36" rx="8" fill="var(--warning)" opacity={0.35 * H(k)} />}
      <rect x={x - 30} y={y - 12} width="60" height="24" rx="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      {[0, 1, 2].map(i => <rect key={i} x={x - 22 + i * 14} y={y - 3} width="9" height="8" rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />)}
      {O('optics') > 0.001 && <g opacity={O('optics')} transform={`translate(${x + 22} ${y}) scale(0.62)`}><Glyph kind="optic" c="var(--text-primary)" /></g>}
    </g>
  )
  const panel = (x, y, k) => (
    <g key={k} data-obj={k === 'panel' ? 'clinic patch panel' : 'annex patch panel'}>
      {H(k) > 0.001 && <rect x={x - 40} y={y - 14} width="80" height="28" rx="7" fill="var(--warning)" opacity={0.35 * H(k)} />}
      <rect x={x - 32} y={y - 7} width="64" height="14" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {[0, 1, 2, 3].map(i => <rect key={i} x={x - 26 + i * 14} y={y - 3} width="8" height="6" rx="1" fill="var(--text-secondary)" />)}
    </g>
  )
  const c = S.conduit
  return (
    <g opacity={oAll} data-obj="annex map">
      <g transform={`translate(${T.dx} ${T.dy}) scale(${T.s})`}>
        {!P && <line x1="40" y1={S.ground} x2="920" y2={S.ground} stroke="var(--text-secondary)" strokeWidth="2.5" />}
        {/* clinic */}
        {O('clinic') > 0.001 && (
          <g opacity={O('clinic')} data-obj="clinic">
            {H('clinic') > 0.001 && <rect x={S.clinic[0] - 6} y={S.clinic[1] - 6} width={S.clinic[2] + 12} height={S.clinic[3] + 12} rx="12" fill="var(--warning)" opacity={0.2 * H('clinic')} />}
            <rect x={S.clinic[0]} y={S.clinic[1]} width={S.clinic[2]} height={S.clinic[3]} rx="6" fill={tint('var(--text-secondary)', 5)} stroke="var(--text-primary)" strokeWidth="2.5" />
            {O('closet') > 0.001 && <rect x={S.closet[0]} y={S.closet[1]} width={S.closet[2]} height={S.closet[3]} rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 4" opacity={O('closet')} />}
          </g>
        )}
        {/* lot */}
        {O('lot') > 0.001 && (
          <g opacity={O('lot')}>
            {P && <rect x={S.lot[0]} y={S.lot[1]} width={S.lot[2]} height={S.lot[3]} rx="8" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="10 8" />}
            {!P && [300, 380, 460, 540, 620].map(x => <line key={x} x1={x} y1={370} x2={x + 26} y2={370} stroke="var(--border)" strokeWidth="3" />)}
            {S.cars.map(([x, y], i) => <CarIcon key={i} x={x} y={y} s={P ? 1.1 : 1.2} />)}
          </g>
        )}
        {/* annex */}
        {O('annex') > 0.001 && (
          <g opacity={O('annex')} data-obj="annex">
            {H('annex') > 0.001 && <rect x={S.annex[0] - 6} y={S.annex[1] - 6} width={S.annex[2] + 12} height={S.annex[3] + 12} rx="12" fill="var(--warning)" opacity={0.2 * H('annex')} />}
            <rect x={S.annex[0]} y={S.annex[1]} width={S.annex[2]} height={S.annex[3]} rx="6" fill={tint('var(--text-secondary)', 5)} stroke="var(--text-primary)" strokeWidth="2.5" />
            {O('plenum') > 0.001 && <rect x={S.annex[0] + 4} y={S.plenum[0]} width={S.annex[2] - 8} height={S.plenum[1] - S.plenum[0]} fill={tint('var(--text-secondary)', 14)} opacity={O('plenum')} />}
            {H('ceiling') > 0.001 && <rect x={S.annex[0] + 4} y={S.plenum[0]} width={S.annex[2] - 8} height={S.plenum[1] - S.plenum[0]} fill="var(--warning)" opacity={0.3 * H('ceiling')} />}
            {O('ceiling') > 0.001 && <line x1={S.annex[0]} y1={S.ceil} x2={S.annex[0] + S.annex[2]} y2={S.ceil} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="12 5" opacity={O('ceiling')} />}
            {air > 0.001 && [0, 1, 2].map(i => {
              const ph = reduced ? 0.5 : ((t * 0.35 + i / 3) % 1)
              const x = S.annex[0] + 20 + ph * (S.annex[2] - 70), y = P ? (S.plenum[0] + S.plenum[1]) / 2 : 216
              return <path key={i} d={`M ${x} ${y} l 26 0 m -8 -6 l 8 6 l -8 6`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" strokeLinecap="round" opacity={air * 0.7 * clamp(Math.min(ph, 1 - ph) * 6)} />
            })}
          </g>
        )}
        {/* desk + desk run */}
        {O('desk') > 0.001 && (
          <g opacity={O('desk')} data-obj="office desk">
            {H('desk') > 0.001 && <circle cx={S.desk[0]} cy={S.desk[1]} r="30" fill="var(--warning)" opacity={0.3 * H('desk')} />}
            <path d={`M ${S.desk[0] - 28} ${S.desk[1] - 8} L ${S.desk[0] + 28} ${S.desk[1] - 8} M ${S.desk[0] - 22} ${S.desk[1] - 8} L ${S.desk[0] - 22} ${S.desk[1] + (P ? 12 : 28)} M ${S.desk[0] + 22} ${S.desk[1] - 8} L ${S.desk[0] + 22} ${S.desk[1] + (P ? 12 : 28)}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
            <rect x={S.desk[0] - 10} y={S.desk[1] - 24} width="20" height="14" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          </g>
        )}
        {O('deskRun') > 0.001 && <polyline points={poly(S.deskRun)} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" opacity={O('deskRun')} />}
        {/* conduit + fiber */}
        {O('conduit') > 0.001 && (
          <g opacity={O('conduit')} data-obj="conduit">
            {H('conduit') > 0.001 && <polyline points={poly(c)} fill="none" stroke="var(--warning)" strokeWidth="20" strokeLinejoin="round" opacity={0.3 * H('conduit')} />}
            <polyline points={poly(c)} fill="none" stroke="var(--text-secondary)" strokeWidth="12" strokeLinejoin="round" strokeDasharray="14 6" />
            <polyline points={poly(c)} fill="none" stroke="var(--background)" strokeWidth="7" strokeLinejoin="round" />
          </g>
        )}
        {O('fiber') > 0.001 && (() => {
          const segs = c.slice(1).map((p, i) => Math.hypot(p[0] - c[i][0], p[1] - c[i][1]))
          const L = segs.reduce((a, b) => a + b, 0)
          return <polyline points={poly(c)} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" strokeDasharray={fiberP < 0.999 ? `${L * clamp(fiberP)} ${L}` : undefined} opacity={O('fiber')} />
        })()}
        {/* switches + panels */}
        {O('sw') > 0.001 && <g opacity={O('sw')}>{swBox(S.sw[0], S.sw[1], 'sw')}{swBox(S.asw[0], S.asw[1], 'asw')}</g>}
        {O('panels') > 0.001 && <g opacity={O('panels')}>{panel(S.panel[0], S.panel[1], 'panel')}{panel(S.apanel[0], S.apanel[1], 'apanel')}</g>}
        {/* ruler */}
        {O('ruler') > 0.001 && (P
          ? <path d={`M ${S.ruler.x - 8} ${S.ruler.y0} L ${S.ruler.x} ${S.ruler.y0} L ${S.ruler.x} ${S.ruler.y1} L ${S.ruler.x - 8} ${S.ruler.y1}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={O('ruler')} />
          : <path d={`M ${S.ruler.x0} ${S.ruler.y - 8} L ${S.ruler.x0} ${S.ruler.y + 8} M ${S.ruler.x0} ${S.ruler.y} L ${S.ruler.x1} ${S.ruler.y} M ${S.ruler.x1} ${S.ruler.y - 8} L ${S.ruler.x1} ${S.ruler.y + 8}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={O('ruler')} />)}
        {O('tick100') > 0.001 && (P
          ? <line x1={S.ruler.x - 10} y1={S.ruler.tick} x2={S.ruler.x + 4} y2={S.ruler.tick} stroke="var(--text-primary)" strokeWidth="3" opacity={O('tick100')} />
          : <line x1={S.ruler.tick} y1={S.ruler.y - 10} x2={S.ruler.tick} y2={S.ruler.y + 10} stroke="var(--text-primary)" strokeWidth="3" opacity={O('tick100')} />)}
        {children}
      </g>
      {/* link state on the conduit */}
      {link && dflt(link.o) > 0.001 && (() => {
        const [lx, ly0] = T.map(S.link[0], S.link[1])
        // desktop: the mark sits just above the conduit so it clears the full-size cable label under it at any scale
        const ly = ly0
        if (link.state === 'ok') return <Check x={lx} y={ly} o={link.o} />
        if (link.state === 'down') return <g opacity={link.o}><circle cx={lx} cy={ly} r="17" fill="var(--background)" stroke={FAULT} strokeWidth="3" /><path d={`M ${lx - 9} ${ly} L ${lx + 9} ${ly}`} stroke={FAULT} strokeWidth="3.5" strokeLinecap="round" /></g>
        return <Pill x={lx} y={ly + 7} text="?" s={20} o={link.o} c="var(--text-primary)" />
      })()}
      {/* labels: full size, at the scaled positions */}
      {labels.map(l => (
        <g key={l.k} opacity={l.o}>
          {(hi[l.k] || 0) > 0.001 && <rect x={l.x0 - 5} y={l.y - l.s - 1} width={l.x1 - l.x0 + 10} height={l.s + 9 + (l.lines.length - 1) * 22} rx="6" fill="var(--warning)" opacity={0.35 * hi[l.k]} />}
          {l.lines.map((ln, li) => <Txt key={li} x={l.x} y={l.y + li * 22} s={l.s} w={['clinicName', 'annexName'].includes(l.k) ? 800 : 700} anchor={l.anchor} fill={['lot', 'closet', 'desk'].includes(l.k) ? 'var(--text-secondary)' : 'var(--text-primary)'}>{ln}</Txt>)}
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// Section (a two-floor building cut-away for plenum) + CableRun
// ====================================================================================================================
// Desktop: floor 2 y 80–260 (plenum band 80–136, ceiling tiles at 136), floor 1 y 280–470 (plenum band 280–336,
// ceiling 336), building x 60–900, wall cavity at x 300, riser shaft x 760–820, air handler x 840–920, y 120–200; return
// air runs along each band and up a duct at x 826 into the handler. Phone: top band y 24–150 kept for the scene (the
// handler sits at its right, x 420–516, y 24–80); floor 2 y 160–380 (band 160–216), floor 1 y 400–640 (band 400–456),
// wall cavity x 250, riser x 470–500, return duct at x 462; floor tags belong at x 300–456.
export function sectionGeo(P) {
  return P ? {
    x0: 24, x1: 516, roof: 152, f2: [160, 380], b2: [160, 216], slab: [380, 400], f1: [400, 640], b1: [400, 456], ground: 640,
    wall: 250, riser: [470, 500], handler: [420, 24, 96, 56], duct: 462,
    paths: [[[40, 188], [462, 188], [462, 80]], [[40, 428], [462, 428], [462, 80]]], vents: [[140, 216], [360, 456]], cable: 24,
  } : {
    x0: 60, x1: 900, roof: 72, f2: [80, 260], b2: [80, 136], slab: [260, 280], f1: [280, 470], b1: [280, 336], ground: 470,
    wall: 300, riser: [760, 820], handler: [840, 120, 80, 80], duct: 826,
    paths: [[[80, 108], [826, 108], [826, 160], [840, 160]], [[80, 308], [826, 308], [826, 186], [840, 186]]], vents: [[180, 136], [520, 336]], cable: 26,
  }
}
const pathLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0)
function pointAt(pts, q) {
  const L = pathLen(pts) * clamp(q)
  let acc = 0
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    if (acc + d >= L) { const k = d ? (L - acc) / d : 0; return [mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])] }
    acc += d
  }
  const n = pts.length - 1
  return [pts[n][0], pts[n][1], Math.atan2(pts[n][1] - pts[n - 1][1], pts[n][0] - pts[n - 1][0])]
}
// A thick cable along pts (desktop ≥ 26 / phone ≥ 24 units) with its jacket print repeated along every straight segment
// long enough to hold it ("… CAT 6 · CM …"), text kept upright. p 0..1 draws it from the first point; bad 0..1 = a red
// outline (a fault); glow 0..1; printO / printGlow for the print.
export function CableRun({ P, pts, print, o = 1, p = 1, w, bad = 0, glow = 0, printO = 1, printGlow = 0, s }) {
  if (o <= 0.001 || !pts || pts.length < 2) return null
  const W = w ?? (P ? 24 : 26)
  const fs = s ?? (P ? 19 : 19)
  const L = pathLen(pts)
  const dash = p < 0.999 ? { strokeDasharray: `${L * clamp(p)} ${L + 10}` } : {}
  const d = pts.map(q => q.join(',')).join(' ')
  const prints = []
  if (print && p > 0.98 && printO > 0.001) {
    const unit = `… ${print} …`
    const uw = tw(unit, fs, 0.55) + 30
    pts.slice(1).forEach((q, i) => {
      const a = pts[i]
      const len = Math.hypot(q[0] - a[0], q[1] - a[1])
      const n = Math.floor(len / uw)
      if (n < 1) return
      let ang = (Math.atan2(q[1] - a[1], q[0] - a[0]) * 180) / Math.PI
      if (ang > 90 || ang < -90) ang += 180
      for (let j = 0; j < n; j++) {
        const k = (j + 0.5) / n
        const cx = mix(a[0], q[0], k), cy = mix(a[1], q[1], k)
        prints.push(
          <g key={`${i}-${j}`} transform={`translate(${cx} ${cy}) rotate(${ang})`}>
            {printGlow > 0.001 && <rect x={-uw / 2 + 12} y={-W / 2 + 2} width={uw - 24} height={W - 4} rx="4" fill="var(--warning)" opacity={0.4 * printGlow} />}
            <Txt x={0} y={fs * 0.36} s={fs} w={800} o={printO}>{unit}</Txt>
          </g>,
        )
      }
    })
  }
  return (
    <g opacity={o} data-obj="cable">
      {glow > 0.001 && <polyline points={d} fill="none" stroke="var(--warning)" strokeWidth={W + 14} strokeLinejoin="round" strokeLinecap="round" opacity={0.3 * glow} {...dash} />}
      <polyline points={d} fill="none" stroke={bad > 0.001 ? FAULT : 'var(--text-secondary)'} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round" {...dash} />
      <polyline points={d} fill="none" stroke="var(--surface)" strokeWidth={W - 5} strokeLinejoin="round" strokeLinecap="round" {...dash} />
      {prints}
    </g>
  )
}
// o: { f2, f1, handler, wall, riser } (missing = 1); air 0..1 (return-air arrows move along both bands, t = seconds);
// fan: true turns the handler's fan (with t); handlerHi 0..1; riserHi / wallHi 0..1; bandLabels [floor2, floor1] =
// { text, o } start-anchored inside each plenum band; smoke { o, k (0..1 how far the puffs have ridden), thin 0..1,
// vents 0..1 (puffs drop from the ceiling vents into the rooms) }; children drawn on top (cables, tags).
export function Section({ P, t = 0, reduced, oAll = 1, o = {}, air = 0, fan = false, handlerHi = 0, riserHi = 0, wallHi = 0, bandLabels = [], smoke, children }) {
  if (oAll <= 0.001) return null
  const G = sectionGeo(P)
  const O = k => dflt(o[k])
  const band = (r, k) => <rect key={k} x={G.x0 + 3} y={r[0]} width={G.x1 - G.x0 - 6} height={r[1] - r[0]} fill={tint('var(--text-secondary)', 10)} />
  const floor = (k, f, b, idx) => O(k) > 0.001 && (
    <g key={k} opacity={O(k)} data-obj={`floor ${idx}`}>
      <rect x={G.x0} y={f[0]} width={G.x1 - G.x0} height={f[1] - f[0]} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {band(b, `b${k}`)}
      <line x1={G.x0} y1={b[1]} x2={G.x1} y2={b[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="18 6" />
      {O('wall') > 0.001 && <g opacity={O('wall')}>
        {wallHi > 0.001 && <rect x={G.wall - 12} y={b[1]} width="24" height={f[1] - b[1]} fill="var(--warning)" opacity={0.3 * wallHi} />}
        <line x1={G.wall - 6} y1={b[1]} x2={G.wall - 6} y2={f[1]} stroke="var(--text-secondary)" strokeWidth="2.5" />
        <line x1={G.wall + 6} y1={b[1]} x2={G.wall + 6} y2={f[1]} stroke="var(--text-secondary)" strokeWidth="2.5" />
      </g>}
    </g>
  )
  const [hx, hy, hw, hh] = G.handler
  return (
    <g opacity={oAll} data-obj="building section">
      {floor('f2', G.f2, G.b2, 2)}
      {O('f2') > 0.001 && O('f1') > 0.001 && <rect x={G.x0} y={G.slab[0]} width={G.x1 - G.x0} height={G.slab[1] - G.slab[0]} fill={tint('var(--text-secondary)', 30)} opacity={Math.min(O('f1'), O('f2'))} />}
      {floor('f1', G.f1, G.b1, 1)}
      {O('f1') > 0.001 && <line x1={G.x0 - 10} y1={G.ground} x2={G.x1 + 10} y2={G.ground} stroke="var(--text-primary)" strokeWidth="3" opacity={O('f1')} />}
      {O('riser') > 0.001 && (
        <g opacity={O('riser') * Math.max(O('f1'), O('f2'))} data-obj="riser shaft">
          {riserHi > 0.001 && <rect x={G.riser[0] - 6} y={(O('f2') > 0.001 ? G.f2[0] : G.f1[0])} width={G.riser[1] - G.riser[0] + 12} height={G.ground - (O('f2') > 0.001 ? G.f2[0] : G.f1[0])} fill="var(--warning)" opacity={0.3 * riserHi} />}
          <rect x={G.riser[0]} y={O('f2') > 0.001 ? G.f2[0] : G.f1[0]} width={G.riser[1] - G.riser[0]} height={G.ground - (O('f2') > 0.001 ? G.f2[0] : G.f1[0])} fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
        </g>
      )}
      {air > 0.001 && G.paths.map((path, i) => {
        if ((i === 0 && O('f2') <= 0.001) || (i === 1 && O('f1') <= 0.001)) return null
        const L = pathLen(path)
        return (
          <g key={i} opacity={air}>
            <polyline points={path.map(q => q.join(',')).join(' ')} fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" strokeDasharray="3 7" opacity="0.6" />
            {Array.from({ length: Math.max(3, Math.round(L / 160)) }, (_, j) => {
              const nA = Math.max(3, Math.round(L / 160))
              const ph = reduced ? (j + 0.5) / nA : ((t * 0.12 + j / nA) % 1)
              const [x, y, a] = pointAt(path, ph)
              return <path key={j} d="M -10 -6 L 2 0 L -10 6" transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity={0.85 * clamp(Math.min(ph, 1 - ph) * 8)} />
            })}
          </g>
        )
      })}
      {smoke && dflt(smoke.o) > 0.001 && (
        <g opacity={smoke.o * (1 - 0.75 * clamp(smoke.thin || 0))} data-obj="smoke">
          {G.paths.map((path, i) => Array.from({ length: 6 }, (_, j) => {
            const q = clamp(dflt(smoke.k)) * (1 - j * 0.12) - 0.02
            if (q <= 0) return null
            const [x, y] = pointAt(path, q)
            return <circle key={`${i}-${j}`} cx={x} cy={y - 2} r={(P ? 9 : 11) * (1 + (j % 3) * 0.3)} fill="var(--text-secondary)" opacity={0.35} />
          }))}
          {(smoke.vents || 0) > 0.001 && G.vents.map(([vx, vy], i) => [0, 1, 2].map(j => <circle key={`v${i}${j}`} cx={vx + (j - 1) * 14} cy={vy + 14 + 18 * j * clamp(smoke.vents)} r={8 + 3 * j} fill="var(--text-secondary)" opacity={0.3 * smoke.vents} />))}
        </g>
      )}
      {O('handler') > 0.001 && (
        <g opacity={O('handler')} data-obj="air handler">
          {handlerHi > 0.001 && <rect x={hx - 7} y={hy - 7} width={hw + 14} height={hh + 14} rx="12" fill="var(--warning)" opacity={0.35 * handlerHi} />}
          <rect x={hx} y={hy} width={hw} height={hh} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <g transform={`translate(${hx + hw / 2} ${hy + hh / 2}) rotate(${fan && !reduced ? (t * 240) % 360 : 0}) scale(${P ? 1.2 : 1.6})`}><Glyph kind="fan" c="var(--text-primary)" /></g>
        </g>
      )}
      {bandLabels.map((bl, i) => bl && dflt(bl.o) > 0.001 && <Txt key={`bl${i}`} x={P ? 40 : G.x0 + 16} y={(i === 0 ? G.b2 : G.b1)[0] + (P ? 34 : 36)} s={19} w={700} anchor="start" o={bl.o}>{typ(bl.text, dflt(bl.p))}</Txt>)}
      {children}
    </g>
  )
}

// ====================================================================================================================
// OrbitView (Earth, LEO, GEO, the four legs, counter and stopwatches)
// ====================================================================================================================
// Desktop: Earth centre (480, 1430) r 1040 (top at y 390); LEO band r 1080–1100 (y 330–350 at the top); GEO at (480, 76);
// van dish at x 330 and ground station at x 650, both standing on the curved surface (their anchors sit ≈ 24 units above
// it, so they land a few units below the plan's y 392); counter x 40–300, y 60–140; GEO stopwatch x 760–920, y 60–140;
// LEO stopwatch x 760–920, y 150–230. Phone: centre (270, 1620) r 1060 (top 560); LEO band y 500–520; GEO (270, 96); van
// x 150, station x 400; counter x 24–224, y 116–196; GEO stopwatch x 340–516, y 116–196; LEO stopwatch x 380–516,
// y 206–270.
export function orbitGeo(P) {
  const E = P ? { cx: 270, cy: 1620, r: 1060 } : { cx: 480, cy: 1430, r: 1040 }
  const surf = x => E.cy - Math.sqrt(E.r * E.r - (x - E.cx) ** 2)
  const vanX = P ? 150 : 330, stX = P ? 400 : 650
  return {
    E, surf, leo: [E.r + 40, E.r + 60], geo: P ? [270, 96] : [480, 76],
    van: [vanX, surf(vanX)], dish: [vanX, surf(vanX) - 30], station: [stX, surf(stX)], stAnchor: [stX, surf(stX) - 34],
    counter: P ? [24, 116, 200, 80] : [40, 60, 260, 80], geoWatch: P ? [340, 116, 176, 80] : [760, 60, 160, 80], leoWatch: P ? [380, 206, 136, 64] : [760, 150, 160, 80],
    geoTag: P ? [270, 60, 'middle'] : [540, 84, 'start'], nts: P ? [24, 60, 'start'] : [570, 112, 'start'], leoTag: P ? [275, 488, 'middle'] : [480, 318, 'middle'],
  }
}
function Satellite({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="satellite">
      <rect x="-30" y="-6" width="18" height="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x="12" y="-6" width="18" height="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      <line x1="-12" y1="0" x2="-8" y2="0" stroke="var(--text-secondary)" strokeWidth="2" /><line x1="8" y1="0" x2="12" y2="0" stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x="-8" y="-9" width="16" height="18" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
    </g>
  )
}
// Points along leg i (0..3: dish → GEO, GEO → station, station → GEO, GEO → dish) at k 0..1; returns legs 2–3 offset a
// few units so the return trip is visible beside the outbound one.
export function orbitLeg(P, i, k) {
  const G = orbitGeo(P)
  const A = [G.dish, G.geo, G.stAnchor, G.geo]
  const B = [G.geo, G.stAnchor, G.geo, G.dish]
  const a = A[i], b = B[i]
  const off = i >= 2 ? 7 : 0
  const nx = -(b[1] - a[1]), ny = b[0] - a[0], nl = Math.hypot(nx, ny) || 1
  return [mix(a[0], b[0], k) + (off * nx) / nl, mix(a[1], b[1], k) + (off * ny) / nl]
}
function Watch({ box, title, text, o, hi = 0, sub }) {
  if (o <= 0.001) return null
  const [x, y, w, h] = box
  return (
    <g opacity={o} data-obj={`${title || 'counter'} box`}>
      {glowRect(x, y, w, h, hi, 10)}
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {title && <Txt x={x + 14} y={y + 26} s={19} w={800} anchor="start" fill="var(--text-secondary)">{title}</Txt>}
      <Txt x={x + w - 14} y={y + h - 16} s={h < 70 ? 21 : 24} w={900} anchor="end">{text}</Txt>
      {sub && <Txt x={x + w - 14} y={y + 26} s={19} w={700} anchor="end" fill="var(--text-secondary)">{sub}</Txt>}
    </g>
  )
}
// draw 0..1 (the Earth arc draws in from the left); leo { o, n, phase (0..1 along the band), hi }; geo 0..1 (+ geoTag,
// nts 0..1); stars { o, dx (drift) }; van { o, x (override), dish 0..1, dishRot }; station 0..1; legs [p0..p3] (how
// far each leg has drawn), legO, legHi [0..1 × 4], dashed; scaleBreak 0..1; counter { o, text, title, hi }; geoWatch /
// leoWatch { o, text, hi }; leoTag 0..1 ("500–1,200 km").
export function OrbitView({ P, t = 0, oAll = 1, draw = 1, leo, geo = 0, geoTag = 0, nts = 0, stars, van, station = 0, legs = [], legO = 1, legHi = [], dashed = false, scaleBreak = 0, counter, geoWatch, leoWatch, leoTag = 0 }) {
  if (oAll <= 0.001) return null
  const G = orbitGeo(P)
  const { E } = G
  const W = P ? 540 : 960
  const xs = [0, W]
  const a0 = Math.atan2(G.surf(xs[0]) - E.cy, xs[0] - E.cx), a1 = Math.atan2(G.surf(xs[1]) - E.cy, xs[1] - E.cx)
  const arc = (r, aa = a0, bb = a1) => `M ${E.cx + r * Math.cos(aa)} ${E.cy + r * Math.sin(aa)} A ${r} ${r} 0 0 1 ${E.cx + r * Math.cos(bb)} ${E.cy + r * Math.sin(bb)}`
  const aEnd = mix(a0, a1, clamp(draw))
  const legPts = i => [orbitLeg(P, i, 0), orbitLeg(P, i, 1)]
  const STARS = P ? [[60, 140], [130, 230], [210, 170], [330, 250], [420, 160], [480, 300], [90, 330], [380, 380], [250, 330]] : [[80, 180], [170, 250], [260, 120], [380, 230], [600, 170], [700, 260], [820, 290], [560, 300], [300, 300], [880, 240]]
  return (
    <g opacity={oAll} data-obj="orbit view">
      {stars && dflt(stars.o) > 0.001 && <g opacity={stars.o}>{STARS.map(([x, y], i) => <circle key={i} cx={((x + (stars.dx || 0)) % W + W) % W} cy={y} r={i % 3 ? 2 : 2.8} fill="var(--text-secondary)" />)}</g>}
      {draw > 0.001 && (
        <g data-obj="earth">
          <path d={`${arc(E.r, a0, aEnd)} L ${E.cx + E.r * Math.cos(aEnd)} ${P ? 675 : 540} L ${E.cx + E.r * Math.cos(a0)} ${P ? 675 : 540} Z`} fill={tint('var(--text-secondary)', 16)} />
          <path d={arc(E.r, a0, aEnd)} fill="none" stroke="var(--text-primary)" strokeWidth="3" />
        </g>
      )}
      {leo && dflt(leo.o) > 0.001 && (
        <g opacity={leo.o} data-obj="leo band">
          {(leo.hi || 0) > 0.001 && <path d={arc((G.leo[0] + G.leo[1]) / 2)} fill="none" stroke="var(--warning)" strokeWidth="26" opacity={0.25 * leo.hi} />}
          <path d={arc(G.leo[0])} fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="6 6" />
          <path d={arc(G.leo[1])} fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="6 6" />
          {Array.from({ length: leo.n || 6 }, (_, i) => {
            const q = ((leo.phase || 0) + i / (leo.n || 6)) % 1
            const a = mix(a0 + 0.02, a1 - 0.02, q), rr = (G.leo[0] + G.leo[1]) / 2
            return <circle key={i} cx={E.cx + rr * Math.cos(a)} cy={E.cy + rr * Math.sin(a)} r="5" fill="var(--text-primary)" />
          })}
        </g>
      )}
      {/* legs */}
      {legs.map((lp, i) => {
        if (!(lp > 0.001)) return null
        const [a, b] = legPts(i)
        const e = [mix(a[0], b[0], clamp(lp)), mix(a[1], b[1], clamp(lp))]
        return (
          <g key={i} opacity={legO}>
            {(legHi[i] || 0) > 0.001 && <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke="var(--warning)" strokeWidth="10" strokeLinecap="round" opacity={0.4 * legHi[i]} />}
            <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray={dashed ? '8 6' : undefined} />
          </g>
        )
      })}
      {scaleBreak > 0.001 && [0, 1].map(i => {
        const [a, b] = legPts(i)
        const m = [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)]
        return <g key={`sb${i}`} opacity={scaleBreak} transform={`translate(${m[0]} ${m[1]})`}><rect x="-14" y="-9" width="28" height="18" fill="var(--background)" /><path d="M -14 -5 l 7 -5 l 7 10 l 7 -10 l 7 5 M -14 5 l 7 -5 l 7 10 l 7 -10 l 7 5" fill="none" stroke="var(--text-secondary)" strokeWidth="2" /></g>
      })}
      <Satellite x={G.geo[0]} y={G.geo[1]} s={P ? 1 : 1.15} o={geo} />
      {geoTag > 0.001 && <Txt x={G.geoTag[0]} y={G.geoTag[1]} s={P ? 19 : 20} w={800} anchor={G.geoTag[2]} o={geoTag}>≈ 35,800 km</Txt>}
      {nts > 0.001 && <Txt x={G.nts[0]} y={G.nts[1]} s={19} w={600} anchor={G.nts[2]} fill="var(--text-secondary)" o={nts}>not to scale</Txt>}
      {leoTag > 0.001 && <Txt x={G.leoTag[0]} y={G.leoTag[1]} s={19} w={800} anchor={G.leoTag[2]} o={leoTag}>500–1,200 km</Txt>}
      {/* ground station */}
      {station > 0.001 && (
        <g opacity={station} data-obj="ground station">
          <rect x={G.station[0] - 22} y={G.station[1] - 22} width="44" height="24" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" />
          <g transform={`translate(${G.stAnchor[0]} ${G.stAnchor[1] + 4}) scale(0.9)`}><Glyph kind="dish" c="var(--text-primary)" /></g>
        </g>
      )}
      {/* van with its dish */}
      {van && dflt(van.o) > 0.001 && (() => {
        const vx = van.x ?? G.van[0], vy = G.surf(vx)
        return (
          <g opacity={van.o} data-obj="van">
            <path d={`M ${vx - 34} ${vy - 4} L ${vx - 34} ${vy - 26} L ${vx + 18} ${vy - 26} L ${vx + 30} ${vy - 14} L ${vx + 34} ${vy - 14} L ${vx + 34} ${vy - 4} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx={vx - 20} cy={vy - 3} r="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" /><circle cx={vx + 20} cy={vy - 3} r="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" />
            <g fill="var(--text-secondary)"><circle cx={vx - 12} cy={vy - 14} r="3" /><circle cx={vx - 18} cy={vy - 19} r="1.8" /><circle cx={vx - 12} cy={vy - 21} r="1.8" /><circle cx={vx - 6} cy={vy - 19} r="1.8" /></g>
            {(van.dish || 0) > 0.001 && <g opacity={van.dish} transform={`translate(${vx} ${vy - 38}) rotate(${van.dishRot || 0}) scale(0.75)`}><Glyph kind="dish" c="var(--text-primary)" /></g>}
          </g>
        )
      })()}
      {counter && <Watch box={G.counter} title={counter.title ?? 'distance'} text={counter.text} o={dflt(counter.o)} hi={counter.hi || 0} sub={counter.sub} />}
      {geoWatch && <Watch box={G.geoWatch} title="GEO" text={geoWatch.text} o={dflt(geoWatch.o)} hi={geoWatch.hi || 0} sub={geoWatch.sub} />}
      {leoWatch && <Watch box={G.leoWatch} title="LEO" text={leoWatch.text} o={dflt(leoWatch.o)} hi={leoWatch.hi || 0} sub={leoWatch.sub} />}
    </g>
  )
}

// ====================================================================================================================
// RowTable (the ladder tables: categories, the optics family table, the Wi-Fi standards)
// ====================================================================================================================
// headers: [{ text, x, anchor, o, glow, outline, dim (0..1 → 60%), tag: { text, o, x?, dy?, anchor? } (19 units, after
// the header unless x / dy move it) }] at
// headerY (desktop 20 / phone 19 units). cols (desktop): [{ x, anchor, s, w, mono }] — one per cell. pcols (phone):
// [{ x, line: 0 | 1, anchor, s, w, mono }] — cells that share a line and an x are joined with " · "; line 1 sits at the
// row's y, line 2 at y + 26, and the row's sub is appended to line 2 (psub overrides it; psub: false keeps it off).
// rows: [{ y, o, dx (slide in from the right, units), hi (glow), c (text colour for the row), cells: [text |
// { t, p (typing), o, c, ring 0..1, ghost 0..1 (dashed cell), strike 0..1, pt (phone text) }], sub: text | { t, p, c,
// o } (desktop at subX, y + 24, 19 units), tag: { t, o, c } (desktop end-anchored at x1 on the sub line), slots:
// [{ f 0..1 (filled), dash (a dashed fill: "6E"), glow 0..1 }] × 3 }]. slots: { x (desktop first box), px (phone first
// box), w (desktop 28 / phone 26), gap, labels ['2.4', '5', '6'] (on the header row unless labelY / pLabelY), o } draws the
// three band boxes per row
// (desktop on the row's line; phone at line 1's right end). outlines: [{ x0, x1, y0, y1, o, c }] column outlines.
export function RowTable({ P, o = 1, x0, x1, headerY, headers = [], cols = [], pcols = [], rows = [], subX, slots, outlines = [], lineGap = 26 }) {
  if (o <= 0.001) return null
  const X0 = x0 ?? (P ? 24 : 60), X1 = x1 ?? (P ? 516 : 900)
  const hs = P ? 19 : 20
  const cellOf = c => (c == null ? { t: '' } : typeof c === 'string' ? { t: c } : c)
  const slotBoxes = (y, list, phone) => {
    if (!slots || !list) return null
    const w = phone ? slots.pw ?? 26 : slots.w ?? 28, gap = slots.gap ?? 6
    const sx = phone ? slots.px ?? 420 : slots.x ?? 430
    return (
      <g opacity={dflt(slots.o)}>
        {[0, 1, 2].map(k => {
          const sl = list[k] || {}
          const bx = sx + k * (w + gap), by = y - 19
          return (
            <g key={k}>
              {(sl.glow || 0) > 0.001 && <rect x={bx - 5} y={by - 5} width={w + 10} height={w + 10} rx="7" fill="var(--warning)" opacity={0.4 * sl.glow} />}
              <rect x={bx} y={by} width={w} height={w - 2} rx="5" fill={(sl.f || 0) > 0.001 ? (sl.dash ? tint('var(--text-primary)', 30) : 'var(--text-primary)') : 'var(--surface)'} fillOpacity={(sl.f || 0) > 0.001 ? clamp(sl.f) : 1} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray={sl.dash ? '4 3' : undefined} />
            </g>
          )
        })}
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="row table">
      {outlines.map((ol, i) => dflt(ol.o) > 0.001 && <rect key={`ol${i}`} x={ol.x0} y={ol.y0} width={ol.x1 - ol.x0} height={ol.y1 - ol.y0} rx="10" fill="none" stroke={ol.c || 'var(--text-primary)'} strokeWidth="2.5" opacity={ol.o} />)}
      {headers.map((h, i) => {
        const ho = dflt(h.o)
        if (ho <= 0.001) return null
        const w = tw(h.text, hs, 0.56)
        const hx0 = h.anchor === 'end' ? h.x - w : h.anchor === 'middle' ? h.x - w / 2 : h.x
        return (
          <g key={`h${i}`} opacity={ho * (1 - 0.4 * clamp(h.dim || 0))}>
            {(h.glow || 0) > 0.001 && <rect x={hx0 - 6} y={headerY - hs - 2} width={w + 12} height={hs + 10} rx="7" fill="var(--warning)" opacity={0.35 * h.glow} />}
            {(h.outline || 0) > 0.001 && <rect x={hx0 - 8} y={headerY - hs - 4} width={w + 16} height={hs + 14} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2.2" opacity={h.outline} />}
            <Txt x={h.x} y={headerY} s={hs} w={800} anchor={h.anchor || 'start'} fill="var(--text-secondary)">{typ(h.text, dflt(h.p))}</Txt>
            {h.tag && dflt(h.tag.o) > 0.001 && <Txt x={h.tag.x ?? hx0 + w + 12} y={headerY + (h.tag.dy || 0)} s={19} w={700} anchor={h.tag.anchor || 'start'} o={h.tag.o}>{typ(h.tag.text, dflt(h.tag.p))}</Txt>}
          </g>
        )
      })}
      {slots && slots.labels && dflt(slots.o) > 0.001 && (() => {
        const w = P ? slots.pw ?? 26 : slots.w ?? 28, gap = slots.gap ?? 6
        const sx = P ? slots.px ?? 420 : slots.x ?? 430
        const ly = P ? slots.pLabelY ?? headerY : slots.labelY ?? headerY
        return <g opacity={dflt(slots.o)}>{slots.labels.map((l, k) => <Txt key={k} x={sx + k * (w + gap) + w / 2} y={ly} s={19} w={700} fill="var(--text-secondary)">{l}</Txt>)}</g>
      })()}
      {rows.map((r, ri) => {
        const ro = dflt(r.o)
        if (ro <= 0.001) return null
        const y = r.y
        const rc = r.c || 'var(--text-primary)'
        const cells = (r.cells || []).map(cellOf)
        const sub = r.sub == null ? null : typeof r.sub === 'string' ? { t: r.sub } : r.sub
        if (!P) {
          return (
            <g key={ri} opacity={ro} transform={r.dx ? `translate(${r.dx} 0)` : undefined}>
              {(r.hi || 0) > 0.001 && <rect x={X0 - 8} y={y - 28} width={X1 - X0 + 16} height={sub ? 60 : 40} rx="10" fill="var(--warning)" opacity={0.25 * r.hi} />}
              {cells.map((c, ci) => {
                const col = cols[ci] || {}
                const co = dflt(c.o)
                if (co <= 0.001 || !c.t) return null
                const s = col.s ?? 20, w = col.w ?? (ci === 0 ? 800 : 700)
                const cw = tw(c.t, s, col.mono ? 0.6 : 0.56)
                const cx0 = col.anchor === 'end' ? col.x - cw : col.anchor === 'middle' ? col.x - cw / 2 : col.x
                return (
                  <g key={ci} opacity={co}>
                    {(c.ring || 0) > 0.001 && <rect x={cx0 - 8} y={y - s - 3} width={cw + 16} height={s + 12} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" opacity={c.ring} />}
                    {(c.ghost || 0) > 0.001 && <rect x={cx0 - 8} y={y - s - 3} width={cw + 16} height={s + 12} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" opacity={c.ghost} />}
                    {(c.glow || 0) > 0.001 && <rect x={cx0 - 6} y={y - s - 1} width={cw + 12} height={s + 8} rx="6" fill="var(--warning)" opacity={0.35 * c.glow} />}
                    <Txt x={col.x} y={y} s={s} w={w} anchor={col.anchor || 'start'} mono={col.mono} fill={c.c || rc}>{typ(c.t, dflt(c.p))}</Txt>
                    {(c.strike || 0) > 0.001 && <line x1={cx0 - 2} y1={y - s * 0.32} x2={cx0 + cw * clamp(c.strike) + 2} y2={y - s * 0.32} stroke="var(--warning)" strokeWidth="3" />}
                  </g>
                )
              })}
              {slotBoxes(y, r.slots, false)}
              {sub && dflt(sub.o) > 0.001 && sub.t && <Txt x={subX ?? (cols[0]?.x ?? X0)} y={y + 24} s={19} w={600} anchor="start" fill={sub.c || 'var(--text-secondary)'} o={sub.o}>{typ(sub.t, dflt(sub.p))}</Txt>}
              {r.tag && dflt(r.tag.o) > 0.001 && <Txt x={X1} y={y + 24} s={19} w={800} anchor="end" fill={r.tag.c || 'var(--text-primary)'} o={r.tag.o}>{typ(r.tag.t, dflt(r.tag.p))}</Txt>}
            </g>
          )
        }
        // phone: two lines per row
        const groups = []
        cells.forEach((c, ci) => {
          const pc = pcols[ci]
          if (!pc) return
          const txt = typ(c.pt ?? c.t, dflt(c.p))
          if (!txt || dflt(c.o) <= 0.001) return
          const key = `${pc.line || 0}:${pc.x}`
          let g = groups.find(q => q.key === key)
          if (!g) { g = { key, line: pc.line || 0, x: pc.x, anchor: pc.anchor || 'start', s: pc.s ?? (pc.line ? 19 : 21), w: pc.w ?? (pc.line ? 600 : 800), mono: pc.mono, parts: [], c: c.c || (pc.line ? 'var(--text-secondary)' : rc) }; groups.push(g) }
          g.parts.push(txt)
        })
        const ps = r.psub === false ? null : r.psub != null ? (typeof r.psub === 'string' ? { t: r.psub } : r.psub) : sub
        if (ps && ps.t && dflt(ps.o) > 0.001) {
          let g = groups.find(q => q.line === 1)
          if (!g) { g = { key: 'sub', line: 1, x: pcols.find(q => q && q.line === 1)?.x ?? 32, anchor: 'start', s: 19, w: 600, parts: [], c: ps.c || 'var(--text-secondary)' }; groups.push(g) }
          g.parts.push(typ(ps.t, dflt(ps.p)))
          if (ps.c) g.c = ps.c
        }
        return (
          <g key={ri} opacity={ro} transform={r.dx ? `translate(${r.dx} 0)` : undefined}>
            {(r.hi || 0) > 0.001 && <rect x={X0 - 6} y={y - 24} width={X1 - X0 + 12} height={lineGap + 34} rx="10" fill="var(--warning)" opacity={0.25 * r.hi} />}
            {groups.map((g, gi) => <Txt key={gi} x={g.x} y={y + g.line * lineGap} s={g.s} w={g.w} anchor={g.anchor} mono={g.mono} fill={g.c}>{g.parts.filter(Boolean).join(' · ')}</Txt>)}
            {slotBoxes(y, r.slots, true)}
          </g>
        )
      })}
    </g>
  )
}
