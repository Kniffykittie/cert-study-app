'use client'
// Chapter 1.7 video scenes, Part 1 file b: hosts … solve. Source of truth: docs/video-plans/network-plus-1-7.md (APPROVED
// v3), the scenes' SHOW / Phone lines. Cue keys come from ch-1-7-lesson.js. Shared drawings: np-1-7.js (BitCells, AndLadder,
// DecLadder, NumberLine / BlockLine, AddrGrid, AddressCard, LanMap), np-1-6.js (Dev, Link, Lt, StoryGlyph), np-1-5.js
// (DockChip), np-1-2.js (Pkt), KIT (LessonAnims.js).
// - `host-count` (hosts): h = 32 − prefix, 2⁶ = 64 counted on the cells, the 64-dot grid → 62 usable, the /24–/30 table
// - `and-ladder` (and, and26): the AND on FrontDesk's last two octets, the decimal ladder + the mini map; the ticket's /26
//   on .11 and .70 (two row8 ladders) → two networks → the map
// - `reserved-ends` (reserved): network / broadcast / usable on the clinic's band, the host bits, the limited broadcast
// - `block-size` (block): 256 − 224 = 32, ticks, the 77 marker, the tags, why (the AND ladder), the rule card
// - `block-third` (big-block): /20 in the third octet (phone window 0–64), the two trap chips
// - `tiny-blocks` (tiny): R1–ISP /30 strip, /31 what-if, /32 + Loopback0
// - `ticket-solve` (solve): the ticket on the map, the card and a 0–128 window line; the fix, both pings, CLOSED
import { useId } from 'react'
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { bitGeo, BitCells, AndLadder, andGeo, DecLadder, AddrTiles, addrTilesGeo, NumberLine, blockGeo, AddrGrid, addrGridGeo, AddressCard, LanMap, lanGeo, lanPoint, OkMark, Mark, NET, sup, num } from '@/components/guide/lessonAnims/np-1-7'

const { Txt, Burst, XBadge, TicketCard, clamp, mix, along } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)', BLUE = 'var(--accent-blue)'
const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const mw = (text, s) => String(text ?? '').length * s * 0.6
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 22) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// a value that is 0 before `inKey`, 1 after it, back to 0 after `outKey` (both may be in other beats)
const win = (A, inKey, outKey, din = 0.4, dout = 0.4, dIn = 0, dOut = 0) => A.p(inKey, din, dIn) * (outKey ? 1 - A.p(outKey, dout, dOut) : 1)
// [x0, x1] of `sub` inside a mono text drawn at x with an anchor
const subX = (full, sub, x, s, anchor = 'middle', from = 0) => {
  const W = mw(full, s), x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const i = full.indexOf(sub, from)
  return i < 0 ? [x0, x0] : [x0 + i * s * 0.6, x0 + (i + sub.length) * s * 0.6]
}

// ---------- small local drawings ----------

// a rounded label pill. ✓ characters draw in --success; warn = amber outline + text; dash = dashed outline (an empty frame)
function Tag({ x, y, text = '', anchor = 'middle', s = 20, o = 1, p = 1, warn, glow = 0, mono, minW = 50, dash, c, fill = 'var(--surface)', fixedW }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const k = mono ? 0.6 : 0.56
  const W = fixedW || Math.max(minW, String(text).length * s * k + 28), H = s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const parts = shown.split('✓')
  return (
    <g opacity={o} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.32 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={warn ? WARN : c || SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={800} textAnchor="middle" fill={warn ? WARN : PRI} fontFamily={mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined}>
        {parts.map((t, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{t}</tspan>)}
      </text>
    </g>
  )
}
// a soft amber glow box
const Glow = ({ x0, y0, w, h, k, c = WARN, rx = 7 }) => (k > 0.001 ? <rect x={x0} y={y0} width={w} height={h} rx={rx} fill={c} opacity={0.32 * clamp(k)} /> : null)
// an outline box
const Box = ({ x0, y0, w, h, o = 1, c = WARN, sw = 2.6, rx = 7, dash }) => (o > 0.001 ? <rect x={x0} y={y0} width={w} height={h} rx={rx} fill="none" stroke={c} strokeWidth={sw} opacity={clamp(o)} strokeDasharray={dash ? '6 5' : undefined} /> : null)
// an expanding ring (0..1)
const RingP = ({ x, y, r = 16, p }) => (p > 0.001 && p < 0.999 ? <circle cx={x} cy={y} r={mix(r, r * 1.9, p)} fill="none" stroke={PRI} strokeWidth="2.6" opacity={1 - p} /> : null)
// a dashed path through points, drawn by p
function PathD({ pts, p = 1, o = 1, c = PRI, w = 3 }) {
  if (o <= 0.001 || p <= 0.001 || pts.length < 2) return null
  const segs = []
  let tot = 0
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); tot += l }
  let left = tot * clamp(p)
  const out = [pts[0]]
  for (let i = 1; i < pts.length && left > 0; i++) { const l = segs[i - 1]; const k = Math.min(1, left / l); out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]); left -= l }
  return <path d={out.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeDasharray="8 6" strokeLinecap="round" opacity={o} />
}
// the ticket's dock chip: desktop start-anchored (560, 30), phone centred in the top lane (y 26–58)
function Dock({ P, text = 'Ticket · mask .192', o = 1, hi = 0, mark }) {
  return <DockChip P={P} text={text} o={P ? clamp(1 - 4 * (1 - o)) : o} hi={hi} mark={mark} x={P ? 270 : 560} y={P ? 26 : 30} anchor={P ? 'middle' : 'start'} />
}
// a phone top-lane chip
const TopChip = props => <Tag x={270} y={42} s={19} {...props} />
// Dana's question, small (19-unit text: the shared DanaBubble draws 28–32 units)
function SmallBubble({ x0, y0, w, lines, o = 1, okO = 0 }) {
  if (o <= 0.001) return null
  const h = lines.length * 22 + 12
  return (
    <g opacity={o} data-obj="dana bubble">
      <rect x={x0} y={y0} width={w} height={h} rx="14" fill="var(--surface)" stroke={BLUE} strokeWidth="2.6" />
      {lines.map((l, i) => <Txt key={i} x={x0 + 14} y={y0 + 25 + i * 22} s={19} w={800} anchor="start">{l}</Txt>)}
      {okO > 0.001 && <OkMark x={x0 + w - 2} y={y0 + 2} o={okO} s={0.85} />}
    </g>
  )
}
// a clip-reveal from the top (rows draw in) for children
function RevealDown({ x0, y0, w, h, k, children }) {
  const id = `rv${useId().replace(/:/g, '')}`
  if (k <= 0.001) return null
  if (k >= 0.999) return <g>{children}</g>
  return (
    <g>
      <defs><clipPath id={id}><rect x={x0} y={y0} width={w} height={h * k} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  )
}

// ====================================================================================================================
// 12 · hosts (host-count)
// ====================================================================================================================
const HOST_ROWS = [
  ['/24', '255.255.255.0', '256', '8', '254', 'r24'],
  ['/25', '255.255.255.128', '128', '7', '126', 'r25'],
  ['/26', '255.255.255.192', '64', '6', '62', 'r26'],
  ['/27', '255.255.255.224', '32', '5', '30', 'r27'],
  ['/28', '255.255.255.240', '16', '4', '14', 'r28'],
  ['/29', '255.255.255.248', '8', '3', '6', 'r29'],
  ['/30', '255.255.255.252', '4', '2', '2', 'r30'],
]
function HostCount({ A, P }) {
  const b = A.b, R = A.reduced
  const g = bitGeo(P, { n: 32, y: P ? 120 : 110 })
  // ---- set: the /26 mask, fades on «memorizing»
  const setO = b < 3 ? 1 : b === 3 ? 1 - A.p('memorizing', 0.4) : 0
  // b1 «count»: the six host cells run 000000 … 111111 (2 s); they return to 000000 on «sixty-four»
  const cs = A.since('count')
  const counting = b === 1 && Number.isFinite(cs) && cs >= 0 && !A.on('sixtyfour')
  const n = counting ? Math.floor(clamp(cs / 2) * 63 + 0.0001) : 0
  const host6 = counting ? n.toString(2).padStart(6, '0') : '000000'
  const bits = '1'.repeat(26) + host6
  const coverK = b === 0 ? A.p('cover', 0.4) : 0
  const state = {}
  for (let i = 26; i < 32; i++) state[i] = { hi: Math.max(coverK, counting ? 0.6 : 0) }
  // ---- left column (desktop x 80) / phone line at (270, 346) + left lane
  const L1 = 'host bits = 32 − prefix'
  const l1p = b === 0 ? tp(A, 'thirtytwo', L1) : 1
  const l2 = '32 − 26 = 6'
  const l2p = b === 0 ? tp(A, 'six', l2) : 1
  const hO = b === 0 ? A.p('h', 0.4) : 1
  const hPulse = pulse(A.since('every'), 0.9) + (b === 2 ? pulse(A.since('fh'), 1.4) : 0)
  const powTxt = A.on('sixtyfour') ? `${sup('2')}` : ''
  void powTxt
  const pow = `2${sup(6)}`
  const powO = A.p('sixth', 0.3)
  const sixtyO = A.p('sixtyfour', 0.3)
  const ctrO = counting && !A.on('sixth') ? 1 : 0
  // ---- the grid (b1 «addresses» rows of eight; b2 reserved + usable)
  const gridK = A.p('addresses', 1.2, 0, lin)
  const resK = A.p('reserved', 0.4)
  const useK = A.p('sixtytwo', 0.9, 0, lin)
  const GG = addrGridGeo(P, { n: 64 })
  const pitch = P ? 30 : 34
  const formO = A.p('formula', 0.4)
  const fewO = A.p('few', 0.4)
  const fhK = b === 2 ? pulse(A.since('fh'), 1.4) : 0
  // ---- the table (b3–b4)
  const tabO = b === 3 ? A.p('memorizing', 0.4, 0.3) : b > 3 ? 1 : 0
  const memO = tabO
  const X = P ? { pre: 40, mask: null, adr: 250, h: 330, use: 500, hy: 130, y0: 174, pt: 44, y22: 482 } : { pre: 80, mask: 190, adr: 560, h: 650, use: 800, hy: 120, y0: 164, pt: 40, y22: 444 }
  const fsT = P ? 19 : 20
  const adrFull = b >= 4 ? A.p('halves', 0.4) : 0
  const totalHi = b === 4 ? win(A, 'total', 'c64', 0.3, 0.5) : 0
  const useHi = b === 4 ? win(A, 'usable', 'never', 0.3, 0.4) : 0
  const c256 = b === 4 ? win(A, 'c256', 'c64', 0.3, 0.4) : 0
  // ÷2 chevrons between the address rows: 0–1 by «sixty-four», the rest by «usable»
  const chevK = i => (b < 4 ? 0 : i < 2 ? A.p(i === 0 ? 'halves' : 'c64', 0.4, i === 0 ? 0.3 : 0) : A.p('c64', 0.4, 0.25 * (i - 1)))
  const mnS = A.since('mn4')
  const mnK = b === 4 && Number.isFinite(mnS) && mnS >= 0 ? clamp(mnS / 1.6) : b > 4 ? 1 : 0
  const mnO = b === 4 ? A.p('mn4', 0.3) * (1 - A.p('mn4', 0.4, 1.9)) : 0
  const neverO = b === 4 ? A.p('never', 0.3) * (1 - A.p('never', 0.3, 1.5)) : 0
  const r22O = A.p('twentytwo', 0.4)
  const f4O = b >= 4 ? A.p('f4', 0.4) : 0
  const f42 = pulse(A.since('f42'), 1)
  const t2O = A.p('t2', 0.4)
  const hiRow = { r24: b === 4 ? c256 : 0 }
  const rowsEls = HOST_ROWS.map(([pre, mask, adr, h, use, key], i) => {
    const y = X.y0 + i * X.pt
    const ro = b === 3 ? A.p(key, 0.35) : b > 3 ? 1 : 0
    if (ro <= 0.001) return null
    const rowHi = hiRow[key] || 0
    return (
      <g key={key} opacity={ro} data-obj="host row">
        {rowHi > 0.001 && <rect x={P ? 30 : 70} y={y - 24} width={P ? 480 : 750} height={34} rx="8" fill={WARN} opacity={0.28 * rowHi} />}
        <Txt x={X.pre} y={y} s={fsT} w={800} mono anchor="start">{pre}</Txt>
        {!P && <Txt x={X.mask} y={y} s={fsT} w={700} mono anchor="start">{mask}</Txt>}
        <Txt x={X.adr} y={y} s={fsT} w={700} mono anchor="end" o={mix(0.6, 1, adrFull)}>{adr}</Txt>
        <Txt x={X.h} y={y} s={fsT} w={700} mono fill={SEC}>{h}</Txt>
        <Txt x={X.use} y={y} s={fsT} w={800} mono anchor="end">{use}</Txt>
      </g>
    )
  })
  const hdr = [[X.pre, 'prefix', 'start'], ...(P ? [] : [[X.mask, 'mask', 'start']]), [X.adr, 'addresses', 'end'], [X.h, 'h', 'middle'], [X.use, 'usable', 'end']]
  const hdrGlow = { addresses: totalHi, usable: useHi }
  const chevX = P ? 262 : 574
  const mnX = P ? 410 : 728
  const mnY = X.y0 + mnK * 6 * X.pt
  const r22y = X.y22
  // the /22 row: "/22 · 255.255.252.0 · ? · 10 · ?" → 1,024 / 1,022
  const v1024 = A.p('tenth', 0.4), v1022 = A.p('r22', 0.4)
  const fChip = `usable = 2${sup('h')} − 2`
  return (
    <g data-obj="host count">
      {/* ---------------- the set: mask, lines, grid ---------------- */}
      <g opacity={setO}>
        <BitCells P={P} geo={g} bits={bits} netTo={26} dec={['255', '255', '255', '192']} state={state} />
        {!P && <Txt x={80} y={200} s={22} w={800} mono anchor="start" o={l1p > 0 ? 1 : 0}>{typ(L1, l1p)}</Txt>}
        {!P && <Txt x={80} y={240} s={22} w={800} mono anchor="start" o={l2p > 0 ? 1 : 0}>{typ(l2, l2p)}</Txt>}
        {P && (() => {
          // the phone's one line: host bits → (count) → 2⁶ = 64
          if (b >= 1 && (ctrO > 0 || powO > 0.001)) {
            if (ctrO > 0) return <Txt x={270} y={358} s={22} w={800} mono>{`0 … ${n}`}</Txt>
            return <Txt x={270} y={358} s={24} w={800} o={powO}>{`${pow}${sixtyO > 0.5 ? ' = 64' : ''}`}</Txt>
          }
          const t = A.on('six') ? 'host bits = 32 − 26 = 6' : L1
          const pp = A.on('six') ? 1 : l1p
          return pp > 0 ? <Txt x={270} y={358} s={22} w={800} mono>{typ(t, pp)}</Txt> : null
        })()}
        {/* h tag */}
        <Tag x={P ? 82 : 80} y={P ? 420 : 284} anchor={P ? 'middle' : 'start'} text="h = 6" s={P ? 21 : 22} o={hO} glow={hPulse} mono />
        {/* desktop counter / power line */}
        {!P && ctrO > 0 && <Txt x={80} y={336} s={24} w={800} mono anchor="start">{`0 … ${n}`}</Txt>}
        {!P && ctrO === 0 && powO > 0.001 && <Txt x={80} y={336} s={26} w={800} anchor="start" o={powO}>{`${pow}${sixtyO > 0.001 ? ' = 64' : ''}`}</Txt>}
        {/* grid */}
        <RevealDown x0={GG.x0 - 14} y0={GG.y0 - 14} w={GG.x1 - GG.x0 + 28} h={8 * pitch + 4} k={R ? (gridK > 0 ? 1 : 0) : gridK}>
          <AddrGrid P={P} reserved={resK} usableO={useK} />
        </RevealDown>
        {resK > 0.001 && (P
          ? <g opacity={resK}><Txt x={130} y={386} s={19} w={700} anchor="end">reserved</Txt><Txt x={374} y={596} s={19} w={700} anchor="start">reserved</Txt></g>
          : <g opacity={resK}><Txt x={612} y={190} s={20} w={700} anchor="start">reserved</Txt><Txt x={870} y={482} s={20} w={700} anchor="end">reserved</Txt></g>)}
        {useK > 0.001 && <Txt x={P ? 82 : 612} y={P ? 500 : 482} s={P ? 19 : 20} w={800} anchor={P ? 'middle' : 'start'} o={clamp(useK * 1.5)}>62 usable</Txt>}
        {/* the formula card */}
        {!P && formO > 0.001 && (
          <g opacity={formO}>
            <rect x={70} y={366} width={tw(fChip, 28) + 24} height={44} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Glow x0={219} y0={368} w={22} h={28} k={fhK} />
            <Txt x={82} y={398} s={28} w={800} anchor="start">{fChip}</Txt>
            {fhK > 0.001 && <path d="M 230 366 L 230 352 L 62 352 L 62 284 L 72 284" fill="none" stroke={WARN} strokeWidth="2.6" strokeLinejoin="round" opacity={fhK} />}
          </g>
        )}
        {P && formO > 0.001 && b === 2 && <TopChip text={fChip} s={20} o={formO} glow={fhK} />}
        {!P && <Tag x={80} y={470} anchor="start" text="which two: coming up" s={19} o={fewO} dash />}
        {P && <Tag x={270} y={624} text="which two: coming up" s={19} o={fewO} dash />}
      </g>
      {/* ---------------- the table (b3–b4) ---------------- */}
      {tabO > 0.001 && (
        <g opacity={tabO}>
          <Tag x={P ? 270 : 80} y={P ? 90 : 78} anchor={P ? 'middle' : 'start'} text="★ memorize" s={19} o={memO} />
          {hdr.map(([x, t, an]) => {
            const gk = hdrGlow[t] || 0
            const w = tw(t, fsT)
            const x0 = an === 'start' ? x : an === 'end' ? x - w : x - w / 2
            return <g key={t}><Glow x0={x0 - 6} y0={X.hy - fsT - 2} w={w + 12} h={fsT + 10} k={gk} /><Txt x={x} y={X.hy} s={fsT} w={800} anchor={an} fill={SEC}>{t}</Txt></g>
          })}
          <line x1={P ? 30 : 70} y1={X.hy + 12} x2={P ? 510 : 830} y2={X.hy + 12} stroke="var(--border)" strokeWidth="2" />
          {rowsEls}
          {/* ÷2 chevrons */}
          {[0, 1, 2, 3, 4, 5].map(i => {
            const k = chevK(i)
            if (k <= 0.001) return null
            const y = X.y0 + i * X.pt + X.pt / 2 + 1
            return <Txt key={i} x={chevX} y={y} s={19} w={800} anchor="start" fill={SEC} o={k}>÷2</Txt>
          })}
          {/* − 2 chip running down */}
          {mnO > 0.001 && <Tag x={mnX} y={mnY - 7} text="− 2" s={19} o={mnO} warn />}
          {/* never: the wrong halving */}
          {!P && <Tag x={900} y={X.y22 - 6} anchor="end" text="254 ÷ 2 = 127 ✕ · /25: 126" s={19} o={neverO} />}
          {P && b === 4 && <TopChip text="254 ÷ 2 = 127 ✕ · /25: 126" o={neverO} />}
          {/* /22 */}
          {r22O > 0.001 && (
            <g opacity={r22O}>
              <rect x={P ? 30 : 70} y={r22y - 26} width={P ? 480 : 750} height={36} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" />
              <Txt x={X.pre} y={r22y} s={fsT} w={800} mono anchor="start">/22</Txt>
              {!P && <Txt x={X.mask} y={r22y} s={fsT} w={700} mono anchor="start">255.255.252.0</Txt>}
              <Txt x={X.adr} y={r22y} s={fsT} w={800} mono anchor="end">{v1024 > 0.5 ? '1,024' : '?'}</Txt>
              <Txt x={X.h} y={r22y} s={fsT} w={700} mono fill={SEC}>10</Txt>
              <Txt x={X.use} y={r22y} s={fsT} w={800} mono anchor="end">{v1022 > 0.5 ? '1,022' : '?'}</Txt>
            </g>
          )}
          {!P && <Tag x={920} y={46} anchor="end" text={`2${sup('h')} − 2`} s={20} o={f4O} glow={f42} />}
          {P && b >= 4 && !neverO && <TopChip text={`2${sup('h')} − 2`} s={20} o={f4O * (1 - neverO)} glow={f42} />}
          <Tag x={P ? 270 : 60} y={P ? 530 : 500} anchor={P ? 'middle' : 'start'} text="page 3: /8 … /23 → use the formula" s={19} o={t2O} />
        </g>
      )}
      {/* the dock chip (phone: yields to a top-lane chip) */}
      <Dock P={P} text="Ticket · mask .192" o={P ? 1 - Math.max(b === 2 ? formO : 0, b >= 4 ? Math.max(f4O, neverO) : 0) : 1} />
      <Burst x={P ? 82 : 110} y={P ? 420 : 284} s={A.since('h')} reduced={R} r={22} />
    </g>
  )
}

