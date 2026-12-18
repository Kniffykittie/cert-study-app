'use client'
// Chapter 1.7 Part 2 video scenes, file d: cidr … final. Source of truth: docs/video-plans/network-plus-1-7b.md
// (APPROVED v3); cue keys come from ch-1-7b-lesson.js. Shared drawings: np-1-7.js (AndLadder, BlockLine / PlanBar,
// AddrTiles, AddrGrid, LanMap, LookAlikes; see scratchpad l17/shared_report.md), np-1-7c.js (WB_DECK_17B), np-1-5.js
// (Whiteboard with `deck`, DockChip), np-1-4.js (LabStrip), np-1-6.js (Lt, Dev, Link, Hull, SiteBox, StoryGlyph),
// np-1-2.js (Glyph, Pkt), KIT.
// - `cidr-why` (cidr): three class sizes, the 2,000-host company wasting a class B, routing tables filling, CIDR /21
// - `sum-four` (summarize): North's four networks, HQ's one route, the shared bits → 10.1.0.0/22, /23 too long, /21 too short
// - `sum-messy` (not-clean): the same four numbered 1–4 cross a boundary → three routes; number on boundaries
// - `rfc1918` (private): public vs private, NAT, the three ranges, the 172.16–172.31 trap, documentation + CGNAT, labels
// - `apipa` (apipa): the lobby tablet's 169.254 address, local only, a symptom, the four checks, Lab 20
// - `loopback` (loopback): 127/8 never leaves the device, the ping test, localhost, R1's Loopback0, three tickets
// - `scenario-three` (scenarios): the printer address, two hosts on a /23, the meeting room with APIPA
// - `carve-final` (final): Dana's whiteboard answered, the four look-alikes
// Part-2-only drawings here: LoopPC, TicketRows, RoomPlan (and small local helpers: Tag, Box, RouteCard).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Whiteboard, DockChip, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Lt, Dev, Link, Hull, SiteBox, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { AndLadder, andGeo, BlockLine, PlanBar, blockGeo, AddrTiles, AddrGrid, LanMap, lanGeo, LookAlikes, StubScene, Mark, OkMark, NET, tw, typ, pow, bitGeo, BitCells } from '@/components/guide/lessonAnims/np-1-7'
import { WB_DECK_17B } from '@/components/guide/lessonAnims/np-1-7c'

const { Txt, Burst, tint, clamp, mix, along } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
// in on one cue, out on another (either may be omitted; '#k' = the start of beat k)
const io = (A, a, b, d = 0.4, da = 0, db = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d, db) : 1)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)
const bumpS = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
// a one-off pulse after a cue (0 under reduced motion and outside the cue's beat)
const pulse = (A, key, dur = 1.2, delay = 0) => (A.reduced || !A.has(key) ? 0 : bumpS(A.since(key) - delay, dur))
// seconds since a cue, finite only inside the cue's beat
const sinceIn = (A, key) => { const s = A.since(key); return Number.isFinite(s) ? s : null }
// a timed hold: on at `key` (+delay) for `dur` seconds, fading in/out over 0.3 s (top-lane chips)
const hold = (A, key, dur, delay = 0) => { const s = sinceIn(A, key); if (s == null) return 0; const x = s - delay; return x < 0 || x > dur ? 0 : clamp(Math.min(x / 0.3, (dur - x) / 0.3)) }
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const mw = (text, s) => tw(text, s, 0.6)