// ====================================================================================================================
// 13 · and + 14 · and26 (and-ladder)
// ====================================================================================================================
function AndScene(props) {
  return props.scene.id === 'and26' ? <And26 {...props} /> : <AndFirst {...props} />
}

const RES_X = { d: 460, p: 70 }
function AndFirst({ A, P }) {
  const b = A.b, R = A.reduced, t = A.t
  // ---- the bits ladder (b0–b3 «local»)
  const ladO = b < 3 ? 1 : b === 3 ? 1 - A.p('local', 0.3) : 0
  const devGlow = b === 0 ? pulse(A.since('device'), 1.2) + A.p('device', 0.4) * 0.3 : 0
  const fill = b === 2 ? A.p('octets', 0.9, 0, lin) : b > 2 ? 1 : 0
  const addrV = fill > 0 ? '0000101000001011' : ''
  const maskV = fill > 0 ? '1111111100000000' : ''
  const s1 = A.since('through'), s2 = A.since('zz')
  let cursor = null, resV = ''
  if (b === 2 && Number.isFinite(s1) && s1 >= 0) {
    resV = '0000101000000000'
    if (!A.on('zz')) cursor = clamp(s1 / 0.8) * 8
    else cursor = s2 < 0.8 ? 8 + clamp(s2 / 0.8) * 8 : null
    if (R) cursor = A.on('zz') ? null : 8
  } else if (b > 2) resV = '0000101000000000'
  const posCur = b === 1 && A.on('position') ? 0.02 : null
  const onesK = b === 2 ? A.p('ones', 0.3) * (1 - A.p('through', 0.4, 0.8)) : 0
  const maskState = {}
  for (let i = 0; i < 8; i++) maskState[i] = { hi: onesK }
  const rows = [
    { label: 'address', value: addrV, p: fill },
    { label: 'mask', value: maskV, p: fill, state: maskState },
    { label: 'AND', value: resV },
  ]
  const rulesK = P ? 0 : b === 1 ? (A.on('zero') ? 0.25 + 0.75 * A.p('zero', 0.8, 0, lin) : A.on('both') ? 0.25 * A.p('both', 0.3) : 0) : b === 2 ? 1 : 0
  const ruleFrame = b === 1 ? A.p('rule', 0.4) : b === 2 ? 1 : 0
  const lblGlow = (b === 1 ? A.p('and', 0.3) * (1 - A.p('position', 0.5)) : 0) + (b === 2 ? pulse(A.since('watch'), 1) : 0)
  const keepO = b === 2 ? A.p('keep', 0.4) : b > 2 ? 1 : 0
  const zhO = b === 2 ? A.p('zh', 0.4) : b > 2 ? 1 : 0
  const LG = andGeo(P, { rows: 3, width: 16, x0: P ? undefined : 330, y0: P ? undefined : 230, pitch: P ? undefined : 54 })
  // ---- b0 chips + the progress pill
  const halfK = A.p('halfway', 1.2, 0.2, easeInOut)
  const progO = b === 0 ? A.p('halfway', 0.3) : b === 1 ? 1 - A.p('nf', 0.3) : 0
  const chipsO = b === 0 ? 1 - A.p('device', 0.4) : 0
  const bitsO = b === 0 ? A.p('bits', 0.3) * chipsO : 0
  const preO = b === 0 ? A.p('prefix', 0.3) * chipsO : 0
  const settle = b === 0 ? pulse(A.since('normal'), 0.6) : 0
  const fastO = b === 0 ? A.p('faster', 0.3) * chipsO : 0
  // ---- b1 pills
  const nfO = b === 1 ? A.p('nf', 0.3) * (P ? 1 - A.p('both', 0.3) : 1) : b === 2 && !P ? 1 : 0
  const pBothO = P && b === 1 ? A.p('both', 0.3) * (1 - A.p('zero', 0.25)) : 0
  const pZeroO = P ? (b === 1 ? A.p('zero', 0.3) : b === 2 ? 1 : 0) * (b === 2 ? 1 : 1) : 0
  // ---- b3–b5: the mini map, the decimal ladder, the results list
  const mapO = b === 3 ? A.p('local', 0.4, 0.3) : b > 3 ? 1 : 0
  const decO = b === 3 ? A.p('fd3', 0.4) : b > 3 ? 1 : 0
  const twelve = b === 3 && A.on('twelve')
  const web = b >= 4
  const addrRow = web ? ['198', '51', '100', '10'] : twelve ? ['192', '168', '10', '12'] : ['192', '168', '10', '11']
  const maskRow = b === 5 && A.on('inbetween') ? ['255', '255', '255', '192'] : ['255', '255', '255', '0']
  const resRow = web ? ['198', '51', '100', '0'] : ['192', '168', '10', '0']
  const resP = b === 3 ? (twelve ? A.p('twelve', 0.8, 0.3, lin) : tp(A, 'res3', '192.168.10.0', 0, 18)) : b === 4 ? (A.on('gives') ? A.p('gives', 3.4, 0, lin) : 0) : b > 4 ? 1 : 0
  const addrP = b === 3 ? (twelve ? A.p('twelve', 0.5) : 1) : b === 4 ? A.p('webhost', 0.6) : 1
  const andsO = b === 3 ? A.p('ands', 0.3) : b > 3 ? 1 : 0
  const andsPulse = b === 4 ? pulse(A.since('anded'), 0.9) : 0
  const keepPulse = b === 5 ? pulse(A.since('keeps'), 0.9) : 0
  const zeroPulse = b === 5 ? pulse(A.since('zk'), 0.9) : 0
  const mkHi = b === 3 ? win(A, 'mk3', 'res3', 0.3, 0.4) : 0
  const firstHi = b === 5 ? win(A, 'octet', 'zk', 0.3, 0.4) : 0
  const decRows = [
    { label: 'address', value: addrRow, p: addrP },
    { label: 'mask', value: maskRow, hi: mkHi > 0.5 ? [0, 1, 2, 3] : firstHi > 0.5 ? [0] : [] },
    { label: 'AND', value: resRow, p: resP },
  ]
  const DY = P ? 340 : 360, DP = 46
  const cxs = P ? [170, 260, 350, 440] : [330, 450, 570, 690]
  const bw = P ? 84 : 100
  const tagY = DY + 2 * DP + 18 + 22
  // results list
  const resDim = b === 5 ? 1 - 0.6 * A.p('rarely', 0.4) : 1
  const RL = P ? { x: 70, y: [500, 540, 580], s: 19 } : { x: RES_X.d, y: [100, 130, 160], s: 20 }
  const l1 = b === 3 ? A.p('res3', 0.4, 0.6) : b > 3 ? 1 : 0
  const l2 = b === 3 ? A.p('twelve', 0.4, 1.0) : b > 3 ? 1 : 0
  const l3 = b === 4 ? A.p('wz', 0.4, 0.3) : b > 4 ? 1 : 0
  const eqO = b === 3 ? A.p('same', 0.3) : b > 3 ? 1 : 0
  const neO = b === 4 ? A.p('different', 0.3) : b > 4 ? 1 : 0
  const lines = ['FrontDesk → 192.168.10.0', 'ExamRoom → 192.168.10.0', 'WebHost → 198.51.100.0']
  const lineW = mw(lines[0], RL.s)
  const brX1 = RL.x + lineW + 16, brX2 = brX1 + (P ? 50 : 56)
  // pings on the mini map
  const pDir = b === 3 ? A.p('directly', 1.1, 0, easeInOut) : 0
  const pGw = b === 4 ? A.p('gateway', 1.3, 0, easeInOut) : 0
  const pings = []
  if (b === 3 && A.on('directly')) pings.push({ path: ['FrontDesk', 'SW1', 'ExamRoom'], p: pDir, ok: true, label: 'ping' })
  if (b === 4 && A.on('gateway')) pings.push({ path: ['FrontDesk', 'SW1', 'R1', 'exit'], p: pGw, ok: true, label: 'web' })
  const exitShow = b === 4 && A.on('gateway')
  // b5: the in-between value
  const ibO = b === 5 ? A.p('inbetween', 0.4) : 0
  const c224O = b === 5 ? A.p('twentyfour', 0.4) : 0
  const intO = b === 5 ? A.p('interesting', 0.4) : 0
  // the dock chip: phone yields to anything in the top lane
  const pZeroEff = pZeroO * (b === 2 ? 1 - A.p('watch', 0.3) : b < 2 ? 1 : 0)
  const laneBusy = P ? Math.max(progO, nfO, pBothO, pZeroEff, c224O, exitShow ? 1 - A.p('gateway', 0.4, 2.6) : 0) : 0
  const midX = P ? 270 : 480
  return (
    <g data-obj="and ladder scene">
      {/* ---------------- the bits ladder ---------------- */}
      <g opacity={ladO}>
        {devGlow > 0.001 && (() => {
          const a = LG[0][0], z = LG[2][LG[2].length - 1]
          return <rect x={(P ? 20 : a.x0 - 110)} y={a.y0 - (P ? 30 : 14)} width={(P ? 498 : z.x1 + 14 - a.x0 + 110)} height={z.y1 - a.y0 + (P ? 44 : 28)} rx="12" fill={WARN} opacity={0.18 * clamp(devGlow)} />
        })()}
        {lblGlow > 0.001 && LG.map((parts, ri) => parts.map((gg, bk) => (
          <Glow key={`${ri}-${bk}`} x0={P ? 18 : gg.x0 - 112} y0={gg.y0 + gg.h / 2 - 15} w={P ? 92 : 100} h={30} k={lblGlow} />
        )))}
        <AndLadder P={P} width={16} rows={rows} x0={P ? undefined : 330} y0={P ? undefined : 230} pitch={P ? undefined : 54} cursor={cursor ?? posCur}
          rules={rulesK} blockTags={[{ text: '.10 · octet 3' + (keepO > 0.001 ? typ(' · keep the network part', keepO) : '') }, { text: '.11 · octet 4' + (zhO > 0.001 ? typ(' · zero the host part', zhO) : '') }]} />
        {!P && <Txt x={450} y={210} s={20} w={800} o={keepO}>{typ('keep the network part', keepO)}</Txt>}
        {!P && <Txt x={710} y={210} s={20} w={800} o={zhO}>{typ('zero the host part', zhO)}</Txt>}
        {!P && <Box x0={112} y0={74} w={736} h={44} o={ruleFrame} c={SEC} sw={1.8} rx={12} dash />}
        {P && <TopChip text="1 AND 1 = 1" o={pBothO} />}
        {P && <TopChip text="0 with anything → 0" o={pZeroEff} />}
        {!P && <Tag x={480} y={156} text="which network?" s={20} o={nfO} />}
        {P && <TopChip text="which network?" o={nfO} />}
      </g>
      {/* b0: the half-time pill and the two chips */}
      {progO > 0.001 && (() => {
        const W = P ? 230 : 240, x0 = P ? 270 - W / 2 : 40, y0 = P ? 25 : 29
        return (
          <g opacity={progO} data-obj="progress">
            <rect x={x0} y={y0} width={W} height={34} rx={17} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <Txt x={x0 + 16} y={y0 + 24} s={19} w={800} anchor="start">halfway</Txt>
            <rect x={x0 + 104} y={y0 + 12} width={W - 120} height={10} rx="5" fill="none" stroke={SEC} strokeWidth="1.6" />
            <rect x={x0 + 104} y={y0 + 12} width={(W - 120) * 0.5 * halfK} height={10} rx="5" fill={PRI} />
          </g>
        )
      })()}
      <Tag x={P ? 270 : 300} y={P ? 114 : 140} text="11000000 = 192" mono s={20} o={bitsO} glow={settle} />
      <Tag x={P ? 270 : 640} y={P ? 152 : 140} text="/26 → 255.255.255.192" mono s={20} o={preO} glow={settle} />
      {fastO > 0.001 && <Txt x={P ? 270 : 480} y={P ? 82 : 186} s={19} w={700} fill={SEC} o={fastO}>→ faster each time</Txt>}
      {/* ---------------- b3+: mini map, decimal ladder, results ---------------- */}
      {mapO > 0.001 && (
        <LanMap P={P} t={t} reduced={R} layout="mini" o={mapO} pings={pings}
          nodes={{ FrontDesk: { addr: '.11', hi: b === 3 ? 0.6 * (1 - A.p('fd3', 0.5)) : 0, addrHi: b === 3 && !twelve ? 0.5 : 0 }, ExamRoom: { addr: '.12', hi: b === 3 ? 0.6 * (1 - A.p('fd3', 0.5)) : 0, addrHi: twelve && b === 3 ? 0.6 : 0 }, R1: { addr: '.1', hi: b === 4 ? win(A, 'gateway', null, 0.3) * 0.6 : 0 } }} />
      )}
      {decO > 0.001 && (
        <g opacity={decO}>
          <DecLadder P={P} y={DY} rows={decRows} />
          {[0, 1, 2].map(k => <Txt key={k} x={cxs[k]} y={tagY} s={19} w={800} fill={SEC} o={andsO} >↓ same</Txt>)}
          {[0, 1, 2].map(k => <Glow key={`kg${k}`} x0={cxs[k] - 36} y0={tagY - 19} w={72} h={26} k={Math.max(andsPulse, keepPulse)} />)}
          <Txt x={cxs[3]} y={tagY} s={19} w={800} fill={SEC} o={andsO}>→ 0</Txt>
          <Glow x0={cxs[3] - 24} y0={tagY - 19} w={48} h={26} k={Math.max(andsPulse, zeroPulse)} />
          {/* .192 amber outline + interesting tag */}
          <Box x0={cxs[3] - bw / 2 - 4} y0={DY + DP - 22} w={bw + 8} h={44} o={ibO} sw={3} rx={9} />
          {!P && intO > 0.001 && <g opacity={intO}><Txt x={752} y={DY + DP - 4} s={19} w={800} anchor="start" fill={WARN}>interesting</Txt><Txt x={752} y={DY + DP + 18} s={19} w={800} anchor="start" fill={WARN}>octet</Txt></g>}
          {P && <Tag x={496} y={298} anchor="end" text="interesting octet" s={19} o={intO} warn />}
        </g>
      )}
      {decO > 0.001 && (
        <g opacity={resDim} data-obj="results">
          {[l1, l2, l3].map((k, i) => k > 0.001 && <Txt key={i} x={RL.x} y={RL.y[i]} s={RL.s} w={800} mono anchor="start" o={k}>{lines[i]}</Txt>)}
          {eqO > 0.001 && <g opacity={eqO}><path d={`M ${brX1} ${RL.y[0] - 7} L ${brX1 + 8} ${RL.y[0] - 7} L ${brX1 + 8} ${RL.y[1] - 7} L ${brX1} ${RL.y[1] - 7}`} fill="none" stroke={SEC} strokeWidth="2" /><Txt x={brX1 + 26} y={(RL.y[0] + RL.y[1]) / 2 + 2} s={24} w={900}>=</Txt></g>}
          {neO > 0.001 && <g opacity={neO}><path d={`M ${brX2} ${RL.y[0] - 7} L ${brX2 + 8} ${RL.y[0] - 7} L ${brX2 + 8} ${RL.y[2] - 7} L ${brX2} ${RL.y[2] - 7}`} fill="none" stroke={WARN} strokeWidth="2.4" /><Txt x={brX2 + 26} y={(RL.y[0] + RL.y[2]) / 2 + 3} s={26} w={900} fill={WARN}>≠</Txt></g>}
        </g>
      )}
      {!P && <Tag x={800} y={300} text="255.255.255.224" mono s={20} o={c224O} warn />}
      {P && <TopChip text="255.255.255.224" mono s={20} o={c224O} warn />}
      <Dock P={P} text="Ticket · mask .192" o={1 - laneBusy} />
      <Burst x={midX} y={P ? 42 : 156} s={A.since('nf')} reduced={R} r={18} up />
    </g>
  )
}

// ---------- 14 · and26 ----------
function And26({ A, P }) {
  const b = A.b, R = A.reduced, t = A.t
  const mx = P ? 306 : 480, my = P ? 104 : 116
  const TILE = P ? { w: 72, gap: 12, font: 24 } : undefined
  const TT = addrTilesGeo(P, { x: mx, y: my, tile: TILE })
  const ladO = b < 3 ? 1 : 1 - A.p('means', 0.4)
  const preK = b === 0 ? tp(A, 'twentysix', '/26 =') : 1
  const n92 = b === 0 ? win(A, 'ninetytwo', 'three', 0.3, 0.4) : 0
  const threeK = b === 0 ? A.p('three', 0.4) : 1
  const passO = b === 0 ? A.p('pass', 0.4) : 1
  const fourO = b === 0 ? A.p('fourth', 0.4) : 1
  // ladders
  const D = !P
  const L1 = D ? { x0: 150, y0: 280, pitch: 50, cell: 40, gap: 4 } : { x0: 118, y0: 250, pitch: 48 }
  const L2 = D ? { x0: 538, y0: 280, pitch: 50, cell: 40, gap: 4 } : { x0: 118, y0: 456, pitch: 48 }
  const g1 = andGeo(P, { rows: 3, width: 8, ...L1 }), g2 = andGeo(P, { rows: 3, width: 8, ...L2 })
  const e11 = b === 1 ? A.p('eleven', 0.6, 0, lin) : b > 1 ? 1 : 0
  const e70 = b === 1 ? A.p('seventy', 0.6, 0, lin) : b > 1 ? 1 : 0
  // b2: glows and sweeps
  const sw1 = A.since('zero'), sw2 = A.since('survives')
  const cur1 = b === 2 && Number.isFinite(sw1) && sw1 >= 0 && sw1 < 0.8 && !R ? clamp(sw1 / 0.8) * 8 : null
  const cur2 = b === 2 && Number.isFinite(sw2) && sw2 >= 0 && sw2 < 0.8 && !R ? clamp(sw2 / 0.8) * 8 : null
  const res1 = A.on('zero') || b > 2 ? '00000000' : ''
  const res2 = A.on('survives') || b > 2 ? '01000000' : ''
  const g1on = b === 2 && !A.on('s2')
  const a1 = {}, m1 = {}, a2 = {}, m2 = {}
  if (b === 2) {
    const eP = pulse(A.since('e2'), 0.9)
    for (let i = 0; i < 8; i++) a1[i] = { hi: eP * 0.6 }
    if (g1on) {
      a1[4] = { hi: A.p('c8', 0.3) }
      a1[6] = { hi: A.p('c1', 0.3) }; a1[7] = { hi: A.p('c1', 0.3) }
      for (let i = 2; i < 8; i++) m1[i] = { hi: A.p('right', 0.3) * (1 - A.p('zero', 0.4, 0.9)) }
    }
    const s2K = A.p('s2', 0.3)
    ;[1, 5, 6].forEach(i => { a2[i] = { hi: s2K } })
    m2[1] = { hi: A.p('lines', 0.3) }
  }
  if (b === 3) {
    const kk = A.p('keeps', 0.3) * (1 - A.p('means', 0.3))
    m1[0] = { hi: kk }; m1[1] = { hi: kk }; m2[0] = { hi: kk }; m2[1] = { hi: kk }
  }
  const colStr = b === 3 ? A.p('straight', 0.3) : 0
  const resOut = b === 1 ? A.p('f4', 0.3) : b === 2 ? 1 - A.p('different', 0.4) : 0
  const qO = b === 1 ? A.p('match', 0.3) : b === 2 ? 1 - A.p('different', 0.3) : 0
  const r0 = b === 2 ? A.p('zero', 0.3, 0.8) : b > 2 ? 1 : 0
  const r64 = b === 2 ? A.p('r70', 0.3) : b > 2 ? 1 : 0
  const diffO = b === 2 ? A.p('different', 0.4) : b === 3 ? (A.on('another') ? A.p('another', 0.4) : 1 - A.p('means', 0.3)) : 0
  const okS = A.since('instinct')
  const okO = b === 3 ? A.p('instinct', 0.3) * (1 - A.p('means', 0.3)) : 0
  const rowsOf = (lbl, addr, addrS, maskS, res, k) => [
    { label: lbl ? 'address' : '', value: k > 0 ? addr : '', p: k, state: addrS },
    { label: lbl ? 'mask' : '', value: k > 0 ? '11000000' : '', p: k, state: maskS },
    { label: lbl ? 'AND' : '', value: res },
  ]
  const lbl2 = P
  // titles
  const t1 = `FrontDesk .11${r0 > 0.5 ? ' · AND = 0' : ''}`
  const t2 = `new PC .70${r64 > 0.5 ? ' · AND = 64' : ''}`
  // pill
  const qPillO = b === 1 ? A.p('question', 0.3) : b === 2 ? 1 - A.p('e2', 0.3) : 0
  const snP = b === 1 ? pulse(A.since('sn'), 0.8) : 0
  // b3: the map
  const mapO = b === 3 ? A.p('means', 0.4, 0.2) : 0
  const anotherK = b === 3 ? A.p('another', 0.7, 0, easeInOut) : 0
  const dirO = b === 3 ? A.p('directly', 0.6) : 0
  const gwO = b === 3 ? A.p('gateway', 0.6) : 0
  const halfK = b === 3 && A.on('half')
  const dockHi = (b === 0 ? pulse(A.since('ticket'), 0.9) : 0) + (b === 3 ? pulse(A.since('half'), 0.9) : 0)
  // network chips: under the ladders (desktop y 440) / one line (phone 412) → the card side (desktop 740, 150 / 180; phone y 470 / 500)
  const chipFrom1 = P ? [270, 412] : [324, 440], chipFrom2 = P ? [270, 412] : [712, 440]
  const chipTo1 = P ? [270, 470] : [740, 148], chipTo2 = P ? [270, 500] : [740, 190]
  const fdPt = lanPoint(P, 'full', 'FrontDesk'), npPt = lanPoint(P, 'full', 'newPC'), swPt = lanPoint(P, 'full', 'SW1'), r1Pt = lanPoint(P, 'full', 'R1')
  return (
    <g data-obj="and26">
      {/* the mask at the top: four octet tiles */}
      <g opacity={b < 3 ? 1 : 1 - A.p('means', 0.4)}>
        {n92 > 0.001 && <Glow x0={TT.tiles[3].x - 6} y0={TT.top - 6} w={TT.T.w + 12} h={TT.T.h + 12} k={n92} />}
        <Txt x={TT.x0 - 12} y={my + (P ? 9 : 10)} s={P ? 24 : 28} w={800} mono anchor="end" o={preK > 0 ? 1 : 0}>{typ('/26 =', preK)}</Txt>
        <AddrTiles P={P} x={mx} y={my} octets={['255', '255', '255', '192']} tile={TILE} tags={[0, 1, 2].map(i => ({ i, text: '↓ same', o: passO }))} />
        {[0, 1, 2].map(k => <g key={k}><RingP x={TT.tiles[k].cx} y={my} r={P ? 26 : 30} p={b === 0 ? A.p('three', 0.8, k * 0.15, lin) : 1} /><Box x0={TT.tiles[k].x - 3} y0={TT.top - 3} w={TT.T.w + 6} h={TT.T.h + 6} c={PRI} sw={2.4} rx={10} o={threeK * (b === 0 ? 1 - A.p('pass', 0.4, 0.6) : 0)} /></g>)}
        <Box x0={TT.tiles[3].x - 3} y0={TT.top - 3} w={TT.T.w + 6} h={TT.T.h + 6} o={fourO} sw={3.2} rx={10} />
        {P
          ? <Txt x={516} y={190} s={19} w={800} anchor="end" fill={WARN} o={fourO}>interesting octet</Txt>
          : <Txt x={TT.x1 + 14} y={my + 7} s={19} w={800} anchor="start" fill={WARN} o={fourO}>interesting octet</Txt>}
      </g>
      {/* the question pill */}
      <Tag x={P ? 270 : 480} y={P ? 214 : 194} text="same network?" s={20} o={qPillO} glow={snP} />
      {/* ladders */}
      <g opacity={ladO}>
        <Txt x={D ? 324 : 24} y={D ? 262 : 236} s={19} w={800} anchor={D ? 'middle' : 'start'} o={e11 > 0 ? 1 : 0.35}>{e11 > 0 ? t1 : 'FrontDesk'}</Txt>
        <Txt x={D ? 712 : 24} y={D ? 262 : 440} s={19} w={800} anchor={D ? 'middle' : 'start'} o={e70 > 0 ? 1 : 0.35}>{e70 > 0 ? t2 : 'new PC'}</Txt>
        <AndLadder P={P} rows={rowsOf(true, '00001011', a1, m1, res1, e11)} {...L1} cursor={cur1} colHi={colStr > 0.001 ? { from: 0, to: 2, style: 'outline', o: colStr } : undefined} />
        <AndLadder P={P} rows={rowsOf(lbl2, '01000110', a2, m2, res2, e70)} {...L2} cursor={cur2} colHi={colStr > 0.001 ? { from: 0, to: 2, style: 'outline', o: colStr } : undefined} />
        {resOut > 0.001 && [g1, g2].map((G, j) => { const r = G[2][0]; return <Box key={j} x0={r.x0 - 6} y0={r.y0 - 5} w={r.x1 - r.x0 + 12} h={r.h + 10} o={resOut} c={PRI} sw={2.2} dash /> })}
        {qO > 0.001 && <Txt x={D ? 518 : 270} y={D ? 407 : 418} s={30} w={900} o={qO}>?</Txt>}
        {[g1, g2].map((G, j) => { const m = G[1][0], c0 = m.cells[0], c1 = m.cells[1]; const x = P ? 100 : (c0.x + c1.x + c1.w) / 2, y = P ? m.y0 + m.h / 2 : G[0][0].y0 - 44; return <g key={j}><OkMark x={x} y={y} o={okO} s={0.85} />{b === 3 && <Burst x={x} y={y} s={okS} reduced={R} r={16} />}</g> })}
      </g>
      {/* the network chips */}
      {diffO > 0.001 && (() => {
        const k = anotherK
        const late = b === 3 && A.on('another')
        if (P) {
          return (
            <g opacity={diffO}>
              {!late && <text x={270} y={412} fontSize={19} fontWeight={800} textAnchor="middle" fill={PRI} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">192.168.10.0 <tspan fill={WARN}>≠</tspan> 192.168.10.64</text>}
              {late && <Tag x={270} y={470 + 24 * (1 - k)} text="FrontDesk: .0" s={19} mono fixedW={mw('FrontDesk: .0', 19) + 28} />}
              {late && <Tag x={270} y={506 + 24 * (1 - k)} text="new PC: .64" s={19} mono fixedW={mw('FrontDesk: .0', 19) + 28} />}
            </g>
          )
        }
        const p1 = late ? [chipTo1[0], chipTo1[1] + 24 * (1 - k)] : chipFrom1
        const p2 = late ? [chipTo2[0], chipTo2[1] + 24 * (1 - k)] : chipFrom2
        return (
          <g opacity={diffO}>
            <Tag x={p1[0]} y={p1[1]} text={late ? 'FrontDesk: .0' : '192.168.10.0'} s={20} mono fixedW={mw('192.168.10.64', 20) + 28} />
            <Tag x={p2[0]} y={p2[1]} text={late ? 'new PC: .64' : '192.168.10.64'} s={20} mono fixedW={mw('192.168.10.64', 20) + 28} />
            {!late && <Txt x={518} y={449} s={28} w={900} fill={WARN}>≠</Txt>}
            {late && <Txt x={852} y={178} s={26} w={900} fill={WARN}>≠</Txt>}
          </g>
        )
      })()}
      {/* b3: the map */}
      {mapO > 0.001 && (
        <g opacity={mapO}>
          <LanMap P={P} t={t} reduced={R} layout="full" nodes={{ R1: { q: gwO }, FrontDesk: { hi: anotherK * 0.5 }, newPC: { hi: 0.3 } }} />
          <Tag x={P ? 24 : 40} y={P ? 424 : 498} anchor="start" text="other network?" s={19} o={anotherK} warn />
          <PathD pts={[npPt, swPt, fdPt]} p={A.p('directly', 1.0, 0, lin)} o={dirO} c={SEC} />
          {dirO > 0.001 && (() => { const m = along([npPt, swPt, fdPt], 0.74); return <XBadge x={m[0]} y={m[1]} s={0.75} o={A.p('directly', 0.3, 0.9)} tone="neutral" /> })()}
          <PathD pts={[npPt, swPt, r1Pt]} p={A.p('gateway', 1.0, 0, lin)} o={gwO} c={WARN} />
        </g>
      )}
      <Dock P={P} text={halfK ? 'Ticket · mask .192 · ½' : 'Ticket · mask .192'} hi={dockHi} />
    </g>
  )
}

// ====================================================================================================================
// 15 · reserved (reserved-ends)
// ====================================================================================================================
function Reserved({ A, P }) {
  const b = A.b, R = A.reduced, t = A.t
  const at = P ? { x0: 40, x1: 500, y: 520 } : { x0: 80, x1: 880, y: 400 }
  const thick = P ? 38 : 44
  const G = blockGeo({ P, at, thick })
  const fs = P ? 19 : 20
  const wholeK = b === 0 ? A.p('subnet', 0.9, 0, easeInOut) : 1
  const bandTagP = b === 0 ? tp(A, 'clinics', '192.168.10.0/24', 0, 6) : 1
  const asideO = b === 0 ? A.p('aside', 0.4) : 1
  const zeroP = b === 0 ? pulse(A.since('zero'), 0.9) : 0
  const p24 = b === 0 ? pulse(A.since('twentyfour'), 0.9) : 0
  // end glows / pulses
  const endL = (b === 1 ? win(A, 'first', 'hb0', 0.3, 0.5, 0, 0.6) + pulse(A.since('clinic'), 0.9) : 0) + (b === 3 ? pulse(A.since('plus'), 1) : 0)
  const endR = (b === 2 ? win(A, 'last', 'broadcast', 0.3, 0.5, 0, 0.6) + pulse(A.since('fiftyfive'), 0.9) : 0) + (b === 3 ? pulse(A.since('minus'), 1) : 0)
  // host bits
  const hbBits = b < 1 ? null : b === 1 ? (A.on('hb0') ? '00000000' : null) : b === 2 && !A.on('broadcast') ? '00000000' : '11111111'
  const hbP = b === 1 ? A.p('hb0', 0.6, 0, lin) : 1
  const flipK = b === 2 ? A.p('broadcast', 0.5) : 1
  const hbState = {}
  if (b === 2) for (let i = 0; i < 8; i++) hbState[i] = { flip: R ? 1 : clamp(flipK * 1.6 - i * 0.08) }
  const HB = P ? { x: 118, y: 330, cell: 44, cellH: 40 } : { x: 500, y: 140, cell: 44, cellH: 34 }
  const hg = bitGeo(P, { n: 8, mode: 'row8', ...HB })
  // tags
  const netTxt = A.on('name') ? 'network .0 · names the subnet' : 'network .0'
  const netP = b === 1 ? (A.on('name') ? 1 : tp(A, 'network', 'network .0')) : b > 1 ? 1 : 0
  const nameP = b === 1 ? tp(A, 'name', ' · names the subnet') : 1
  const netShown = A.on('name') ? 'network .0' + typ(' · names the subnet', nameP) : typ('network .0', netP)
  void netTxt
  const bcP = b === 2 ? tp(A, 'broadcast', 'broadcast .255') : b > 2 ? 1 : 0
  const usableP = b === 3 ? A.p('between', 2.6, 0, lin) : b > 3 ? 1 : 0
  const usableTxt = P ? 'usable .1–.254 · 254' : 'usable .1–.254'
  // chips
  const C1 = P ? [270, 42] : [680, 228], C2 = P ? [270, 42] : [680, 270]
  const promO = b === 0 ? A.p('promised', 0.4) * (P ? 1 - A.p('mask', 0.3) : 1) : b === 1 && !P ? 1 - A.p('routing', 0.3) : 0
  const promGlow = b === 0 ? A.p('promised', 0.4, 0.3) * (1 - A.p('subnet', 0.4, 1)) : 0
  const sumO = b === 0 ? A.p('mask', 0.4) : b === 1 ? 1 - A.p('routing', 0.3) : 0
  const cO = b === 1 ? A.p('routing', 0.4) : b === 2 ? 1 : b === 3 ? 1 - A.p('fiftysix', 0.3) : 0
  const cP = b === 1 ? tp(A, 'routing', 'C 192.168.10.0/24', 0.2) : 1
  const c56O = b === 3 ? A.p('fiftysix', 0.4) * (P ? 1 - A.p('on', 0.3) : 1) : b === 4 && !P ? 1 - A.p('meet', 0.3) : 0
  const c56Txt = '256 − 2 = 254' + (A.on('formula') ? ` = 2${sup(8)} − 2 ✓` : '')
  const inUseO = b === 3 ? A.p('on', 0.4) : b === 4 && P ? 1 - A.p('meet', 0.3) : b === 4 ? 1 : 0
  // b4
  const lbP = b === 4 ? tp(A, 'meet', '255.255.255.255', 0, 3.2) : 0
  const lbO = b === 4 ? A.p('meet', 0.3) : 0
  const allTxt = '255.255.255.255' + (A.on('all') ? ' · 32 ones' : '')
  const limO = b === 4 ? A.p('limited', 0.4) : 0
  const hullO = b === 4 ? A.p('plugged', 0.4) : 0
  const hullP = b === 4 ? A.p('plugged', 1, 0, easeInOut) : 0
  const lapO = b === 4 ? A.p('knows', 0.5) : 0
  const dhcpO = b === 4 ? A.p('laptop', 0.4) : 0
  // ghost PCs
  const gh1S = A.since('device'), gh2S = A.since('either')
  const gh1 = b === 1 && A.on('device') ? clamp(gh1S / 0.8) : 0
  const gh2 = b === 2 && A.on('either') ? clamp(gh2S / 0.6) : 0
  const ghO1 = b === 1 ? A.p('device', 0.3) : b === 2 ? 1 - A.p('last', 0.4) : 0
  // mini map
  const nodes = {
    R1: { addr: '.1' }, FrontDesk: { addr: '.11', addrHi: b === 3 ? A.p('frontdesk', 0.3) : 0 }, ExamRoom: { addr: '.12', addrHi: b === 3 ? A.p('on', 0.3) : 0 }, Records: { addr: '.10', addrHi: b === 3 ? A.p('on', 0.3) : 0 },
  }
  if (b === 4) nodes.laptop = { o: lapO, badge: dhcpO > 0.5 && !P ? 'DHCP: anyone?' : 'subnet?', badgeO: lapO }
  // (the copies' arrival glows are merged in after the pings are built, below)
  // a packet fades as it reaches SW1 and its copies fade in as they leave it, so no chip sits on SW1's name
  const into = q => 1 - clamp((q - 0.8) / 0.2)
  const outOf = q => clamp((q - 0.35) / 0.15) * (1 - clamp((q - 0.85) / 0.15))
  const got = []
  const pings = []
  if (b === 2 && A.on('send')) {
    const k = A.p('send', 0.8, 0, easeInOut)
    const fade = 1 - A.p('either', 0.4)
    if (!A.on('copy')) pings.push({ path: ['FrontDesk', 'SW1'], p: k, ok: null, label: '.255', o: into(k) })
    else ['ExamRoom', 'Records', 'R1'].forEach(d => { const q = A.p('copy', 0.9, 0, easeInOut); pings.push({ path: ['SW1', d], p: q, ok: null, label: ' ', o: fade * outOf(q) }); got.push([d, clamp((q - 0.85) / 0.15) * fade]) })
  }
  if (b === 4 && A.on('pass4')) {
    const fade = 1 - A.p('knows', 0.4)
    if (A.since('pass4') < 0.8) { const q = A.p('pass4', 0.8, 0, easeInOut); pings.push({ path: ['FrontDesk', 'SW1'], p: q, ok: null, label: 'all ones', o: into(q) }) }
    else {
      const q = A.p('pass4', 0.8, 0.8, easeInOut)
      ;['ExamRoom', 'Records'].forEach(d => { pings.push({ path: ['SW1', d], p: q, ok: null, label: ' ', o: fade * outOf(q) }); got.push([d, clamp((q - 0.85) / 0.15) * fade]) })
      pings.push({ path: ['SW1', 'R1'], p: q, stopAt: 0.75, ok: 'neutral', label: ' ', o: fade * clamp((q - 0.35) / 0.15) })
    }
  }
  if (b === 4 && A.on('laptop')) {
    const fade = 1 - A.p('laptop', 0.4, 3)
    // the laptop sits beside SW1's name, so its broadcast is drawn from SW1 on (the copies fan out inside the hull)
    const q = A.p('laptop', 0.8, 0.4, easeInOut)
    ;['FrontDesk', 'ExamRoom', 'Records'].forEach(d => { pings.push({ path: ['SW1', d], p: q, ok: null, label: ' ', o: fade * outOf(q) }); got.push([d, clamp((q - 0.85) / 0.15) * fade]) })
  }
  got.forEach(([d, k]) => { nodes[d] = { ...(nodes[d] || {}), hi: Math.max(nodes[d]?.hi || 0, 0.6 * k) } })
  const routersO = b === 4 ? A.p('pass4', 0.4, 1.6) * (1 - (P ? A.p('knows', 0.3) : 0)) : 0
  const r1Glow = b === 3 ? A.p('r1', 0.3) : 0
  const L = lanGeo(P, 'mini')
  // the ends: strong neutral outlines at 0 and 255
  const endW = P ? 12 : 14
  const xL = G.x0, xR = G.x1
  const ghostXY = (k, side) => (P ? (side ? [mix(400, 470, k), 448] : [mix(140, 70, k), 448]) : (side ? [mix(760, 846, k), 316] : [mix(200, 112, k), 316]))
  const lblY = G.y + (P ? 30 : 32)
  const pmO = b === 3 ? A.p('plus', 0.3) : b > 3 ? 1 : 0
  const mnO = b === 3 ? A.p('minus', 0.3) : b > 3 ? 1 : 0
  const laneBusy = P ? Math.max(promO, sumO, cO, c56O, inUseO, lbO, dhcpO * (b === 4 ? 1 : 0)) : 0
  return (
    <g data-obj="reserved">
      <LanMap P={P} t={t} reduced={R} layout="mini" nodes={nodes} pings={pings} hull={hullO > 0.001 ? { o: hullO, p: hullP } : undefined} />
      {r1Glow > 0.001 && <Glow x0={L.r1Lbl[0] - 6} y0={L.r1Lbl[1] - 20} w={P ? 70 : 72} h={28} k={r1Glow} />}
      {routersO > 0.001 && (P
        ? <Tag x={290} y={118} anchor="start" text="routers stop it" s={19} o={routersO} />
        : <Tag x={262} y={66} anchor="start" text="routers don’t pass it on" s={19} o={routersO} />)}
      {P && dhcpO > 0.001 && b === 4 && <TopChip text="DHCP: anyone?" o={dhcpO} />}
      {/* host bits */}
      <Txt x={P ? 24 : 500} y={P ? 318 : 124} s={19} w={700} anchor="start" fill={SEC}>host bits</Txt>
      <BitCells P={P} geo={hg} bits={hbBits} typeP={hbP} state={hbState} />
      {/* the band line */}
      <NumberLine P={P} at={at} thick={thick} block={256} labels="none" band={[0, 256]} bandO={wholeK >= 0.999 ? 1 : 0}
        bandTag={{ text: '192.168.10.0/24', p: bandTagP, o: wholeK > 0.9 ? 1 : 0 }}
        netTag={b >= 1 && netP > 0 ? { text: netShown, p: 1 } : undefined} bcTag={bcP > 0 ? { text: 'broadcast .255', p: bcP } : undefined}
        usable={usableP > 0 ? { from: 1, to: 255, text: usableTxt, p: usableP } : undefined} />
      {wholeK > 0.001 && wholeK < 0.999 && <rect x={G.x0} y={G.top} width={G.span * wholeK} height={thick} rx="5" fill={NET} stroke={PRI} strokeWidth="2.2" />}
      {/* .0 / /24 pulses in the band tag */}
      {(() => { const s = fs, full = '192.168.10.0/24', cx = (G.x0 + G.x1) / 2, cy = G.top + thick / 2 + 7; const a = subX(full, '.0', cx, s), c = subX(full, '/24', cx, s); return <g><Glow x0={a[0] - 3} y0={cy - s} w={a[1] - a[0] + 6} h={s + 8} k={zeroP} /><Glow x0={c[0] - 3} y0={cy - s} w={c[1] - c[0] + 6} h={s + 8} k={p24} /></g> })()}
      {/* end boxes */}
      <Glow x0={xL - 6} y0={G.top - 6} w={endW + 12} h={thick + 12} k={endL} />
      <Glow x0={xR - endW - 6} y0={G.top - 6} w={endW + 12} h={thick + 12} k={endR} />
      <Box x0={xL} y0={G.top} w={endW} h={thick} o={asideO} c={PRI} sw={3.2} rx={4} />
      <Box x0={xR - endW} y0={G.top} w={endW} h={thick} o={asideO} c={PRI} sw={3.2} rx={4} />
      <Txt x={xL + endW / 2} y={lblY} s={fs} w={700} mono o={wholeK}>0</Txt>
      <Txt x={xR - endW / 2} y={lblY} s={fs} w={700} mono o={wholeK}>255</Txt>
      {/* +1 / −1 */}
      <Txt x={xL + endW + 14} y={lblY} s={19} w={800} anchor="start" o={pmO}>+1 → .1</Txt>
      <Txt x={xR - endW - 30} y={lblY} s={19} w={800} anchor="end" o={mnO}>.254 ← −1</Txt>
      {/* ghost PCs refused at the ends */}
      {ghO1 > 0.001 && (() => { const [x, y] = ghostXY(gh1, 0); return <g opacity={ghO1}><Dev type="pc" x={x} y={y} s={0.8} ghost={1} /><XBadge x={x + 28} y={y - 26} s={0.7} o={A.p('device', 0.3, 0.8)} tone="neutral" /></g> })()}
      {b === 2 && A.on('either') && (() => { const [x, y] = ghostXY(gh2, 1); return <g opacity={A.p('either', 0.3)}><Dev type="pc" x={x} y={y} s={0.8} ghost={1} /><XBadge x={x + 28} y={y - 26} s={0.7} o={A.p('either', 0.3, 0.6)} tone="neutral" /></g> })()}
      {/* chips */}
      {!P && <Tag x={C1[0]} y={C1[1]} text={`2${sup('h')} − 2`} s={22} o={promO} glow={promGlow} />}
      {P && <TopChip text={`2${sup('h')} − 2`} s={20} o={promO} glow={promGlow} />}
      <Tag x={P ? 270 : C2[0]} y={P ? 42 : C2[1]} text="subnet = address + mask" s={P ? 19 : 20} o={sumO} />
      <Tag x={P ? 270 : C1[0]} y={P ? 42 : C1[1]} text="C 192.168.10.0/24" mono s={P ? 19 : 20} o={cO} p={cP} fixedW={mw('C 192.168.10.0/24', P ? 19 : 20) + 28} />
      <Tag x={P ? 270 : C1[0]} y={P ? 42 : C1[1]} text={c56Txt} s={P ? 19 : 20} o={c56O} />
      {!P && <Txt x={80} y={508} s={19} w={700} anchor="start" fill={SEC} o={inUseO}>in use: .1–.12</Txt>}
      {P && <TopChip text="in use: .1–.12" o={inUseO * (b === 3 ? 1 : 0)} />}
      {/* b4: the limited broadcast */}
      <Tag x={P ? 270 : C1[0]} y={P ? 42 : C1[1]} text={allTxt} mono s={P ? 19 : 20} o={lbO * (P ? 1 - dhcpO : 1)} p={A.on('all') ? 1 : lbP * (15 / allTxt.length)} fixedW={mw(allTxt, P ? 19 : 20) + 28} />
      <Tag x={P ? 270 : C2[0]} y={P ? 300 : C2[1]} text="limited broadcast" s={P ? 19 : 20} o={limO} warn />
      <Dock P={P} text="Ticket · mask .192 · ½" o={1 - laneBusy} />
    </g>
  )
}

// ====================================================================================================================
// 16 · block (block-size) and 17 · big-block (block-third): shared pieces
// ====================================================================================================================
// question pills: desktop a column end-anchored at x 920 (y 150 / 186 / 222); phone one row at y 150
function QPills({ P, items }) {
  if (P) {
    const ws = items.map(it => tw(it.text, 19) + 28)
    const gap = 12, tot = ws.reduce((a, w) => a + w, 0) + gap * (ws.length - 1)
    const xs = ws.map((w, i) => 270 - tot / 2 + ws.slice(0, i).reduce((a, v) => a + v + gap, 0))
    return <g>{items.map((it, i) => <Tag key={i} x={xs[i]} y={150} anchor="start" text={it.text} s={19} o={it.o} fixedW={ws[i]} />)}</g>
  }
  return <g>{items.map((it, i) => <Tag key={i} x={920} y={150 + i * 36} anchor="end" text={it.text} s={19} o={it.o} fixedW={tw('broadcast?', 19) + 28} />)}</g>
}
// a typed address with the prefix pill: the pill pops centred, then slides right as the address types in front of it
function AddrHead({ P, addr, pre, preO, addrP, slide }) {
  const s = P ? (addr.length > 13 ? 26 : 28) : 30
  const y = P ? 100 : 96
  const cx = P ? 270 : 480
  const gap = 16
  const W = mw(addr, s) + gap + mw(pre, s)
  const x0 = cx - W / 2
  const preX = x0 + mw(addr, s) + gap + mw(pre, s) / 2
  const px = mix(cx, preX, slide)
  return (
    <g data-obj="address">
      {addrP > 0.001 && <Txt x={x0 + mw(addr, s)} y={y + s * 0.36} s={s} w={800} mono anchor="end">{typ(addr, addrP)}</Txt>}
      {preO > 0.001 && <g opacity={preO}><rect x={px - mw(pre, s) / 2 - 10} y={y - s / 2 - 6} width={mw(pre, s) + 20} height={s + 12} rx={(s + 12) / 2} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={px} y={y + s * 0.36} s={s} w={800} mono>{pre}</Txt></g>}
    </g>
  )
}
// a working line: desktop start-anchored at x 80 (lines y 150 / 186 / 222), phone centred (y 200 / 236 / 272)
function WLine({ P, i, text, p = 1, o = 1, amber, glowSub, glowK = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const s = 22
  const x = P ? 270 : 80, an = P ? 'middle' : 'start'
  const y = P ? 200 + i * 36 : 150 + i * 36
  const shown = typ(text, p)
  const amb = amber && text.indexOf(amber) >= 0 && shown.length >= text.indexOf(amber) + amber.length ? subX(text, amber, x, s, an) : null
  const gl = glowSub && text.indexOf(glowSub) >= 0 ? subX(text, glowSub, x, s, an) : null
  return (
    <g opacity={o}>
      {gl && <Glow x0={gl[0] - 4} y0={y - s} w={gl[1] - gl[0] + 8} h={s + 8} k={glowK} />}
      {amb && <Box x0={amb[0] + 1} y0={y - s - 1} w={amb[1] - amb[0] + 3} h={s + 10} sw={2.8} />}
      <text x={P ? 270 - mw(text, s) / 2 : x} y={y} fontSize={s} fontWeight={800} textAnchor="start" fill={PRI} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{shown.split('✓').map((t, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{t}</tspan>)}</text>
    </g>
  )
}

function BlockSize({ A, P }) {
  const b = A.b, R = A.reduced
  const at = P ? { x0: 44, x1: 496, y: 520 } : { x0: 80, x1: 880, y: 400 }
  const G = blockGeo({ P, at })
  const glowLine = b === 0 ? pulse(A.since('trick'), 1.2) : 0
  // question pills (fade on b4 «why»)
  const qOut = b === 4 ? 1 - A.p('why', 0.4) : b > 4 ? 0 : 1
  const nq = b === 0 ? A.p('nq', 0.3) : 1, bq = b === 0 ? A.p('bq', 0.3) : 1, uq = b === 0 ? A.p('uq', 0.3) : 1
  const nOk = A.on('n2') || b > 2, bOk = A.on('b2') || b > 2, uOk = A.on('u3') || b > 3
  // the address
  const preO = A.p('p27', 0.3)
  const sp27 = A.since('p27')
  const addrP = b === 0 ? (A.on('seventyseven') ? 1 : Number.isFinite(sp27) && sp27 > 0.6 ? clamp((sp27 - 0.6) / 3.4) * 0.85 : 0) : 1
  const slide = b === 0 ? A.p('p27', 0.5, 0.3, easeInOut) : 1
  // working lines
  const L1full = 'mask: /27 = 255.255.255.224'
  const l1p = b === 0 ? (A.on('twentyfour') ? 1 : A.on('o3') ? 24 / 27 * A.p('o3', 0.6) + (12 / 27) * (1 - A.p('o3', 0.6)) : A.on('m27') ? mix(5 / 27, 12 / 27, A.p('m27', 0.4)) : A.on('mask') ? 5 / 27 : 0) : 1
  const intO = b === 0 ? A.p('twentyfour', 0.4) : b === 1 && P ? 1 - A.p('subtract', 0.3) : b >= 1 && !P ? 1 : 0
  const l2 = '256 − 224' + (A.on('thirtytwo') || b > 1 ? ' = 32' : '') + (A.on('block') || b > 1 ? ' → block size' : '')
  const l2p = b === 1 ? (A.on('subtract') ? 1 : 0) : b > 1 ? 1 : 0
  const l3 = 'h = 5:' + (A.on('fifth') || b > 3 ? ` 2${sup(5)} − 2 = 30 ✓` : '')
  const l3p = b === 3 ? (A.on('formula') ? 1 : 0) : b > 3 ? 1 : 0
  const linesO = b < 4 ? 1 : b === 4 ? 1 - A.p('why', 0.4) : 0
  // the line: ticks
  const ticks = {}
  const tk = (v, key, d = 0) => { ticks[v] = b < 1 ? 0 : b === 1 ? A.p(key, 0.3, d) : 1 }
  tk(0, 't0'); tk(32, 't32'); tk(64, 't64'); tk(96, 't96')
  ;[128, 160, 192, 224, 256].forEach((v, i) => tk(v, 'up', i * 0.16))
  const octO = b === 1 ? A.p('fourth', 0.4) : b > 1 ? 1 : 0
  const eachS = A.since('each')
  // marker, band, tags
  const m77 = b === 2 ? A.p('holds', 0.5, 0, backOut) : b > 2 ? 1 : 0
  const bandO = b === 2 ? A.p('past', 0.4) : b > 2 ? 1 : 0
  const netO = b === 2 ? tp(A, 'n2', 'network .64') : b > 2 ? 1 : 0
  const bcO = b === 2 ? tp(A, 'b2', 'broadcast .95') : b > 2 ? 1 : 0
  const ringR = b === 2 ? A.p('ninetyfive', 0.8, 0, lin) : 0
  const ringO = b === 2 ? A.p('ninetyfive', 0.3) : b === 3 ? 1 - A.p('u3', 0.4) : 0
  const useP = b === 3 ? A.p('u3', 1.2, 0, lin) : b > 3 ? 1 : 0
  const useTxt = P ? 'usable .65–.94' + (A.on('thirty') || b > 3 ? ' · 30' : '') : '.65–.94' + (A.on('thirty') || b > 3 ? ' · 30' : '')
  // b4 the AND ladder
  const andO = b === 4 ? A.p('why', 0.4, 0.3) : b === 5 ? 1 - A.p('rule', 0.4) : 0
  const m224 = b === 4 ? A.p('m224', 0.6, 0, lin) : b > 4 ? 1 : 0
  const a77 = b === 4 ? A.p('a77', 0.6, 0, lin) : b > 4 ? 1 : 0
  const lastK = b === 4 ? win(A, 'last', 'steps', 0.3, 0.4) : 0
  const b32 = b === 4 ? A.p('b32', 0.4) * (1 - A.p('and', 0.4)) : 0
  const plusK = b === 4 ? win(A, 'plus', 'survives', 0.3, 0.4, 0, 0.6) : 0
  const sv = A.since('survives')
  const cursor = b === 4 && Number.isFinite(sv) && sv >= 0 && sv < 0.8 && !R ? clamp(sv / 0.8) * 8 : null
  const resV = A.on('survives') || b > 4 ? '01000000' : ''
  const chkO = b === 4 ? A.p('chk', 0.3) : b > 4 ? 1 : 0
  const andLbl = b === 4 ? win(A, 'and', 'a77', 0.3, 0.4, 0, 0.4) : 0
  const mState = {}, aState = {}
  ;[0, 1, 2].forEach(i => { mState[i] = { hi: lastK } })
  ;[1, 4, 5, 7].forEach(i => { aState[i] = { hi: plusK } })
  const AL = P ? { x0: 118, y0: 222, pitch: 48 } : { x0: 330, y0: 128, pitch: 42 }
  const ag = andGeo(P, { rows: 3, width: 8, ...AL })
  // hop marker (b4 «steps», b5 «count»)
  const hopP = b === 4 ? A.p('steps', 1.4, 0, lin) : b === 5 ? A.p('count', 1.0, 0, lin) : 0
  const hopO = (b === 4 ? A.p('steps', 0.2) * (1 - A.p('and', 0.4, 0.3)) : 0) + (b === 5 ? A.p('count', 0.2) : 0)
  const band64 = (b === 4 ? pulse(A.since('chk'), 1) : 0) + (b === 5 ? pulse(A.since('count'), 1.6) * 0.8 : 0)
  // b5 the rule card
  const ruleP = b === 5 ? tp(A, 'rule', 'block size = 256 − interesting octet', 0, 30) : 0
  const l5O = b === 5 ? A.p('l5', 0.4) : 0
  const magO = b === 5 ? A.p('magic', 0.4) : 0
  return (
    <g data-obj="block size">
      {glowLine > 0.001 && <rect x={G.x0 - 10} y={G.y - 30} width={G.span + 20} height={44} rx="12" fill={WARN} opacity={0.22 * glowLine} />}
      <AddrHead P={P} addr="192.168.10.77" pre="/27" preO={preO} addrP={addrP} slide={slide} />
      <g opacity={qOut}>
        <QPills P={P} items={[{ text: nOk ? 'network ✓' : 'network?', o: nq }, { text: bOk ? 'broadcast ✓' : 'broadcast?', o: bq }, { text: uOk ? 'usable ✓' : 'usable?', o: uq }]} />
      </g>
      <g opacity={linesO}>
        <WLine P={P} i={0} text={L1full} p={l1p} amber={A.on('twentyfour') || b > 0 ? '.224' : null} />
        {!P && <Tag x={460} y={150 - 7} anchor="start" text="interesting octet" s={19} o={intO} warn />}
        {P && <Tag x={270} y={236 - 7} text="interesting octet" s={19} o={intO} warn />}
        <WLine P={P} i={1} text={l2} p={l2p} o={P && b === 1 ? A.p('subtract', 0.3, 0.3) : 1} />
        <WLine P={P} i={2} text={l3} p={l3p} />
      </g>
      {/* the AND ladder (b4) */}
      {andO > 0.001 && (
        <g opacity={andO}>
          <Glow x0={P ? 18 : 268} y0={ag[2][0].y0 + 2} w={P ? 70 : 52} h={30} k={andLbl} />
          <AndLadder P={P} rows={[{ label: P ? '77' : 'address 77', value: a77 > 0 ? '01001101' : '', p: a77, state: aState }, { label: P ? '224' : 'mask 224', value: m224 > 0 ? '11100000' : '', p: m224, state: mState }, { label: 'AND', value: resV }]} {...AL} cursor={cursor}
            colHi={b32 > 0.001 ? { from: 2, to: 3, style: 'outline', o: b32 } : undefined} />
          {chkO > 0.001 && <Txt x={P ? 270 : ag[2][0].x1 + 24} y={P ? 402 : ag[2][0].y0 + ag[2][0].h / 2 + 9} s={P ? 22 : 24} w={800} mono anchor={P ? 'middle' : 'start'} o={chkO}>= 64 <tspan fill={OK}>✓</tspan></Txt>}
        </g>
      )}
      {/* the rule card (b5) */}
      {b === 5 && ruleP > 0.001 && (P
        ? <g>
          <Txt x={270} y={200} s={24} w={800}>{typ('block size =', ruleP * 2)}</Txt>
          <Txt x={270} y={232} s={24} w={800}>{typ('256 − interesting octet', ruleP * 2 - 1)}</Txt>
          <Txt x={270} y={266} s={20} w={700} o={l5O}>= the value of its last 1 bit</Txt>
          <Txt x={270} y={300} s={20} w={700} fill={SEC} o={magO}>(the magic number)</Txt>
        </g>
        : <g>
          <rect x={216} y={130} width={528} height={118} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" opacity={A.p('rule', 0.3)} />
          <Txt x={480} y={166} s={24} w={800}>{typ('block size = 256 − interesting octet', ruleP)}</Txt>
          <Txt x={480} y={200} s={20} w={700} o={l5O}>= the value of its last 1 bit</Txt>
          <Txt x={480} y={232} s={20} w={700} fill={SEC} o={magO}>(the magic number)</Txt>
        </g>)}
      {/* the line */}
      {(() => {
        const bandA = G.xOf(64), bandB = G.xOf(96)
        return <g>{band64 > 0.001 && <Glow x0={bandA - 8} y0={G.y - 50} w={20} h={58} k={band64} />}{ringO > 0.001 && <g opacity={ringO}><circle cx={bandB} cy={G.y - 20} r={mix(14, 26, ringR)} fill="none" stroke={PRI} strokeWidth="2.6" /></g>}</g>
      })()}
      <NumberLine P={P} at={at} block={32} ticks={ticks} labels="all" band={bandO > 0.001 ? [64, 96] : undefined} bandO={bandO}
        octetLabel="4th octet" octetLabelO={octO}
        marker={m77 > 0.001 ? { v: 77, label: '77', drop: m77 } : undefined}
        netTag={netO > 0 ? { text: 'network .64', p: netO, o: P ? 1 : 0 } : undefined} bcTag={bcO > 0 ? { text: 'broadcast .95', p: bcO } : undefined}
        usable={useP > 0 ? { from: 65, to: 95, text: useTxt, p: useP } : undefined}
        hop={hopO > 0.001 ? { stops: [0, 32, 64], p: hopP, o: clamp(hopO) } : undefined} />
      {/* the bcTag's leader is drawn over the netTag by BlockLine; redraw the netTag (haloed) on top */}
      {!P && netO > 0 && <Lt x={G.xOf(64)} y={G.y + 64} s={20} w={800} anchor="start">{typ('network .64', netO)}</Lt>}
      {/* «each»: the eight blocks flash in turn */}
      {b === 1 && Number.isFinite(eachS) && eachS >= 0 && eachS < 1.4 && [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
        const k = pulse(eachS - i * 0.1, 0.5)
        return k > 0.001 ? <rect key={i} x={G.xOf(i * 32) + 2} y={G.y - 30} width={G.xOf(32) - G.xOf(0) - 4} height={28} rx="4" fill={NET} stroke={PRI} strokeWidth="1.6" opacity={0.8 * k} /> : null
      })}
      <Dock P={P} text="Ticket · mask .192 · ½" o={1} />
    </g>
  )
}

function BlockThird({ A, P }) {
  const b = A.b, R = A.reduced
  const atD = { x0: 80, x1: 880, y: 400 }
  const atN = P ? { x0: 40, x1: 440, y: 520 } : atD
  const atO = P ? { x0: 44, x1: 496, y: 520 } : atD
  const newO = b === 0 ? A.p('bigger', 0.4, 0.3) : 1
  const oldO = b === 0 ? 1 - A.p('bigger', 0.4) : 0
  const G = blockGeo({ P, at: atN, window: P ? [0, 64] : undefined })
  // address
  const preO = A.p('p20', 0.3)
  const addrFull = '172.16.45.200'
  const sp20 = A.since('p20')
  const addrP = b === 0 ? (A.on('hundred') ? 1 : Number.isFinite(sp20) && sp20 > 0.7 ? clamp((sp20 - 0.7) / 3.3) * 0.85 : 0) : 1
  const slide = b === 0 ? A.p('p20', 0.5, 0.3, easeInOut) : 1
  // working lines
  const L1 = 'mask: 255.255.240.0'
  const l1p = b === 0 ? tp(A, 'mask', L1, 0, 9) : 1
  const ambO = A.on('f240') || b > 0
  const intFrame = b === 0 ? A.p('interesting', 0.3) : b === 1 && P ? 1 - A.p('block', 0.3) : b >= 1 && !P ? 1 : 0
  const thirdP = b === 0 ? tp(A, 'third', 'interesting octet: the 3rd') : 1
  const octO = b === 0 ? A.p('third', 0.4) : 1
  const l2 = '256 − 240' + (A.on('sixteen') || b > 1 ? ' = 16' : '')
  const l2p = b === 1 ? (A.on('block') ? 1 : 0) : b > 1 ? 1 : 0
  const l3 = 'h = 12' + (A.on('twelfth') || b > 3 ? `: 2${sup(12)} = 4,096` : '') + (A.on('ninetyfour') || b > 3 ? ' − 2 = 4,094' : '')
  const l3p = b === 3 ? (A.on('twelve') ? 1 : 0) : b > 3 ? 1 : 0
  // ticks
  const tSweep = b === 1 ? A.p('counted', 0.9, 0, lin) : b > 1 ? 1 : 0
  const tGlow = v => (b === 1 ? pulse(A.since({ 0: 't0', 16: 't16', 32: 't32', 48: 't48' }[v]), 0.9) : 0)
  const m45 = b === 1 ? A.p('fortyfive', 0.5, 0, backOut) : b > 1 ? 1 : 0
  const bandO = b === 1 ? A.p('starts', 0.4) : b > 1 ? 1 : 0
  // b2
  const netFrame = b === 2 ? A.p('network', 0.3) : b > 2 ? 1 : 0
  const netP = b === 2 ? tp(A, 'n32', '172.16.32.0', 0, 8) : b > 2 ? 1 : 0
  const evK = b === 2 ? win(A, 'everything', 'zeros', 0.3, 0.4) : 0
  const zK = b === 2 ? win(A, 'zeros', 'broadcast', 0.3, 0.4) : 0
  const ghO = b === 2 ? A.p('broadcast', 0.4) * (1 - A.p('fiftyfive', 0.4, 0.5)) : 0
  const endRing = b === 2 ? A.p('fortyseven', 0.8, 0, lin) : 0
  const endO = b === 2 ? A.p('fortyseven', 0.3) : b === 3 ? 1 - A.p('usable', 0.4) : 0
  const bcFrame = b === 2 ? A.p('bc2', 0.3) : b > 2 ? 1 : 0
  const bcP = b === 2 ? tp(A, 'fiftyfive', '172.16.47.255', 0, 8) : b > 2 ? 1 : 0
  // b3
  const useP = b === 3 ? (A.on('fiftyfour') ? mix(0.5, 1, A.p('fiftyfour', 0.6)) : A.p('usable', 0.6) * 0.5) : 0
  const useO = b === 3 ? 1 : b === 4 ? 1 - A.p('trap', 0.3) : b > 4 ? 0 : 0
  const useTxt = P ? '.32.1 – ' + (A.on('fiftyfour') || b > 3 ? '.47.254' : '') + (A.on('ninetyfour') || b > 3 ? ' · 4,094' : '') : '172.16.32.1 – 172.16.47.254'
  // b4
  const trapO = b === 4 ? A.p('trap', 0.4) : b > 4 ? 1 : 0
  const lookK = b === 4 ? A.p('look', 0.8, 0, easeInOut) : b > 4 ? 1 : 0
  const c1p = b === 4 ? tp(A, 'thirtytwo', '172.16.32.255', 0, 8) : b > 4 ? 1 : 0
  const c2p = b === 4 ? tp(A, 'thirtythree', '172.16.33.0', 0, 8) : b > 4 ? 1 : 0
  const arent = b === 4 ? A.p('arent', 0.4) : b > 4 ? 1 : 0
  const firstR = b === 4 ? A.p('first', 0.8, 0, lin) : 0, firstO = b === 4 ? A.p('first', 0.3) : b > 4 ? 1 : 0
  const lastR = b === 4 ? A.p('last', 0.8, 0, lin) : 0, lastO = b === 4 ? A.p('last', 0.3) : b > 4 ? 1 : 0
  const seam = [G.xOf(32.5), G.top]
  const chipPos = P ? [[270, 360], [270, 396]] : [[150, 258], [420, 258]]
  const chipW = P ? mw('172.16.32.255 ✓ usable host', 19) + 26 : 180
  // the old (block's) line on frame 1 so the dissolve matches; it clears on «bigger»
  const tick16 = {}
  for (let v = 0; v <= (P ? 64 : 256); v += 16) tick16[v] = tSweep >= 1 ? 1 : clamp(tSweep * ((P ? 4 : 16) + 1.5) - v / 16)
  const xa = G.xOf(32), xb = G.xOf(48)
  const narrow = !P
  const lblY = G.y + (P ? 30 : 32)
  return (
    <g data-obj="block third">
      <AddrHead P={P} addr={addrFull} pre="/20" preO={preO} addrP={addrP} slide={slide} />
      {/* 4th octet highlight on the address («everything») */}
      {evK > 0.001 && (() => { const s = P ? 26 : 30; const full = addrFull + '/20'; const cx = P ? 270 : 480; const [a, c] = subX(full, '.200', cx, s); return <Glow x0={a - 4} y0={(P ? 100 : 96) - s / 2 - 4} w={c - a + 8} h={s + 8} k={evK} /> })()}
      <WLine P={P} i={0} text={L1} p={l1p} amber={ambO ? '.240' : null} />
      <Tag x={P ? 270 : 360} y={P ? 236 - 7 : 150 - 7} anchor={P ? 'middle' : 'start'} text="interesting octet: the 3rd" s={19} o={intFrame} p={thirdP} warn fixedW={tw('interesting octet: the 3rd', 19) + 28} />
      <WLine P={P} i={1} text={l2} p={l2p} />
      <WLine P={P} i={2} text={l3} p={l3p} />
      {/* the old line */}
      {oldO > 0.001 && <NumberLine P={P} at={atO} block={32} labels="all" o={oldO} />}
      {/* the new line */}
      <g opacity={newO}>
        {[0, 16, 32, 48].map(v => { const k = tGlow(v); return k > 0.001 ? <Glow key={v} x0={G.xOf(v) - 18} y0={lblY - 22} w={36} h={30} k={k} /> : null })}
        <NumberLine P={P} at={atN} window={P ? [0, 64] : undefined} stubs={P ? { right: [['… 256', 1]] } : undefined} block={16} ticks={tick16} labels="all"
          band={bandO > 0.001 ? [32, 48] : undefined} bandO={bandO} octetLabel="3rd octet" octetLabelO={octO}
          marker={m45 > 0.001 ? { v: 45, label: '45', drop: m45 } : undefined}
          netTag={netP > 0 ? { text: '172.16.32.0', p: netP, o: P ? 1 : 0 } : undefined} bcTag={bcP > 0 ? { text: '172.16.47.255', p: bcP } : undefined}
          usable={useO > 0.001 && useP > 0 ? { from: 32.06, to: 47.94, text: useTxt, p: useP, o: useO } : undefined} />
        {!P && netP > 0 && <Lt x={xa} y={G.y + 64} s={20} w={800} anchor="start">{typ('172.16.32.0', netP)}</Lt>}
        {/* «zeros»: the ".0" of the network tag glows */}
        {zK > 0.001 && (P ? <Glow x0={40 + tw('172.16.32', 19) - 4} y0={580 - 20} w={30} h={28} k={zK} /> : <Glow x0={xa + tw('172.16.32', 20) - 4} y0={G.y + 64 - 20} w={30} h={28} k={zK} />)}
        {/* placeholders for the tags (the frames) */}
        {netFrame > 0.001 && netP <= 0 && (P ? <Box x0={36} y0={562} w={130} h={26} o={netFrame} c={SEC} dash sw={1.8} /> : <Box x0={xa - 4} y0={G.y + 44} w={130} h={28} o={netFrame} c={SEC} dash sw={1.8} />)}
        {bcFrame > 0.001 && bcP <= 0 && (P ? <Box x0={36} y0={588} w={150} h={26} o={bcFrame} c={SEC} dash sw={1.8} /> : <Box x0={xb - 150} y0={G.y + 70} w={154} h={28} o={bcFrame} c={SEC} dash sw={1.8} />)}
        {/* «broadcast» a ghost .255 chip beside the band's end */}
        <Tag x={P ? 402 : 312} y={P ? G.top + 19 : G.top + 22} text=".255" mono s={19} o={ghO} dash />
        {/* «forty-seven» the band's end rings + "47" inside the band */}
        {endO > 0.001 && <g opacity={endO}><circle cx={xb} cy={G.top + G.thick / 2} r={mix(12, 18, endRing)} fill="none" stroke={PRI} strokeWidth="2.6" />{!P && <Lt x={xb + 22} y={G.top + G.thick / 2 + 7} s={19} w={800} mono anchor="start">47</Lt>}</g>}
        {/* trap */}
        {trapO > 0.001 && <Tag x={P ? 470 : 620} y={P ? 360 : 258} text="trap" s={20} o={trapO} warn />}
        {lookK > 0.001 && [0, 1].map(j => {
          const [tx, ty] = chipPos[j]
          const x = mix(seam[0], tx, lookK), y = mix(seam[1], ty, lookK)
          const txt = j === 0 ? '172.16.32.255' : '172.16.33.0'
          const pp = j === 0 ? c1p : c2p
          if (P) {
            return (
              <g key={j}>
                <rect x={x - chipW / 2} y={y - 17} width={chipW} height={34} rx="17" fill="var(--surface)" stroke={WARN} strokeWidth="2.6" />
                <text x={x - chipW / 2 + 14} y={y + 7} fontSize={19} fontWeight={800} textAnchor="start" fill={PRI} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{typ(txt, pp)}{arent > 0.5 && <tspan fill={OK}>{'  ✓'}</tspan>}{arent > 0.5 && <tspan fontFamily="system-ui, sans-serif"> usable host</tspan>}</text>
              </g>
            )
          }
          return (
            <g key={j}>
              <rect x={x - chipW / 2} y={y - 18} width={chipW} height={36} rx="18" fill="var(--surface)" stroke={WARN} strokeWidth="2.6" />
              <Txt x={x} y={y + 7} s={20} w={800} mono>{typ(txt, pp)}</Txt>
              <Txt x={x} y={y + 36} s={19} w={700} o={pp >= 1 ? 1 - arent : 0} fill={SEC}>{j === 0 ? 'looks like a broadcast' : 'looks like a network'}</Txt>
              <text x={x} y={y + 36} fontSize={19} fontWeight={800} textAnchor="middle" fill={PRI} opacity={arent}><tspan fill={OK}>✓</tspan> usable host</text>
            </g>
          )
        })}
        {firstO > 0.001 && <g opacity={firstO}><circle cx={xa} cy={G.top + G.thick / 2} r={mix(14, 22, firstR)} fill="none" stroke={PRI} strokeWidth="2.6" /></g>}
        {lastO > 0.001 && <g opacity={lastO}><circle cx={xb} cy={G.top + G.thick / 2} r={mix(14, 22, lastR)} fill="none" stroke={PRI} strokeWidth="2.6" /></g>}
      </g>
      {narrow && null}
      <Dock P={P} text="Ticket · mask .192 · ½" o={1} />
    </g>
  )
}

// ====================================================================================================================
// 18 · tiny (tiny-blocks)
// ====================================================================================================================
function TinyBlocks({ A, P }) {
  const b = A.b, R = A.reduced, t = A.t
  const r1 = P ? [130, 200] : [300, 200], isp = P ? [410, 200] : [660, 200]
  const mid = [(r1[0] + isp[0]) / 2, 200]
  const fs = P ? 19 : 20
  const RS = P ? 1.15 : 1.3
  const r1Hi = (b === 1 ? win(A, 'r1s', 'provider', 0.3, 0.4) : 0) + (b === 2 ? pulse(A.since('only'), 1) : 0)
  const ispHi = (b === 1 ? win(A, 'provider', 'oh', 0.3, 0.4) : 0) + (b === 2 ? pulse(A.since('only'), 1) : 0)
  // b0 strip
  const chip30 = b === 0 ? A.p('thirties', 0.4, 0, backOut) : b === 1 ? 1 - A.p('oh', 0.3) : 0
  const hO = b === 0 ? A.p('two', 0.4) : b === 1 ? 1 - A.p('oh', 0.3) : 0
  const S4 = P ? { x0: 90, x1: 450, y0: 320, h: 44 } : { x0: 330, x1: 630, y0: 300, h: 44 }
  const cw = (S4.x1 - S4.x0) / 4
  const stripP = b === 0 ? A.p('four', 0.8, 0, lin) : 1
  const what = b === 2 ? A.p('thirtyone', 0.5) * (1 - A.p('usual', 0.5)) : 0
  const s4O = b < 2 ? 1 : 1 - what
  const netO = b === 0 ? A.p('network', 0.3) : 1
  const bcO = b === 0 ? A.p('broadcast', 0.3) : 1
  const useO = b === 0 ? A.p('usable', 0.3) : 1
  const endK = b === 0 ? A.p('end', 0.9, 0, easeInOut) : 1
  const endO = b === 0 ? A.p('end', 0.2) : b === 2 ? 1 - what : 1
  // pulses on .2 / .3 / .1
  const p2 = b === 1 ? pulse(A.since('isp'), 1) : 0
  const p3 = b === 1 ? pulse(A.since('bc1'), 1) : 0
  const p1 = b === 1 ? pulse(A.since('thirty') - 0.9, 1) : 0
  // b1 link tag
  const linkP = b === 1 ? (A.on('thirty') ? 1 : tp(A, 'oh', '203.0.113.0/30', 0, 3.6) * 0.8) : b > 1 ? 1 : 0
  const labO = b === 1 ? A.p('twenty', 0.4) : b === 2 ? 1 : b === 3 ? 1 - A.p('syslog', 0.3) : 0
  // b2 what-if
  const S2 = P ? { x0: 180, x1: 360, y0: 320, h: 44 } : { x0: 405, x1: 555, y0: 300, h: 44 }
  const bothO = b === 2 ? A.p('both', 0.3) : 0
  const needO = b === 2 ? A.p('need', 0.3) * (1 - A.p('usual', 0.3)) : 0
  const qO = b === 2 ? A.p('equipment', 0.3) * (1 - A.p('usual', 0.3, 0.6)) : 0
  const usualO = b === 2 ? A.p('usual', 0.4, 0.3) : b > 2 ? 1 : 0
  // b3
  const oneO = b === 3 ? A.p('single', 0.4) : 0
  const routeO = b === 3 ? A.p('route', 0.4) : 0
  const loopO = b === 3 ? A.p('loopback', 0.4) : 0
  const upRot = b === 3 ? 360 * A.p('up', 1.0, 0, easeInOut) : 0
  const ipP = b === 3 ? tp(A, 'zero', '10.255.255.1', 0, 5) : 0
  const addedK = b === 3 ? pulse(A.since('added'), 1) : 0
  const fromO = b === 3 ? A.p('syslog', 0.4) : 0
  const tabP = b === 3 ? tp(A, 'table', 'C 10.255.255.1/32 · Loopback0', 0, 14) : 0
  const tabO = b === 3 ? A.p('table', 0.3) : 0
  const cell = (S, i, txt, extra = {}) => {
    const w = (S.x1 - S.x0) / (S.n || 4)
    const x = S.x0 + i * w
    return (
      <g key={`${txt}${i}`}>
        <Glow x0={x - 2} y0={S.y0 - 2} w={w + 4} h={S.h + 4} k={extra.glow || 0} />
        <rect x={x + 2} y={S.y0} width={w - 4} height={S.h} rx="6" fill="var(--surface)" stroke={extra.strong ? PRI : SEC} strokeWidth={extra.strong ? 3.2 : 1.8} strokeDasharray={extra.dash ? '6 5' : undefined} />
        <Txt x={x + w / 2} y={S.y0 + S.h / 2 + 8} s={22} w={800} mono>{txt}</Txt>
      </g>
    )
  }
  const lblY = S4.y0 + S4.h + 24
  const r1End = P ? [r1[0] + 52, 176] : [r1[0] + 56, 180], ispEnd = P ? [isp[0] - 52, 176] : [isp[0] - 56, 180]
  const loopXY = P ? [r1[0] - 52, 200] : [r1[0] - 62, 200]
  return (
    <g data-obj="tiny">
      {/* the routers and the link */}
      <line x1={r1[0] + RS * 28} y1={200} x2={isp[0] - RS * 28} y2={200} stroke={SEC} strokeWidth="3" />
      <Dev type="router" x={r1[0]} y={r1[1]} s={RS} t={t} reduced={R} hi={clamp(r1Hi)} q={qO} />
      <Dev type="router" x={isp[0]} y={isp[1]} s={RS} t={t} reduced={R} hi={clamp(ispHi)} />
      <Txt x={r1[0]} y={P ? 156 : 152} s={fs} w={800}>R1</Txt>
      <Txt x={isp[0]} y={P ? 156 : 152} s={fs} w={800}>ISP</Txt>
      {/* b0 /30 chip on the link + h = 2 */}
      <Tag x={mid[0]} y={200} text="/30" mono s={20} o={chip30} />
      <Tag x={mid[0]} y={P ? 290 : 250} text="h = 2" mono s={20} o={hO} />
      {/* the link tag */}
      {linkP > 0.001 && <Txt x={mid[0]} y={P ? 150 : 160} s={P ? 20 : 22} w={800} mono>{typ('203.0.113.0/30', linkP)}</Txt>}
      {/* the /30 strip */}
      <g opacity={s4O}>
        <RevealDown x0={S4.x0 - 10} y0={S4.y0 - 6} w={S4.x1 - S4.x0 + 20} h={S4.h + 12} k={stripP}>
          <g>
            {cell(S4, 0, '.0', { strong: netO > 0.5 })}
            {cell(S4, 1, '.1', { glow: p1 })}
            {cell(S4, 2, '.2', { glow: p2 })}
            {cell(S4, 3, '.3', { strong: bcO > 0.5, glow: p3 })}
          </g>
        </RevealDown>
        <Txt x={S4.x0 + cw / 2} y={lblY} s={19} w={700} o={netO}>network</Txt>
        <Txt x={S4.x0 + 3.5 * cw} y={lblY} s={19} w={700} o={bcO}>broadcast</Txt>
        <OkMark x={S4.x0 + 1.5 * cw} y={S4.y0 - 2} o={useO} s={0.75} />
        <OkMark x={S4.x0 + 2.5 * cw} y={S4.y0 - 2} o={useO} s={0.75} />
        <Tag x={P ? 270 : S4.x1 + 14} y={P ? 398 : S4.y0 + S4.h / 2} anchor={P ? 'middle' : 'start'} text="usual" s={19} o={usualO} />
      </g>
      {/* .1 / .2 copies slide up to the link's ends */}
      {endK > 0.001 && [[1, r1End, p1], [2, ispEnd, p2]].map(([i, to, gk]) => {
        const from = [S4.x0 + (i + 0.5) * cw, S4.y0 + S4.h / 2]
        const x = mix(from[0], to[0], endK), y = mix(from[1], to[1], endK)
        return <g key={i} opacity={endO}><Glow x0={x - 22} y0={y - 20} w={44} h={28} k={gk} /><Txt x={x} y={y} s={20} w={800} mono>{`.${i}`}</Txt></g>
      })}
      {/* b2 the /31 what-if */}
      {what > 0.001 && (
        <g opacity={what}>
          {cell({ ...S2, n: 2 }, 0, '.0', { dash: true })}
          {cell({ ...S2, n: 2 }, 1, '.1', { dash: true })}
          <Tag x={S2.x0 - 12} y={S2.y0 + S2.h / 2} anchor="end" text="/31" mono s={20} />
          <OkMark x={S2.x0 + (S2.x1 - S2.x0) / 4} y={S2.y0 - 2} o={bothO} s={0.75} />
          <OkMark x={S2.x0 + 3 * (S2.x1 - S2.x0) / 4} y={S2.y0 - 2} o={bothO} s={0.75} />
          {needO > 0.001 && <g opacity={needO}><Txt x={mid[0]} y={P ? 392 : 372} s={19} w={700} fill={SEC}>no network · no broadcast</Txt><XBadge x={mid[0] + (P ? 136 : 136)} y={(P ? 392 : 372) - 7} s={0.65} tone="neutral" /></g>}
        </g>
      )}
      {/* b3 /32 + loopback */}
      {oneO > 0.001 && (
        <g opacity={oneO}>
          <Tag x={P ? 196 : 400} y={P ? 470 : 410} anchor="end" text="/32" mono s={20} />
          <rect x={P ? 206 : 410} y={(P ? 470 : 410) - 22} width={140} height={44} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" />
          <Txt x={P ? 276 : 480} y={(P ? 470 : 410) + 7} s={19} w={800}>one address</Txt>
        </g>
      )}
      <Tag x={P ? 270 : 564} y={P ? 524 : 410} anchor={P ? 'middle' : 'start'} text="→ one host" s={19} o={routeO} />
      {loopO > 0.001 && (
        <g opacity={loopO}>
          <Glow x0={loopXY[0] - 20} y0={loopXY[1] - 20} w={40} h={40} k={addedK} rx={20} />
          <g transform={`rotate(${upRot} ${loopXY[0]} ${loopXY[1]})`}><StoryGlyph kind="loop" x={loopXY[0]} y={loopXY[1]} s={1.3} /></g>
          <Txt x={r1[0]} y={250} s={19} w={800}>Loopback0</Txt>
          {ipP > 0.001 && <Txt x={r1[0]} y={274} s={19} w={800} mono>{typ('10.255.255.1', ipP)}</Txt>}
        </g>
      )}
      {!P && <Tag x={r1[0] + 56} y={244} anchor="start" text="from 1.4" s={19} o={fromO} />}
      {P && <TopChip text="from 1.4" o={fromO} />}
      {tabO > 0.001 && (P
        ? <g opacity={tabO}><Txt x={270} y={596} s={19} w={800} mono>{typ('C 10.255.255.1/32', tabP * 1.7)}</Txt><Txt x={270} y={620} s={19} w={800} mono>{typ('Loopback0', tabP * 2.2 - 1.2)}</Txt></g>
        : <Tag x={480} y={480} text="C 10.255.255.1/32 · Loopback0" mono s={19} o={tabO} p={tabP} fixedW={mw('C 10.255.255.1/32 · Loopback0', 19) + 28} />)}
      {/* the Lab 20 chip (top lane) */}
      <Tag x={P ? 270 : 920} y={P ? 42 : 46} anchor={P ? 'middle' : 'end'} text="Lab 20 · C 203.0.113.0/30" s={19} o={labO} />
      <Dock P={P} text="Ticket · mask .192 · ½" o={clamp(1 - 3 * Math.max(labO, P ? fromO : 0))} />
    </g>
  )
}

// ====================================================================================================================
// 19 · solve (ticket-solve)
// ====================================================================================================================
function TicketSolve({ A, P }) {
  const b = A.b, R = A.reduced, t = A.t
  const lay = P ? 'mini' : 'full'
  const at = P ? { x0: 40, x1: 440, y: 530 } : { x0: 580, x1: 840, y: 432 }
  const thick = P ? 38 : 34
  // the window widens 0–128 → 0–256 on «block» (b5)
  const wideK = b === 5 ? A.p('one5', 0.6, 0, easeInOut) : b > 5 ? 1 : 0
  const winHi = mix(128, 256, wideK)
  const G = blockGeo({ P, at, window: [0, winHi], thick })
  const fs = P ? 19 : 20
  // ---- card
  const rows = [['IPv4 Address', '192.168.10.70'], ['Subnet Mask', '255.255.255.192'], ['Default Gateway', '192.168.10.1']]
  const rHi = [
    b === 0 ? win(A, 'seventy', 'mk0', 0.3, 0.3) : 0,
    (b === 0 ? win(A, 'ninetytwo', 'gateway', 0.3, 0.3) : 0) + (b === 5 ? pulse(A.since('m5'), 0.9) + pulse(A.since('number'), 0.9) : 0),
    b === 0 ? A.p('gateway', 0.3) * (1 - A.p('gateway', 0.4, 1.0)) : 0,
  ]
  const mkLbl = b === 0 ? win(A, 'mk0', 'ninetytwo', 0.3, 0.3) : 0
  const amb192 = (b === 1 ? A.p('interesting', 0.3) : b > 1 && b < 5 ? 1 : b === 5 ? 1 - A.p('zero', 0.3) : 0)
  const fixP = b === 5 ? A.p('zero', 1.4, 0, lin) : b > 5 ? 1 : 0
  const faultO = b === 5 && A.on('fix') && !A.on('zero') ? 1 : 0
  const warnO = (b === 3 && A.on('hand')) || b === 4 || (b === 5 && !A.on('zero')) ? 1 : 0
  // ---- the line
  const tickO = b === 1 ? A.p('sixtyfour', 0.5) : b > 1 ? 1 : 0
  const bandO = b === 1 ? A.p('twentyeight', 0.4) : b > 1 ? 1 : 0
  const bandPulse = (b === 2 ? win(A, 'cracks', 'gw2', 0.3, 0.4) : 0) + (b === 3 ? pulse(A.since('nw3'), 1.2) : 0) + (b === 4 ? win(A, 'rch', 'one', 0.3, 0.4) : 0)
  const markers = []
  const m70 = b === 1 ? A.p('m70', 0.5, 0, backOut) : b > 1 ? 1 : 0
  if (m70 > 0.001) markers.push({ v: 70, label: '.70', drop: m70, lane: 1 })
  // .1: hovers (b2), drops amber into 0–64 (b3)
  const hover = b === 2 ? A.p('gw2', 0.4) : 0
  const drop1 = b === 3 ? A.p('out3', 0.6, 0, backOut) : b > 3 ? 1 : 0
  if (b === 2 && hover > 0.001) markers.push({ v: 1, label: '.1?', drop: 0.6, o: hover, lane: 1 })
  if (b >= 3) markers.push({ v: 1, label: '.1', drop: drop1, tone: b < 5 || (b === 5 && !A.on('zero')) ? 'warn' : undefined, lane: 1 })
  const m11 = b === 4 ? A.p('zb', 0.6, 0, backOut) : b > 4 ? 1 : 0
  if (m11 > 0.001) markers.push({ v: 11, label: '.11', drop: m11, lane: 2 })
  const m90 = b === 4 ? A.p('ninety', 0.5, 0, backOut) * (1 - A.p('one', 0.4)) : 0
  if (m90 > 0.001) markers.push({ v: 90, label: '.90', drop: m90, o: m90, tone: 'note' })
  const m65 = b === 6 ? A.p('inside', 0.5, 0, backOut) : b > 6 ? 1 : 0
  if (m65 > 0.001) markers.push({ v: 65, label: '.65', drop: m65, lane: 2, tone: 'note' })
  const q2 = b === 2 ? A.p('outside', 0.3) * (0.6 + 0.4 * pulse(A.since('outside'), 0.8)) : 0
  const blk0 = b === 3 ? A.p('sixtythree', 0.4) : b === 4 ? 1 : b === 5 ? 1 - A.p('one5', 0.3) : 0
  const itsNet = b === 3 ? A.p('nw3', 0.4) : b === 4 ? 1 : b === 5 ? 1 - A.p('one5', 0.3) : 0
  const ghostB = b === 6 ? A.p('other', 0.4, 1.2) : b > 6 ? 1 : 0
  const splitS = A.since('split')
  // the readout / phone tags
  const netP = b === 1 ? tp(A, 'network', 'network .64') : b > 1 ? 1 : 0
  const bcP = b === 1 ? tp(A, 'twentyseven', ' · broadcast .127') : b > 1 ? 1 : 0
  const nbP = b === 1 ? tp(A, 'neighbors', 'neighbors .65') : b > 1 ? 1 : 0
  const nb2P = b === 1 ? tp(A, 'twentysix', '–.126 · 62') : b > 1 ? 1 : 0
  const fixedRO = b === 5 ? A.p('one5', 0.4, 0.3) : b > 5 ? 1 : 0
  const rdO = 1 - fixedRO
  // chips (desktop chip lane; phone top lane)
  const chipX = 618, chipY = 312
  const andBlk = b === 0 ? A.p('everything', 0.3) * (P ? 1 - A.p('everything', 0.3, 2.5) : 1 - A.p('seventy', 0.3, 4.6)) : 0
  const blkChip = b === 1 ? A.p('block', 0.3) : b === 2 ? 1 : b === 3 ? 1 - A.p('out3', 0.3) : 0
  const blkTxt = 'block = 256 − 192' + (A.on('sixtyfour') || b > 1 ? ' = 64' : '')
  const outChip = b === 3 ? A.p('out3', 0.3, 0.2) * (1 - A.p('checked', 0.3)) : 0
  const chkChip = b === 3 ? A.p('checked', 0.3) * (P ? 1 - A.p('checked', 0.3, 2.5) : 1) : b === 4 && !P ? 1 - A.p('question', 0.3) : 0
  const habitS = A.since('habit')
  const okHabit = b === 3 ? A.p('habit', 0.3) : 0
  // b4
  const sympO = b === 4 ? A.p('symptoms', 0.4) * (1 - A.p('rch', 0.4)) : 0
  const bubO = b === 4 ? A.p('question', 0.4) * (P ? 1 - A.p('choice', 0.3) : 1) : b === 5 ? (P ? 0 : 1 - A.p('fix', 0.3)) : 0
  const bubOk = b === 4 ? A.p('pingx', 0.3) : b === 5 ? 1 : 0
  const remoteO = b === 4 ? A.p('remote', 0.4) : b === 5 ? 1 - A.p('fix', 0.3) : 0
  const decO = b === 4 ? A.p('choice', 0.4) : b === 5 ? 1 - A.p('fix', 0.3) : 0
  const webGo = b === 4 ? A.p('internet', 0.6, 0, easeInOut) : b > 4 ? 1 : 0
  const pingGo = b === 4 ? A.p('tr4', 0.6, 0, easeInOut) : b > 4 ? 1 : 0
  const webX = b === 4 ? A.p('internet', 0.3, 0.6) : b === 5 ? 1 : 0
  const pingX = b === 4 ? A.p('pingx', 0.3) : b === 5 ? 1 : 0
  const ghO = b === 4 ? A.p('ninety', 0.4) * (1 - A.p('one', 0.5)) : 0
  // b5
  const clinicO = b === 5 ? A.p('twentyfour', 0.4) : b === 6 ? 1 - A.p('other', 0.3) : 0
  const pingsK = b === 5 ? A.p('pings', 1.0, 0, easeInOut) : 0
  const pingsO = b === 5 ? A.p('pings', 0.2) : b === 6 ? 1 - A.p('other', 0.4) : 0
  const tkS = A.since('work')
  const tkK = b === 5 ? A.p('work', 0.5, 0, easeInOut) : b === 6 ? 1 - A.p('other', 0.6, 1.2, easeInOut) : 0
  const stamp = b === 5 ? A.p('work', 0.5, 0.35) : b === 6 ? 1 : 0
  const lineO = 1 - clamp(tkK * 1.6)
  // b6
  const orO = b === 6 ? A.p('inside', 0.3) * (P ? 1 - A.p('rule', 0.3) : 1 - A.p('twentyone', 0.3)) : 0
  const ruleO = b === 6 ? A.p('rule', 0.4) * (P ? 1 - A.p('twentyone', 0.3) : 1) : b > 6 && !P ? 1 : 0
  const labO = b === 6 ? A.p('twentyone', 0.4) : b > 6 ? 1 : 0
  const labTxt = 'Lab 21 ·' + (A.on('big') || b > 6 ? ' mask too big: /24 on a /26' : '')
  const labPulse = b === 6 ? pulse(A.since('purpose'), 0.8) + pulse(A.since('works'), 0.8) : 0
  const bgK = b === 6 ? win(A, 'bg6', 'works', 0.3, 0.4) : 0
  const dockText = b >= 6 && A.p('other', 0.3, 1.2) > 0.5 ? 'Ticket ✓' : 'Ticket · mask .192 · ½'
  const dockHi = b === 0 ? pulse(A.since('ticket'), 0.9) : 0
  // ---- the map
  const L = lanGeo(P, lay)
  const pt = id => lanPoint(P, lay, id)
  const nodes = {
    newPC: { o: 1, addr: P ? '.70' : undefined, addrO: 1, hi: b === 4 ? pulse(A.since('choice'), 1) * 0.8 : 0 },
    R1: { addr: '.1', hi: (b === 2 ? A.p('gw2', 0.3) * 0.6 : 0) },
    SW1: { hi: b === 4 ? win(A, 'sharing', 'choice', 0.3, 0.4) * 0.7 : 0 },
    FrontDesk: { addr: P ? '.11' : undefined, addrO: 1, hi: b === 4 ? win(A, 'frontdesk', 'sharing', 0.3, 0.4) * 0.6 : 0 },
    ExamRoom: P ? { addr: '.12' } : {},
    Records: P ? { addr: '.10' } : {},
  }
  if (b === 4) nodes.ghost = { o: ghO, addr: '.90', addrO: ghO }
  const npP = pt('newPC'), swP = pt('SW1'), r1P = pt('R1'), fdP = pt('FrontDesk')
  const tellO = b === 3 ? A.p('tell', 0.3) : b === 4 ? 1 : b === 5 ? 1 - A.p('fix', 0.3) : 0
  const tellP = b === 3 ? A.p('tell', 1.0, 0, lin) : 1
  const xO = b === 3 ? A.p('hand', 0.3) : b === 4 ? 1 : b === 5 ? 1 - A.p('fix', 0.3) : 0
  const xAt = along([npP, swP], 0.25)
  const pings = []
  if (b === 5 && A.on('pings')) {
    pings.push({ path: ['newPC', 'SW1', 'FrontDesk'], p: pingsK, ok: true, label: 'ping', o: pingsO })
    pings.push({ path: P ? ['newPC', 'SW1', 'R1', 'exit'] : ['newPC', 'SW1', 'R1', 'cloud'], p: pingsK, ok: true, label: 'web', o: pingsO })
  }
  if (b === 6) {
    const k = 1 - A.p('other', 0.4)
    if (k > 0.001) {
      pings.push({ path: ['newPC', 'SW1', 'FrontDesk'], p: 1, ok: true, label: 'ping', o: k })
      pings.push({ path: P ? ['newPC', 'SW1', 'R1', 'exit'] : ['newPC', 'SW1', 'R1', 'cloud'], p: 1, ok: true, label: 'web', o: k })
    }
  }
  const ghP = pt('ghost') || [0, 0]
  const dirO = b === 4 ? A.p('ninety', 0.4, 0.2) * (1 - A.p('one', 0.5)) : 0
  // the open's two chips beside the new PC (web, ping) → each stops 30 units out with a red ✕
  const chipBase = P ? [[470, 150], [470, 110]] : [[522, 352], [522, 296]]
  const toSw = (p0, k) => { const d = [swP[0] - p0[0], swP[1] - p0[1]], l = Math.hypot(d[0], d[1]); return [p0[0] + (d[0] / l) * 30 * k, p0[1] + (d[1] / l) * 30 * k] }
  // phone top lane: one chip at a time
  const pTop = P ? Math.max(andBlk, blkChip, outChip, chkChip, bubO, decO * (b === 4 ? 1 : 0), clinicO, orO, ruleO * (b === 6 ? 1 : 0), labO, pingsO * pingsK) : 0
  const dockO = P ? 1 - pTop : (1 - labO) * (1 - tkK)
  const cardTop = P ? 300 : 100
  // the TicketCard (opens from the dock chip)
  const TK = P ? { x: 40, y: 450, w: 460, h: 150 } : { x: 560, y: 300, w: 360, h: 120 }
  const dockY = P ? 26 : 30
  const tkY = mix(dockY, TK.y, tkK)
  return (
    <g data-obj="ticket solve">
      <LanMap P={P} t={t} reduced={R} layout={lay} nodes={nodes} pings={pings} />
      {/* R1's .1 glow (b2) */}
      {b === 2 && <Glow x0={L.r1Lbl[0] - 6} y0={L.r1Lbl[1] - 20} w={P ? 70 : 72} h={28} k={A.p('gw2', 0.3)} />}
      <PathD pts={[npP, swP, r1P]} p={tellP} o={tellO} c={WARN} />
      {xO > 0.001 && <XBadge x={xAt[0]} y={xAt[1] - 6} s={0.75} o={xO} />}
      {/* the .90 what-if */}
      {dirO > 0.001 && <g opacity={dirO}><PathD pts={[npP, swP, ghP]} p={A.p('ninety', 0.9, 0.2, lin)} c={OK} /><OkMark x={ghP[0] + (P ? 0 : 30)} y={ghP[1] - (P ? 30 : 34)} s={0.75} o={A.p('ninety', 0.3, 1.0)} /></g>}
      {/* the two symptoms */}
      {sympO > 0.001 && [0, 1].map(j => {
        const p0 = chipBase[j]
        const k = j === 0 ? webGo : pingGo
        const xk = j === 0 ? webX : pingX
        const [x, y] = toSw(p0, k)
        return <g key={j} opacity={sympO}><Pkt x={x} y={y} t={j === 0 ? 'web' : 'ping'} s={P ? 0.9 : 0.87} /><Mark kind="fault" x={x + (P ? 30 : 32)} y={y - 16} s={0.6} o={xk} /></g>
      })}
      {remoteO > 0.001 && (P
        ? <Tag x={26} y={184} anchor="start" text="looks remote" s={19} o={remoteO} warn />
        : <Tag x={40} y={500} anchor="start" text="looks remote" s={19} o={remoteO} warn />)}
      {!P && <Tag x={460} y={502} text="local? no → gateway" s={19} o={decO} />}
      {/* the card */}
      <AddressCard P={P} compact={P} title="new PC · IP configuration" rows={rows} hi={{ 0: rHi[0], 1: rHi[1], 2: rHi[2] }}
        fault={faultO ? [1] : []} warn={warnO ? [2] : []} fix={fixP > 0 ? { 1: { text: '255.255.255.0', p: fixP } } : {}} />
      {(() => {
        // the mask row's label glow and the .192 outline
        const C = P ? { lx: 40, vx: 170, rows: [326, 360, 394] } : { lx: 568, vx: 728, rows: [180, 222, 264] }
        const y = C.rows[1]
        const a = C.vx + 11 * 12 + 3
        return <g>
          <Glow x0={C.lx - 6} y0={y - 22} w={tw(P ? 'Mask' : 'Subnet Mask', 19) + 12} h={30} k={mkLbl} />
          <Box x0={a - 3} y0={y - 22} w={4 * 12 + 2} h={30} o={amb192} sw={2.8} />
        </g>
      })()}
      {/* the line */}
      <g opacity={lineO}>
        {bandPulse > 0.001 && <Glow x0={G.xOf(64)} y0={G.top - 6} w={G.xOf(Math.min(128, winHi)) - G.xOf(64)} h={thick + 12} k={bandPulse} />}
        <NumberLine P={P} at={at} window={[0, winHi]} thick={thick} block={64} ticks={tickO} labels="all"
          stubs={wideK < 0.999 ? { right: [['… 256', tickO * (1 - wideK)]] } : undefined}
          band={bandO > 0.001 ? (wideK > 0.001 ? [0, 256] : [64, 128]) : undefined} bandO={bandO}
          markers={markers}
          netTag={P && netP > 0 ? { text: fixedRO > 0.5 ? 'network .0' : 'network .64', p: fixedRO > 0.5 ? 1 : netP } : undefined}
          bcTag={P && bcP > 0 ? { text: fixedRO > 0.5 ? 'broadcast .255' : 'broadcast .127', p: fixedRO > 0.5 ? 1 : bcP } : undefined}
          usable={P && nbP > 0 ? { text: fixedRO > 0.5 ? 'usable .1–.254 · 254' : 'neighbors .65' + typ('–.126 · 62', nb2P), p: fixedRO > 0.5 ? 1 : nbP } : undefined} />
        {/* b6: the four /26s as dashed what-ifs over the band («split» fills them faintly in turn) */}
        {ghostB > 0.001 && [0, 1, 2, 3].map(i => <rect key={`gb${i}`} x={G.xOf(i * 64) + 3} y={G.top + 3} width={G.xOf(64) - G.xOf(0) - 6} height={thick - 6} rx="4" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" opacity={ghostB} />)}
        {b === 6 && Number.isFinite(splitS) && splitS >= 0 && [0, 1, 2, 3].map(i => {
          const k = clamp((splitS - i * 0.35) / 0.3) * (1 - clamp((splitS - 2.2) / 0.6))
          return k > 0.001 ? <rect key={i} x={G.xOf(i * 64) + 3} y={G.top + 4} width={G.xOf(64) - G.xOf(0) - 6} height={thick - 8} rx="4" fill={NET} opacity={0.9 * k} /> : null
        })}
        {/* the 0–63 block outline */}
        {blk0 > 0.001 && <g opacity={blk0}><rect x={G.xOf(0) + 1} y={G.top - 2} width={G.xOf(64) - G.xOf(0) - 2} height={thick + 4} rx="5" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="7 5" /><Txt x={(G.xOf(0) + G.xOf(64)) / 2} y={G.top + thick / 2 + 7} s={19} w={800} mono>0–63</Txt></g>}
        {itsNet > 0.001 && wideK < 0.5 && <Txt x={(G.xOf(64) + G.xOf(128)) / 2} y={G.top + thick / 2 + 7} s={19} w={800} o={itsNet}>its network</Txt>}
        {q2 > 0.001 && <Txt x={(G.xOf(1) + G.xOf(64)) / 2 + 6} y={G.top - 10} s={28} w={900} o={q2}>?</Txt>}
      </g>
      {/* the desktop readout */}
      {!P && (
        <g opacity={lineO}>
          <g opacity={rdO}>
            {netP > 0 && <Txt x={580} y={486} s={19} w={800} anchor="start">{typ('network .64', netP) + typ(' · broadcast .127', bcP)}</Txt>}
            {nbP > 0 && <Txt x={580} y={508} s={19} w={800} anchor="start">{typ('neighbors .65', nbP) + typ('–.126 · 62', nb2P)}</Txt>}
          </g>
          {fixedRO > 0.001 && <Txt x={580} y={496} s={19} w={800} anchor="start" o={fixedRO}>one block .0–.255 · 254 usable</Txt>}
        </g>
      )}
      {/* desktop chip lane */}
      {!P && (
        <g opacity={1 - clamp(tkK * 1.6)}>
          <Tag x={chipX} y={chipY} anchor="start" text="AND · block size" s={19} o={andBlk} />
          <Tag x={chipX} y={chipY} anchor="start" text={blkTxt} mono s={19} o={blkChip} fixedW={mw('block = 256 − 192 = 64', 19) + 28} />
          <Tag x={chipX} y={chipY} anchor="start" text="outside its block" s={19} o={outChip} warn />
          <Tag x={chipX} y={chipY} anchor="start" text="gateway inside the block?" s={19} o={chkChip} />
          {okHabit > 0.001 && <OkMark x={chipX + tw('gateway inside the block?', 19) + 28 + 2} y={chipY - 18} o={okHabit * chkChip} s={0.8} />}
          <Burst x={chipX + tw('gateway inside the block?', 19) + 30} y={chipY - 18} s={habitS} reduced={R} r={16} />
          <SmallBubble x0={640} y0={295} w={286} lines={['Same switch as FrontDesk.', 'Why can’t it reach it?']} o={bubO} okO={bubOk} />
          <Tag x={chipX} y={chipY} anchor="start" text="clinic: 192.168.10.0/24" mono s={19} o={clinicO} />
          <Tag x={chipX} y={chipY} anchor="start" text="or: gateway 192.168.10.65" mono s={19} o={orO} />
          <Tag x={40} y={500} anchor="start" text="gateway inside the host’s subnet" s={19} o={ruleO} />
        </g>
      )}
      {/* phone top lane */}
      {P && (
        <g>
          <TopChip text="AND · block size" o={andBlk} />
          <TopChip text={blkTxt} mono fixedW={mw('block = 256 − 192 = 64', 19) + 28} o={blkChip} />
          <TopChip text=".1: outside its block" o={outChip} warn />
          <TopChip text="gateway inside the block?" o={chkChip} />
          {okHabit > 0.001 && chkChip > 0.001 && <OkMark x={270 + (tw('gateway inside the block?', 19) + 28) / 2 + 2} y={30} o={okHabit * chkChip} s={0.75} />}
          {bubO > 0.001 && <Tag x={270} y={42} text="Same switch. Why can’t it reach it?" s={19} o={bubO} c={BLUE} />}
          <TopChip text="new PC: local? no → gateway" o={decO * (b === 4 ? 1 : 0)} />
          <TopChip text="clinic: /24" o={clinicO} />
          <TopChip text="or: gateway .65" o={orO} />
          <TopChip text="gateway inside the host’s subnet" o={ruleO * (b === 6 ? 1 : 0)} />
        </g>
      )}
      {/* the Lab 21 chip (grows as it types; its "/24" turns amber on «bigger») */}
      {labO > 0.001 && (() => {
        const W = tw(labTxt, 19, 0.53) + 30
        const x0 = P ? 270 - W / 2 : 920 - W, y = P ? 42 : 46
        const i24 = labTxt.indexOf('/24')
        return (
          <g opacity={labO} data-obj="lab chip">
            {labPulse > 0.001 && <rect x={x0 - 5} y={y - 22} width={W + 10} height={44} rx={22} fill={WARN} opacity={0.3 * clamp(labPulse)} />}
            <rect x={x0} y={y - 17} width={W} height={34} rx={17} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <text x={x0 + W / 2} y={y + 7} fontSize={19} fontWeight={800} textAnchor="middle" fill={PRI}>
              {i24 < 0 ? labTxt : <>{labTxt.slice(0, i24)}<tspan fill={bgK > 0.3 ? WARN : PRI}>/24</tspan>{labTxt.slice(i24 + 3)}</>}
            </text>
          </g>
        )
      })()}
      {/* the TicketCard opens from the dock chip and gets its CLOSED stamp */}
      {tkK > 0.001 && (
        <g opacity={clamp(tkK * 1.4)}>
          <TicketCard x={TK.x} y={tkY} P={P} title="Ticket · new PC" lines={['Can’t load any web page', 'Can’t reach FrontDesk']} w={TK.w} h={TK.h}
            stamp={stamp} stampX={TK.w * (P ? 0.66 : 0.68)} stampY={TK.h + 4} obj={null} />
        </g>
      )}
      {b === 5 && Number.isFinite(tkS) && tkS >= 0.35 && tkS < 0.6 && !R && null}
      <Dock P={P} text={dockText} o={dockO} hi={dockHi} mark={dockText === 'Ticket ✓' ? 'done' : undefined} />
    </g>
  )
}

// An exam pin beat holds the previous beat's finished picture: the scene is drawn as beat b − 1 with every cue of that
// beat (and earlier) already passed.
const pinA = (A, scene) => (scene?.beats?.[A.b]?.pin && A.b > 0 ? { ...A, b: A.b - 1 } : A)
const hold = C => {
  const W = props => <C {...props} A={pinA(props.A, props.scene)} />
  return W
}

registerAnims({
  'host-count': hold(HostCount),
  'and-ladder': hold(AndScene),
  'reserved-ends': hold(Reserved),
  'block-size': hold(BlockSize),
  'block-third': hold(BlockThird),
  'tiny-blocks': hold(TinyBlocks),
  'ticket-solve': hold(TicketSolve),
})