// A text chip: a rounded box sized to its text. anchor = where x sits; mono for addresses; tone 'warn' (amber outline),
// 'fault' (red outline + red text), 'ok' (green outline); dash = an empty slot; p types the text.
function Tag({ x, y, text, s = 19, w = 800, anchor = 'middle', mono, tone, dash, o = 1, p = 1, hi = 0, fill = 'var(--surface)', pad = 12, h, minW = 0, textFill }) {
  if (o <= 0.001) return null
  const W = Math.max(minW, (mono ? mw(text, s) : tw(text, s, 0.56)) + 2 * pad)
  const H = h ?? s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const st = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : tone === 'ok' ? OK : SEC
  return (
    <g opacity={o}>
      {glowR(x0, y - H / 2, W, H, hi, H / 2)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={st} strokeWidth={tone ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={x0 + W / 2} y={y + s * 0.36} s={s} w={w} mono={mono} fill={textFill || (tone === 'fault' ? FAULT_TEXT : PRI)}>{typ(text, p)}</Txt>
    </g>
  )
}
// width of a Tag (to place things beside it)
const tagW = (text, s = 19, mono, pad = 12) => (mono ? mw(text, s) : tw(text, s, 0.56)) + 2 * pad
// An outlined card
function Box({ x, y, w, h, o = 1, rx = 12, dash, stroke = SEC, sw = 2, fill = 'var(--surface)', hi = 0, hiC = WARN }) {
  if (o <= 0.001) return null
  return <g opacity={o}>{glowR(x, y, w, h, hi, rx, hiC)}<rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash ? '7 5' : undefined} /></g>
}
// the dock chip with an optional "slide in from the right" (k 0..1)
function Dock({ P, text, red, mark = 'open', o = 1, hi = 0, slide = 1 }) {
  if (o <= 0.001 || !text) return null
  const dx = (1 - clamp(slide)) * (P ? 260 : 420)
  return <g transform={dx ? `translate(${dx} 0)` : undefined}><DockChip P={P} text={text} red={red} mark={mark} o={o * clamp(slide * 1.5)} hi={hi} /></g>
}
// a small burst on a cue (inside its beat only)
const burstAt = (A, key, x, y, r = 24, delay = 0) => { const s = sinceIn(A, key); return s == null ? null : <Burst x={x} y={y} s={s - delay} r={r} reduced={A.reduced} /> }
const DECK = WB_DECK_17B || []
const deckCard = id => DECK.find(c => c.id === id) || {}

// ======================================================================================================================
// 12 · cidr — Why CIDR replaced classes (`cidr-why`)
// ======================================================================================================================
const CLASS3 = [['A · /8', '16.7 M', 'million'], ['B · /16', '65,534', 'thousand'], ['C · /24', '254', 'fiftyfour']]
// illustrative classful routes for the "internet router" card (no specific network is named in the narration)
const ROUTE_LINES = Array.from({ length: 160 }, (_, i) => {
  const kind = i % 3
  if (kind === 0) return `B ${128 + ((i * 7) % 63)}.${(i * 37) % 250}.0.0/16`
  if (kind === 1) return `C ${192 + ((i * 5) % 31)}.${(i * 53) % 250}.${(i * 11) % 250}.0/24`
  return `C ${193 + ((i * 3) % 29)}.${(i * 29) % 250}.${(i * 17) % 250}.0/24`
})
function cidrGeo(P) {
  return P ? {
    pills: [[270, 96], [270, 150], [270, 204]], pillW: 240, pillH: 42, sizeX: 402,
    card: [30, 238, 260, 100], cmpPill: [398, 258], cmpText: [398, 306], cmpX: [474, 258],
    grid: { x: 160, y: 352 }, route: [24, 352, 492, 230], date: [140, 616], free: [400, 616],
    title: [270, 74], sub: [270, 108], year: [270, 134], slider: { x0: 70, x1: 470, y: 170 }, eleven: [398, 300, 'middle'],
    slots: [[34, 380], [34, 440]], slotW: 472, half: [270, 46],
  } : {
    pills: [[200, 120], [480, 120], [760, 120]], pillW: 220, pillH: 46, sizeY: 170,
    card: [60, 210, 280, 100], cmpPill: [446, 240], cmpText: [446, 286], cmpX: [528, 240],
    grid: { x: 560, y: 196 }, grid2: { x: 560, y: 196 }, cell: 24, route: [560, 196, 360, 276], date: [330, 400], free: [330, 454],
    title: [480, 66], sub: [530, 64], year: [866, 64], slider: { x0: 160, x1: 800, y: 154 }, eleven: [76, 342, 'start'],
    slots: [[560, 196], [560, 276]], slotW: 340, half: [920, 48],
  }
}
function CidrWhy({ A, P }) {
  const b = A.b, fs = P ? 19 : 20
  const G = cidrGeo(P)
  // ---- the three class pills: 35% → full on «sizes»; on «any» they fall apart (phone: A and B fade on «cidr»)
  const bright = 0.35 + 0.65 * A.p('sizes', 0.5)
  const fall = A.p('any', 0.9, 0, easeInOut)
  const pills = CLASS3.map(([label, size, cue], i) => {
    const [x, y] = G.pills[i]
    const pO = P && i < 2 ? 1 - A.p('cidr', 0.4) : 1
    const fO = 1 - clamp(fall * 1.3)
    if (pO * fO <= 0.001) return null
    const hi = pulse(A, 'problem', 1.1, i * 0.2) + (i === 1 ? io(A, 'gotb', 'line', 0.4) * 0.9 : 0)
    const dy = fall * (40 + i * 18), rot = fall * (i - 1) * 14
    const sz = typ(size, tp(A, cue, size))
    return (
      <g key={i} opacity={pO * fO} transform={`rotate(${rot} ${x} ${y + dy}) translate(0 ${dy})`}>
        {glowR(x - G.pillW / 2, y - G.pillH / 2, G.pillW, G.pillH, hi, G.pillH / 2)}
        <g opacity={bright}>
          <rect x={x - G.pillW / 2} y={y - G.pillH / 2} width={G.pillW} height={G.pillH} rx={G.pillH / 2} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
          <Txt x={x} y={y + 8} s={P ? 21 : 22} w={800}>{label}</Txt>
        </g>
        {sz && (P
          ? <Txt x={G.sizeX} y={y + 7} s={19} w={800} anchor="start" mono>{sz}</Txt>
          : <Txt x={x} y={G.sizeY} s={20} w={800} mono>{sz}</Txt>)}
      </g>
    )
  })
  // ---- "halfway through today" (desktop until «line»; phone the top lane for 2.5 s)
  const halfO = P ? hold(A, 'halfway', 2.5) : io(A, 'halfway', 'line')
  // ---- the company card
  const [cx0, cy0, cw, ch] = G.card
  const cardO = A.p('company', 0.4)
  const cardHi = pulse(A, 'co2', 1.4) + io(A, 'gotb', 'line') * 0
  const done21 = A.p('twentyone', 0.4)
  const line21 = '/21 → 2,046 usable ✓'
  // ---- the C comparison («big»), fades on «cidr»
  const cmpK = A.p('big', 0.6, 0, easeInOut)
  const cmpO = cmpK * (1 - A.p('cidr', 0.4))
  const [px, py] = G.cmpPill
  const fromX = G.pills[2][0], fromY = G.pills[2][1]
  const cpx = mix(fromX, px, cmpK), cpy = mix(fromY, py, cmpK)
  // ---- the waste grid (b0 «gotb» → b1 «line»), redrawn in b2 «twentyone», fading on b3 «two»
  const g1O = io(A, 'gotb', 'line', 0.5)
  const filled1 = 3 * A.p('unused', 0.6)
  const hatch1 = A.p('unused', 0.8, 0.3)
  const g2O = io(A, 'twentyone', 'two', 0.5)
  const filled2 = 98 * A.p('twentyone', 1.2, 0.2, easeInOut)
  const spare2 = A.p('twentyone', 0.3, 1.3)
  // ---- the internet router's routes (b1)
  const rO = io(A, 'line', 'cidr', 0.4)
  const sL = sinceIn(A, 'line'), sF = sinceIn(A, 'filling')
  const nLines = b === 1 && sL != null ? Math.max(0, sL / 0.2 + (sF != null && sF > 0 ? sF / 0.09 - sF / 0.2 : 0)) : b > 1 ? 120 : 0
  const [rx, ry, rw, rh] = G.route
  const lp = P ? 26 : 28
  const visN = Math.floor((rh - 50) / lp)
  const nInt = Math.floor(nLines), frac = nLines - nInt
  const routeEls = []
  for (let k = 0; k < Math.min(visN, nInt); k++) {
    const idx = nInt - 1 - k
    const yy = ry + rh - 18 - k * lp - (1 - frac) * 0
    const ya = yy - (k === 0 ? (1 - clamp(frac * 3)) * 10 : 0)
    routeEls.push(<Txt key={idx} x={rx + 18} y={ya} s={P ? 19 : 20} w={600} mono anchor="start" o={k === 0 ? clamp(frac * 3) : k >= visN - 1 ? 0.4 : 1}>{ROUTE_LINES[idx % ROUTE_LINES.length]}</Txt>)
  }
  // ---- b2: CIDR title, sub, 1993, slider
  const tO = A.p('cidr', 0.4) * (P ? 1 - A.p('second', 0.3) : 1)
  const slO = A.p('any', 0.5, 0.3)
  const SL = G.slider
  const pref = v => SL.x0 + ((v - 8) / 22) * (SL.x1 - SL.x0)
  const sweep = A.p('any', 2.2, 0.4, easeInOut)
  const toward = A.p('co2', 2.6, 0.2, easeInOut)
  const thumbV = b < 2 ? 8 : A.on('co2') ? mix(24, 21, toward) : mix(8, 24, sweep)
  // ---- b3: two numbered slots
  const slotO = A.p('two', 0.4)
  const slotText = [['right-sized networks ✓', 'rightsized'], ['summarization', 'summarization']]
  // ---- dock chip (card 2) slides in on «second»
  const card2 = deckCard('north')
  return (
    <g>
      {pills}
      {halfO > 0.001 && <Tag x={G.half[0]} y={G.half[1]} text="halfway through today" anchor={P ? 'middle' : 'end'} o={halfO} s={19} />}
      {/* company card */}
      <Box x={cx0} y={cy0} w={cw} h={ch} o={cardO} hi={cardHi + pulse(A, 'twentyone', 1.2)} />
      {cardO > 0.001 && (
        <g opacity={cardO}>
          <rect x={cx0 + 1} y={cy0 + 1} width="10" height={ch - 2} rx="5" fill={NET} />
          <Txt x={cx0 + 22} y={cy0 + 28} s={19} w={700} anchor="start" fill={SEC}>A company</Txt>
          <Txt x={cx0 + 22} y={cy0 + 58} s={P ? 21 : 22} w={800} anchor="start">needs 2,000</Txt>
          {done21 > 0.001 && <Txt x={cx0 + 22} y={cy0 + 86} s={fs} w={800} anchor="start">{typ(line21, tp(A, 'twentyone', line21))}</Txt>}
        </g>
      )}
      {/* b2 «eleven»: h = 11 → 2¹¹ − 2 = 2,046 (desktop under the card; phone right of it, two lines) */}
      {A.on('eleven') && (() => {
        const o = A.p('eleven', 0.4) * (1 - A.p('two', 0.4))
        const t1 = P ? `h = 11 → ${pow(2, 11)} − 2` : `h = 11 → ${pow(2, 11)} − 2 = 2,046`
        return (
          <g opacity={o}>
            <Txt x={G.eleven[0]} y={G.eleven[1]} s={P ? 19 : 20} w={800} mono anchor={G.eleven[2]}>{typ(t1, tp(A, 'eleven', t1))}</Txt>
            {P && <Txt x={G.eleven[0]} y={G.eleven[1] + 26} s={19} w={800} mono o={A.p('eleven', 0.3, 0.8)}>= 2,046</Txt>}
          </g>
        )
      })()}
      {/* "254 < 2,000" with a neutral ✕ */}
      {cmpO > 0.001 && (
        <g opacity={cmpO}>
          <rect x={cpx - 62} y={cpy - 19} width="124" height="38" rx="19" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
          <Txt x={cpx} y={cpy + 7} s={19} w={800}>C · /24</Txt>
          {cmpK > 0.98 && <Txt x={G.cmpText[0]} y={G.cmpText[1]} s={fs} w={800} mono o={A.p('big', 0.3, 0.6)}>254 &lt; 2,000</Txt>}
          {cmpK > 0.98 && <Mark kind="no" x={G.cmpX[0]} y={G.cmpX[1]} o={A.p('big', 0.3, 0.8)} s={0.85} />}
        </g>
      )}
      {/* the waste grid */}
      <AddrGrid P={P} kind="cell" n={100} cols={10} at={G.grid} cell={G.cell} filled={filled1} hatch={hatch1} o={g1O}
        caption={[['1 cell ≈ 655 addresses', A.p('gotb', 0.4, 0.4)], ['2,000 = 3% · 63,534 unused', A.p('unused', 0.4, 0.5)]]} />
      <AddrGrid P={P} kind="cell" n={100} cols={10} at={P ? G.grid : G.grid2} cell={G.cell} filled={filled2} spare={spare2} o={g2O}
        caption={[['/21: 46 spare', A.p('twentyone', 0.4, 1.3)]]} />
      {/* the internet router's table */}
      {rO > 0.001 && (
        <g opacity={rO}>
          <rect x={rx} y={ry} width={rw} height={rh} rx="12" fill={tint('var(--text-secondary)', 8)} stroke={SEC} strokeWidth="2" />
          <Txt x={rx + 16} y={ry + 30} s={19} w={800} anchor="start" fill={SEC}>Big internet routers</Txt>
          <Tag x={rx + rw - 14} y={ry + 24} anchor="end" text={`${Math.floor(nLines) + 1} lines`} s={19} tone={A.on('filling') ? 'warn' : undefined} hi={pulse(A, 'filling', 1.2)} />
          <line x1={rx + 12} y1={ry + 44} x2={rx + rw - 12} y2={ry + 44} stroke={SEC} strokeWidth="1.5" />
          {routeEls}
        </g>
      )}
      {rO > 0.001 && <Tag x={G.date[0]} y={G.date[1]} text="early 1990s" o={rO * A.p('nineties', 0.4)} s={19} />}
      {rO > 0.001 && (() => {
        const o = rO * A.p('out', 0.4)
        if (o <= 0.001) return null
        const text = 'free addresses ↓'
        const W = tagW(text, 19) + 70
        const x0 = G.free[0] - W / 2
        const drain = 1 - 0.75 * A.p('out', 2.5, 0.2, lin)
        return (
          <g opacity={o}>
            <rect x={x0} y={G.free[1] - 18} width={W} height="36" rx="18" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
            <Txt x={x0 + 14} y={G.free[1] + 7} s={19} w={800} anchor="start">{text}</Txt>
            <rect x={x0 + W - 62} y={G.free[1] - 7} width="48" height="14" rx="4" fill="none" stroke={SEC} strokeWidth="1.6" />
            <rect x={x0 + W - 61} y={G.free[1] - 6} width={46 * drain} height="12" rx="3" fill={WARN} opacity="0.7" />
          </g>
        )
      })()}
      {/* CIDR title */}
      {tO > 0.001 && (
        <g opacity={tO}>
          <Txt x={G.title[0]} y={G.title[1]} s={P ? 28 : 30} w={900}>CIDR</Txt>
          <Txt x={G.sub[0]} y={G.sub[1]} s={19} w={700} anchor={P ? 'middle' : 'start'} fill={SEC}>{typ('Classless Inter-Domain Routing', tp(A, 'classless', 'Classless Inter-Domain Routing'))}</Txt>
          <Txt x={G.year[0]} y={G.year[1]} s={P ? 20 : 22} w={800} anchor={P ? 'middle' : 'start'} mono o={A.p('ninetythree', 0.4)}>1993</Txt>
        </g>
      )}
      {/* the slider /8 · · · /30 */}
      {slO > 0.001 && (
        <g opacity={slO}>
          <line x1={SL.x0} y1={SL.y} x2={SL.x1} y2={SL.y} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
          {Array.from({ length: 23 }, (_, k) => k + 8).map(v => <line key={v} x1={pref(v)} y1={SL.y - 6} x2={pref(v)} y2={SL.y + 6} stroke={SEC} strokeWidth="1.6" />)}
          {[8, 16, 24, 30].map(v => <Txt key={v} x={pref(v)} y={P ? SL.y + 30 : SL.y - 16} s={19} w={800} mono fill={v === 24 && pulse(A, 'slash', 1.4) > 0.05 ? WARN : PRI}>{`/${v}`}</Txt>)}
          {glowR(pref(24) - 26, (P ? SL.y + 30 : SL.y - 16) - 20, 52, 26, pulse(A, 'slash', 1.4), 10)}
          <circle cx={pref(thumbV)} cy={SL.y} r="11" fill={PRI} stroke="var(--background)" strokeWidth="3" />
          {A.on('twentyone') && <g opacity={A.p('twentyone', 0.4)}><Tag x={pref(21)} y={P ? SL.y + 30 : SL.y - 18} text="/21" mono s={19} tone="ok" /></g>}
        </g>
      )}
      {/* two numbered slots */}
      {slotO > 0.001 && G.slots.map(([sx, sy], i) => {
        const [text, cue] = slotText[i]
        const on = A.p(cue, 0.3)
        return (
          <g key={i} opacity={slotO}>
            <rect x={sx} y={sy - 26} width={G.slotW} height="46" rx="12" fill={on > 0.5 ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={on > 0.5 ? undefined : '7 5'} />
            <circle cx={sx + 24} cy={sy - 3} r="13" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Txt x={sx + 24} y={sy + 4} s={19} w={900}>{i + 1}</Txt>
            <Txt x={sx + 48} y={sy + 4} s={fs} w={800} anchor="start">{typ(text, tp(A, cue, text))}</Txt>
            {i === 1 && <Txt x={sx + 48 + tw('summarization', fs, 0.56) + 10} y={sy + 4} s={19} w={600} anchor="start" fill={SEC} o={A.p('supernetting', 0.4)}>(supernetting)</Txt>}
          </g>
        )
      })}
      <Dock P={P} text={card2.dock} slide={A.p('second', 0.8, 0, easeInOut)} o={A.p('second', 0.3)} />
    </g>
  )
}

// ======================================================================================================================
// 13 · summarize — One route for four (`sum-four`)
// ======================================================================================================================
const LANS = [['10.1.0.0', 'LAN', null], ['10.1.1.0', 'grooming', 't1'], ['10.1.2.0', 'pharmacy', 'two'], ['10.1.3.0', 'boarding', 'three']]
const SUM_ROWS = ['00000000', '00000001', '00000010', '00000011']
function sumGeo(P) {
  return P ? {
    sites: { North: [90, 110], HQ: [300, 110], South: [470, 110] }, siteS: 0.8, nameAbove: true,
    chips: [[24, 158], [152, 158], [24, 208], [152, 208]], chipW: 122, chipH: 44, two: true,
    hull: [16, 130, 282, 236], card: [24, 556, 492, 76], cardLines: [586, 614], cardTitle: [28, 546],
    lad: { x0: 150, y0: 290, pitch: 46, cell: 40, gap: 4 }, tag: [270, 490], res: [[300, 520], null],
    ghostY: [484, 506, 528, 550], lab: [24, 562, 492, 70], short: [24, 552, 492, 96], fifty: [400, 190], normal: [270, 46],
  } : {
    sites: { HQ: [250, 90], North: [100, 190], South: [400, 190] }, siteS: 0.8,
    chips: [[24, 268], [24, 300], [24, 332], [24, 364]], chipW: 232, chipH: 28,
    hull: [16, 250, 264, 380], card: [24, 404, 440, 108], cardLines: [430, 454, 478, 502],
    lad: { x0: 600, y0: 150, pitch: 50, cell: 36, gap: 2 }, tag: [736, 366], res: [[736, 404], [736, 438]],
    ghost: { x0: 600, y0: 340, pitch: 35, cell: 36, gap: 2 }, lab: [470, 440, 450, 64], short: [510, 346, 410, 174], fifty: [695, 92],
    notes: [536, 22, 384, 62], normal: [920, 48],
  }
}
// a LAN chip: address (mono) + name
function LanChip({ P, x, y, w, h, addr, name, o = 1, pAddr = 1, pName = 1, hi = 0, x: xx, fault = 0, two }) {
  if (o <= 0.001) return null
  const s = 19
  return (
    <g opacity={o}>
      {glowR(x, y - h / 2, w, h, hi, two ? 10 : h / 2)}
      <rect x={x} y={y - h / 2} width={w} height={h} rx={two ? 10 : h / 2} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={x + 12} y={two ? y - 3 : y + 7} s={s} w={800} mono anchor="start">{typ(addr, pAddr)}</Txt>
      <Txt x={two ? x + 12 : x + 12 + mw(addr, s) + 8} y={two ? y + 18 : y + 7} s={s} w={700} anchor="start" fill={SEC}>{typ(name, pName)}</Txt>
      {fault > 0.001 && <Mark kind="fault" x={two ? x + w - 6 : x + w - 16} y={two ? y - h / 2 + 4 : y} s={0.6} o={fault} />}
      {xx}
    </g>
  )
}
function SumFour({ A, P }) {
  const b = A.b, t = A.t, fs = P ? 19 : 20
  const G = sumGeo(P)
  const S = G.sites
  // ---- sites + links
  const northHi = io(A, 'news', 'block', 0.4)
  const linkPairs = [['HQ', 'North'], ['HQ', 'South'], ['North', 'South']]
  const nameAt = (id, [x, y]) => (P ? [x, y - 30, 'middle'] : id === 'HQ' ? [x + 34, y + 7, 'start'] : id === 'North' ? [x, y - 26, 'middle'] : undefined)
  // ---- LAN chips (b0)
  const chipO = i => (i === 0 ? 1 : A.p(['grooming', 'pharmacy', 'boarding'][i - 1], 0.4))
  const missK = A.p('miss', 0.4) * (1 - A.p('opposite', 0.3))
  // ---- HQ's routing table card
  const [kx, ky, kw, kh] = G.card
  const cardO = P ? (1 - A.p('lab', 0.4)) + A.p('turn', 0.4) * 1 - (b >= 6 ? 0 : 0) : 1
  const cardOp = P ? clamp(b < 4 ? 1 : b === 4 ? 1 - A.p('lab', 0.4) : b === 5 ? 0 : A.p('turn', 0.4, 0.2)) : 1
  void cardO
  // route line text: /24 → /22 (b4 «hq») → /23 (b6 «twentythree») → /22 (b8 «there»)
  const pre = len => `S 10.1.0.0/${len} via 172.16.1.2`
  let routeText = pre(24), routeAmber = 0, routeCross = 0, routeOk = 0
  if (b >= 4 && A.on('hq')) routeText = pre(22)
  if (b === 4) routeAmber = A.on('hq') ? clamp(1 - (A.since('hq') - 1) / 0.4) : 0
  if (b >= 6 && A.on('twentythree')) { routeText = pre(23); routeAmber = b < 8 || !A.on('there') ? 1 : 0 }
  if (b === 7) routeCross = A.p('doesnt', 0.3) * (1 - A.p('bug', 0.3))
  if (b === 7) routeOk = A.p('bug', 0.35, 0, backOut)
  if (b === 8) routeOk = 0
  if (b === 8 && A.on('there')) { routeText = pre(22); routeAmber = 0; routeOk = A.p('there', 0.35, 0.2, backOut) }
  // b8: the /23 line dims while a dashed /21 line is discussed («twentyone» → «there»)
  const dim23 = b === 8 ? io(A, 'twentyone', 'there', 0.4) : 0
  const l21O = dim23
  const notesO = b === 8 && !P ? A.p('long', 0.4) : 0
  if (b >= 4 && b < 6 && A.on('hq')) routeOk = 0
  const retypeKey = b === 4 ? 'hq' : b === 6 ? 'twentythree' : b === 8 ? 'there' : null
  // only the prefix length and what follows retype; «there» swaps back without retyping
  const routeP = retypeKey && retypeKey !== 'there' && A.on(retypeKey) ? tp(A, retypeKey, routeText.slice(11)) : 1
  const lineHi = pulse(A, 'route', 1.3) + (b === 4 ? pulse(A, 'hq', 1.0) : 0)
  // the ping line (b1) and the rule lines (b8, desktop)
  const pingLineO = io(A, 'fails', 'block', 0.3)
  const rule1 = '/23 too long → misses 2', rule2 = '/21 too short → claims 4'
  // ---- pings on the map
  const hq = S.HQ, north = S.North
  const pingP = b === 1 ? A.p('ping', 1.6, 0, easeInOut) : 0
  const ping1 = b === 1 ? { stop: 0.38, fail: A.p('fails', 0.3) } : null
  const ping4 = b === 4 ? A.p('hq', 1.4, 0.8, easeInOut) : 0
  const ping7 = b === 7 ? A.p('reach', 1.4, 0, easeInOut) : 0
  const pingPath = [hq, north]
  // ---- b1: ghost route lines → the scrolling stack
  const ghO = b === 1 ? A.p('ghost3', 0.4) * (1 - A.p('explode', 0.5, 0.5)) : 0
  const sFifty = b === 1 ? sinceIn(A, 'fifty') : null
  const shakeX = b === 1 && sinceIn(A, 'explode') != null && !A.reduced ? 7 * Math.sin(A.since('explode') * 40) * clamp(1 - A.since('explode') / 0.5) : 0
  // ---- the AndLadder (b2 →)
  const L = G.lad
  const lab = i => A.p('block', 0.4, i * 0.12)
  const rowCues = ['zero', 'r1', 'r2', 'r3']
  const ladO = A.p('block', 0.4)
  const placeO = A.p('binary', 0.5)
  const glow6 = io(A, 'everything', 'same', 0.4)
  const out6 = A.p('same', 0.5) * (1 - A.p('change', 0.4))
  const amb = A.p('change', 0.4)
  const ringP = b === 3 && sinceIn(A, 'six') != null ? clamp(A.since('six') / 0.9) : 0
  // divider: after col 6 (b3 «six») → 7 (b6 «count») → 5 (b8 «twentyone») → 6 (b8 «there»)
  let divK = 6
  if (b === 6) divK = mix(6, 7, A.p('count', 0.8, 0, easeInOut))
  if (b === 7) divK = 7
  if (b === 8) divK = A.on('there') ? mix(5, 6, A.p('there', 0.8, 0, easeInOut)) : mix(7, 5, A.p('twentyone', 0.8, 0, easeInOut))
  const divO = A.p('six', 0.4)
  const qMode = b === 6 && A.on('count')
  let brSame = 'same: 6', brDiff = 'differ: 2', brK = 6
  if (b === 6 && A.on('count')) { brSame = '?'; brDiff = '?'; brK = 7 }
  if (b === 7) { brK = 7; brSame = A.on('seven') ? 'same: 7' : '?'; brDiff = A.on('seven') ? '1' : '?' }
  if (b === 8) { brK = A.on('there') ? 6 : A.on('twentyone') ? 5 : 7; brSame = `same: ${brK}`; brDiff = `${8 - brK}` }
  const brO = Math.max(A.p('six', 0.4), 0) * (P ? 1 : 1)
  const diffO = A.p('change', 0.4)
  const states = ri => {
    const st = {}
    for (let c = 0; c < 8; c++) {
      const e = {}
      if (c >= 6 && b <= 5) e.warn = amb
      if (c < 6 && ringP > 0 && ringP < 1) e.ring = ringP
      if (b === 8 && A.on('seven8') && !A.on('there') && c >= 5) e.warn = 0
      st[c] = e
    }
    return st
  }
  const rows = SUM_ROWS.map((bits, i) => ({ label: `10.1.${i}.`, value: bits, p: A.p(rowCues[i], 0.5, 0, lin), o: lab(i) }))
  const colHi = glow6 > 0.001 ? { from: 0, to: 6, o: glow6, style: 'glow' } : out6 > 0.001 ? { from: 0, to: 6, o: out6 * (1 + pulse(A, 'shared', 0.8)), style: 'outline' } : null
  const brackets = [
    { from: 0, to: brK, text: brSame, o: brO * (qMode ? 1 : 1) },
    { from: brK, to: 8, text: brDiff, o: Math.max(diffO * (b === 3 && !A.on('six') ? 1 : 1), 0) },
  ]
  if (b === 3 && !A.on('six')) brackets[0].o = 0
  // right-side bracket rows 0–1 (b7 «two7», fades b8 «opposite») — no text
  const rBr = b === 7 ? A.p('two7', 0.4) : b === 8 ? 1 - A.p('opposite', 0.4) : 0
  if (rBr > 0.001) brackets.push({ side: 'right', rows: [0, 1], o: rBr })
  // label "10.1." glow (b3 «sixteen»), header glow (b3 «th3»)
  const lblGlow = b === 3 ? io(A, 'sixteen', 'th3', 0.3) : 0
  const hdrGlow = b === 3 ? io(A, 'th3', 'change', 0.3) : 0
  const LG = andGeo(P, { rows: 4, width: 8, x0: L.x0, y0: L.y0, pitch: L.pitch, cell: L.cell, gap: L.gap })
  const cellsOf = r => LG[r][0]
  // ---- tag line + result chip (b3), fade on b4 «covers»
  const tlO = A.p('sixteen', 0.4) * (1 - A.p('covers', 0.4))
  const tlText = A.on('twentytwo') ? '16 bits + 6 = 22' : A.on('six') ? '16 bits + 6' : '16 bits'
  const resO = A.p('summary', 0.5) * (1 - A.p('covers', 0.4))
  // ---- b4: the bracket over the LAN chips, ✓, LabStrip, dock
  const rngO = b === 4 ? A.p('covers', 0.4) * (1 - A.p('lab', 0.4, P ? 0 : 99)) : 0
  const rngText = '10.1.0.0 – 10.1.3.255'
  const rngP = b === 4 ? (A.on('up') ? 1 : clamp(tp(A, 'covers', rngText) * 0.5)) : 0
  const labO = b === 4 ? A.p('lab', 0.5) : b === 5 ? 1 - A.p('shortcut', 0.4) : 0
  // ---- b5: shortcut card
  const scO = b === 5 ? A.p('shortcut', 0.4) : b === 6 ? 1 - A.p('turn', 0.3) : 0
  // [text, [cue, cue2?], kind]: kind 'cond' = inside the amber «works» outline
  const sc = P
    ? [['4 → 2 bits → /22 · 8 → 3 → /21', ['b5two', 's22', 'eight']], ['N: 1, 2, 4, 8 … · start: multiple of N', ['power', 'multiple'], 'cond'], ['here: 0 ÷ 4 ✓', ['here']]]
    : [['N networks → /24 − bits to count N', ['shortcut']], ['4 → 2 bits → /22 · 8 → 3 bits → /21', ['b5two', 's22', 'eight']], ['N must be 1, 2, 4, 8, 16 …', ['power'], 'cond'], ['first third octet: a multiple of N', ['multiple'], 'cond'], ['here: 0 ÷ 4 ✓', ['here']]]
  const zeroGlow = b === 5 ? io(A, 'here', '#6', 0.3) : 0
  // ---- b6–b8 chips: your turn, praise; phone rule chips; /23 label; ghost rows
  const turnO = P ? hold(A, 'turn', 2.5) : b === 6 ? A.p('turn', 0.4, 0, backOut) : b === 7 ? 1 - A.p('size', 0.3) : 0
  const praiseO = P ? hold(A, 'size', 2.5) : b === 7 ? A.p('size', 0.4) : b === 8 ? 1 - A.p('opposite', 0.3) : 0
  const l23O = b === 7 ? A.p('two7', 0.4) : b === 8 ? 1 - A.p('opposite', 0.4) : 0
  const l23 = '/23 = 10.1.0.0 – 10.1.1.255'
  const ghostO = b === 8 ? A.p('seven8', 0.5) * (1 - A.p('there', 0.4, 0.6)) : 0
  const notAtO = b === 8 ? A.p('exist', 0.4) * (1 - A.p('there', 0.4, 0.6)) : 0
  const rule1O = b === 8 ? (P ? hold(A, 'long', 2.5) : A.p('long', 0.4)) : 0
  const rule2O = b === 8 ? (P ? hold(A, 'short2', 2.5) : A.p('short2', 0.4)) : 0
  // ---- dock chip (card 2): ticks on «job»
  const card2 = deckCard('north')
  const ticked = b > 4 || (b === 4 && A.on('job'))
  const dockText = ticked ? card2.dockDone : card2.dock
  const dockO = P ? 1 - Math.max(turnO, praiseO, rule1O, rule2O, b === 3 ? hold(A, 'normal3', 2.6) : 0) : 1
  const pingIcon = (prog, ok, stopAt) => {
    if (prog <= 0.001) return null
    const q = Math.min(prog, stopAt ?? 1)
    const at = along(pingPath, q)
    return <Pkt x={at[0]} y={at[1]} t="ping" s={P ? 0.9 : 0.87} />
  }
  return (
    <g>
      {/* links + sites */}
      {linkPairs.map(([a, c]) => <Link key={a + c} a={S[a]} b={S[c]} t={t} reduced={A.reduced} ra={P ? 26 : 30} rb={P ? 26 : 30} />)}
      {['HQ', 'North', 'South'].map(id => <SiteBox key={id} P={P} x={S[id][0]} y={S[id][1]} hq={id === 'HQ'} name={id} nameAt={nameAt(id, S[id])} s={G.siteS} hi={id === 'North' ? northHi : 0} />)}
      {/* the LAN chips' hull + leader to North */}
      <Hull rect={G.hull} o={0.55} c={SEC} />
      <line x1={north[0]} y1={north[1] + (P ? 14 : 18)} x2={north[0]} y2={G.hull[1]} stroke={SEC} strokeWidth="2" opacity="0.8" />
      {LANS.map(([addr, name, cue], i) => {
        const [x, y] = G.chips[i]
        const hi = (i === 0 ? pulse(A, 'already', 1.4) : 0) + (b === 6 ? pulse(A, 'four', 1.0, i * 0.12) : 0) + (b === 4 ? pulse(A, 'exactly', 1.0) : 0)
        return <LanChip key={i} P={P} two={G.two} x={x} y={y} w={G.chipW} h={G.chipH} addr={addr} name={name} o={chipO(i)} pAddr={i === 0 ? 1 : tp(A, cue, addr)} hi={hi} fault={i >= 2 ? missK : 0} />
      })}
      {/* b4: the range bracket under the chips */}
      {rngO > 0.001 && (() => {
        const y = G.hull[3] + 4
        const x0 = G.hull[0] + 8, x1 = G.hull[2] - 8
        return (
          <g opacity={rngO}>
            <path d={`M ${x0} ${y - 6} L ${x0} ${y} L ${x1} ${y} L ${x1} ${y - 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            {P
              ? <Txt x={G.tag[0] - 14} y={G.tag[1]} s={19} w={800} mono>{typ(rngText, rngP)}</Txt>
              : <Txt x={276} y={y + 2} s={19} w={800} mono anchor="start">{typ(rngText, rngP)}</Txt>}
            <OkMark x={P ? G.tag[0] - 14 + mw(rngText, 19) / 2 + 22 : 276 + mw(rngText, 19) + 22} y={P ? G.tag[1] - 7 : y - 5} o={A.p('exactly', 0.35, 0, backOut)} s={0.75} />
          </g>
        )
      })()}
      {/* pings */}
      {b === 1 && pingIcon(pingP, null, ping1.stop)}
      {b === 1 && <Mark kind="fault" x={mix(hq[0], north[0], 0.38) + 30} y={mix(hq[1], north[1], 0.38) - 20} o={ping1.fail} s={0.8} />}
      {b === 4 && ping4 > 0.001 && (ping4 < 0.999 ? pingIcon(ping4) : <OkMark x={north[0] + (P ? 38 : 36)} y={north[1] + (P ? -6 : 26)} o={1} s={0.75} />)}
      {b === 7 && ping7 > 0.001 && (ping7 < 0.38 ? pingIcon(ping7, null, 0.38) : <Mark kind="fault" x={mix(hq[0], north[0], 0.38) + 30} y={mix(hq[1], north[1], 0.38) - 20} s={0.8} />)}
      {b === 7 && ping7 > 0.38 && pingIcon(0.38)}
      {/* HQ's routing table */}
      {cardOp > 0.001 && (
        <g opacity={cardOp} transform={shakeX ? `translate(${shakeX} 0)` : undefined}>
          <rect x={kx} y={ky} width={kw} height={kh} rx="10" fill={tint('var(--text-secondary)', 8)} stroke={SEC} strokeWidth="2" />
          {P
            ? <Txt x={G.cardTitle[0]} y={G.cardTitle[1]} s={19} w={800} anchor="start" fill={SEC} o={1 - ghostO}>HQ# show ip route</Txt>
            : <Txt x={kx + 14} y={G.cardLines[0]} s={20} w={700} mono anchor="start" fill={SEC}>HQ# show ip route</Txt>}
          {(() => {
            const ly = P ? G.cardLines[0] : G.cardLines[1]
            const x0 = kx + 14
            const tW = mw(routeText, fs)
            return (
              <g>
                {glowR(x0 - 4, ly - 20, tW + 8, 26, lineHi + routeAmber * 0.8, 6)}
                {routeAmber > 0.001 && <rect x={x0 - 6} y={ly - 21} width={tW + 12} height="28" rx="7" fill="none" stroke={WARN} strokeWidth="2.4" opacity={routeAmber} />}
                <Txt x={x0} y={ly} s={fs} w={800} mono anchor="start" o={1 - 0.6 * dim23}>{routeText.slice(0, 11) + typ(routeText.slice(11), routeP)}</Txt>
                {l21O > 0.001 && <g opacity={l21O}><rect x={x0 - 6} y={(P ? G.cardLines[1] : G.cardLines[2]) - 21} width={mw(pre(21), fs) + 12} height="28" rx="7" fill="none" stroke={WARN} strokeWidth="2" strokeDasharray="6 4" /><Txt x={x0} y={P ? G.cardLines[1] : G.cardLines[2]} s={fs} w={800} mono anchor="start">{pre(21)}</Txt></g>}
                <Mark kind="no" x={P ? kx + kw - 20 : x0 + tW + 22} y={ly - 7} o={routeCross} s={0.7} />
                <OkMark x={P ? kx + kw - 20 : x0 + tW + 22} y={ly - 7} o={routeOk} s={0.7} />
                {b === 7 && !P && A.on('bug') && <Txt x={x0 + tW + (P ? -30 : 44)} y={ly + (P ? -20 : 6)} s={19} w={800} anchor={P ? 'end' : 'start'} fill={OK} o={A.p('bug', 0.4, 0.2)}>bug found</Txt>}
              </g>
            )
          })()}
          {pingLineO > 0.001 && <Txt x={kx + 14} y={P ? G.cardLines[1] : G.cardLines[2]} s={fs} w={800} mono anchor="start" fill={FAULT_TEXT} o={pingLineO}>{typ('ping 10.1.2.1 .....', tp(A, 'fails', 'ping 10.1.2.1 .....'))}</Txt>}
        </g>
      )}
      {/* b8 (desktop): the two rules on a small notes card beside the ladder, not in the terminal */}
      {notesO > 0.001 && (() => {
        const [nx, ny, nw, nh] = G.notes
        return (
          <g opacity={notesO}>
            <rect x={nx} y={ny} width={nw} height={nh} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <Txt x={nx + 14} y={ny + 25} s={19} w={800} anchor="start">{typ(rule1, tp(A, 'long', rule1))}</Txt>
            <Txt x={nx + 14} y={ny + 51} s={19} w={800} anchor="start" o={rule2O}>{typ(rule2, tp(A, 'short2', rule2))}</Txt>
          </g>
        )
      })()}
      {/* b3 «normal3»: the book tag */}
      {b === 3 && <Tag x={G.normal[0]} y={G.normal[1]} anchor={P ? 'middle' : 'end'} text="page 7 · row by row" s={19} o={hold(A, 'normal3', 2.6)} />}
      {/* b1: ghost route lines → a scrolling stack */}
      {ghO > 0.001 && (() => {
        const els = []
        const base = P ? [40, 300] : [490, 400]
        const pitch = 34
        const n = sFifty == null ? 3 : 3 + Math.floor(clamp(sFifty / 1.8) * 12)
        const scroll = sFifty == null ? 0 : Math.min(sFifty, 2.2) * 26
        for (let k = 0; k < n; k++) {
          const y = base[1] + 26 - k * pitch + scroll * 0 - (k >= 3 ? 0 : 0)
          const yy = sFifty == null ? base[1] + k * pitch : base[1] + 2 * pitch - k * (pitch * 0.82) + scroll * 0.3
          void y
          if (yy < (P ? 262 : 118) || yy > (P ? 470 : 500)) continue
          const text = k < 3 ? `+ S 10.1.${k + 1}.0/24 …` : `+ S 10.${7 + Math.floor((k - 3) / 3)}.${((k - 3) % 3) + 1}.0/24 …`
          const o3 = k < 3 ? A.p('ghost3', 0.3, k * 0.25) : 0.8
          els.push(<g key={k} opacity={o3} transform={shakeX ? `translate(${shakeX * (k % 2 ? 1 : -1)} 0)` : undefined}>
            <rect x={base[0]} y={yy - 22} width={P ? 460 : 410} height="30" rx="7" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" />
            <Txt x={base[0] + 12} y={yy} s={19} w={700} mono anchor="start" fill={SEC}>{text}</Txt>
          </g>)
        }
        return (
          <g opacity={ghO}>
            {els}
            {sFifty != null && <Tag x={G.fifty[0]} y={G.fifty[1]} text="50 sites × …" s={20} tone="warn" o={A.p('fifty', 0.4)} />}
          </g>
        )
      })()}
      {/* the AndLadder */}
      <AndLadder P={P} rows={rows.map((r, i) => ({ ...r, state: states(i), o: r.o * (b === 7 && i >= 2 ? 1 : 1) }))} width={8} x0={L.x0} y0={L.y0} pitch={L.pitch} cell={L.cell} gap={L.gap}
        place={placeO} colHi={colHi} divider={{ k: divK, p: divO }} brackets={ladO > 0.001 ? brackets : []} o={ladO} />
      {/* header glow (third octet) and the "10.1." glow */}
      {ladO > 0.001 && hdrGlow > 0.001 && (() => { const g0 = cellsOf(0); return glowR(g0.x0 - 4, g0.y0 - 34, g0.x1 - g0.x0 + 8, 28, hdrGlow, 8) })()}
      {ladO > 0.001 && lblGlow > 0.001 && [0, 1, 2, 3].map(r => {
        const g0 = cellsOf(r)
        const x1 = P ? 24 + mw('10.1.', 19) : g0.x0 - 16 - mw('0.', 20)
        const x0 = P ? 24 : g0.x0 - 16 - mw('10.1.0.', 20)
        return <g key={r}>{glowR(x0, g0.y0 + 4, x1 - x0, g0.h - 8, lblGlow, 5)}</g>
      })}
      {/* rows 3–4 unreachable (b7) */}
      {missK > 0.001 && [2, 3].map(r => { const g0 = cellsOf(r); return <Mark key={r} kind="fault" x={P ? 128 : g0.x1 + 16} y={g0.y0 + g0.h / 2} o={missK} s={P ? 0.62 : 0.66} /> })}
      {/* «here»: the "0" row glows, "0 ÷ 4 ✓" */}
      {zeroGlow > 0.001 && (() => { const g0 = cellsOf(0); return glowR(P ? 20 : g0.x0 - 100, g0.y0, P ? 90 : 96, g0.h, zeroGlow, 6) })()}
      {/* tag line + result chip */}
      {tlO > 0.001 && <Txt x={G.tag[0]} y={G.tag[1]} s={P ? 21 : 22} w={800} mono o={tlO}>{tlText}</Txt>}
      {resO > 0.001 && <g opacity={resO}>
        <Tag x={G.res[0][0]} y={G.res[0][1]} text="10.1.0.0/22" mono s={P ? 21 : 22} tone="ok" hi={pulse(A, 'res22', 1.0) + pulse(A, 'looks3', 1.2)} />
        {G.res[1] && <Txt x={G.res[1][0]} y={G.res[1][1] + 6} s={19} w={700} mono fill={SEC} o={A.p('res22', 0.4)}>255.255.252.0</Txt>}
      </g>}
      {/* /23 label (b7) */}
      {l23O > 0.001 && <Txt x={G.tag[0]} y={G.tag[1]} s={19} w={800} mono o={l23O}>{typ(l23, b === 7 ? tp(A, 'two7', l23) : 1)}</Txt>}
      {/* b8 ghost rows 10.1.4 – 10.1.7 */}
      {ghostO > 0.001 && (P
        ? <g opacity={ghostO}>{G.ghostY.map((y, k) => <Txt key={k} x={24} y={y} s={19} w={800} mono anchor="start" fill={WARN} o={A.p('seven8', 0.3, k * 0.15)}>{`10.1.${k + 4}.`}</Txt>)}
          {notAtO > 0.001 && <g opacity={notAtO}><path d={`M 112 ${G.ghostY[0] - 18} L 120 ${G.ghostY[0] - 18} L 120 ${G.ghostY[3] + 4} L 112 ${G.ghostY[3] + 4}`} fill="none" stroke={PRI} strokeWidth="2.2" /><Txt x={136} y={(G.ghostY[1] + G.ghostY[2]) / 2 + 2} s={19} w={800} anchor="start">not at North</Txt></g>}
        </g>
        : <g>
          <AndLadder P={false} rows={[4, 5, 6, 7].map(k => ({ label: `10.1.${k}.`, ghost: true, o: A.p('seven8', 0.3, (k - 4) * 0.15) }))} x0={G.ghost.x0} y0={G.ghost.y0} pitch={G.ghost.pitch} cell={G.ghost.cell} gap={G.ghost.gap} o={ghostO} />
          {notAtO > 0.001 && <g opacity={notAtO}>{(() => { const y0 = G.ghost.y0, y1 = G.ghost.y0 + 3 * G.ghost.pitch + 34, x = 916; return <><path d={`M ${x - 6} ${y0} L ${x} ${y0} L ${x} ${y1} L ${x - 6} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.2" /><Txt x={744} y={y1 + 24} s={19} w={800}>not at North</Txt></> })()}</g>}
        </g>)}
      {/* b4 LabStrip */}
      {labO > 0.001 && <LabStrip P={P} x={G.lab[0]} y={G.lab[1]} w={G.lab[2]} h={G.lab[3]} lab={22} text="One Route for Four" sub="opens three-clinic file · /22 on HQ" o={labO} p={b === 4 ? tp(A, 'lab', 'Lab 22 · One Route for Four') : 1} />}
      {/* b5 shortcut card */}
      {scO > 0.001 && (() => {
        const [sx, sy, sw, sh] = G.short
        const lines = sc
        const lh = P ? 28 : 28
        const firstY = P ? sy + 28 : sy + 28
        return (
          <g opacity={scO}>
            <rect x={sx} y={sy} width={sw} height={sh} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {P && <Txt x={G.cardTitle[0]} y={G.cardTitle[1]} s={19} w={800} anchor="start" fill={SEC}>Shortcut: N networks → /24 − bits</Txt>}
            {(() => {
              const ci = lines.map((l, j) => (l[2] === 'cond' ? j : -1)).filter(j => j >= 0)
              if (!ci.length) return null
              const y0 = firstY + ci[0] * lh - 22, y1 = firstY + ci[ci.length - 1] * lh + 9
              return <rect x={sx + 8} y={y0} width={sw - 16} height={y1 - y0} rx="8" fill="none" stroke={WARN} strokeWidth="2.2" opacity={A.p('works', 0.4)} />
            })()}
            {lines.map(([text, cues], j) => {
              const y = firstY + j * lh
              // a line typed in parts: the first part on cue 0, the rest on the last cue (4 → 2 bits … · 8 → 3 …)
              const cut = cues.length > 1 ? (P && j === 1 ? text.indexOf(' · ') : text.indexOf(' · 8')) : -1
              const p0 = tp(A, cues[0], text)
              const pp = cues.length > 1 && cut > 0 ? (A.on(cues[cues.length - 1]) ? clamp(cut / text.length + (1 - cut / text.length) * tp(A, cues[cues.length - 1], text.slice(cut))) : Math.min(p0, cut / text.length)) : p0
              const glowZ = j === lines.length - 1 ? pulse(A, 'zero4', 1.2) + pulse(A, 'here', 1.0, 0.6) : 0
              return (
                <g key={j}>
                  {glowR(sx + 10, y - 20, sw - 20, 28, glowZ, 7)}
                  <Txt x={sx + 18} y={y} s={19} w={700} anchor="start">{typ(text, pp)}</Txt>
                </g>
              )
            })}
          </g>
        )
      })()}
      {/* chips: your turn / praise (desktop dock lane's right end; phone the top lane) */}
      {turnO > 0.001 && <Tag x={P ? 270 : 920} y={P ? 46 : 48} anchor={P ? 'middle' : 'end'} text="your turn" s={19} tone="warn" o={turnO} />}
      {praiseO > 0.001 && <Tag x={P ? 270 : 920} y={P ? 46 : 48} anchor={P ? 'middle' : 'end'} text="count the block ✓" s={19} tone="ok" o={praiseO} />}
      {P && rule1O > 0.001 && <Tag x={270} y={46} text={rule1} s={19} o={rule1O} />}
      {P && rule2O > 0.001 && <Tag x={270} y={46} text={rule2} s={19} o={rule2O} />}
      {/* dock chip */}
      <Dock P={P} text={dockText} mark={ticked ? 'done' : 'open'} o={dockO} hi={b === 0 ? pulse(A, 'news', 1.2) : 0} />
      {b === 4 && burstAt(A, 'job', P ? 330 : 120, 47, 22)}
    </g>
  )
}

// ======================================================================================================================
// 14 · not-clean — When networks don't line up (`sum-messy`)
// ======================================================================================================================
const MESSY_ROWS = ['00000001', '00000010', '00000011', '00000100']
function messyGeo(P) {
  return P ? {
    lad: { x0: 150, y0: 290, pitch: 46, cell: 40, gap: 4 }, bar: { x0: 30, x1: 510, y: 526 }, thick: 36,
    card: [24, 572, 492, 68], cardLines: [600, 626], notNorth: [270, 616], bits: [270, 588, 'middle'], counter: [270, 600], lesson: [270, 46],
    sites: [[200, 190], [200, 290], [200, 390]],
  } : {
    lad: { x0: 600, y0: 150, pitch: 50, cell: 36, gap: 2 }, bar: { x0: 520, x1: 900, y: 440 }, thick: 40,
    card: [60, 360, 400, 128], cardLines: [394, 426, 458], notNorth: [805, 500], smallest: [710, 362], bits: [76, 324, 'start'], bitsCard: [60, 292, 400, 48], counter: [480, 504], lesson: [480, 92],
    sites: [[760, 200], [760, 290], [760, 380]],
  }
}
function SumMessy({ A, P }) {
  const b = A.b, fs = P ? 19 : 20
  const G = messyGeo(P)
  const L = G.lad
  const ladO = 1 - A.p('lesson', 0.4)
  // ---- the ladder: dims on «second», labels retype on «numbered», bits on «rows»
  const dim = A.p('second', 0.4) * (1 - A.p('numbered', 0.4))
  const relab = A.p('numbered', 0.5)
  const rows = [0, 1, 2, 3].map(i => {
    const newBits = A.on('rows')
    return {
      label: relab > 0.5 ? `10.1.${i + 1}.` : `10.1.${i}.`,
      value: newBits ? MESSY_ROWS[i] : A.on('numbered') ? '' : SUM_ROWS[i],
      p: newBits ? A.p('rows', 0.45, i * 0.4, lin) : 1,
      o: 1 - 0.55 * dim,
    }
  })
  const setO = 1 - A.p('second', 0.4)
  const LG = andGeo(P, { rows: 4, width: 8, x0: L.x0, y0: L.y0, pitch: L.pitch, cell: L.cell, gap: L.gap })
  const g0 = LG[0][0], g3 = LG[3][0]
  // the labels' bracket («up»)
  const upO = A.p('up', 0.4) * (1 - A.p('block', 0.4))
  const bx = P ? 116 : g0.x0 - 108
  // ---- the third-octet bar (b1 →)
  const barO = A.p('block', 0.5) * ladO
  const BG = blockGeo({ P, at: G.bar, range: [0, 8], thick: G.thick, outline: true })
  const X = v => BG.xOf(v)
  const fillP = A.p('one', 0.8, 0, lin)
  const claimO = A.p('claims', 0.5)
  const segs = [
    { from: 0, to: 4, kind: 'ghost' },
    { from: 4, to: 8, kind: 'ghost', hi: io(A, 'fourtoseven', 'longest', 0.4) },
    { from: 1, to: 5, kind: 'used', p: fillP },
    { from: 0, to: 1, kind: 'hole', o: claimO },
    { from: 5, to: 8, kind: 'hole', o: claimO },
  ]
  const flagO = A.p('multiple', 0.4)
  const flags = [0, 4, 8].map((v, j) => ({ at: v, text: '', o: A.p('multiple', 0.3, j * 0.25) }))
  // the amber outline: [1, 5) on «cross», grows to the smallest clean block [0, 8) on «smallest», fades on «three»
  const grow = A.p('smallest', 0.8, 0, easeInOut)
  const outO = A.p('cross', 0.4) * (1 - A.p('three', 0.4))
  const oa = mix(X(1), X(0), grow), ob = mix(X(5), X(8), grow)
  const outPulse = pulse(A, 'longest', 1.0)
  // tags
  const smallText = A.on('twentyone') ? '/21 = 0–7' : '0–7 · 8 networks'
  const smallO = P ? (A.on('twentyone') ? io(A, 'twentyone', 'wouldnt', 0.3) : io(A, 'smallest', 'twentyone', 0.3)) : io(A, 'smallest', 'three', 0.4)
  // b2 «bits3»: where /21 comes from (summarize b5's card style)
  const bitsText = '8 networks → 3 bits → /24 − 3 = /21'
  const bitsO = A.p('bits3', 0.4) * (1 - A.p('three', 0.4))
  const notNO = io(A, 'wouldnt', 'three', 0.4)
  // b3 rings, bracket over 2–3
  const ringAt = (key, vs) => { const s = sinceIn(A, key); if (s == null || A.reduced || s > 1) return null; const k = clamp(s / 1); return vs.map(v => <circle key={`${key}${v}`} cx={X(v + 0.5)} cy={BG.y - BG.thick / 2} r={mix(14, 30, k)} fill="none" stroke={PRI} strokeWidth="2.6" opacity={1 - k} />) }
  const br23O = A.p('mult3', 0.4) * (1 - A.p('lesson', 0.4))
  const clean = A.p('clean3', 0.5)
  // ---- the three routes card
  const [kx, ky, kw, kh] = G.card
  const cardO = A.p('three', 0.4) * (P ? 1 - A.p('site', 0.4) : 1)
  const routes = [['10.1.1.0/24', 'r1'], ['10.1.2.0/23', 'twentythree'], ['10.1.4.0/24', 'r4']]
  // ---- b4: lesson tag, sites, counter
  const lesO = A.p('lesson', 0.4)
  const lesText = A.on('cleanly') ? 'number on boundaries → one clean route' : 'number on boundaries'
  const lesP = A.on('cleanly') ? tp(A, 'cleanly', lesText) : tp(A, 'boundaries', lesText)
  const siteO = A.p('site', 0.5)
  const cntO = A.p('million', 0.4)
  const manyO = A.p('bigger', 0.4, 0, backOut)
  const lesW = tw('number on boundaries → one clean route', P ? 19 : 20, 0.56) + 30
  return (
    <g>
      {/* the ladder */}
      <AndLadder P={P} rows={rows} width={8} x0={L.x0} y0={L.y0} pitch={L.pitch} cell={L.cell} gap={L.gap} place={1}
        divider={{ k: 6, p: setO }} brackets={[{ from: 0, to: 6, text: 'same: 6', o: setO }, { from: 6, to: 8, text: 'differ: 2', o: setO }]} o={ladO} />
      {upO > 0.001 && <path d={`M ${bx - 6} ${g0.y0} L ${bx} ${g0.y0} L ${bx} ${g3.y0 + g3.h} L ${bx - 6} ${g3.y0 + g3.h}`} fill="none" stroke={PRI} strokeWidth="2.4" opacity={upO} transform={P ? undefined : `scale(-1 1) translate(${-2 * bx} 0)`} />}
      {/* the bar */}
      {barO > 0.001 && (
        <g opacity={barO}>
          <PlanBar P={P} at={G.bar} range={[0, 8]} thick={G.thick} block={1} labels="all" segs={segs} flags={flags} />
          {/* the starts 0, 4, 8: amber rings on their labels */}
          {flagO > 0.001 && [0, 4, 8].map((v, j) => <circle key={v} cx={X(v)} cy={BG.y + (P ? 24 : 25)} r="15" fill="none" stroke={WARN} strokeWidth="2.6" opacity={A.p('multiple', 0.3, j * 0.25)} />)}
          {outO > 0.001 && <g opacity={outO}>{glowR(oa - 6, BG.top - 7, ob - oa + 12, BG.thick + 14, outPulse, 8)}<rect x={oa - 6} y={BG.top - 7} width={ob - oa + 12} height={BG.thick + 14} rx="9" fill="none" stroke={WARN} strokeWidth="3.2" /></g>}
          {ringAt('r1', [1])}{ringAt('twentythree', [2, 3])}{ringAt('r4', [4])}
          {br23O > 0.001 && (() => {
            const a = X(2) + 3, c = X(4) - 3, y = BG.top - 12
            return (
              <g opacity={br23O}>
                {clean > 0.001 && <rect x={a} y={BG.top + 2} width={c - a} height={BG.thick - 4} rx="4" fill={OK} opacity={0.18 * clean} />}
                <path d={`M ${a} ${y + 6} L ${a} ${y} L ${c} ${y} L ${c} ${y + 6}`} fill="none" stroke={PRI} strokeWidth="2.4" />
                {!P && <Txt x={(a + c) / 2} y={y - 10} s={19} w={800}>{A.on('clean3') ? 'one block of 2 ✓' : '2 ÷ 2 ✓'}</Txt>}
              </g>
            )
          })()}
          {notNO > 0.001 && (P
            ? <Txt x={G.notNorth[0]} y={G.notNorth[1]} s={19} w={800} fill={WARN} o={notNO}>0, 5, 6, 7: not North’s</Txt>
            : <Txt x={X(6.5)} y={G.notNorth[1]} s={19} w={800} fill={WARN} o={notNO}>not North’s</Txt>)}
        </g>
      )}
      {bitsO > 0.001 && (
        <g opacity={bitsO}>
          {!P && <rect x={G.bitsCard[0]} y={G.bitsCard[1]} width={G.bitsCard[2]} height={G.bitsCard[3]} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />}
          <Txt x={G.bits[0]} y={G.bits[1]} s={19} w={700} anchor={G.bits[2]}>{typ(P ? '8 → 3 bits → /24 − 3 = /21' : bitsText, tp(A, 'bits3', bitsText))}</Txt>
        </g>
      )}
      {/* tags (desktop over the bar / phone the top lane) */}
      {smallO > 0.001 && (P
        ? <Tag x={270} y={46} text={smallText} s={19} tone="warn" o={smallO} />
        : <Tag x={G.smallest[0]} y={G.smallest[1]} text={smallText} s={19} tone="warn" o={smallO * barO} />)}
      {P && <Tag x={270} y={46} text="planning" s={19} o={hold(A, 'planning', 2.6)} />}
      {!P && <Tag x={920} y={48} anchor="end" text="planning" s={19} o={io(A, 'planning', 'lesson')} />}
      {P && <Tag x={270} y={46} text={A.on('clean3') ? 'one block of 2 ✓' : '2 ÷ 2 ✓'} s={19} tone="ok" o={io(A, 'mult3', 'lesson', 0.3)} />}
      {/* the three routes */}
      {cardO > 0.001 && (
        <g opacity={cardO}>
          <rect x={kx} y={ky} width={kw} height={kh} rx="10" fill={tint('var(--text-secondary)', 8)} stroke={SEC} strokeWidth="2" />
          {!P && <Txt x={kx + 4} y={ky - 10} s={19} w={800} anchor="start" fill={SEC}>3 routes instead</Txt>}
          {P
            ? [[routes[0], routes[1]], [routes[2]]].map((line, j) => (
              <Txt key={j} x={kx + 14} y={G.cardLines[j]} s={19} w={800} mono anchor="start">{line.map(([r, cue]) => (A.on(cue) ? typ(r, tp(A, cue, r)) : '')).filter(Boolean).join(' · ')}</Txt>
            ))
            : routes.map(([r, cue], j) => (
              <g key={j}>
                {!A.on(cue) && <rect x={kx + 12} y={G.cardLines[j] - 22} width={kw - 24} height="30" rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" />}
                <Txt x={kx + 20} y={G.cardLines[j]} s={20} w={800} mono anchor="start">{typ(r, tp(A, cue, r))}</Txt>
              </g>
            ))}
        </g>
      )}
      {/* b4 lesson */}
      {lesO > 0.001 && (
        <g opacity={lesO}>
          <rect x={G.lesson[0] - lesW / 2} y={G.lesson[1] - 19} width={lesW} height="36" rx="18" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
          <Txt x={G.lesson[0]} y={G.lesson[1] + 7} s={P ? 19 : 20} w={800}>{typ(lesText, lesP)}</Txt>
        </g>
      )}
      {siteO > 0.001 && G.sites.map(([x, y], i) => (
        <g key={i} opacity={A.p('site', 0.4, i * 0.2)}>
          <SiteBox P={P} x={x} y={y} hq={i === 0} name={['HQ', 'North', 'South'][i]} nameAt={[x - 40, y + 7, 'end']} s={0.9} />
          <Tag x={x + 40} y={y} anchor="start" text="one block" s={19} />
        </g>
      ))}
      {cntO > 0.001 && <g opacity={cntO}>
        <Txt x={G.counter[0]} y={G.counter[1]} s={P ? 21 : 22} w={800}>≈ 1,000,000 routes</Txt>
        <Txt x={G.counter[0] + tw('≈ 1,000,000 routes', P ? 21 : 22, 0.56) / 2 + 12} y={G.counter[1]} s={P ? 21 : 22} w={800} anchor="start" fill={WARN} o={manyO}>× many</Txt>
      </g>}
      {void fs}
    </g>
  )
}

// ======================================================================================================================
// 15 · private — Public and private (`rfc1918`)
// ======================================================================================================================
function privGeo(P) {
  return P ? {
    cloud: [270, 120, 0.6], cloudLbl: [270, 172, 'middle'], edgeY: 214, r1: [270, 214], clinic: [140, 236, 400, 324],
    fd: [232, 290], rec: [350, 290], chip: [265, 256], counter: [270, 356], pile: { x: 60, y: 386, cols: 14, step: 31, rows: 1 },
    unique: [148, 108], stop1: [146, 214], pub0: [430, 196],
    title0: [270, 360], slots0: [400, 440, 480], title1: [270, 96], nat: [318, 214], gw: [30, 196],
    head: 124, cols: [40], rows: [[160, 186], [222, 248], [284, 310]],
    tiles: { x: 270, y: 362, tile: { w: 70, h: 46, gap: 10, font: 24 } }, math: [270, 414, 'middle'],
    bar: { x0: 30, x1: 510, y: 470 }, thick: 36, edgeTagY: 498, chipLane: 540,
    bits1: { x: 50, y: 440 }, bits2: { x: 50, y: 530 }, bitsCell: 40, bitsGap: 4, bitsLbl: [[416, 466], [416, 556]], add240: [270, 612],
    doc: [24, 350, 492, 172], r1tag: [224, 186, 'end'], web: [430, 100, 0.5], webName: [430, 146, 'middle'], webTag: [506, 180, 'end'],
    isp: [270, 270, 160], ispLbl: [250, 214], homes: [[170, 400], [370, 400]], homeTagY: 436, behind: [270, 488],
  } : {
    cloud: [480, 120, 0.9], cloudLbl: [560, 126, 'start'], edgeY: 214, r1: [480, 214], clinic: [300, 238, 660, 334],
    fd: [350, 292], rec: [520, 292], chip: [592, 258], counter: [760, 72], pile: { x: 768, y: 104, cols: 5, step: 28, rows: 4 },
    unique: [350, 124], stop1: [340, 214], pub0: [524, 186],
    title0: [480, 380], slots0: [420, 456, 492], title1: [480, 96], nat: [536, 214], gw: [566, 190],
    head: 130, cols: [60, 400, 560], rows: [172, 214, 256],
    tiles: { x: 480, y: 334, tile: { w: 80, h: 44, gap: 14, font: 26 } }, math: [720, 342, 'start'],
    bar: { x0: 120, x1: 840, y: 436 }, thick: 40, edgeTagY: 384,
    bits1: { x: 117, y: 420 }, bits2: { x: 495, y: 420 }, bitsCell: 40, bitsGap: 4, add240: [669, 508],
    doc: [40, 350, 400, 166], r1tag: [506, 190, 'start'], web: [780, 110, 0.6], webName: [780, 152, 'middle'], webTag: [780, 178, 'middle'],
    isp: [720, 198, 140], ispLbl: [750, 166], homes: [[690, 330], [830, 330]], homeTagY: 368, behind: [760, 410],
  }
}
const PRIV_ROWS = [
  { range: '10.0.0.0/8', size: '16.7 M', use: 'big companies, cloud', cues: ['eight', 'million', 'cloud'] },
  { range: '172.16.0.0/12', size: '~1 M', use: '', cues: ['twelve', 'm2', null], start: 'seventytwo' },
  { range: '192.168.0.0/16', size: '65,536', use: 'homes, small offices', cues: ['r3', 'r3', 'homes'], start: 'ninetytwo' },
]
const LABEL_ROWS = [
  { dev: 'FrontDesk', addr: '192.168.10.11', type: 'private', cls: 'C', cue: 'frontdesk', clsCue: 'fc' },
  { dev: 'BookingWeb', addr: '10.20.1.10', type: 'private', cls: 'A', cue: 'bookingweb' },
  { dev: 'New building', addr: '172.16.40.130', type: 'private', cls: 'B', cue: 'building' },
  { dev: 'R1 internet', addr: '203.0.113.1', type: 'documentation', cls: 'C', cue: 'r1row', typeCue: 'doc6', clsSec: true },
]
function Rfc1918({ A, P }) {
  const b = A.b, t = A.t
  const G = privGeo(P)
  const fs = P ? 19 : 20
  // ---- the topology: b0–b1 (fades on «ranges»), back in b5–b6 («few» → «frontdesk»)
  const horO = 1 - A.p('ranges', 0.5)
  const retO = A.p('few', 0.5) * (1 - A.p('frontdesk', 0.4))
  const topoO = Math.max(horO, retO)
  // b6: the clinic side steps back (desktop dims, phone leaves) while the ISP picture builds
  const clinicO = 1 - A.p('cg', 0.5) * (P ? 1 : 0.65)
  const [cx, cy, cs] = G.cloud
  const pubK = A.p('public', 0.4) * (1 - A.p('few', 0.4))
  const uniqO = A.p('unique', 0.4) * horO
  const cntO = A.p('space0', 0.4) * (P ? 1 - A.p('rfc1918', 0.4) : horO)
  const cntText = A.on('billion') ? 'all of IPv4: ≈ 4.3 billion' : 'all of IPv4:'
  const pileN = 20 * A.p('devices', 1.1, 0, lin)
  const pileO = 1 - A.p('rfc1918', 0.4)
  const [ox0, oy0, ox1, oy1] = G.clinic
  const sameO = A.p('same', 0.4) * horO
  const others = !P ? [[60, 238, 260, 334], [700, 238, 900, 334]] : []
  const othO = A.p('thousands', 0.5) * horO
  // the packet: «refuse» FrontDesk → the edge line left of R1, turned back (neutral ✕); «nat» … «pub1» a public chip from
  // R1's right side to the cloud ✓
  const fd = G.fd, r1 = G.r1
  const path1 = [fd, G.stop1]
  const k1 = b === 1 ? A.p('refuse', 1.0, 0, easeInOut) * (1 - A.p('nat', 0.3)) : 0
  const ref = b === 1 ? A.p('refuse', 0.3, 1.0) * (1 - A.p('nat', 0.3)) : 0
  const path2 = P ? [G.pub0, [430, 140], [330, 112]] : [G.pub0, [cx + 56, cy + 20]]
  const k2 = b === 1 ? A.p('pub1', 1.3, 0, easeInOut) : 0
  const passed = b === 1 ? A.p('pub1', 0.3, 1.3) * (1 - A.p('ranges', 0.3)) : 0
  const pubChipO = b === 1 ? A.p('nat', 0.4, 0.6) * (1 - passed) : 0
  const natO = A.p('nat', 0.4) * horO
  const gwO = A.p('gateway', 0.4) * horO
  // ---- title + slots → table (fade on «few»)
  const titleO = A.p('rfc1918', 0.4) * (1 - A.p('few', 0.4))
  const mv = A.p('ranges', 0.8, 0, easeInOut)
  const tX = mix(G.title0[0], G.title1[0], mv), tY = mix(G.title0[1], G.title1[1], mv)
  const tbl1O = 1 - A.p('few', 0.4)
  // ---- b3: bits, trap row, tiles, math, bar
  const trapO = A.p('trap', 0.4) * (1 - A.p('few', 0.4))
  const bitsO = 1 - A.p('second', 0.5)
  const tilesO = A.p('mask', 0.4) * (1 - A.p('few', 0.4))
  const fortyHi = A.p('forty', 0.4)
  const mathText = A.on('sixteen') ? '256 − 240 = 16' : '256 − 240'
  const mathO = A.p('block', 0.4) * (1 - A.p('few', 0.4))
  const barO = A.p('second', 0.5) * (1 - A.p('few', 0.4))
  const BG = blockGeo({ P, at: G.bar, range: [0, 48], thick: G.thick, outline: true })
  const X = v => BG.xOf(v)
  const edgeP = pulse(A, 'edges', 1.4)
  const e16 = A.p('starts', 0.4), e31 = A.p('thirtyone', 0.4)
  // ---- b4 chips
  const CH = [
    { v: 20, addr: '172.20.5.1', ok: true, word: 'private', cue: 'twenty', at: [430, 'start'] },
    { v: 32, addr: '172.32.0.1', ok: false, word: 'public', cue: 'thirtytwo', at: [610, 'start'] },
    { v: 15, addr: '172.15.0.1', ok: false, word: 'public', cue: 'fifteen', at: [335, 'end'] },
  ]
  const nextCue = { twenty: 'thirtytwo', thirtytwo: 'fifteen', fifteen: 'sixtynine' }
  const clinicChipO = (P ? hold(A, 'clinic', 2.5) : A.p('clinic', 0.4) * (1 - A.p('sixtynine', 0.3))) * (1 - A.p('few', 0.4))
  const s169O = A.p('sixtynine', 0.4) * (1 - A.p('few', 0.4))
  const only4 = io(A, 'only4', 'sixtynine', 0.3) + pulse(A, 'edges', 1.4)
  // ---- b5: the documentation card, R1's tag, WebHost (fade on b6 «cg»)
  const b5O = 1 - A.p('cg', 0.4)
  const docO = A.p('ordinary', 0.4) * b5O
  const docs = ['192.0.2.0/24', '198.51.100.0/24', '203.0.113.0/24']
  const r1TagO = A.p('r1s', 0.4) * b5O
  const webO = A.p('wh5', 0.5) * b5O
  // ---- b6: the ISP, carrier-grade NAT
  const ispK = A.p('providers', 0.8, 0, easeInOut)
  const ispO = A.p('cg', 0.4) * (1 - A.p('frontdesk', 0.4))
  const homesO = A.p('hides', 0.5) * ispO
  const cgText = 'carrier-grade NAT · 100.64.0.0/10'
  const homeHi = pulse(A, 'home', 1.6)
  // ---- b7 label table
  const lblO = A.p('frontdesk', 0.5)
  // ---- dock chip (card 4)
  const card4 = deckCard('labels')
  const dDone = A.on('done')
  const dockO = P ? 1 - clinicChipO : 1
  // the b3 bit rows
  const g1 = bitGeo(P, { n: 8, mode: 'row8', x: G.bits1.x, y: G.bits1.y, cell: G.bitsCell, cellH: P ? 40 : 34, gap: G.bitsGap })
  const g2 = bitGeo(P, { n: 8, mode: 'row8', x: G.bits2.x, y: G.bits2.y, cell: G.bitsCell, cellH: P ? 40 : 34, gap: G.bitsGap })
  const lit = [0, 1, 2, 3].filter(i => A.p('worth', 0.2, 0.7 + 0.55 * i) > 0.5)
  const add240 = '128 + 64 + 32 + 16 = 240'
  return (
    <g>
      {/* ===== the topology (b0–b1, back in b5–b6) ===== */}
      {topoO > 0.001 && (
        <g opacity={topoO}>
          <Dev type="cloud" x={cx} y={cy} s={cs} hi={pulse(A, 'internet', 1.2)} />
          <Lt x={G.cloudLbl[0]} y={G.cloudLbl[1]} s={fs} w={800} anchor={G.cloudLbl[2]} fill={SEC} o={1 - pubK}>internet</Lt>
          <Lt x={G.cloudLbl[0]} y={G.cloudLbl[1]} s={fs} w={800} anchor={G.cloudLbl[2]} o={pubK}>public addresses</Lt>
          <g opacity={clinicO}>
            <line x1={P ? 30 : 60} y1={G.edgeY} x2={P ? 510 : 900} y2={G.edgeY} stroke={SEC} strokeWidth="2.4" strokeDasharray="10 7" />
            {!P && <Txt x={60} y={G.edgeY - 10} s={19} w={700} anchor="start" fill={SEC} o={horO}>edge</Txt>}
            <Dev type="router" x={r1[0]} y={r1[1]} s={P ? 0.55 : 0.65} />
            <Lt x={r1[0] - (P ? 24 : 28)} y={r1[1] + 7} s={19} w={800} anchor="end">R1</Lt>
            <Box x={ox0} y={oy0} w={ox1 - ox0} h={oy1 - oy0} rx={14} fill="none" dash />
            <Txt x={ox0 + 12} y={oy1 - 10} s={19} w={700} anchor="start" fill={SEC}>clinic</Txt>
            <Dev type="pc" x={G.fd[0]} y={G.fd[1]} s={P ? 0.5 : 0.55} />
            <Dev type="server" x={G.rec[0]} y={G.rec[1]} s={P ? 0.45 : 0.5} />
            {!P && <Lt x={G.fd[0] + 24} y={G.fd[1] + 7} s={19} w={700} anchor="start">FrontDesk</Lt>}
            {!P && <Lt x={G.rec[0] + 20} y={G.rec[1] + 7} s={19} w={700} anchor="start">Records</Lt>}
          </g>
        </g>
      )}
      {/* b0–b1 extras */}
      {horO > 0.001 && (
        <g opacity={horO}>
          {uniqO > 0.001 && <g opacity={uniqO}><Tag x={G.unique[0]} y={G.unique[1]} text="unique" s={19} /><OkMark x={G.unique[0] + 58} y={G.unique[1]} s={0.7} /></g>}
          {natO > 0.001 && <Tag x={G.nat[0]} y={G.nat[1]} anchor="start" text="NAT" s={19} tone="warn" o={natO} />}
          {gwO > 0.001 && <Lt x={G.gw[0]} y={G.gw[1]} s={19} w={700} anchor="start" fill={SEC} o={gwO}>ch 1.3: NAT gateway</Lt>}
          {sameO > 0.001 && <Tag x={G.chip[0]} y={G.chip[1]} text="192.168.x" mono s={19} o={sameO} />}
          {others.map(([a, c, d, e], i) => (
            <g key={i} opacity={othO}>
              <Box x={a} y={c} w={d - a} h={e - c} rx={14} fill="none" dash />
              <Dev type="pc" x={(a + d) / 2 - 40} y={(c + e) / 2 + 14} s={0.45} />
              <Dev type="pc" x={(a + d) / 2 + 40} y={(c + e) / 2 + 14} s={0.45} />
              {sameO > 0.001 && <Tag x={(a + d) / 2} y={c + 20} text="192.168.x" mono s={19} o={sameO} />}
            </g>
          ))}
          {P && <Tag x={408} y={280} anchor="start" text="× 1,000s" s={19} o={othO} />}
          {k1 > 0.001 && (() => { const at = along(path1, k1); return <Pkt x={at[0]} y={at[1]} t="192.168.10.11" s={P ? 0.9 : 0.87} /> })()}
          {ref > 0.001 && <Mark kind="no" x={G.stop1[0]} y={G.edgeY - 32} o={ref} s={0.8} />}
          {pubChipO > 0.001 && (() => { const at = along(path2, k2); return <g opacity={pubChipO}><Pkt x={at[0]} y={at[1]} t="public" s={P ? 0.9 : 0.87} /></g> })()}
          {passed > 0.001 && <OkMark x={cx + (P ? 60 : 80)} y={cy - (P ? 22 : 26)} o={passed} s={0.8} />}
        </g>
      )}
      {cntO > 0.001 && <Txt x={G.counter[0]} y={G.counter[1]} s={P ? 21 : 20} w={800} o={cntO}>{cntText}</Txt>}
      {pileO > 0.001 && pileN > 0.001 && (
        <g opacity={pileO * horO}>
          {Array.from({ length: Math.ceil(pileN) }, (_, i) => {
            const pl = G.pile
            const col = i % pl.cols, row = Math.floor(i / pl.cols)
            const x = P ? pl.x + (i % 14) * pl.step : pl.x + col * pl.step
            const y = P ? pl.y : pl.y + row * 26
            const spill = P ? i >= 11 : row >= 3
            return <g key={i} opacity={clamp(pileN - i)} transform={`translate(${x} ${y}) scale(0.32)`}><Dev type="pc" x={0} y={0} s={1} stroke={spill ? WARN : undefined} /></g>
          })}
        </g>
      )}
      {/* ===== the RFC1918 title + three slots → the table ===== */}
      {titleO > 0.001 && <Txt x={tX} y={tY} s={P ? 22 : 24} w={800} o={titleO}>RFC1918 private ranges</Txt>}
      {tbl1O > 0.001 && A.on('private') && (
        <g opacity={tbl1O}>
          {[0, 1, 2].map(i => {
            const yS = G.slots0[i]
            const yT = P ? G.rows[i][0] : G.rows[i]
            const y = mix(yS, yT, mv)
            const so = A.p('private', 0.3, i * 0.15)
            const r = PRIV_ROWS[i]
            const x0 = P ? 30 : 48, x1 = P ? 510 : 912
            const rh = P ? (mv > 0.5 ? 56 : 30) : 32
            const rangeP = r.start ? (A.on(r.cues[0]) ? 1 : A.on(r.start) ? 0.45 * tp(A, r.start, r.range) : 0) : tp(A, r.cues[0], r.range)
            const sizeO = A.p(r.cues[1], 0.4)
            const useP = r.cues[2] ? tp(A, r.cues[2], r.use) : 0
            const trapK = i === 1 ? trapO : 0
            return (
              <g key={i} opacity={so}>
                <rect x={x0} y={y - 24} width={x1 - x0} height={rh} rx="8" fill="none" stroke={trapK > 0.001 ? WARN : SEC} strokeWidth={trapK > 0.001 ? 3 : 1.6} strokeDasharray={mv > 0.5 || rangeP > 0 ? undefined : '6 5'} opacity={trapK > 0.001 ? 1 : 0.6} />
                {i === 2 && only4 > 0.001 && glowR((P ? 44 : 62) + mw('192.', P ? 19 : 22), y - 20, mw('168', P ? 19 : 22), 24, only4, 5)}
                {P
                  ? <>
                    <Txt x={44} y={y} s={19} w={800} mono anchor="start">{typ(r.range, rangeP)}{sizeO > 0.5 ? `  · ${r.size}` : ''}</Txt>
                    {r.use && <Txt x={44} y={y + 26} s={19} w={600} anchor="start" fill={SEC}>{typ(r.use, useP)}</Txt>}
                  </>
                  : <>
                    <Txt x={62} y={y} s={22} w={800} mono anchor="start">{typ(r.range, rangeP)}</Txt>
                    <Txt x={G.cols[1]} y={y} s={20} w={800} mono anchor="start" o={sizeO}>{r.size}</Txt>
                    {r.use && <Txt x={G.cols[2]} y={y} s={20} w={700} anchor="start" fill={SEC}>{typ(r.use, useP)}</Txt>}
                  </>}
              </g>
            )
          })}
          {mv > 0.001 && <g opacity={mv}>
            {P
              ? <Txt x={30} y={G.head} s={19} w={800} anchor="start" fill={SEC}>Range · Size / Typical use</Txt>
              : ['Range', 'Size', 'Typical use'].map((h, j) => <Txt key={h} x={j === 0 ? 62 : G.cols[j]} y={G.head} s={19} w={800} anchor="start" fill={SEC}>{h}</Txt>)}
          </g>}
        </g>
      )}
      {/* clinic chip under row 3 / the 192.169 chip */}
      {!P && clinicChipO > 0.001 && <Tag x={560} y={290} anchor="start" text="clinic: 192.168.10.0/24" s={19} o={clinicChipO} />}
      {P && clinicChipO > 0.001 && <Tag x={270} y={46} text="clinic: 192.168.10.0/24" s={19} o={clinicChipO} />}
      {!P && s169O > 0.001 && <g opacity={s169O}><Tag x={560} y={290} anchor="start" text="192.169.1.1 · public" mono s={19} /><Mark kind="no" x={560 + tagW('192.169.1.1 · public', 19, true) + 22} y={290} s={0.7} /></g>}
      {/* b3: /12 = 8 bits + 4 more → 240 */}
      {b === 3 && bitsO > 0.001 && (
        <g opacity={bitsO}>
          <BitCells P={P} geo={g1} bits="11111111" typeP={A.p('bits8', 0.6, 0, lin)} netTo={8 * A.p('bits8', 0.8, 0.2)} o={A.p('bits8', 0.4)}
            brackets={P ? [] : [{ from: 0, to: 8, text: '8', o: A.p('bits8', 0.4, 0.6) }]} />
          <BitCells P={P} geo={g2} bits="11110000" typeP={A.p('worth', 0.6, 0, lin)} netTo={lit.length} o={A.p('worth', 0.4)} place={A.p('worth', 0.4)} placeHi={lit.map(i => i)}
            brackets={P ? [] : [{ from: 0, to: 4, text: '4 more', o: A.p('worth', 0.4, 2.8) }]} />
          {P && <Txt x={G.bitsLbl[0][0]} y={G.bitsLbl[0][1]} s={19} w={800} anchor="start" o={A.p('bits8', 0.4, 0.6)}>8 bits</Txt>}
          {P && <Txt x={G.bitsLbl[1][0]} y={G.bitsLbl[1][1]} s={19} w={800} anchor="start" o={A.p('worth', 0.4, 2.8)}>4 more</Txt>}
          {A.on('add240') && <Txt x={G.add240[0]} y={G.add240[1]} s={P ? 19 : 20} w={800} mono>{typ(add240, tp(A, 'add240', add240))}</Txt>}
        </g>
      )}
      {/* b3 mask tiles + block math */}
      <AddrTiles P={P} x={G.tiles.x} y={G.tiles.y} tile={G.tiles.tile} octets={['255', '240', '0', '0']} hi={fortyHi > 0.5 ? [1] : []} amber={fortyHi > 0.5 ? [1] : []} o={tilesO} />
      {mathO > 0.001 && <Txt x={G.math[0]} y={G.math[1]} s={P ? 21 : 22} w={800} mono anchor={G.math[2]} o={mathO}>{typ(mathText, A.on('sixteen') ? 1 : tp(A, 'block', mathText))}</Txt>}
      {barO > 0.001 && (
        <g opacity={barO}>
          <PlanBar P={P} at={G.bar} range={[0, 48]} thick={G.thick} block={16} labels="none" segs={[{ from: 16, to: 32, kind: 'used', p: A.p('second', 0.8, 0.2, lin) }]} />
          {!P && <Txt x={G.bar.x0 - 10} y={BG.y - 12} s={19} w={700} anchor="end" fill={SEC}>2nd</Txt>}
          {!P && <line x1={G.bar.x0 - 10 - tw('2nd', 19, 0.56)} y1={BG.y - 6} x2={G.bar.x0 - 10} y2={BG.y - 6} stroke={WARN} strokeWidth="2.6" opacity={A.p('second', 0.4, 0.3)} />}
          {P && <Txt x={G.bar.x0} y={BG.top - 10} s={19} w={700} anchor="start" fill={SEC}>2nd octet</Txt>}
          {[[16, '172.16', e16, 'start'], [32, '172.31', e31, 'end']].map(([v, text, o, an]) => o > 0.001 && (
            <g key={v} opacity={o}>
              {glowR(P ? X(v) - mw(text, 19) / 2 - 4 : X(v) - (an === 'end' ? mw(text, 20) + 8 : 0), G.edgeTagY - 20, mw(text, P ? 19 : 20) + 8, 26, edgeP + pulse(A, v === 16 ? 'starts' : 'thirtyone', 1.0), 6)}
              <Txt x={P ? X(v) : X(v) + (an === 'end' ? -4 : 4)} y={G.edgeTagY} s={P ? 19 : 20} w={800} mono anchor={P ? 'middle' : an}>{text}</Txt>
            </g>
          ))}
          {/* b4: chips on leaders */}
          {CH.map((c, j) => {
            const on = A.p(c.cue, 0.5, 0, backOut)
            if (on <= 0.001) return null
            const x = X(c.v)
            if (P) {
              const o = io(A, c.cue, nextCue[c.cue], 0.3)
              if (o <= 0.001) return null
              const text = `${c.addr} · ${c.word}`
              const W = tagW(text, 19, true) + 30
              const cxp = clamp(x, 24 + W / 2, 516 - W / 2)
              return (
                <g key={j} opacity={o}>
                  <line x1={x} y1={BG.y + 2} x2={cxp} y2={G.chipLane - 18} stroke={SEC} strokeWidth="1.6" />
                  <Tag x={cxp - 15} y={G.chipLane} text={text} mono s={19} />
                  <Mark kind={c.ok ? 'ok' : 'no'} x={cxp + W / 2 - 15} y={G.chipLane} s={0.65} />
                </g>
              )
            }
            const [ax, an] = c.at
            const dy = (1 - clamp(on)) * -16
            const W = mw(c.addr, 19) + 34
            const x0 = an === 'end' ? ax - W : ax
            return (
              <g key={j} transform={`translate(0 ${dy})`} opacity={clamp(on)}>
                <line x1={x} y1={BG.y + 2} x2={x0 + (an === 'end' ? W - 10 : 10)} y2={452} stroke={SEC} strokeWidth="1.6" />
                <Txt x={x0} y={472} s={19} w={800} mono anchor="start">{c.addr}</Txt>
                <Mark kind={c.ok ? 'ok' : 'no'} x={x0 + mw(c.addr, 19) + 20} y={466} s={0.6} />
                <Txt x={x0} y={496} s={19} w={800} anchor="start" fill={c.ok ? PRI : SEC}>{c.word}</Txt>
              </g>
            )
          })}
          {P && s169O > 0.001 && <g opacity={s169O}><Tag x={255} y={G.chipLane} text="192.169.1.1 · public" mono s={19} /><Mark kind="no" x={255 + tagW('192.169.1.1 · public', 19, true) / 2 + 18} y={G.chipLane} s={0.65} /></g>}
        </g>
      )}
      {/* ===== b5: the documentation ranges, R1's internet side, WebHost ===== */}
      {docO > 0.001 && (() => {
        const [dx, dy, dw, dh] = G.doc
        const lx = dx + 16
        const ly = P ? [dy + 24, dy + 52, dy + 78, dy + 104, dy + 140] : [dy + 24, dy + 52, dy + 78, dy + 104, dy + 132, dy + 156]
        return (
          <g opacity={docO}>
            <rect x={dx} y={dy} width={dw} height={dh} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <Txt x={lx} y={ly[0]} s={19} w={800} anchor="start" fill={SEC}>not private · not public</Txt>
            {docs.map((d, j) => <Txt key={d} x={lx} y={ly[1 + j]} s={P ? 19 : 20} w={800} mono anchor="start" o={A.p('documentation', 0.3, j * 0.3)}>{typ(d, tp(A, 'documentation', d, j * 0.3))}</Txt>)}
            <g opacity={A.p('reserved', 0.4)}>
              <Txt x={lx} y={ly[4]} s={19} w={700} anchor="start">{typ('books, examples, labs only', tp(A, 'reserved', 'books, examples, labs only'))}</Txt>
            </g>
            <g opacity={A.p('never', 0.4)}>
              {P
                ? <><Mark kind="no" x={dx + dw - 166} y={ly[4] - 7} s={0.55} /><Txt x={dx + dw - 148} y={ly[4]} s={19} w={800} anchor="start">real internet</Txt></>
                : <><Mark kind="no" x={lx + 10} y={ly[5] - 7} s={0.55} /><Txt x={lx + 28} y={ly[5]} s={19} w={800} anchor="start">never on the real internet</Txt></>}
            </g>
            {(() => { const g = pulse(A, 'labs', 1.4); return g > 0.001 && <g opacity={g}><rect x={dx - 4} y={dy - 4} width={dw + 8} height={dh + 8} rx="15" fill="none" stroke={WARN} strokeWidth="8" opacity="0.3" /><rect x={dx} y={dy} width={dw} height={dh} rx="12" fill="none" stroke={WARN} strokeWidth="3" /></g> })()}
          </g>
        )
      })()}
      {r1TagO > 0.001 && <Tag x={G.r1tag[0]} y={G.r1tag[1]} anchor={G.r1tag[2]} text={A.on('r1ip') ? '203.0.113.1' : '? ? ?'} mono s={19} dash={!A.on('r1ip')} minW={90} o={r1TagO} />}
      {webO > 0.001 && (
        <g opacity={webO}>
          <line x1={cx + (P ? 36 : 50)} y1={cy - (P ? 0 : 22)} x2={G.web[0] - (P ? 14 : 18)} y2={G.web[1] - (P ? 0 : 16)} stroke={SEC} strokeWidth="2.4" />
          <Dev type="server" x={G.web[0]} y={G.web[1]} s={G.web[2]} />
          <Lt x={G.webName[0]} y={G.webName[1]} s={19} w={800} anchor={G.webName[2]} o={A.p('server5', 0.4)}>WebHost</Lt>
          {A.on('hundred5') && <Tag x={G.webTag[0]} y={G.webTag[1]} anchor={G.webTag[2]} text="198.51.100.10" mono s={19} p={tp(A, 'hundred5', '198.51.100.10')} />}
        </g>
      )}
      {/* ===== b6: carrier-grade NAT ===== */}
      {ispO > 0.001 && (() => {
        const [ix, iy, iw] = G.isp
        const sx = mix(P ? 600 : 1040, ix, ispK)
        const top = iy - 20, bot = iy + 20
        return (
          <g opacity={ispO}>
            {ispK > 0.95 && <line x1={P ? ix - 50 : ix - iw / 2} y1={P ? top : iy} x2={cx + (P ? -44 : 36)} y2={cy + (P ? 4 : 22)} stroke={SEC} strokeWidth="2.4" />}
            <g opacity={clamp(ispK * 1.5)}>
              <rect x={sx - iw / 2} y={top} width={iw} height="40" rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
              <Txt x={sx} y={iy + 7} s={20} w={900}>ISP</Txt>
            </g>
            {A.on('carriergrade') && (P
              ? <g>
                {glowR(G.ispLbl[0], G.ispLbl[1] + 26 - 19, tw('100.64.0.0/10', 19, 0.5), 26, pulse(A, 'range6', 1.4), 6)}
                <Lt x={G.ispLbl[0]} y={G.ispLbl[1]} s={19} w={800} anchor="start">{typ('carrier-grade NAT', clamp(A.p('carriergrade', 0.8, 0, lin) * 31 / 17))}</Lt>
                <Lt x={G.ispLbl[0]} y={G.ispLbl[1] + 26} s={19} w={800} anchor="start">{typ('100.64.0.0/10', clamp((A.p('carriergrade', 0.8, 0, lin) * 31 - 17) / 13))}</Lt>
              </g>
              : <g>
                {glowR(G.ispLbl[0] - tw(cgText, 19, 0.56) / 2 + tw('carrier-grade NAT · ', 19, 0.56), G.ispLbl[1] - 19, tw('100.64.0.0/10', 19, 0.5), 26, pulse(A, 'range6', 1.4), 6)}
                <Lt x={G.ispLbl[0]} y={G.ispLbl[1]} s={19} w={800}>{typ(cgText, A.p('carriergrade', 0.8, 0, lin))}</Lt>
              </g>)}
            {homesO > 0.001 && G.homes.map(([hx, hy], i) => (
              <g key={i} opacity={homesO}>
                <line x1={hx} y1={hy - 16} x2={ix + (i ? 20 : -20)} y2={bot} stroke={SEC} strokeWidth="2" />
                <Dev type="router" x={hx} y={hy} s={P ? 0.5 : 0.55} />
                <Tag x={hx} y={G.homeTagY} text={i === 0 && A.on('home') ? '100.64.12.7' : '100.64.x.x'} mono s={19} hi={i === 0 ? homeHi : 0} tone={i === 0 && A.on('home') ? 'warn' : undefined} />
              </g>
            ))}
            {homesO > 0.001 && <Txt x={(G.homes[0][0] + G.homes[1][0]) / 2} y={G.homes[0][1] + 7} s={19} w={700} fill={SEC} o={A.p('hides', 0.4, 0.4)}>homes</Txt>}
            {A.on('behind6') && <Txt x={G.behind[0]} y={G.behind[1]} s={19} w={800} o={A.p('behind6', 0.4)}>{typ('→ behind the ISP’s NAT', tp(A, 'behind6', '→ behind the ISP’s NAT'))}</Txt>}
          </g>
        )
      })()}
      {/* ===== b7: the label table ===== */}
      {lblO > 0.001 && (
        <g opacity={lblO}>
          {P
            ? <Txt x={30} y={124} s={19} w={800} anchor="start" fill={SEC}>Device · Address / Type · Class</Txt>
            : ['Device', 'Address', 'Type', 'Class'].map((h, j) => <Txt key={h} x={[60, 250, 480, 760][j]} y={150} s={19} w={800} anchor="start" fill={SEC}>{h}</Txt>)}
          {LABEL_ROWS.map((r, i) => {
            const ro = A.p(r.cue, 0.3)
            if (ro <= 0.001) return null
            const p = tp(A, r.cue, r.dev + r.addr)
            const typeP = r.typeCue ? tp(A, r.typeCue, r.type) : p
            const clsO = r.clsCue ? A.p(r.clsCue, 0.3) : r.typeCue ? A.p(r.typeCue, 0.3, 0.4) : A.p(r.cue, 0.3, 0.6)
            const cf = r.clsSec ? SEC : PRI
            if (P) {
              const y = 164 + i * 64
              return (
                <g key={i} opacity={ro}>
                  <Txt x={40} y={y} s={19} w={800} anchor="start">{typ(`${r.dev} · `, p)}<tspan fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{typ(r.addr, p)}</tspan></Txt>
                  <Txt x={40} y={y + 26} s={19} w={700} anchor="start" fill={SEC}>{typ(r.type, typeP)}{clsO > 0.5 ? ` · class ${r.cls}` : ''}</Txt>
                </g>
              )
            }
            const y = 196 + i * 46
            return (
              <g key={i} opacity={ro}>
                <Txt x={60} y={y} s={20} w={800} anchor="start">{typ(r.dev, p)}</Txt>
                <Txt x={250} y={y} s={20} w={800} mono anchor="start">{typ(r.addr, p)}</Txt>
                <Txt x={480} y={y} s={20} w={700} anchor="start">{typ(r.type, typeP)}</Txt>
                <Txt x={760} y={y} s={20} w={800} anchor="start" fill={cf} o={clsO}>{r.cls}</Txt>
              </g>
            )
          })}
        </g>
      )}
      <Dock P={P} text={dDone ? card4.dockDone : card4.dockHalf} mark={dDone ? 'done' : 'open'} o={dockO} hi={pulse(A, 'fourth', 1.2)} />
      {b === 7 && burstAt(A, 'done', P ? 330 : 64, 47, 22)}
      {void t}
    </g>
  )
}

// ======================================================================================================================
// 16 · apipa — 169.254: nobody answered (`apipa`)
// ======================================================================================================================
function apipaGeo(P) {
  return P ? {
    box: [340, 420, 176, 82], boxLines: [444, 468, 492], tabName: [430, 346, 'middle'], recTag: [96, 328], stamp: [250, 470], ghostLbl: [[430, 286], [430, 308]], ghostChip: [430, 196],
    probe: [330, 318], inUse: null, title: [34, 56, 'start'], sub: [[270, 532], [270, 556]], fwdTag: [236, 116, 'end'],
    hull: [26, 204, 514, 506], hullTag: [36, 200], trap: [270, 46], check: { x: 40, ys: [544, 572, 600, 628] },
    lab: [24, 562, 492, 70], pool: [110, 458, 'middle'], port: 0.22,
  } : {
    box: [570, 418, 184, 86], boxLines: [442, 466, 490], tabName: [700, 386, 'start'], recTag: [300, 330], stamp: [420, 470], ghostLbl: [[680, 256]], ghostChip: [680, 286],
    probe: [700, 330], inUse: [560, 474], title: [920, 120, 'end'], sub: [[920, 148], [920, 171], [920, 196]], fwdTag: [446, 116, 'end'],
    hull: [232, 214, 906, 510], hullTag: [246, 212], trap: [40, 176], check: { x: 40, ys: [170, 206, 242, 278] },
    lab: [40, 440, 520, 64], pool: [254, 384, 'end'], port: 0.22,
  }
}
const CHECKS = [['1 · link light', 'light'], ['2 · port on + VLAN', 'vlan'], ['3 · DHCP server + pool', 'pool'], ['4 · DHCP relay', 'relaying']]
function ApipaScene({ A, P }) {
  const b = A.b, t = A.t
  const G = apipaGeo(P)
  const L = lanGeo(P, 'center')
  const nd = id => L.nodes[id]
  const tab = nd('tablet'), sw = nd('SW1'), rec = nd('Records'), r1 = nd('R1')
  // ---- rings from the tablet
  const ring = (key, delay = 0, rMax = P ? 420 : 400, dur = 1.8) => {
    const s = sinceIn(A, key)
    if (s == null || A.reduced) return null
    const k = (s - delay) / dur
    if (k < 0 || k > 1) return null
    return <circle key={key + delay} cx={tab[0]} cy={tab[1]} r={20 + k * rMax} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="10 8" opacity={0.75 * (1 - k)} />
  }
  // ---- Records' DHCP tag
  const offO = A.p('answering', 0.4)
  const on = A.on('turn')
  const recPulse = pulse(A, 'why', 1.2) + pulse(A, 'off', 1.2) + (b === 3 ? 0 : 0)
  // ---- the address box
  const [bx, by, bw, bh] = G.box
  const boxO = A.p('dhcp', 0.4)
  const spin = b === 1 && A.on('random') && !A.on('sixteen')
  const r2 = k => String(((Math.floor(t * 13) * (k + 7) * 37) % 90) + 10)
  let line1 = 'DHCP: asking…'
  if (b > 1 || (b === 1 && A.on('random'))) line1 = spin ? `169.254.${r2(1)}.${r2(2)}` : '169.254.37.12'
  const real = A.on('real')
  if (real) line1 = '192.168.10.100'
  const l1Fault = !real && (b > 1 || A.on('sixteen'))
  const maskO = A.p('sixteen', 0.4) * (1 - A.p('real', 0.3))
  const gwO = A.p('gateway', 0.4) * (1 - A.p('real', 0.3))
  const stampO = A.p('symptom', 0.35, 0, backOut) * (1 - A.p('cable', 0.4))
  const boxTextO = 1
  const mapDim = 1 - 0.65 * stampO
  const inUseK = io(A, 'carries', 'apipa', 0.4)
  // ---- probe (b1)
  const probeO = io(A, 'checks', 'carries', 0.3)
  const probeOk = A.p('checks', 0.3, 1.6)
  // ---- title (b1) and sub
  const titleO = A.p('apipa', 0.4)
  const subO = A.p('automatic', 0.4) * (P ? 1 - A.p('cable', 0.4) : 1)
  const llO = A.p('linklocal', 0.4) * (P ? 1 - A.p('cable', 0.4) : 1)
  // ---- b2
  // b2's overlays leave on b3's first cue «wrong» so the stamp and the evidence box read cleanly
  const ghostO = A.p('talk', 0.4) * (1 - A.p('wrong', 0.4))
  const sameO = A.p('same', 0.4) * (1 - A.p('wrong', 0.4))
  const exK = b === 2 ? A.p('same', 1.2, 0.2, easeInOut) : 0
  const pk = b === 2 ? A.p('routers', 1.2, 0, easeInOut) : 0
  const refused = b === 2 ? A.p('forward', 0.3) : b > 2 ? 0 : 0
  const fwdO = (b === 2 ? A.p('forward', 0.4) : 0) * (1 - A.p('gateway', 0.4, 1.5))
  const hullO = A.p('segment', 0.5) * (1 - A.p('wrong', 0.4))
  // b4 «bcast4»: a broadcast ring from the tablet stops at R1 (⊗ «broadcasts stop here»)
  const bDist = Math.hypot(r1[0] - tab[0], r1[1] - tab[1])
  const bK = b === 4 ? A.p('bcast4', 1.3, 0, easeInOut) : 0
  const bO = b === 4 ? A.p('bcast4', 0.2) * (1 - A.p('relaying', 0.5, 0.6)) : 0
  const bRingO = 1 - A.p('bcast4', 0.5, 2.8)
  // ---- b3
  const trapO = P ? Math.max(hold(A, 'wrong', 3.6), hold(A, 'setting', 2.6)) : io(A, 'wrong', 'cable', 0.4)
  const trapText = A.on('setting') ? 'trap: not a setting' : 'trap'
  // ---- b4 checklist
  const chkO = 1 - A.p('lab', 0.4)
  const portHi = io(A, 'switch', 'running', 0.4)
  const portAt = [mix(sw[0], tab[0], G.port), mix(sw[1], tab[1], G.port)]
  // ---- b5
  const labO = A.p('lab', 0.5, 0.35)
  const poolText = A.on('fortynine') ? '.100 – .149' : '.100 –'
  const poolO = A.p('pool5', 0.4)
  // ---- dock chip (card 3)
  const card3 = deckCard('tablet')
  const solved = A.on('solved')
  const dockO = P ? 1 - trapO : 1
  const nodes = {
    tablet: { hi: io(A, 'tablet', 'dhcp', 0.4) + pulse(A, 'cable', 1.2), nameO: 0 },
    Records: { hi: pulse(A, 'running', 1.4) + pulse(A, 'turn', 1.2) },
    R1: { hi: pulse(A, 'subnet', 1.4), o: mapDim },
    SW1: { o: mapDim },
    FrontDesk: { o: mapDim },
    ghost: { o: ghostO, addrO: 0 },
  }
  const links = { 'SW1-tablet': { hi: io(A, 'cable', 'switch', 0.4) }, 'SW1-ghost': { o: ghostO } }
  const pings = []
  if (b === 2 && pk > 0.001) pings.push({ path: ['tablet', 'SW1', 'R1'], p: pk, stopAt: 0.86, ok: refused > 0.5 ? 'neutral' : null, label: '169.254' })
  return (
    <g>
      {/* the local-only hull (behind the map) */}
      {hullO > 0.001 && <Hull rect={G.hull} o={hullO} p={A.p('segment', 0.9, 0, lin)} />}
      {hullO > 0.001 && <Lt x={G.hullTag[0]} y={G.hullTag[1]} s={19} w={800} anchor="start" o={hullO * A.p('segment', 0.4, 0.6)}>local only</Lt>}
      {/* rings */}
      {ring('dhcp', 0.2)}{ring('watch', 0.1)}{ring('asked', 0.1, P ? 150 : 190, 1.2)}
      {bO > 0.001 && bRingO > 0.001 && <circle cx={tab[0]} cy={tab[1]} r={20 + (bDist - 40) * bK} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="10 8" opacity={0.7 * bO * bRingO} />}
      {bO > 0.001 && bK > 0.98 && <g opacity={bO}><Mark kind="no" x={r1[0] + (P ? 26 : 30)} y={r1[1] + (P ? 22 : 26)} s={0.7} /><Lt x={P ? 316 : G.fwdTag[0]} y={P ? 154 : G.fwdTag[1]} s={19} w={800} anchor={P ? 'start' : G.fwdTag[2]}>broadcasts stop here</Lt></g>}
      {b === 1 && ring('checks', 0, P ? 130 : 150, 1.1)}
      <LanMap P={P} t={t} reduced={A.reduced} layout="center" nodes={nodes} links={links} pings={pings} />
      {/* tablet name */}
      <Lt x={G.tabName[0]} y={G.tabName[1]} s={19} w={800} anchor={G.tabName[2]}>LobbyTablet</Lt>
      {/* Records' DHCP tag (above its icon) */}
      {offO > 0.001 && <g opacity={offO}>
        <Tag x={G.recTag[0]} y={G.recTag[1]} text={on ? 'DHCP: on' : 'DHCP: off'} s={19} tone={on ? undefined : 'fault'} hi={recPulse} />
        {b === 3 && A.on('why') && <Txt x={G.recTag[0] + tagW('DHCP: off', 19) / 2 + 16} y={G.recTag[1] + 8} s={24} w={900} fill={WARN} o={A.p('why', 0.3)}>?</Txt>}
      </g>}
      {/* pool chip (b5) */}
      {poolO > 0.001 && <Tag x={G.pool[0]} y={G.pool[1]} anchor={G.pool[2]} text={poolText} mono s={19} o={poolO} />}
      {/* the ghost (another APIPA device) */}
      {ghostO > 0.001 && (P
        ? <g opacity={ghostO}><Lt x={G.ghostLbl[0][0]} y={G.ghostLbl[0][1]} s={19} w={700}>another</Lt><Lt x={G.ghostLbl[1][0]} y={G.ghostLbl[1][1]} s={19} w={700}>APIPA device</Lt></g>
        : <Lt x={G.ghostLbl[0][0]} y={G.ghostLbl[0][1]} s={19} w={700} anchor="start" o={ghostO}>another APIPA device</Lt>)}
      {sameO > 0.001 && <Tag x={G.ghostChip[0]} y={G.ghostChip[1]} anchor={P ? 'middle' : 'start'} text="169.254.x.x" mono s={19} o={sameO} />}
      {b === 2 && exK > 0.001 && exK < 0.999 && (() => { const g = nd('ghost'); const q = exK < 0.5 ? exK * 2 : 2 - exK * 2; const x = mix(g[0], tab[0], q), y = mix(g[1], tab[1], q); return <circle cx={x} cy={y} r="7" fill={PRI} /> })()}
      {b === 2 && exK >= 0.999 && <OkMark x={(nd('ghost')[0] + tab[0]) / 2 + 22} y={(nd('ghost')[1] + tab[1]) / 2} s={0.7} o={sameO} />}
      {fwdO > 0.001 && <Lt x={G.fwdTag[0]} y={G.fwdTag[1]} s={19} w={800} anchor={G.fwdTag[2]} o={fwdO}>not forwarded</Lt>}
      {/* the probe */}
      {probeO > 0.001 && <g opacity={probeO}><Tag x={G.probe[0]} y={G.probe[1]} anchor={P ? 'middle' : 'start'} text="anyone at .37.12?" s={19} />{probeOk > 0.001 && <OkMark x={G.probe[0] + (P ? tagW('anyone at .37.12?', 19) / 2 + 18 : tagW('anyone at .37.12?', 19) + 18)} y={G.probe[1]} s={0.7} o={probeOk} />}</g>}
      {/* the address box */}
      {boxO > 0.001 && (
        <g opacity={boxO}>
          {glowR(bx, by, bw, bh, inUseK, 10)}
          <rect x={bx} y={by} width={bw} height={bh} rx="10" fill="var(--surface)" stroke={real ? OK : SEC} strokeWidth="2" />
          <g opacity={boxTextO}>
            <Txt x={bx + 12} y={G.boxLines[0]} s={19} w={800} mono={line1[0] !== 'D'} anchor="start" fill={l1Fault ? FAULT_TEXT : PRI}>{real ? typ(line1, tp(A, 'real', line1)) : line1}</Txt>
            <Txt x={bx + 12} y={G.boxLines[1]} s={19} w={700} mono anchor="start" fill={SEC} o={maskO}>255.255.0.0</Txt>
            <Txt x={bx + 12} y={G.boxLines[2]} s={19} w={700} anchor="start" fill={SEC} o={gwO}>{typ('gateway: none', tp(A, 'gateway', 'gateway: none'))}</Txt>
          </g>
          {real && <OkMark x={P ? bx + bw - 14 : bx + bw + 20} y={P ? by - 4 : by + 24} o={A.p('real', 0.35, 0.6, backOut)} s={0.75} />}
        </g>
      )}
      {G.inUse && inUseK > 0.001 && <Tag x={G.inUse[0]} y={G.inUse[1]} anchor="end" text="in use? no ✓" s={19} o={inUseK} />}
      {stampO > 0.001 && (() => {
        const [cxs, cys] = G.stamp
        const lines = P ? ['SYMPTOM', 'DHCP failed'] : ['SYMPTOM: DHCP failed']
        const W = P ? 136 : tw(lines[0], 20, 0.62) + 28, H = P ? 70 : 40
        const lx0 = cxs + W / 2 + 4, ly0 = cys - (P ? 4 : 10)
        return (
          <>
          <g opacity={stampO * A.p('symptom', 0.3, 0.35)}>
            <line x1={lx0} y1={ly0} x2={bx - 8} y2={by + bh / 2} stroke={FAULT} strokeWidth="2.4" />
            <path d={`M ${bx - 4} ${by + bh / 2} l -11 -6 l 0 12 Z`} fill={FAULT} />
          </g>
          <g opacity={stampO} transform={`rotate(${P ? -3 : -6} ${cxs} ${cys}) translate(${cxs} ${cys}) scale(${mix(1.3, 1, stampO)}) translate(${-cxs} ${-cys})`}>
            <rect x={cxs - W / 2} y={cys - H / 2} width={W} height={H} rx="8" fill="var(--surface)" stroke={FAULT} strokeWidth="3" />
            {lines.map((l, j) => <Txt key={j} x={cxs} y={cys + (P ? (j ? 26 : -8) : 7)} s={P ? 19 : 20} w={900} fill={FAULT_TEXT}>{l}</Txt>)}
          </g>
          </>
        )
      })()}
      {/* APIPA title */}
      {titleO > 0.001 && <Txt x={G.title[0]} y={G.title[1]} s={26} w={900} anchor={G.title[2]} o={titleO}>APIPA</Txt>}
      {P
        ? <g>
          <Txt x={G.sub[0][0]} y={G.sub[0][1]} s={19} w={700} fill={SEC} o={subO}>{typ('Automatic Private IP Addressing', tp(A, 'automatic', 'Automatic Private IP Addressing'))}</Txt>
          <Txt x={G.sub[1][0]} y={G.sub[1][1]} s={19} w={800} o={llO}>= IPv4 link-local</Txt>
        </g>
        : <g>
          <Txt x={G.sub[0][0]} y={G.sub[0][1]} s={19} w={700} anchor="end" fill={SEC} o={subO}>Automatic Private</Txt>
          <Txt x={G.sub[1][0]} y={G.sub[1][1]} s={19} w={700} anchor="end" fill={SEC} o={subO * A.p('automatic', 0.4, 0.5)}>IP Addressing</Txt>
          <Txt x={G.sub[2][0]} y={G.sub[2][1]} s={19} w={800} anchor="end" o={llO}>= IPv4 link-local</Txt>
        </g>}
      {/* the trap tag */}
      {trapO > 0.001 && <Tag x={G.trap[0]} y={G.trap[1]} anchor={P ? 'middle' : 'start'} text={trapText} s={19} tone="warn" o={trapO} />}
      {/* Fa0/6 */}
      {portHi > 0.001 && <g opacity={portHi}><circle cx={portAt[0]} cy={portAt[1]} r="13" fill={WARN} opacity="0.4" /><circle cx={portAt[0]} cy={portAt[1]} r="6" fill={PRI} /><Lt x={portAt[0] - 12} y={portAt[1] + 28} s={19} w={800} anchor="end">Fa0/6</Lt></g>}
      {/* the checklist */}
      {chkO > 0.001 && CHECKS.map(([text, cue], i) => {
        const o = A.p(cue, 0.3)
        if (o <= 0.001) return null
        const y = G.check.ys[i]
        return (
          <g key={i} opacity={o * chkO}>
            <Txt x={G.check.x} y={y} s={P ? 19 : 20} w={700} anchor="start">{typ(text, i === 3 ? A.p(cue, 0.5, 0, lin) : tp(A, cue, text))}</Txt>
            {i === 2 && <Txt x={G.check.x + tw(text, P ? 19 : 20, 0.56) + 14} y={y} s={19} w={800} anchor="start" o={A.p('c3', 0.35)}>← the fault</Txt>}
          </g>
        )
      })}
      {b === 5 && A.on('c3') && glowR(G.check.x - 6, G.check.ys[2] - 22, tw(CHECKS[2][0], P ? 19 : 20, 0.56) + 12, 30, (0.6 + pulse(A, 'c3', 1.0)) * A.p('c3', 0.3) * chkO, 8)}
      {/* LabStrip */}
      {labO > 0.001 && <LabStrip P={P} x={G.lab[0]} y={G.lab[1]} w={G.lab[2]} h={G.lab[3]} lab={20} text="What Kind of Address Is That?" sub="opens brightwater-1-6-map.pkt" o={labO} p={tp(A, 'lab', 'Lab 20 · What Kind of Address Is That?')} />}
      <Dock P={P} text={solved ? card3.dockDone : card3.dock} red={solved ? undefined : card3.dockRed} mark={solved ? 'done' : 'fault'} o={dockO} hi={pulse(A, 'third', 1.2)} />
      {b === 5 && burstAt(A, 'solved', P ? 210 : 64, 47, 22)}
    </g>
  )
}

// ======================================================================================================================
// 17 · loopback — 127: talking to yourself (`loopback`)
// ======================================================================================================================
// LoopPC: a PC with its 3-row software stack beside it, a cable down to a switch; `loop` = a packet that leaves the
// apps row, drops to TCP/IP and curls back up (never reaching the network card).
function loopGeo(P) {
  return P ? {
    pc: [118, 214, 1], stack: { x0: 196, x1: 356, ys: [140, 195, 250], h: 48 }, sw: [118, 420, 0.6], loopX: 404,
    chip: [286, 338], term: [24, 440, 492, 120], termLines: [474, 504, 534], br: [[40, 592], [40, 626]], notTested: [136, 382],
    further: [160, 426], noOut: [136, 386], prompt: [44, 150], title: [270, 74],
    head1: [270, 116], head2: [270, 394], r1: [270, 452], lb: [270, 512], lbW: 150, lbChip: [270, 562], sys: [270, 604], ne: [470, 352], smallPc: [430, 452],
    tickets: { x0: 24, x1: 516, ys: [116, 360], h: 210 }, settings: [362, 247], steady: [270, 634],
  } : {
    pc: [160, 250, 1.2], stack: { x0: 230, x1: 400, ys: [170, 225, 280], h: 50 }, sw: [160, 460, 0.8], loopX: 452,
    chip: [315, 372], term: [548, 150, 372, 180], termLines: [194, 228, 262], br: [[568, 374], [568, 410]], notTested: [176, 412],
    further: [214, 466], noOut: [176, 412], prompt: [76, 186], title: [480, 74],
    head1: [240, 140], head2: [700, 140], r1: [700, 236], lb: [700, 324], lbW: 160, lbChip: [700, 380], sys: [700, 422], ne: [480, 268], smallPc: [860, 236],
    tickets: { x0: 60, x1: 900, ys: [130, 300], h: 140 }, settings: [406, 278], steady: [700, 460],
  }
}
function LaptopIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="laptop">
      <rect x="-26" y="-22" width="52" height="34" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="3" />
      <rect x="-20" y="-16" width="40" height="22" rx="2" fill="var(--accent-blue)" fillOpacity="0.2" />
      <path d="M -34 14 L 34 14 L 30 22 L -30 22 Z" fill="var(--surface)" stroke={SEC} strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}
function LoopPC({ P, G, t, reduced, laptop = 0, rowHi = [], rowDim = [], cableDim = 0, cableHi = 0, swHi = 0, swO = 1, loopO = 0, loopK = -1, loopPulse = 0, settingsO = 0, settingsHi = 0 }) {
  const [px, py, ps] = G.pc
  const S = G.stack
  const names = ['apps', 'TCP/IP', 'network card']
  const loopPath = [[S.x1 - 30, S.ys[0] + S.h / 2], [S.x1 - 30, S.ys[1] + S.h / 2], [G.loopX - 8, S.ys[1] + S.h / 2 - 6], [G.loopX, (S.ys[0] + S.ys[1] + S.h) / 2], [G.loopX - 8, S.ys[0] + S.h / 2 + 6], [S.x1 + 4, S.ys[0] + S.h / 2]]
  const cy0 = py + 26 * ps + 4, cy1 = G.sw[1] - 16 * G.sw[2]
  return (
    <g data-obj="loop pc">
      {swO > 0.001 && <g opacity={swO}>
        <line x1={px} y1={cy0} x2={px} y2={cy1} stroke={SEC} strokeWidth="4" strokeLinecap="round" opacity={1 - 0.65 * cableDim} />
        {cableHi > 0.001 && <line x1={px} y1={cy0} x2={px} y2={cy1} stroke={WARN} strokeWidth="12" opacity={0.35 * cableHi} strokeLinecap="round" />}
        <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={G.sw[2]} t={t} reduced={reduced} hi={swHi} />
      </g>}
      <g opacity={1 - laptop}><Dev type="pc" x={px} y={py} s={ps} /></g>
      <LaptopIcon x={px} y={py} s={ps * 1.05} o={laptop} />
      {names.map((n, i) => {
        const y = S.ys[i]
        return (
          <g key={n} opacity={1 - 0.65 * clamp(rowDim[i] || 0)}>
            {glowR(S.x0, y, S.x1 - S.x0, S.h, rowHi[i] || 0, 8)}
            <rect x={S.x0} y={y} width={S.x1 - S.x0} height={S.h} rx="8" fill="var(--surface)" stroke={i === 1 ? PRI : SEC} strokeWidth={i === 1 ? 2.4 : 2} />
            <Txt x={S.x0 + 14} y={y + S.h / 2 + 7} s={P ? 19 : 20} w={800} anchor="start">{n}</Txt>
          </g>
        )
      })}
      {/* the computer's own address settings, between TCP/IP and the network card */}
      {settingsO > 0.001 && <Tag x={G.settings[0]} y={G.settings[1]} anchor="start" text="IP settings" s={19} o={settingsO} hi={settingsHi} />}
      {loopO > 0.001 && (() => {
        const d = loopPath.slice(1).map((q, i) => `${i ? 'L' : `M ${loopPath[1][0]} ${loopPath[1][1]} L`} ${q[0]} ${q[1]}`).join(' ')
        void d
        const a = [S.x1, S.ys[1] + S.h / 2], c = [S.x1 + 4, S.ys[0] + S.h / 2]
        return (
          <g opacity={loopO}>
            {loopPulse > 0.001 && <path d={`M ${a[0]} ${a[1]} C ${G.loopX + 18} ${a[1]}, ${G.loopX + 18} ${c[1]}, ${c[0] + 12} ${c[1]}`} fill="none" stroke={WARN} strokeWidth="12" opacity={0.35 * loopPulse} />}
            <path d={`M ${a[0]} ${a[1]} C ${G.loopX + 18} ${a[1]}, ${G.loopX + 18} ${c[1]}, ${c[0] + 12} ${c[1]}`} fill="none" stroke={PRI} strokeWidth="3" />
            <path d={`M ${c[0] + 2} ${c[1]} l 12 -7 l 0 14 Z`} fill={PRI} />
          </g>
        )
      })()}
      {loopK >= 0 && loopK <= 1 && (() => {
        const q = loopK < 0.4 ? [S.x1 - 40, mix(S.ys[0] + S.h / 2, S.ys[1] + S.h / 2, loopK / 0.4)] : (() => { const u = (loopK - 0.4) / 0.6; const a = [S.x1, S.ys[1] + S.h / 2], c = [S.x1 + 12, S.ys[0] + S.h / 2]; const bx = G.loopX + 18; const x = (1 - u) ** 3 * a[0] + 3 * (1 - u) ** 2 * u * bx + 3 * (1 - u) * u * u * bx + u ** 3 * c[0]; const y = (1 - u) ** 3 * a[1] + 3 * (1 - u) ** 2 * u * a[1] + 3 * (1 - u) * u * u * c[1] + u ** 3 * c[1]; return [x, y] })()
        return <circle cx={q[0]} cy={q[1]} r="9" fill={WARN} stroke="var(--background)" strokeWidth="2" />
      })()}
    </g>
  )
}
// TicketRows: ticket cards (number, lines with tone, a rotated stamp); desktop full-width rows, phone stacked.
function TicketRow({ P, x0, x1, y, h, num, lines = [], stamp, glyph, o = 1 }) {
  if (o <= 0.001) return null
  const lx = P ? 44 : 84
  return (
    <g opacity={o} data-obj={`ticket ${num}`}>
      <rect x={x0} y={y} width={x1 - x0} height={h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={lx} y={y + 28} s={19} w={800} anchor="start" fill={SEC}>{`Ticket ${num}`}</Txt>
      {lines.map((l, j) => dflt(l.o) > 0.001 && <Txt key={j} x={l.x ?? lx} y={y + (P ? 60 + j * 30 : 62 + j * 30)} s={P ? 19 : 21} w={700} mono={l.mono} anchor="start" o={dflt(l.o)} fill={l.tone === 'fault' ? FAULT_TEXT : l.tone === 'ok' ? OK : PRI}>{typ(l.text, dflt(l.p))}</Txt>)}
      {glyph}
      {stamp && dflt(stamp.p) > 0.001 && (() => {
        const sx = P ? 496 : 860, sy = P ? y + h - 26 : y + 40
        const W = tw(stamp.text, 19, 0.6) + 26
        const k = clamp(stamp.p)
        return (
          <g opacity={k} transform={`rotate(-4 ${sx - W / 2} ${sy}) translate(${sx - W / 2} ${sy}) scale(${mix(1.25, 1, k)}) translate(${-(sx - W / 2)} ${-sy})`}>
            <rect x={sx - W} y={sy - 17} width={W} height="34" rx="8" fill="var(--surface)" stroke={stamp.tone === 'warn' ? WARN : PRI} strokeWidth="2.6" />
            <Txt x={sx - W / 2} y={sy + 7} s={19} w={800}>{stamp.text}</Txt>
          </g>
        )
      })()}
    </g>
  )
}
function LoopbackScene({ A, P }) {
  const b = A.b, t = A.t
  const G = loopGeo(P)
  const S = G.stack
  // ---- the picture (b0–b4) fades on «tickets»
  const picO = 1 - A.p('tickets', 0.4)
  const titleO = A.p('loopback', 0.4)
  const loopO = A.p('leaves', 0.4, 1.2)
  const loopS = b === 0 ? sinceIn(A, 'leaves') : b === 1 ? sinceIn(A, 'ping') : null
  const loopK = loopS != null && loopS >= 0 && loopS <= 1.6 && !A.reduced ? loopS / 1.6 : -1
  const tcpHi = pulse(A, 'software', 1.4) + io(A, 'sw1', 'card', 0.4)
  const chipO = A.p('usual', 0.4)
  const chipText = A.on('localhost') ? '127.0.0.1 = localhost' : A.on('chip') ? '127.0.0.1' : ''
  const chipP = A.on('localhost') ? clamp(0.43 + 0.57 * tp(A, 'localhost', ' = localhost')) : tp(A, 'chip', '127.0.0.1')
  // b1
  const cardDim = A.p('card', 0.4) * (1 - A.p('cab1', 0.3))
  const notTestedO = io(A, 'card', 'cab1', 0.4)
  const cabSeq = b === 1 ? [pulse(A, 'cab1', 1.0, 0), pulse(A, 'cab1', 1.0, 0.4), pulse(A, 'cab1', 1.0, 0.8)] : [0, 0, 0]
  const furtherO = io(A, 'cab1', 'developers', 0.4)
  const br1O = io(A, 'fails', 'developers', 0.4)
  const br2O = io(A, 'works', 'developers', 0.4)
  // b2
  const laptop = A.p('laptop', 0.6, 0, easeInOut) * (1 - A.p('mixup', 0.6, 0, easeInOut))
  const promptO = A.p('developers', 0.35, 0, backOut) * (1 - A.p('mixup', 0.4))
  const noOutO = io(A, 'crosses', 'mixup', 0.4)
  // terminal / browser card
  const [tx, ty, twd, th] = G.term
  const termO = A.p('test', 0.4) * (1 - A.p('mixup', 0.4))
  const browserK = A.p('lh2', 0.5)
  const termLines = [['C:\\> ping 127.0.0.1', 'ping'], ['Reply from 127.0.0.1', 'testing'], ['Reply from 127.0.0.1', 'testing']]
  // b3–b4: the two halves
  const swO = P ? 1 - A.p('mixup', 0.4) : 1
  const head1O = A.p('address', 0.4)
  const rightO = A.p('interface', 0.4)
  const lbO = A.p('virtual', 0.4)
  const lbChipO = A.p('ordinary', 0.4)
  const plusO = A.p('added', 0.35, 0, backOut)
  const sysO = A.p('syslog', 0.4)
  const reachK = b === 4 ? A.p('reach', 1.1, 0, easeInOut) : b > 4 ? 1 : 0
  const neO = A.p('different', 0.4, 0, backOut)
  // ---- tickets
  const T = G.tickets
  const stackGlyph = (x, y, o) => o > 0.001 && (
    <g opacity={o}>
      {[0, 1, 2].map(j => <rect key={j} x={x} y={y + j * 14} width="44" height="11" rx="3" fill={j === 1 ? tint('var(--error)', 35) : 'var(--surface)'} stroke={j === 1 ? FAULT : SEC} strokeWidth="1.8" />)}
    </g>
  )
  const lbPts = [G.lb[0] - G.lbW / 2, G.lb[1] - 20]
  return (
    <g>
      {titleO > 0.001 && <Txt x={G.title[0]} y={G.title[1]} s={P ? 22 : 24} w={800} mono o={titleO * (1 - A.p('mixup', 0.4))}>127.0.0.0/8 · loopback</Txt>}
      {/* b3 «mixup»: the header names the mix-up (phone: two lines) */}
      {A.on('mixup') && (P
        ? <g opacity={A.p('mixup', 0.4, 0.2) * (1 - A.p('tickets', 0.4))}><Txt x={270} y={46} s={21} w={800}>loopback address ≠</Txt><Txt x={270} y={72} s={21} w={800}>loopback interface</Txt></g>
        : <Txt x={480} y={74} s={24} w={800} o={A.p('mixup', 0.4, 0.2) * (1 - A.p('tickets', 0.4))}>loopback address ≠ loopback interface</Txt>)}
      {A.on('tickets') && <Txt x={G.title[0]} y={G.title[1]} s={P ? 22 : 24} w={800} mono o={A.p('tickets', 0.4, 0.2)}>127.0.0.0/8 · loopback</Txt>}
      {picO > 0.001 && (
        <g opacity={picO}>
          <LoopPC P={P} G={G} t={t} reduced={A.reduced} laptop={laptop} rowHi={[0, tcpHi + pulse(A, 'itself', 1.2), cabSeq[0]]} rowDim={[0, 0, cardDim]}
            cableDim={cardDim} cableHi={cabSeq[1]} swHi={cabSeq[2]} swO={swO} loopO={loopO} loopK={loopK} loopPulse={pulse(A, 'itself', 1.2)}
            settingsO={io(A, 'settings1', 'developers', 0.4)} settingsHi={pulse(A, 'settings1', 1.4)} />
          {promptO > 0.001 && <StoryGlyph kind="prompt" x={G.prompt[0]} y={G.prompt[1]} s={1.2} o={promptO} />}
          {chipO > 0.001 && <Tag x={G.chip[0]} y={G.chip[1]} text={chipText || ' '} mono s={P ? 19 : 20} o={chipO} dash={!chipText} minW={150} p={chipP} />}
          {notTestedO > 0.001 && <Lt x={G.notTested[0]} y={G.notTested[1]} s={19} w={800} anchor="start" fill={SEC} o={notTestedO}>not tested</Lt>}
          {furtherO > 0.001 && <Lt x={G.further[0]} y={G.further[1]} s={19} w={800} anchor="start" o={furtherO}>check the rest</Lt>}
          {noOutO > 0.001 && <g opacity={noOutO * swO}><OkMark x={G.noOut[0] + 4} y={G.noOut[1] - 6} s={0.6} /><Lt x={G.noOut[0] + 22} y={G.noOut[1]} s={19} w={800} anchor="start">no traffic out</Lt></g>}
          {/* terminal → browser */}
          {termO > 0.001 && (
            <g opacity={termO}>
              <rect x={tx} y={ty} width={twd} height={th} rx="12" fill={tint('var(--text-secondary)', 8)} stroke={SEC} strokeWidth="2" />
              <g opacity={1 - browserK}>
                {termLines.map(([l, cue], j) => <Txt key={j} x={tx + 18} y={G.termLines[j]} s={P ? 19 : 20} w={700} mono anchor="start" o={j === 2 ? A.p(cue, 0.3, 0.5) : A.p(cue, 0.3)}>{typ(l, tp(A, cue, l, j === 2 ? 0.5 : 0))}</Txt>)}
              </g>
              {browserK > 0.001 && <g opacity={browserK}>
                {[0, 1, 2].map(j => <circle key={j} cx={tx + 22 + j * 16} cy={ty + 22} r="5" fill={SEC} />)}
                <rect x={tx + 14} y={ty + 40} width={twd - 28} height="40" rx="20" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
                <Txt x={tx + 32} y={ty + 67} s={P ? 19 : 20} w={800} mono anchor="start">{typ('http://localhost:8080', tp(A, 'lh2', 'http://localhost:8080'))}</Txt>
                <rect x={tx + 14} y={ty + 94} width={(twd - 28) * 0.6} height="10" rx="5" fill={SEC} opacity="0.3" />
              </g>}
            </g>
          )}
          {/* branches */}
          {br1O > 0.001 && <g opacity={br1O}><Mark kind="no" x={G.br[0][0] + 12} y={G.br[0][1] - 6} s={0.6} /><Txt x={G.br[0][0] + 32} y={G.br[0][1]} s={19} w={800} anchor="start">→ inside the PC</Txt></g>}
          {br2O > 0.001 && <g opacity={br2O}>
            <rect x={G.br[1][0] - 6} y={G.br[1][1] - 22} width={P ? 300 : 260} height="32" rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray={A.on('fine1') ? undefined : '6 5'} />
            {A.on('fine1') && <><OkMark x={G.br[1][0] + 12} y={G.br[1][1] - 6} s={0.6} /><Txt x={G.br[1][0] + 32} y={G.br[1][1]} s={19} w={800} anchor="start">{typ('→ TCP/IP running', tp(A, 'fine1', '→ TCP/IP running'))}</Txt></>}
          </g>}
          {/* the two halves */}
          {head1O > 0.001 && <Txt x={G.head1[0]} y={G.head1[1]} s={P ? 20 : 21} w={800} o={head1O}>{typ('loopback address', tp(A, 'address', 'loopback address'))}</Txt>}
          {rightO > 0.001 && (
            <g opacity={rightO}>
              <Txt x={G.head2[0]} y={G.head2[1]} s={P ? 20 : 21} w={800}>loopback interface</Txt>
              <Dev type="router" x={G.r1[0]} y={G.r1[1]} s={P ? 0.8 : 1} hi={pulse(A, 'r1s', 1.2)} />
              <Lt x={G.r1[0] - (P ? 32 : 40)} y={G.r1[1] + 7} s={19} w={800} anchor="end">R1</Lt>
              {lbO > 0.001 && <g opacity={lbO}>
                <line x1={G.r1[0]} y1={G.r1[1] + (P ? 24 : 30)} x2={G.r1[0]} y2={lbPts[1]} stroke={SEC} strokeWidth="2" strokeDasharray="5 4" />
                {glowR(lbPts[0], lbPts[1], G.lbW, 40, pulse(A, 'ten4', 1.4) + pulse(A, 'steady', 1.2), 10)}
                <rect x={lbPts[0]} y={lbPts[1]} width={G.lbW} height="40" rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 5" />
                <Txt x={G.lb[0]} y={G.lb[1] + 7} s={P ? 19 : 20} w={800}>Loopback0</Txt>
                {plusO > 0.001 && <g opacity={plusO}><circle cx={lbPts[0] + G.lbW} cy={lbPts[1]} r="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={lbPts[0] + G.lbW} y={lbPts[1] + 7} s={19} w={900}>+</Txt></g>}
              </g>}
              {lbChipO > 0.001 && <Tag x={G.lbChip[0]} y={G.lbChip[1]} text="10.255.255.1" mono s={P ? 19 : 20} o={lbChipO} hi={pulse(A, 'r1s', 1.2) + pulse(A, 'ordinary4', 1.2)} />}
              {b === 4 && A.on('steady') && <Lt x={G.steady[0]} y={G.steady[1]} s={19} w={800} o={A.p('steady', 0.4)}>{typ('always up → steady address', tp(A, 'steady', 'always up → steady address'))}</Lt>}
              {sysO > 0.001 && <Lt x={G.sys[0]} y={G.sys[1]} s={19} w={700} fill={SEC} o={sysO}>{typ('added in ch 1.4 · syslog test', tp(A, 'syslog', 'added in ch 1.4 · syslog test'))}</Lt>}
              <g opacity={A.p('reach', 0.4)}>
                <Dev type="pc" x={G.smallPc[0]} y={G.smallPc[1]} s={0.5} />
                {reachK > 0.001 && reachK < 0.999 && (() => { const a = [G.smallPc[0], G.smallPc[1] + 14], c = [lbPts[0] + G.lbW, G.lb[1]]; return <circle cx={mix(a[0], c[0], reachK)} cy={mix(a[1], c[1], reachK)} r="8" fill={WARN} stroke="var(--background)" strokeWidth="2" /> })()}
                {reachK >= 0.999 && <OkMark x={lbPts[0] + G.lbW + (P ? 26 : 30)} y={G.lb[1]} s={0.7} />}
              </g>
            </g>
          )}
          {neO > 0.001 && <Txt x={G.ne[0]} y={G.ne[1]} s={44} w={900} fill={WARN} o={neO}>≠</Txt>}
        </g>
      )}
      {/* ===== tickets (two) ===== */}
      {A.on('tickets') && (() => {
        const fixFirst = 'fix it first, before any cable'
        const t1 = { num: 1, lines: [{ text: P ? 'PC: can’t ping 127.0.0.1' : 'PC can’t ping 127.0.0.1', tone: 'fault', p: tp(A, 't2', 'PC can’t ping 127.0.0.1'), o: A.p('t2', 0.3) }, { text: fixFirst, p: tp(A, 'broken', fixFirst, 1.0), o: A.p('broken', 0.3, 1.0) }], stamp: { text: 'own stack broken', p: A.p('broken', 0.45, 0, backOut) } }
        const l3a = '192.168.10.105'
        const t2 = {
          num: 2,
          lines: P
            ? [{ text: l3a, mono: true, p: tp(A, 'five', l3a), o: A.p('five', 0.3) }, { text: 'neighbors OK ✓ · not APIPA', p: A.on('notap') ? 1 : clamp(tp(A, 'neighbors', 'neighbors OK ✓') * 0.55), o: A.p('neighbors', 0.3) }, { text: 'real clinic address ✓', tone: 'ok', p: tp(A, 'pool', 'real clinic address ✓'), o: A.p('pool', 0.3) }]
            : [{ text: l3a, mono: true, p: tp(A, 'five', l3a), o: A.p('five', 0.3) }, { text: 'neighbors OK ✓', p: tp(A, 'neighbors', 'neighbors OK ✓'), o: A.p('neighbors', 0.3) }],
          stamp: { text: 'check gateway + DNS', p: A.p('gateway', 0.45, 0, backOut) },
        }
        const ys = T.ys
        return (
          <g>
            <TicketRow P={P} x0={T.x0} x1={T.x1} y={ys[0]} h={T.h} {...t1} o={A.p('tickets', 0.4)} glyph={stackGlyph(P ? 440 : 400, ys[0] + (P ? 52 : 48), A.p('sw5', 0.4))} />
            {b === 5 && <g opacity={0.5 * A.p('tickets', 0.4, 0.5)}><rect x={T.x0} y={ys[1]} width={T.x1 - T.x0} height={T.h} rx="12" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="8 6" /><Txt x={P ? 44 : 84} y={ys[1] + 28} s={19} w={800} anchor="start" fill={SEC}>Ticket 2</Txt></g>}
            {b === 6 && <TicketRow P={P} x0={T.x0} x1={T.x1} y={ys[1]} h={T.h} {...t2} o={A.p('pc', 0.4)} />}
            {b === 6 && A.on('internet') && <Txt x={(P ? 44 : 84) + mw('192.168.10.105 ', P ? 19 : 21)} y={ys[1] + (P ? 60 : 62)} s={P ? 19 : 21} w={700} mono anchor="start" fill={FAULT_TEXT} o={A.p('internet', 0.3)}>{typ('· no internet', tp(A, 'internet', '· no internet'))}</Txt>}
            {b === 6 && !P && <Tag x={300} y={ys[1] + 96} anchor="start" text="not APIPA" s={19} o={A.p('notap', 0.4)} />}
            {b === 6 && !P && <Tag x={430} y={ys[1] + 96} anchor="start" text="real clinic address ✓" s={19} tone="ok" o={A.p('pool', 0.4)} />}
          </g>
        )
      })()}
    </g>
  )
}

// ======================================================================================================================
// 18 · scenarios — Given a scenario (`scenario-three`)
// ======================================================================================================================
function scenGeo(P) {
  return P ? {
    tabs: [[100, 72, '1 · printer'], [270, 72, '3 · hosts'], [440, 72, '4 · room']], title: [270, 130], pick: [270, 180],
    printer: [60, 178], plan: { x0: 120, x1: 510, y: 370 }, thick: 40, win: [128, 256], tiles: [270, 236],
    chips: [[90, 470], [210, 470], [330, 470], [450, 470]], edgeY: 392, verdictY: 502,
    hostA: [270, 128], hostB: [270, 166], same: [270, 204], mask: [40, 250], math: [500, 250], bar: { x0: 30, x1: 510, y: 360 }, bthick: 40,
    seamChip: [330, 496], ghost: [450, 532], other: [318, 293],
  } : {
    tabs: [[220, 78, '1 · printer'], [480, 78, '3 · two hosts'], [740, 78, '4 · meeting room']], title: [480, 156], pick: [480, 214],
    printer: [120, 200], plan: { x0: 60, x1: 900, y: 346 }, thick: 46, tiles: [520, 200],
    chips: [[180, 432], [380, 432], [580, 432], [780, 432]], edgeY: 374, verdictY: 466,
    hostA: [196, 182], hostB: [764, 182], same: [480, 182], mask: [480, 254], math: [640, 254], bar: { x0: 120, x1: 840, y: 360 }, bthick: 40,
    seamChip: [480, 494], ghost: [800, 494], other: [800, 297],
  }
}
const CANDS = [{ v: 128, t: '.128', cue: 'c128', verdict: 'network', vc: 'network', ok: false }, { v: 150, t: '.150', cue: 'fifty', verdict: 'usable', vc: 'ok150', ok: true }, { v: 191, t: '.191', cue: 'ninetyone', verdict: 'broadcast', vc: 'broadcast', ok: false }, { v: 200, t: '.200', cue: 'hundred', verdict: 'other subnet', vc: 'lab', ok: false, fly: 'outside' }]
// RoomPlan: a small floor plan (np-1-6 Dev / Link / Hull, no new art)
function roomGeo(P) {
  return P ? {
    meet: [34, 118, 300, 360], laptops: [[90, 180], [244, 180], [90, 262], [244, 262]], rsw: [167, 322], corr: [270, 420],
    r2: [320, 118, 506, 230], r2pcs: [[370, 182], [456, 182]], r3: [320, 246, 506, 358], r3pcs: [[370, 310], [456, 310]],
    closet: [300, 452, 506, 530], dhcp: [440, 500], router: [486, 500], roomTag: [167, 221],
  } : {
    meet: [70, 136, 380, 400], laptops: [[150, 210], [300, 210], [150, 300], [300, 300]], rsw: [225, 368], corr: [500, 420],
    r2: [430, 136, 650, 280], r2pcs: [[490, 212], [590, 212]], r3: [680, 136, 900, 280], r3pcs: [[740, 212], [840, 212]],
    closet: [640, 370, 900, 496], dhcp: [710, 440], router: [830, 440],
  }
}
function RoomPlan({ P, t, reduced, o = 1, red = 0, okO = 0, okPulse = 0, dhcpOk = 0, meetHi = 0, swHi = 0, upHi = 0, portHi = 0, subnetO = 0, routerHi = 0, q = 0, tags = {} }) {
  if (o <= 0.001) return null
  const R = roomGeo(P)
  const room = (r, name, hi = 0) => (
    <g>
      {glowR(r[0], r[1], r[2] - r[0], r[3] - r[1], hi, 12)}
      <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="12" fill={tint('var(--text-secondary)', 5)} stroke={SEC} strokeWidth="2" />
      <Lt x={r[0] + 12} y={r[1] + 26} s={19} w={800} anchor="start" fill={SEC}>{name}</Lt>
    </g>
  )
  const ls = P ? 0.5 : 0.6
  return (
    <g opacity={o} data-obj="room plan">
      {room(R.meet, 'Meeting room', meetHi)}
      {room(R.r2, 'Room 2')}
      {room(R.r3, 'Room 3')}
      {room(R.closet, 'Closet')}
      {/* links */}
      {R.laptops.map((l, i) => <Link key={`l${i}`} a={l} b={R.rsw} t={t} reduced={reduced} ra={20} rb={22} hi={portHi} />)}
      <Link a={R.rsw} b={R.corr} t={t} reduced={reduced} ra={26} rb={28} hi={upHi} />
      {[...R.r2pcs, ...R.r3pcs].map((pc, i) => <Link key={`p${i}`} a={pc} b={R.corr} t={t} reduced={reduced} ra={18} rb={28} />)}
      <Link a={R.dhcp} b={R.corr} t={t} reduced={reduced} ra={22} rb={28} />
      <Link a={R.router} b={R.corr} t={t} reduced={reduced} ra={22} rb={28} />
      {subnetO > 0.001 && <Hull rect={[R.meet[0] + 6, R.meet[1] + 36, R.meet[2] - 6, R.meet[3] - 6]} o={subnetO} c={WARN} />}
      {/* devices */}
      {R.laptops.map((l, i) => (
        <g key={`d${i}`}>
          <LaptopIcon x={l[0]} y={l[1]} s={ls} />
          {red > 0.001 && <rect x={l[0] - 12 * ls * 1.0 - 4} y={l[1] - 16 * ls * 1.0 - 4} width={24 * ls + 8} height={13 * ls + 8} fill={FAULT} opacity={0.55 * red} />}
          {!P && red > 0.001 && <Txt x={l[0]} y={l[1] + 38} s={19} w={800} mono fill={FAULT_TEXT} o={red}>169.254</Txt>}
        </g>
      ))}
      <Dev type="switch" x={R.rsw[0]} y={R.rsw[1]} s={P ? 0.45 : 0.55} t={t} reduced={reduced} hi={swHi} />
      <Dev type="switch" x={R.corr[0]} y={R.corr[1]} s={P ? 0.5 : 0.6} t={t} reduced={reduced} />
      <Lt x={R.corr[0]} y={R.corr[1] + (P ? 30 : 36)} s={19} w={700} fill={SEC}>corridor</Lt>
      {[...R.r2pcs, ...R.r3pcs].map((pc, i) => (
        <g key={`pc${i}`}>
          <Dev type="pc" x={pc[0]} y={pc[1]} s={P ? 0.5 : 0.6} />
          <OkMark x={pc[0] + (P ? 18 : 22)} y={pc[1] - (P ? 20 : 22)} s={0.55 + 0.25 * okPulse} o={okO} />
        </g>
      ))}
      <Dev type="server" x={R.dhcp[0]} y={R.dhcp[1]} s={P ? 0.5 : 0.6} />
      <Lt x={R.dhcp[0] + (P ? -18 : 22)} y={R.dhcp[1] + 7} s={19} w={700} anchor={P ? 'end' : 'start'}>DHCP</Lt>
      <OkMark x={R.dhcp[0] - (P ? 0 : 26)} y={R.dhcp[1] - (P ? 30 : 16)} s={0.6} o={dhcpOk} />
      <Dev type="router" x={R.router[0]} y={R.router[1]} s={P ? 0.5 : 0.6} hi={routerHi} />
      {P && red > 0.001 && <Tag x={R.roomTag[0]} y={R.roomTag[1]} text="169.254 × 4" mono s={19} tone="fault" o={red} />}
      {tags.sw && <Tag x={R.rsw[0] + (P ? 52 : 60)} y={R.rsw[1]} anchor="start" text="1?" s={19} tone="warn" o={tags.sw} />}
      {tags.up && <Tag x={(R.rsw[0] + R.corr[0]) / 2 + 10} y={(R.rsw[1] + R.corr[1]) / 2 + (P ? 22 : 26)} text="2?" s={19} tone="warn" o={tags.up} />}
      {tags.vlan && <Tag x={P ? (R.meet[0] + R.meet[2]) / 2 : 128} y={P ? 292 : 368} text="3? VLAN" s={19} tone="warn" o={tags.vlan} />}
      {tags.relay && <Tag x={R.router[0]} y={R.router[1] - (P ? 34 : 40)} text="relay?" s={19} tone="warn" o={tags.relay} />}
      {q > 0.001 && <Txt x={P ? 420 : 520} y={P ? 400 : 330} s={56} w={900} fill={WARN} o={q}>?</Txt>}
    </g>
  )
}
const SCEN_QS = ['usable or not?', 'same subnet?', 'why 169.254?']
function ScenarioThree({ A, P }) {
  const b = A.b, t = A.t
  const G = scenGeo(P)
  // ---- tabs
  const tabsBright = A.p('three', 0.4)
  const act = b >= 6 ? 2 : b >= 3 ? 1 : b >= 1 ? 0 : -1
  const actK = b === 1 ? A.p('one', 0.4) : b === 3 ? A.p('s3', 0.4) : b === 6 ? A.p('four', 0.4) : 1
  const titleO = A.p('scenario', 0.4) * (1 - A.p('one', 0.4))
  const pickO = A.p('pick', 0.4) * (1 - A.p('one', 0.4))
  // «two» → the end of b0: Scenario 2 = Part 1's ticket; «gateway0» names it
  const twoO = b === 0 ? A.p('two', 0.4) : 0
  const twoG = A.p('gateway0', 0.4)
  // ---- scenario 1
  const s1O = A.p('one', 0.4) * (1 - A.p('s3', 0.4))
  const printerO = A.p('printer', 0.4)
  const planO = A.p('examroom', 0.5)
  const examHi = io(A, 'examroom', 'twentysix', 0.4) + pulse(A, 'sixtyfour', 1.4)
  const tilesO = A.p('twentysix', 0.4)
  const segs = [
    // phone window [128, 256]: the Staff segment lies outside it (BlockLine would clamp it to x0), so it isn't drawn
    { from: 0, to: 128, kind: 'used', label: 'Staff /25', o: P ? 0 : 1 },
    { from: 128, to: 192, kind: 'used', label: 'Exam /26', hi: examHi },
    { from: 192, to: 224, kind: 'used', label: 'Lab /27', hi: pulse(A, 'lab', 1.2) },
    { from: 224, to: 228, kind: 'used', label: 'Link /30', lane: 1 },
    { from: 228, to: 256, kind: 'free', label: 'free', lane: 2 },
  ]
  const BG = blockGeo({ P, at: G.plan, range: [0, 256], window: P ? G.win : undefined, thick: G.thick, outline: true })
  const X = v => BG.xOf(v)
  const e128 = A.p('e128', 0.4), e191 = A.p('e191', 0.4)
  // markers when a chip "drops"
  const markers = []
  CANDS.forEach(c => {
    const flyCue = c.fly || c.vc
    const k = A.p(flyCue, 0.7, 0, easeInOut)
    if (k > 0.001) markers.push({ v: c.v + (c.v === 128 ? 0.5 : c.v === 191 ? 0.5 : 0), label: c.t, tone: c.ok ? 'ok' : 'neutral', drop: k, lane: P && c.v === 200 ? 2 : c.v === 200 ? 2 : 1 })
  })
  // ---- scenario 3
  const s3O = A.p('s3', 0.4) * (1 - A.p('four', 0.4))
  const hA = A.p('ha', 0.4), hB = A.p('hb', 0.4)
  const a23 = A.p('twentythree', 0.35, 0, backOut)
  const same5 = A.on('same5')
  const sameO = A.p('same', 0.4)
  const maskText = '255.255.254.0'
  const maskP = A.on('fiftyfour') ? 1 : clamp(tp(A, 'mask', maskText) * 0.85)
  const maskO = A.p('mask', 0.4)
  const third = A.p('third', 0.4)
  const mathText = A.on('blk2') ? '256 − 254 = 2' : '256 − 254'
  const mathO = A.p('block', 0.4)
  const barO = A.p('blocks', 0.5)
  const B3 = blockGeo({ P, at: G.bar, range: [0, 8], thick: G.bthick, outline: true })
  const X3 = v => B3.xOf(v)
  const blkLbl = A.p('six', 0.5)
  const blockHi = io(A, 'bs', 'next', 0.4) + (b === 5 ? pulse(A, 'both', 1.2) : 0)
  const mk = []
  const mkO = P ? 1 - A.p('six5', 0.4) : 1
  if (A.on('five')) mk.push({ v: 5.5, label: 'A', drop: A.p('five', 0.5, 0, backOut), tone: 'neutral', o: mkO })
  if (A.on('bs')) mk.push({ v: 4.5, label: 'B', drop: A.p('bs', 0.5, 0, backOut), tone: 'neutral', o: mkO })
  if (A.on('notice')) mk.push({ v: 5, label: '.255', drop: A.p('notice', 0.5), lane: P ? 2 : 1, tone: 'note', o: mkO })
  const brO = A.p('both', 0.4)
  const brText = A.on('runs') ? '10.10.4.0/23 → 10.10.5.255' : '10.10.4.0/23'
  const brP = A.on('runs') ? clamp(12 / 26 + (14 / 26) * tp(A, 'runs', ' → 10.10.5.255')) : tp(A, 'b23', '10.10.4.0/23')
  const endsO = A.p('reserved', 0.4)
  const seamO = A.p('ordinary', 0.4)
  const ghostO = A.p('six5', 0.4)
  const ghostK = A.p('next', 0.8, 0, easeInOut)
  const block67 = A.p('next', 0.4, 0.6) * 1
  const diffO = A.p('different', 0.4)
  // ---- scenario 4
  const s4O = A.p('four', 0.5)
  const roomTags = { sw: A.p('switch', 0.35, 0, backOut), up: A.p('uplink', 0.35, 0, backOut), vlan: A.p('vlan', 0.35, 0, backOut), relay: A.p('relay', 0.35, 0, backOut) }
  return (
    <g>
      {/* tabs */}
      {G.tabs.map(([x, y, text], i) => {
        const isAct = i === act
        const o = 0.35 + 0.65 * Math.max(tabsBright, 0) * (act >= 0 && !isAct ? 0.6 : 1)
        const W = tagW(text, P ? 19 : 20) + 8
        return (
          <g key={i} opacity={o}>
            {isAct && glowR(x - W / 2, y - 17, W, 34, actK, 17)}
            <rect x={x - W / 2} y={y - 17} width={W} height="34" rx="17" fill={isAct ? 'var(--surface)' : 'none'} stroke={isAct ? PRI : SEC} strokeWidth={isAct ? 2.6 : 2} />
            <Txt x={x} y={y + 7} s={P ? 19 : 20} w={800}>{text}</Txt>
          </g>
        )
      })}
      {!P && twoO > 0.001 && <g opacity={twoO * 0.8}><rect x={322} y={61} width="44" height="34" rx="17" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="5 4" /><Txt x={344} y={85} s={20} w={800} fill={SEC}>2</Txt><Txt x={322} y={120} s={19} w={800} anchor="start" fill={SEC}>{twoG > 0.5 ? 'Part 1 ✓ · the gateway outside its subnet' : 'Part 1 ✓'}</Txt></g>}
      {P && twoO > 0.001 && <Txt x={270} y={236} s={19} w={800} fill={SEC} o={twoO}>Scenario 2 = Part 1’s ticket ✓</Txt>}
      {P && twoO > 0.001 && <Txt x={270} y={264} s={19} w={700} fill={SEC} o={twoG}>its gateway sat outside its subnet</Txt>}
      {titleO > 0.001 && <Txt x={G.title[0]} y={G.title[1] + (P ? 12 : 0)} s={P ? 24 : 26} w={900} o={titleO}>Given a scenario…</Txt>}
      {pickO > 0.001 && <g opacity={pickO}><Tag x={G.pick[0]} y={G.pick[1] + (P ? 14 : 0)} text="?.?.?.?" mono s={20} dash minW={150} /></g>}
      {/* b0: what the exam asks, and the question each scenario answers */}
      {b === 0 && A.on('pick') && <g>
        <Tag x={P ? 150 : 370} y={P ? 330 : 296} text="pick an address" s={19} o={A.p('pick', 0.4)} />
        <Tag x={P ? 390 : 600} y={P ? 330 : 296} text="fix an address" s={19} o={A.p('pick', 0.4, 0.7)} />
      </g>}
      {b === 0 && A.on('three') && SCEN_QS.map((q, i) => (
        <Tag key={q} x={P ? 270 : G.tabs[i][0]} y={P ? 404 + i * 46 : 390} text={P ? `${['1', '3', '4'][i]} · ${q}` : q} s={19} o={A.p('three', 0.4, 0.5 + i * 0.6)} hi={pulse(A, 'three', 1.0, 0.5 + i * 0.6)} />
      ))}
      {/* ===== scenario 1 ===== */}
      {s1O > 0.001 && (
        <g opacity={s1O}>
          {printerO > 0.001 && <g opacity={printerO} transform={`translate(${G.printer[0]} ${G.printer[1]}) scale(${P ? 1.3 : 1.6})`}><Glyph kind="printer" c={PRI} /></g>}
          <AddrTiles P={P} x={G.tiles[0]} y={G.tiles[1]} octets={['172', '16', '40', '128']} prefix="/26" o={tilesO} amber={[3]} tile={P ? { w: 78, h: 46, gap: 10, font: 24 } : undefined} />
          {planO > 0.001 && (
            <g opacity={planO}>
              <PlanBar P={P} at={G.plan} range={[0, 256]} window={P ? G.win : undefined} thick={G.thick} segs={segs.map(sg => ({ ...sg, p: A.p('examroom', 1.0, 0.1, lin) }))}
                />
              {markers.map((m, j) => {
                const x = X(m.v), top = BG.top
                const ly = top - (m.lane === 2 ? (P ? 46 : 50) : (P ? 22 : 24))
                const dy = (1 - clamp(m.drop)) * -40
                return (
                  <g key={j} opacity={clamp(m.drop * 1.5)} transform={`translate(0 ${dy})`}>
                    <line x1={x} y1={ly + 5} x2={x} y2={top} stroke={m.tone === 'ok' ? OK : PRI} strokeWidth="2.2" />
                    <circle cx={x} cy={top} r="4.5" fill={m.tone === 'ok' ? OK : PRI} />
                    <Lt x={x} y={ly} s={19} w={800} mono fill={m.tone === 'ok' ? OK : PRI}>{m.label}</Lt>
                  </g>
                )
              })}
              {/* the exam block's edges light (their addresses arrive as the drop markers) */}
              {[[128, e128, 'e128'], [192, e191, 'e191']].map(([v, o, k]) => o > 0.001 && <line key={v} x1={X(v)} y1={BG.top - 8} x2={X(v)} y2={BG.y + 8} stroke={WARN} strokeWidth="4" strokeLinecap="round" opacity={o * (0.6 + 0.4 * pulse(A, k, 1.2))} />)}
            </g>
          )}
          {CANDS.map((c, i) => {
            const o = A.p(c.cue, 0.35, 0, backOut)
            if (o <= 0.001) return null
            const [x, y] = G.chips[i]
            const vo = A.p(c.vc, 0.35, c.fly ? 0 : 0.6)
            return (
              <g key={i}>
                <Tag x={x} y={y} text={c.t} mono s={P ? 19 : 20} o={clamp(o)} tone={vo > 0.5 ? (c.ok ? 'ok' : undefined) : undefined} />
                {vo > 0.001 && <g opacity={vo}>
                  <Mark kind={c.ok ? 'ok' : 'no'} x={x + (P ? 38 : 44)} y={y - 14} s={0.6} />
                  {c.verdict !== 'usable' && (P && c.v === 200
                    ? <><Txt x={x} y={G.verdictY} s={19} w={800}>other</Txt><Txt x={x} y={G.verdictY + 22} s={19} w={800}>subnet</Txt></>
                    : <Txt x={x} y={G.verdictY} s={19} w={800}>{c.verdict}</Txt>)}
                  {c.ok && <Txt x={x} y={G.verdictY} s={19} w={800} fill={OK}>usable</Txt>}
                </g>}
              </g>
            )
          })}
          {b === 2 && burstAt(A, 'ok150', G.chips[1][0], G.chips[1][1], 28, 0.1)}
        </g>
      )}
      {/* ===== scenario 3 ===== */}
      {s3O > 0.001 && (
        <g opacity={s3O}>
          {[[G.hostA, 'Host A', '10.10.5.20', hA, a23], [G.hostB, 'Host B', '10.10.4.200', hB, hB]].map(([at, name, addr, o, po], i) => {
            if (o <= 0.001) return null
            const fs = P ? 19 : 20
            const W = P ? 340 : 320, H = P ? 34 : 52
            const x0 = at[0] - W / 2
            return (
              <g key={i} opacity={o}>
                <rect x={x0} y={at[1] - H / 2} width={W} height={H} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
                <Txt x={x0 + 14} y={at[1] + 7} s={fs} w={800} anchor="start">{name}</Txt>
                <Txt x={x0 + 14 + tw(`${name}  `, fs, 0.56)} y={at[1] + 7} s={fs} w={800} mono anchor="start">{addr}</Txt>
                {po > 0.001 && <Tag x={x0 + W - 12} y={at[1]} anchor="end" text="/23" mono s={19} o={clamp(po)} hi={i === 0 ? pulse(A, 'twentythree', 1.0) : 0} />}
              </g>
            )
          })}
          {sameO > 0.001 && <Tag x={G.same[0]} y={G.same[1]} text={same5 ? 'same subnet ✓' : 'same subnet?'} s={19} tone={same5 ? 'ok' : 'warn'} o={sameO} />}
          {b === 5 && burstAt(A, 'same5', G.same[0], G.same[1], 30)}
          {!P && A.on('directly') && (() => { const k = A.p('directly', 0.6, 0, easeInOut); const y = 222; return <g><path d={`M ${G.hostA[0]} 210 L ${G.hostA[0]} ${y} L ${mix(G.hostA[0], G.hostB[0], k)} ${y}`} fill="none" stroke={OK} strokeWidth="2.6" />{k > 0.99 && <path d={`M ${G.hostB[0]} ${y} L ${G.hostB[0]} 210`} stroke={OK} strokeWidth="2.6" />}<OkMark x={G.same[0]} y={y} s={0.6} o={A.p('directly', 0.3, 0.5)} /></g> })()}
          {maskO > 0.001 && (
            <g opacity={maskO}>
              <Txt x={G.mask[0]} y={G.mask[1]} s={P ? 19 : 22} w={800} mono anchor={P ? 'start' : 'middle'}>{typ(maskText, maskP)}</Txt>
              {third > 0.001 && (() => { const s = P ? 19 : 22; const full = mw(maskText, s); const x0 = P ? G.mask[0] : G.mask[0] - full / 2; const a = x0 + mw('255.255.', s); return <rect x={a - 4} y={G.mask[1] - s - 2} width={mw('254', s) + 8} height={s + 10} rx="6" fill="none" stroke={WARN} strokeWidth="2.6" opacity={third} /> })()}
            </g>
          )}
          {mathO > 0.001 && <Txt x={G.math[0]} y={G.math[1]} s={P ? 19 : 22} w={800} mono anchor={P ? 'end' : 'start'} o={mathO}>{A.on('blk2') ? mathText : typ(mathText, tp(A, 'block', mathText))}</Txt>}
          {barO > 0.001 && (
            <g opacity={barO}>
              <PlanBar P={P} at={G.bar} range={[0, 8]} thick={G.bthick} block={1} labels="all" markers={mk}
                segs={[0, 2, 4, 6].map(v => ({ from: v, to: v + 2, kind: 'ghost', hi: v === 4 ? blockHi : v === 6 ? block67 * (1 - diffO * 0) : 0, p: A.p('blocks', 0.4, (v / 2) * 0.15) }))} />
              {[0, 2, 4, 6].map(v => <Txt key={v} x={(X3(v) + X3(v + 2)) / 2} y={B3.y - B3.thick / 2 + 7} s={19} w={800} o={A.p('six', 0.3, (v / 2) * 0.25) * blkLbl}>{`${v}–${v + 1}`}</Txt>)}
              {brO > 0.001 && (() => {
                const a = X3(4), c = X3(6), y = B3.y + (P ? 46 : 48)
                return (
                  <g opacity={brO}>
                    <path d={`M ${a + 2} ${y - 6} L ${a + 2} ${y} L ${c - 2} ${y} L ${c - 2} ${y - 6}`} fill="none" stroke={PRI} strokeWidth="2.4" />
                    <Txt x={(a + c) / 2} y={y + 24} s={19} w={800} mono>{typ(brText, brP)}</Txt>
                    {endsO > 0.001 && <g opacity={endsO}><Txt x={a + 2} y={y + 48} s={19} w={800} anchor="middle" fill={SEC}>net</Txt><Txt x={c - 2} y={y + 48} s={19} w={800} anchor="middle" fill={SEC}>broadcast</Txt></g>}
                  </g>
                )
              })()}
              {seamO > 0.001 && <Tag x={G.seamChip[0]} y={G.seamChip[1]} text="10.10.4.255 = a host ✓" s={19} tone="ok" o={seamO} />}
              {ghostO > 0.001 && (() => {
                const x = mix(G.ghost[0], X3(6.5), ghostK), y = mix(G.ghost[1], B3.top - (P ? 34 : 30), ghostK)
                return <g opacity={ghostO}><Tag x={x} y={y} text="10.10.6.20" mono s={19} dash={!A.on('next')} /></g>
              })()}
              {diffO > 0.001 && <g opacity={diffO}><Mark kind="no" x={X3(6.5) + (P ? -84 : 74)} y={B3.top - (P ? 34 : 30)} s={0.6} /><Txt x={X3(7)} y={B3.y + (P ? 120 : 124)} s={19} w={800} o={0}>{''}</Txt><Txt x={G.other[0]} y={G.other[1]} s={19} w={800} anchor={P ? 'end' : 'start'}>other subnet</Txt></g>}
            </g>
          )}
        </g>
      )}
      {/* ===== scenario 4 ===== */}
      <RoomPlan P={P} t={t} reduced={A.reduced} o={s4O} red={A.p('room', 0.4)} okO={A.p('everywhere', 0.4)} okPulse={pulse(A, 'everyone', 1.0)} dhcpOk={A.p('fine', 0.35, 0, backOut)}
        meetHi={io(A, 'only', 'everyone', 0.4)} swHi={pulse(A, 'switch', 1.4)} upHi={pulse(A, 'uplink', 1.4)} portHi={pulse(A, 'vlan', 1.4)} subnetO={A.p('subnet', 0.5)} routerHi={pulse(A, 'relay', 1.4)}
        q={A.p('first', 0.4) * (1 - A.p('only', 0.4))} tags={roomTags} />
    </g>
  )
}

// ======================================================================================================================
// 19 · final — Dana's whiteboard, done (`carve-final`)
// ======================================================================================================================
const FINAL_ANS = {
  building: { hi: 'building', lines: [['/25 /26 /27 /30', 'largest'], ['28 free at .228', 'free']], tick: 'end', beat: 0 },
  north: { hi: 'north', lines: [['10.1.0.0/22', 'summary', 'twentytwo'], ['one route at HQ', 'four']], tick: 'four', beat: 1 },
  tablet: { hi: 'tablet', lines: [['APIPA = no DHCP', 'apipa'], ['turn on the pool', 'setting']], tick: 'setting', beat: 1 },
  labels: { hi: 'labeled', lines: [['private or doc', 'labeled'], ['class A, B or C', 'labeled']], tick: 'labeled', beat: 1 },
}
const PAIRS = [
  { a: 'subnetting', b: 'summarizing', glyph: 'fork', ca: 'subnetting', cb: 'summarizing' },
  { a: 'VLSM', b: 'CIDR', glyph: 'tiers', ca: 'vlsm', cb: 'cidr' },
  { a: 'APIPA', b: 'RFC1918', glyph: 'tablet', ca: 'ap2', cb: 'private' },
  { a: 'class', b: 'prefix', glyph: 'balance', ca: 'class', cb: 'real' },
]
function CarveFinal({ A, P }) {
  const b = A.b
  const W = wbGeo(P)
  const cards = DECK.map((c, i) => {
    const a = FINAL_ANS[c.id] || {}
    const boardPulse = b === 0 ? pulse(A, 'board', 0.9, i * 0.35) : 0
    const allPulse = b === 1 ? pulse(A, 'labeled', 1.2, 0.5) : 0
    const hiOn = b === a.beat ? io(A, a.hi, null, 0.4) * (A.on(a.tick) ? 1 - A.p(a.tick, 0.6, 0.8) : 1) : 0
    const lines = (a.lines || []).map(([text0, cue, cue2], j) => {
      const text = (c.answerText && c.answerText[j]) || text0
      if (b > a.beat) return text
      // card 1's line 1 types part by part on the spoken prefixes
      if (c.id === 'building' && j === 0 && b === 0) return [['/25', 'largest'], [' /26', 't26'], [' /27', 't27'], [' /30', 't30']].map(([pt, k]) => (A.on(k) ? typ(pt, tp(A, k, pt)) : '')).join('')
      if (b < a.beat || !A.on(cue)) return ''
      if (cue2) return A.on(cue2) ? text : typ(text, Math.min(tp(A, cue, text), 8 / text.length))
      return typ(text, tp(A, cue, text, j && cue === 'labeled' ? 0.6 : 0))
    })
    const done = b > a.beat ? 1 : b === a.beat && A.on(a.tick) ? A.p(a.tick, 0.4, c.id === 'labels' ? 1.0 : 0.3, backOut) : 0
    const card = { hi: hiOn + boardPulse + allPulse, answer: lines, done: clamp(done) }
    if (c.id === 'tablet' && (b > 1 || A.on('tablet'))) card.fault = false
    return card
  })
  const burst = (() => {
    for (const c of DECK) {
      const a = FINAL_ANS[c.id]
      if (!a || b !== a.beat) continue
      const s = sinceIn(A, a.tick)
      if (s == null) continue
      const i = DECK.indexOf(c)
      const [cx, cy] = W.cards[i]
      return <Burst key={c.id} x={cx + W.check[0]} y={cy + W.check[1]} s={s - (c.id === 'labels' ? 1.0 : 0.3)} r={24} reduced={A.reduced} />
    }
    return null
  })()
  // desktop: the board sits centred until b2, then slides left to make room for the look-alikes
  const dxB = P ? 0 : 160 * (1 - A.p('#2', 0.9, 0, easeInOut))
  const headO = A.p('subnetting', 0.4)
  const pairs = PAIRS.map((pr, i) => ({
    a: pr.a, b: pr.b, glyph: pr.glyph,
    pa: A.on(pr.ca) ? tp(A, pr.ca, pr.a) : 0,
    pb: A.on(pr.cb) ? tp(A, pr.cb, pr.b) : 0,
    hi: b === 2 ? pulse(A, 'real', 1.0, 0.8 + i * 0.35) : 0,
  }))
  return (
    <g>
      <g transform={dxB ? `translate(${dxB} 0)` : undefined}>
        <Whiteboard P={P} deck={DECK} cards={cards} />
        {burst}
      </g>
      <LookAlikes P={P} layout="lines" heading="Look-alikes" headingO={headO} pairs={pairs} o={b === 2 ? 1 : 0} />
    </g>
  )
}

registerAnims({
  'cidr-why': CidrWhy,
  'sum-four': SumFour,
  'sum-messy': SumMessy,
  'rfc1918': Rfc1918,
  'apipa': ApipaScene,
  'loopback': LoopbackScene,
  'scenario-three': ScenarioThree,
  'carve-final': CarveFinal,
})
void PlanBar; void blockGeo; void BlockLine; void AddrTiles; void LanMap; void lanGeo; void LookAlikes; void Whiteboard; void wbGeo; void Dev; void Lt; void StoryGlyph; void Glyph
