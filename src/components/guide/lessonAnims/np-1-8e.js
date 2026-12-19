'use client'
// Chapter 1.8 Part 2 scenes, file e: slaac, eui64, dual-stack, tunnel, nat64, which-tool, final.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3) + Part 1's shared sections. Cue keys come from
// ch-1-8b-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop, FeatureTracker, WrapBar, HexTiles),
// np-1-7.js (LanMap, BitCells, LookAlikes), np-1-5.js (Whiteboard, DockChip), np-1-4.js (LabStrip), np-1-6.js (Dev, Lt,
// StoryGlyph), np-1-3.js (Tube via ClinicWan), np-1-2.js (Glyph, Pkt), KIT (LessonAnims.js).
// - `ipv6-slaac` (slaac): the mini LAN, the three ways to get an address, the RA with the /64 prefix filling tiles 1–4,
//   the "?" interface ID, random vs EUI-64, FrontDesk's link-local gateway
// - `eui64` (eui64): the cleaned laptop's MAC as byte tiles, ff:fe inserted, the bit worth 2 flipped in a BitCells row,
//   pairing into four groups, the full address with the leading zeros struck; then 3c:52:82:1a:9f:07 and the a6 → a4 case
// - `dual-stack`: the full LAN with second address lines, the three-tool tracker, the DNS A / AAAA card, the costs
// - `ipv6-tunnel` (tunnel): HQ and South as IPv6 islands on the IPv4 link, the 6in4 wrap travelling in the tunnel, the
//   end addresses, 6in4 vs GRE rows, the MTU room (local MtuRoom), the firewall that sees only IPv4
// - `nat64`: a four-actor ladder (local Ladder4), DNS64 building the address, HexConv (the octet → hex rows), the
//   NAT64 gateway's translation and entry card, the decode
// - `which-tool`: the tracker as a header row, four situations, the dual-stack ghost for the shortage
// - `wrap-final` (final): Dana's board (WB_DECK_18B, drawn here) closing all four jobs, then the four look-alikes
// Local drawings (Part-2-only): HexConv, Ladder4, MtuRoom, LaneTag, MonoLine. MtuBar / WB_DECK_18B / HexTable were planned
// as imports from np-1-8c.js / np-1-8d.js; they were not built when this file was, so the pieces this file needs are
// drawn locally (the MTU room, the board deck data, a one-cell "12 = c" chip).
import { KIT, registerAnims, easeInOut } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { Whiteboard } from '@/components/guide/lessonAnims/np-1-5'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { LanMap, lanGeo, BitCells, bitGeo, LookAlikes } from '@/components/guide/lessonAnims/np-1-7'
import { ClinicWan, clinicGeo, Laptop, FeatureTracker, WrapBar, wrapLayout, HexTiles, hexLayout, OkDot, tw, textW, typ, NET, WARN } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, Pill, Chip, Arrow, XBadge, Burst, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
// cue helpers that tolerate a cue the scene doesn't define
const has = (A, k) => !!k && A.has(k)
const on = (A, k, d = 0) => has(A, k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) ? bump(s, dur) : 0 }
// typing progress of a text on its cue (≈ 22 characters a second, at least 0.35 s)
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
// a string built from parts [[text, cue, delay?], …], each typed on its cue
const build = (A, parts, rate) => parts.map(([t, k, d]) => (on(A, k, d || 0) ? typ(t, tpc(A, k, t, d || 0, rate)) : '')).join('')
// fade in on `a`, out on `b`
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// the latest [value, cue] whose cue was spoken (or d)
const latest = (A, list, d = null) => { let v = d; for (const [val, k] of list) if (on(A, k)) v = val; return v }
const latestKey = (A, list) => { let v = null; for (const k of list) if (on(A, k)) v = k; return v }
const burstAt = (A, k, x, y, opts = {}) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst x={x} y={y} s={A.since(k) - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} up={opts.up} /> : null)

// ---------------------------------------------------------------------------------------------------------------------
// small local drawings
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 5 }) {
  if (!(k > 0.001)) return null
  return <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// an opaque card (content text sits on it, never on a dimmed picture)
function Card({ x0, y0, x1, y1, o = 1, title, titleO = 1, s = 20, stroke = SEC }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill="var(--surface)" stroke={stroke} strokeWidth="2" />
      {title && titleO > 0.001 && <Txt x={x0 + 18} y={y0 + s + 10} s={s} w={800} anchor="start" o={titleO}>{title}</Txt>}
    </g>
  )
}
// a chip slot: a dashed outline sized for `text` until the text arrives (then a solid pill); shown = the typed part
function SlotPill({ x, y, text, shown, o = 1, s = 20, anchor = 'middle', hi = 0, dim = 0, mono, c = PRI, dash }) {
  if (!(o > 0.001)) return null
  const w = tw(text, s, mono ? 0.6 : 0.56) + 28
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  const h = s * 1.55
  const filled = shown != null && shown !== ''
  return (
    <g opacity={o * (1 - 0.5 * clamp(dim))}>
      <Glow x={x0} y={y - s * 0.95} w={w} h={h} k={hi} rx={h / 2} />
      <rect x={x0} y={y - s * 0.95} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke={filled ? c : SEC} strokeWidth="2" strokeDasharray={filled && !dash ? undefined : '6 5'} />
      {filled && <Txt x={x0 + 14} y={y + s * 0.12} s={s} w={800} anchor="start" mono={mono}>{shown}</Txt>}
    </g>
  )
}
// a mono line typed as parts, start-anchored so it grows rightwards from where the whole line will sit
function MonoLine({ x, y, full, shown, s = 26, anchor = 'middle', hi = 0, o = 1, marks = [] }) {
  if (!(o > 0.001) || !shown) return null
  const cw = s * 0.6
  const W = full.length * cw
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  return (
    <g opacity={o}>
      <Glow x={x0 - 4} y={y - s * 0.85} w={W + 8} h={s * 1.15} k={hi} rx={6} />
      {marks.map((m, i) => (m.k > 0.001 ? <rect key={i} x={x0 + m.from * cw - 2} y={y - s * 0.85} width={m.len * cw + 4} height={s * 1.1} rx="5" fill={WARN} opacity={0.4 * clamp(m.k)} /> : null))}
      <text x={x0} y={y} fontSize={s} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="start" xmlSpace="preserve">{shown}</text>
    </g>
  )
}
// the step lane: desktop a pill centred at (480, 100); phone end-anchored at (506, 46). entries [[text, cue]]
function LaneTag({ A, P, entries, o = 1 }) {
  let cur = null
  for (const e of entries) if (on(A, e[1])) cur = e
  if (!cur || !(o > 0.001)) return null
  const k = pp(A, cur[1], 0.35)
  const pop = bmp(A, cur[1], 0.5)
  const s = P ? 19 : 20
  return (
    <g opacity={o * k} data-obj="step lane">
      <g transform={P ? undefined : `translate(${480} ${100}) scale(${1 + 0.06 * pop}) translate(${-480} ${-100})`}>
        <Pill x={P ? 506 : 480} y={P ? 46 : 100} text={cur[0]} s={s} c={PRI} anchor={P ? 'end' : 'middle'} />
      </g>
      {cur[2] && <Glow x={P ? 506 - tw(cur[0], s) - 28 : 480 - (tw(cur[0], s) + 28) / 2} y={(P ? 46 : 100) - s * 0.95} w={tw(cur[0], s) + 28} h={s * 1.55} k={bmp(A, cur[2], 1)} rx={15} />}
    </g>
  )
}
// the dock chip (np-1-5 DockChip's look; its width estimate (0.5 × size per character) is too narrow for bold text, so the
// text ran ≈ 19 units past the pill on phones and ≈ 9 on desktop: drawn here with 0.54–0.56)
function Dock({ P, text, done = 0, o = 1, hi = 0 }) {
  if (!(o > 0.001) || !text) return null
  const s = P ? 19 : 20, H = P ? 32 : 34
  const W = tw(text, s, P ? 0.56 : 0.54) + 54
  const x0 = P ? 506 - W : 28, y0 = 30, cy = y0 + H / 2
  return (
    <g opacity={o} data-obj="dock chip">
      <Glow x={x0} y={y0} w={W} h={H} k={hi} rx={H / 2} />
      <rect x={x0} y={y0} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <circle cx={x0 + 20} cy={cy} r="6" fill={done > 0.5 ? 'var(--purple-text)' : SEC} />
      <Txt x={x0 + 36} y={cy + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
    </g>
  )
}
// expanding multicast rings from a point (n rings starting `gap` apart, each `dur` long)
function Rings({ x, y, s, n = 3, gap = 0.45, dur = 1.3, r0 = 16, r1 = 120, reduced, c = PRI }) {
  if (!Number.isFinite(s) || s < 0) return null
  if (reduced) return s < n * gap + dur ? <circle cx={x} cy={y} r={(r0 + r1) / 2} fill="none" stroke={c} strokeWidth="2.4" opacity="0.4" /> : null
  return (
    <g aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const q = (s - i * gap) / dur
        if (q < 0 || q > 1) return null
        return <circle key={i} cx={x} cy={y} r={mix(r0, r1, q)} fill="none" stroke={c} strokeWidth="2.6" opacity={0.6 * (1 - q)} />
      })}
    </g>
  )
}
// =====================================================================================================================
// slaac — Addresses that build themselves
// =====================================================================================================================
const SL_CHIPS = { d: [['static (by hand)', 190], ['DHCPv6 server', 480], ['SLAAC', 770]], p: [['static', 110], ['DHCPv6', 250], ['SLAAC', 390]] }
const RA_PREFIX = '2001:db8:10:1::/64'
const RAND_HEX = '0123456789abcdef'
const randGroup = (seed) => Array.from({ length: 4 }, (_, i) => RAND_HEX[Math.abs(Math.floor(Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453)) % 16]).join('')

function Slaac({ A, P }) {
  const b = A.b, t = A.t
  const L = lanGeo(P, 'mini')
  const [r1x, r1y] = L.nodes.R1
  const [fdx, fdy] = L.nodes.FrontDesk
  // ---- the three ways (top lane)
  const chips = P ? SL_CHIPS.p : SL_CHIPS.d
  const slotsO = pp(A, 'three0', 0.4)
  const shownOf = (i, k) => (on(A, k) ? typ(chips[i][0], tpc(A, k, chips[i][0], 0, 30)) : '')
  const chipTexts = [shownOf(0, 'static0'), shownOf(1, 'dhcpv60'), shownOf(2, 'slaac0')]
  // desktop: the chips stay; SLAAC glows, the others dim; DHCPv6 returns at b2
  const slaacOn = pp(A, 'slaac0', 0.4)
  const dhcpBack = pp(A, 'dhcpv62', 0.4)
  const dimOther = slaacOn
  // phone: the RA chip takes the lane in b1; b2 «DHCPv6» brings DHCPv6 + SLAAC back; b3 «picks» clears the lane
  const pLaneChips = P ? (1 - pp(A, 'advertisement1', 0.35)) * (b >= 2 ? 0 : 1) + (b === 2 ? pp(A, 'dhcpv62', 0.4) : 0) : 1
  const pLaneOut = P ? 1 - pp(A, 'picks3', 0.4) : 1
  const subSlaac = pp(A, 'autoconfiguration0', 0.3)
  const plus = pp(A, 'alongside2', 0.35)
  const dnsSub = pp(A, 'dns2', 0.3)
  // ---- the RA (b1–b2; fades on b3 «picks»)
  const raO = pp(A, 'advertisement1', 0.4) * (1 - pp(A, 'picks3', 0.4))
  const raPrefix = on(A, 'prefix1') ? typ(RA_PREFIX, pp(A, 'prefix1', 4.6, 0, lin)) : ''
  const raText = `RA: ${raPrefix}`
  const raFull = `RA: ${RA_PREFIX}`
  const raX = P ? 506 - (tw(raFull, 19, 0.6) + 28) : 480, raY = P ? 46 : 120, raS = P ? 19 : 20
  const raW = tw(raFull, raS, 0.6) + 28
  const prefHi = bmp(A, 'prefix1', 1.2)
  const slash64 = bmp(A, 'lans2', 1.4)
  // ---- tiles
  const NET4 = ['2001', '0db8', '0010', '0001']
  const groups = Array(8).fill(null)
  NET4.forEach((g, i) => { if (on(A, 'sixtyfour1', 0.25 * i)) groups[i] = typ(g, pp(A, 'sixtyfour1', 0.3, 0.25 * i, lin)) })
  const qOn = on(A, 'adds1')
  // b3 «random»: random hex flickers for 1 s, then back to "?"
  const rnd = on(A, 'random3') && since(A, 'random3') < 1.1 && b === 3
  for (let i = 4; i < 8; i++) if (qOn) groups[i] = rnd ? randGroup(Math.floor(t * 9) + i * 7) : '?'
  const fill = NET4.map((_, i) => pp(A, 'sixtyfour1', 0.3, 0.25 * i))
  const hi = []
  const idGlow = Math.max(pp(A, 'needs2', 0.4) * (b === 2 ? 1 : 0), bmp(A, 'picks3', 1.2))
  for (let i = 4; i < 8; i++) hi[i] = idGlow
  const dashed = [false, false, false, false, true, true, true, true]
  const brO = pp(A, 'adds1', 0.35)
  const tileY = P ? 357 : 358
  const brackets = [P
    ? { from: 4, to: 7, side: 'left', text: 'interface ID · 64 bits', o: Math.max(0.002, brO) }
    : { from: 4, to: 7, side: 'below', text: 'interface ID · 64 bits · the host\'s own', o: brO }]
  // ---- the DHCP server that isn't needed (b1 «involved», gone on b3 «picks»)
  const dhO = pp(A, 'involved1', 0.4) * (1 - pp(A, 'picks3', 0.4))
  const [dhx, dhy] = P ? [462, 200] : [800, 240]
  // ---- the interface-ID tag (b3): random (privacy) → EUI-64 (from the MAC); gone on b4 «gateway»
  const tagText = latest(A, [['random (privacy)', 'privacy3'], ['EUI-64 (from the MAC)', 'eui']])
  const tagO = (on(A, 'privacy3') ? 1 : 0) * (1 - pp(A, 'gateway4', 0.35))
  const tagKey = latestKey(A, ['privacy3', 'eui'])
  const [tagX, tagY] = P ? [270, 500] : [691, 312]
  // ---- MAC chip on FrontDesk (b3)
  const macO = pp(A, 'mac3', 0.35) * (1 - pp(A, 'gateway4', 0.35))
  // ---- LabStrip (b3 «twenty-three», last word: pops whole; gone on b4 «gateway»)
  const labO = (b === 3 ? pp(A, 'twentythree3', 0.25) : 0) * (b >= 4 ? 0 : 1) + (b === 4 ? 1 - pp(A, 'gateway4', 0.35) : 0)
  // ---- FrontDesk's gateway card (b4)
  const gwO = pp(A, 'gateway4', 0.4)
  const gwVal = 'fe80::… (R1)'
  const gwShown = on(A, 'll') ? typ(gwVal, tpc(A, 'll', gwVal)) : ''
  const feGlow = b === 4 ? pp(A, 'reason4', 0.4) : 0
  const card = P ? { x0: 24, y0: 494, x1: 516, y1: 568 } : { x0: 470, y0: 150, x1: 920, y1: 240 }
  // ---- map
  const nodes = {
    R1: { hi: Math.max(bmp(A, 'r11', 1.4), pp(A, 'r11', 0.3) * (b === 1 ? 0.4 : 0)) },
    FrontDesk: { hi: Math.max(pp(A, 'host0', 0.4) * (b === 0 ? 1 : 0), bmp(A, 'pcs3', 1.4), b === 4 ? pp(A, 'gateway4', 0.4) * 0.6 : 0) },
  }
  const ringS = b === 1 ? since(A, 'advertisement1') : b === 4 ? since(A, 'advertisement4') : -Infinity
  // b1: the RA travels R1 → SW1 → each host; on «sixty-four» the prefix flies from the RA chip into tiles 1–4
  const [swx, swy] = L.nodes.SW1
  const raGo = b === 1 ? pp(A, 'advertisement1', 1.3, 0.1, easeInOut) : 0
  // one RA runs R1 → SW1; there it splits into three copies that start 45% down their own links (never stacked)
  const raK = raGo * 2
  const raPkts = raGo > 0.001 && raGo < 0.999
    ? (raK < 1 ? [[mix(r1x, swx, raK), mix(r1y, swy, raK), 1]] : ['FrontDesk', 'ExamRoom', 'Records'].map(id => {
      const [ex, ey] = L.nodes[id]
      const q = 0.45 + 0.55 * (raK - 1)
      return [mix(swx, ex, q), mix(swy, ey, q), clamp((raK - 1) * 6)]
    }))
    : []
  const pfFly = b === 1 ? pp(A, 'sixtyfour1', 0.7, 0, easeInOut) : 0
  const pfFrom = P ? [raX + 14 + tw('RA: ', 19, 0.6) + 80, raY + 6] : [raX + 14 + tw('RA: ', 20, 0.6) + 80, raY + 6]
  const pfTo = P ? [270, tileY + 8] : [259, tileY + 8]
  return (
    <g>
      <LanMap P={P} t={t} reduced={A.reduced} layout="mini" nodes={nodes} o={0.6 + 0.4 * pp(A, 'host0', 0.5)} />
      <Rings x={r1x} y={r1y} s={ringS} n={b === 4 ? 1 : 3} reduced={A.reduced} r1={P ? 110 : 140} />
      {raPkts.map(([x, y, o], i) => <Pkt key={i} x={x} y={y} t="RA" s={P ? 0.9 : 0.85} o={o} />)}
      {/* MAC chip on FrontDesk */}
      {macO > 0.001 && <Pill x={fdx} y={P ? fdy - 34 : fdy - 36} text="MAC" s={19} c={PRI} o={macO} />}
      {/* the DHCP server, not needed */}
      {dhO > 0.001 && (
        <g opacity={dhO} data-obj="dhcp server">
          <Dev type="server" x={dhx} y={dhy} s={P ? 0.55 : 0.7} t={t} reduced={A.reduced} />
          <XBadge x={dhx + (P ? 22 : 28)} y={dhy - (P ? 18 : 22)} s={0.62} tone="neutral" />
          <Txt x={P ? 506 : dhx} y={P ? 248 : dhy + 50} s={19} w={800} anchor={P ? 'end' : 'middle'}>DHCP server</Txt>
          <Txt x={P ? 506 : dhx} y={P ? 272 : dhy + 74} s={19} w={700} anchor={P ? 'end' : 'middle'} fill={SEC}>not needed</Txt>
        </g>
      )}
      {/* the three ways */}
      {slotsO > 0.001 && (
        <g opacity={slotsO * (P ? clamp(pLaneChips) * pLaneOut : 1)} data-obj="three ways">
          {chips.map(([txt, x], i) => {
            const dim = i === 2 ? 0 : i === 1 ? dimOther * (1 - dhcpBack) : dimOther
            const hiK = i === 2 ? Math.max(bmp(A, 'slaac0', 1.2), b === 0 ? pp(A, 'slaac0', 0.4) * 0.5 : 0) : 0
            if (P && b === 2 && i === 0) return null
            return <SlotPill key={i} x={x} y={46} text={txt} shown={chipTexts[i]} s={P ? 19 : 20} hi={hiK} dim={dim} />
          })}
          {plus > 0.001 && <Txt x={P ? 323 : 648} y={P ? 53 : 54} s={P ? 22 : 24} w={900} o={plus}>+</Txt>}
          {!P && subSlaac > 0.001 && <Txt x={770} y={86} s={19} w={700} fill={SEC} o={subSlaac}>builds its own</Txt>}
          {!P && dnsSub > 0.001 && <Txt x={480} y={86} s={19} w={700} fill={SEC} o={dnsSub}>DNS settings</Txt>}
        </g>
      )}
      {/* phone: the subs sit under the map (the top lane holds one row of chips) */}
      {P && (
        <g>
          {subSlaac > 0.001 && b === 0 && <Txt x={270} y={302} s={19} w={700} fill={SEC} o={subSlaac}>SLAAC: builds its own</Txt>}
          {b === 2 && dnsSub > 0.001 && <Txt x={270} y={302} s={19} w={700} fill={SEC} o={dnsSub}>DHCPv6: DNS settings</Txt>}
        </g>
      )}
      {/* the RA chip */}
      {raO > 0.001 && (
        <g opacity={raO * (P && b === 2 ? 1 - pp(A, 'dhcpv62', 0.35) : 1)} data-obj="router advertisement">
          <Glow x={raX} y={raY - raS * 0.95} w={raW} h={raS * 1.55} k={Math.max(prefHi * 0.6, bmp(A, 'advertisement1', 1))} rx={15} />
          <rect x={raX} y={raY - raS * 0.95} width={raW} height={raS * 1.55} rx={raS * 0.75} fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          {slash64 > 0.001 && <rect x={raX + 14 + (raFull.length - 3) * raS * 0.6 - 2} y={raY - raS * 0.8} width={3 * raS * 0.6 + 4} height={raS * 1.2} rx="4" fill={WARN} opacity={0.45 * slash64} />}
          <text x={raX + 14} y={raY + raS * 0.32} fontSize={raS} fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve">{raText}</text>
        </g>
      )}
      <HexTiles P={P} n={8} y={tileY} groups={groups} fill={fill} hi={hi} dashed={dashed} brackets={brackets} layout="two" o={0.55 + 0.45 * pp(A, 'sixtyfour1', 0.4)} />
      {pfFly > 0.001 && pfFly < 0.999 && <Txt x={mix(pfFrom[0], pfTo[0], pfFly)} y={mix(pfFrom[1], pfTo[1], pfFly)} s={P ? 20 : 22} w={800} mono fill={WARN}>2001:db8:10:1</Txt>}
      {/* the interface ID tag */}
      {tagO > 0.001 && tagText && (
        <g opacity={tagO}>
          <Glow x={tagX - (tw(tagText, 19) + 28) / 2} y={tagY - 18} w={tw(tagText, 19) + 28} h={29} k={bmp(A, tagKey, 1)} rx={14} />
          <Pill x={tagX} y={tagY} text={tagText} s={19} c={PRI} />
        </g>
      )}
      {labO > 0.001 && <LabStrip P={P} x={P ? 24 : 60} y={P ? 576 : 452} w={P ? 492 : 840} lab={23} text="PCs build EUI-64 addresses" o={labO} />}
      {/* FrontDesk's gateway card */}
      {gwO > 0.001 && (
        <g opacity={gwO} data-obj="gateway card">
          <Card x0={card.x0} y0={card.y0} x1={card.x1} y1={card.y1} />
          {P
            ? <Txt x={44} y={card.y0 + 28} s={19} w={800} anchor="start">FrontDesk · IPv6 gateway:</Txt>
            : <>
              <Txt x={490} y={card.y0 + 32} s={20} w={800} anchor="start">FrontDesk</Txt>
              <Txt x={490} y={card.y0 + 70} s={19} w={700} anchor="start">IPv6 gateway:</Txt>
            </>}
          <MonoLine x={P ? 44 : 640} y={P ? card.y0 + 60 : card.y0 + 70} full={gwVal} shown={gwShown} s={20} anchor="start" marks={[{ from: 0, len: 6, k: feGlow }]} />
        </g>
      )}
    </g>
  )
}

// =====================================================================================================================
// eui64 — EUI-64, step by step
// =====================================================================================================================
const MAC1 = ['00', '1b', '63', '84', '45', 'e6']
const MAC2 = ['3c', '52', '82', '1a', '9f', '07']
// phones: the whole stage sits 64 lower so it centres in the 4:5 frame (panel E13)
const TY = { d: 178, p: 240 }
// the "48 bits vs 64" bars (b1): 48 cells, then 24 + a 16-cell gap + 24
function BitBars({ P, o = 1, o64 = 1, fill = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const cw = P ? 6.5 : 9, x0 = P ? 62 : 192, y48 = P ? 300 : 262, y64 = P ? 344 : 300, h = 14
  const cells = (n, y, from = 0, gap = null) => Array.from({ length: n }, (_, i) => {
    const k = from + i
    const inGap = gap && k >= gap[0] && k < gap[1]
    return <rect key={`${y}-${k}`} x={x0 + k * cw + 0.8} y={y} width={cw - 1.6} height={h} rx="1.5" fill={inGap ? (fill > 0.001 ? WARN : 'none') : tint('var(--text-secondary)', 40)} fillOpacity={inGap ? 0.7 * fill : 1} stroke={inGap ? WARN : 'none'} strokeWidth="1.2" strokeDasharray={inGap && fill < 0.5 ? '3 2' : undefined} />
  })
  const gx = x0 + 24 * cw, gw = 16 * cw
  return (
    <g opacity={o} data-obj="bit bars">
      {cells(48, y48)}
      <Txt x={P ? x0 : x0 + 48 * cw + 14} y={P ? y48 - 8 : y48 + 12} s={19} w={800} anchor="start">48 bits (the MAC)</Txt>
      <g opacity={o64}>
        <Glow x={gx} y={y64} w={gw} h={h} k={hi} rx={3} />
        {cells(64, y64, 0, [24, 40])}
        <Txt x={P ? x0 : x0 + 64 * cw + 14} y={P ? y64 - 8 : y64 + 12} s={19} w={800} anchor="start">64 needed</Txt>
        <Txt x={gx + gw / 2} y={y64 + h + 22} s={fill > 0.5 ? 19 : 20} w={800} mono={fill > 0.5} fill={WARN}>{fill > 0.5 ? 'ff fe' : '?'}</Txt>
      </g>
    </g>
  )
}
function Eui64({ A, P }) {
  const b = A.b, t = A.t
  const ty = P ? TY.p : TY.d
  const DY = P ? 64 : 0
  const ex2 = b >= 6
  // ---- stage-wide fades: example 1 clears on b6 «second»; example 2 on nothing
  const clear1 = pp(A, 'second6', 0.4)
  // ---- the byte tiles (example 1: b0–b4; example 2: b6–b9)
  const mac = ex2 ? MAC2 : MAC1
  const typedK = ex2 ? ['c6', 'two6', 'eight6', 'a1', 'nine6', 'seven6'] : ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']
  const macG = mac.map((m, i) => (on(A, typedK[i]) ? typ(m, pp(A, typedK[i], 0.3, 0, lin)) : null))
  // the first byte: down in the bit row (dashed slot) between «seventh»/«bits» and the rise
  const downK = ex2 ? 'bits6' : 'seventh2'
  const upK = ex2 ? 'three7' : 'become'
  const isDown = on(A, downK) && !on(A, upK, ex2 ? 0.2 : 0)
  const first = on(A, upK) ? (ex2 ? '3e' : '02') : macG[0]
  const grow = ex2 ? pp(A, 'insert7', 0.5) : pp(A, 'split1', 0.5)
  const ffK = ex2 ? 'insert7' : 'f1'
  const ffD = ex2 ? 0.45 : 0
  const ff = on(A, ffK, ffD) ? typ('ff', pp(A, ffK, 0.25, ffD, lin)) : null
  const fe = on(A, ffK, ffD + 0.35) ? typ('fe', pp(A, ffK, 0.25, ffD + 0.35, lin)) : null
  const pair = ex2 ? pp(A, 'group7', 0.8, 0, easeInOut) : pp(A, 'digits4', 0.8, 0, easeInOut)
  const groups = [isDown ? null : first, macG[1], macG[2], grow > 0.6 ? ff : null, grow > 0.6 ? fe : null, macG[3], macG[4], macG[5]]
  const amber = []
  if (on(A, ffK, ffD) && pair < 0.001) { amber[3] = 1; amber[4] = 1 }
  if (!ex2 && on(A, 'forget2')) amber[0] = 1
  if (ex2 && on(A, 'three7')) amber[0] = 1
  const newTag = []
  const ntO = ex2 ? pp(A, 'insert7', 0.3, 0.5) * (1 - pp(A, 'group7', 0.3)) : pp(A, 'f1', 0.3) * (1 - pp(A, 'bytes1', 0.3))
  newTag[3] = ntO; newTag[4] = ntO
  const hi = []
  const setHi = (idx, k) => idx.forEach(i => { hi[i] = Math.max(hi[i] || 0, k) })
  if (!ex2) {
    setHi([3, 4], bmp(A, 'middle1', 1.2))
    setHi([0, 1, 2], bmp(A, 'b1', 1.1))
    setHi([3, 4], bmp(A, 'then1', 1.1))
    setHi([5, 6, 7], bmp(A, 'then2', 1.1))
    setHi([3, 4], b === 1 ? pp(A, 'bytes1', 0.4) : 0)
    setHi([0], bmp(A, 'byte2', 1.4))
    setHi([0, 1], bmp(A, 'b4', 1.2)); setHi([2, 3], bmp(A, 'f4', 1.2)); setHi([4, 5], bmp(A, 'eight4', 1.2)); setHi([6, 7], bmp(A, 'g45e6', 1.2))
  } else {
    setHi([0], bmp(A, 'first6', 1.4))
    setHi([0, 1], bmp(A, 'group7', 1.6, 0.8)); setHi([2, 3], bmp(A, 'g2', 1.2)); setHi([4, 5], bmp(A, 'g3', 1.2)); setHi([6, 7], bmp(A, 'g4', 1.2))
    setHi([3, 4], b === 9 ? pp(A, 'giveaway8', 0.4) : 0)
  }
  // tiles' overall opacity: 35% set, 60% on «met», full once a byte is typed
  const tilesO0 = ex2 ? 1 : 0.35 + 0.25 * pp(A, 'met0', 0.4) + 0.4 * pp(A, 'm1', 0.3)
  // brackets
  const brackets = []
  if (!ex2) {
    const b64 = pp(A, 'sixteen1', 0.35) * (1 - pp(A, 'three4', 0.35))
    if (b64 > 0.001) { brackets.push({ from: 3, to: 4, side: 'above', text: '16 bits', o: b64 }); brackets.push({ from: 0, to: 7, side: 'below', text: '64 bits', o: b64 }) }
    const bid = pp(A, 'id4', 0.3)
    if (bid > 0.001) brackets.push({ from: 0, to: 7, side: 'below', text: 'interface ID', o: bid })
  }
  // b1: the 48-bit and 64-bit bars (the gap fills with ff fe on «F»); gone on «sixteen»
  const barsO = !ex2 && b === 1 ? pp(A, 'fortyeight0', 0.4) * (1 - pp(A, 'sixteen1', 0.35)) : 0
  const bar64 = pp(A, 'sixtyfour0', 0.4)
  const barFill = pp(A, 'f1', 0.5)
  // the byte tiles fade out at b5 «prefix» (the full address takes over) and come back as example 2 on b6
  const byteO = ex2 ? pp(A, 'second6', 0.4, 0.3) : 1 - pp(A, 'prefix5', 0.4)
  // ---- the laptop (b0)
  const lapO = pp(A, 'laptop0', 0.4) * (1 - 0.6 * pp(A, 'different0', 0.4)) * (1 - pp(A, 'fortyeight0', 0.4))
  const [lx, ly, ls] = P ? [60, 104, 0.8] : [120, 172, 1]
  const tagX = P ? 96 : 120, tagA = P ? 'start' : 'middle'
  const tagY = P ? [104, 130] : [236, 262]
  const t1 = pp(A, 'class0', 0.3), t2 = pp(A, 'lan0', 0.3)
  const okL = pp(A, 'cleaned0', 0.3)
  const differO = pp(A, 'different0', 0.35) * (1 - pp(A, 'fortyeight0', 0.35))
  // ---- the bit row
  const bitG = P ? { mode: 'big8', x: 41, y: 300 + DY } : { mode: 'big8', x: 196, y: 300 }
  const bitsTxt = ex2 ? (b >= 7 ? '00111110' : '00111100') : b >= 3 ? '00000010' : '00000000'
  const bitsTyped = pp(A, 'z8', 0.3, 0, lin)
  const bitsIn = pp(A, downK, 0.45, 0.35)
  const rise = pp(A, upK, 0.6, ex2 ? 0.25 : 0, easeInOut)
  const bitO = on(A, downK) ? bitsIn * (1 - rise) : 0
  const flipK = ex2 ? 'flip7' : 'flip3'
  // example 2: the byte splits into two nibbles of four (panel E7)
  const nibGap = ex2 ? 12 * pp(A, 'bits6', 0.5, 0.4) * (1 - pp(A, 'three7', 0.4)) : 0
  const G0 = bitGeo(P, bitG)
  const geo = nibGap > 0.001 ? { ...G0, cells: G0.cells.map(c => ({ ...c, x: c.x + (c.i >= 4 ? nibGap / 2 : -nibGap / 2) })) } : G0
  const cellO = ex2 && b === 6 ? Array.from({ length: 8 }, (_, i) => (i < 4 ? pp(A, 'nib3', 0.15, 0.25 * i) : pp(A, 'nibC', 0.15, 0.25 * (i - 4)))) : []
  const nibMid = k => { const cs = geo.cells.slice(4 * k, 4 * k + 4); return (cs[0].x + cs[3].x + cs[3].w) / 2 }
  const nibY = geo.cells[0].y + geo.cells[0].h + (P ? 34 : 38)
  // nibble labels: b6 "3" / "c"; b7 cleared on «fours», then "3" / "e", joined as "3e" on «three» (#2)
  const nibL = b === 6 ? [['3', pp(A, 'nib3', 0.3, 1.0)], ['c', pp(A, 'nibC', 0.3, 1.0)]]
    : b === 7 ? [['3', pp(A, 'nib3b', 0.3)], ['e', pp(A, 'e7', 0.3)]].map(([x, k]) => [x, k * (on(A, 'fours7') ? 1 : 0)])
      : null
  const nibOld = b === 7 ? 1 - pp(A, 'fours7', 0.3) : 0
  const joinK = b === 7 ? pp(A, 'three7', 0.4) : 0
  const st = {}
  if (on(A, flipK) || (ex2 ? b === 7 : b === 3)) st[6] = { flip: pp(A, flipK, 0.5), hi: bmp(A, flipK, 1.2) }
  if (!ex2) {
    st[6] = { ...(st[6] || {}), hi: Math.max(st[6]?.hi || 0, b === 2 ? pp(A, 'worth2', 0.4) : 0, bmp(A, 'one3', 1.2)), ring: b === 2 && on(A, 'flip2') ? clamp(since(A, 'flip2') / 0.9) : undefined }
    for (let i = 0; i < 6; i++) st[i] = { hi: bmp(A, 'six3', 1.2, i * 0.08) }
    st[7] = { hi: bmp(A, 'last0', 1.2) }
  } else {
    for (let i = 2; i < 7; i++) st[i] = { ...(st[i] || {}), hi: Math.max(st[i]?.hi || 0, bmp(A, 'five7', 1.2, (i - 2) * 0.08)) }
    for (let i = 0; i < 4; i++) st[i] = { ...(st[i] || {}), hi: Math.max(st[i]?.hi || 0, bmp(A, 'nib3b', 1.2)) }
    for (let i = 4; i < 8; i++) st[i] = { ...(st[i] || {}), hi: Math.max(st[i]?.hi || 0, bmp(A, 'e7', 1.2)) }
  }
  const placeHi = (!ex2 && on(A, 'worth2')) || ex2 ? [6] : []
  const sumO = !ex2 ? pp(A, 'eq2', 0.3) : 0
  const uniO = !ex2 ? pp(A, 'universal2', 0.35) * (1 - pp(A, 'flip3', 0.3)) : 0
  const bitCell = i => { const x0 = bitG.x + i * ((P ? 52 : 64) + (P ? 6 : 8)); return [x0 + (P ? 26 : 32), bitG.y + (P ? 52 : 64)] }
  // the byte flying down (into the bit row) and the ghost "00" in its slot
  const slotRect = () => {
    const w = P ? 46 : 72, g = P ? 12 : 16
    const n = grow > 0.001 ? 6 + 2 * grow : 6
    const total = n * w + (n - 1) * g
    return { x: (P ? 270 : 480) - total / 2, y: ty - (P ? 26 : 28), w, h: P ? 52 : 56 }
  }
  const sr = slotRect()
  const fly = on(A, downK) ? pp(A, downK, 0.5, 0, easeInOut) : 0
  const flyText = ex2 ? '3c' : '00'
  const ghostO = isDown ? 0.45 + 0.4 * (ex2 ? 0 : Math.max(bmp(A, 'zz', 1.4), bmp(A, 'byte2', 1.4))) : 0
  // ---- the full address (b5)
  const full5 = pp(A, 'prefix5', 0.6, 0.1, easeInOut)
  const strike = b === 5 ? pp(A, 'leading5', 1.2, 0, lin) : 0
  const FULL = '2001:db8:10:1:21b:63ff:fe84:45e6'
  const fullShown = build(A, [['2001:db8:10:1', 'full'], [':21b', 'then5'], [':63ff:fe84', 'fe84'], [':45e6', 'e6end']], 14)
  const addrO = b === 5 ? 1 : 1 - clear1
  // ---- b9: a6 → a4, the giveaway, the link-local
  const a6Text = build(A, [['a6 = 1010 0110', 'six8'], [' → 1010 0100', 'zero8'], [' = a4', 'four8']], 30)
  const a6O = pp(A, 'ways8', 0.3) * (1 - pp(A, 'giveaway8', 0.35))
  const a6Full = 'a6 = 1010 0110 → 1010 0100 = a4'
  const LL = 'fe80::21b:63ff:fe84:45e6'
  const llShown = on(A, 'see8') ? typ(LL, tpc(A, 'see8', LL, 0, 18)) : ''
  const llMark = on(A, 'see8') ? pp(A, 'see8', 0.4, 1.2) : 0
  // the tag names the giveaway first (b9 «giveaway»), then adds the MAC on «MAC» (round 2: the phone showed nothing here)
  const macTag = on(A, 'mac8') ? 'ff:fe in the middle = built from a MAC' : 'ff:fe in the middle'
  const macTagO = pp(A, 'giveaway8', 0.3, 0.4)
  const lane = [['EUI-64', 'eui'], ['48 bits → 64', 'fortyeight0'], ['Step 1 · split, insert ff:fe', 'one1'], ['Step 2 · flip the bit worth 2', 'two2'], ['Step 3 · group into 4 groups', 'three4', 'group4'], ['+ the clinic\'s prefix', 'prefix5'], ['A second MAC', 'second6'], ['Flip it, read it in fours', 'flip7'], ['Insert ff:fe, group', 'insert7'], ['The flip, both ways', 'ways8']]
  return (
    <g>
      <LaneTag A={A} P={P} entries={lane} />
      {/* the laptop */}
      {lapO > 0.001 && (
        <g opacity={lapO} data-obj="laptop">
          <Laptop x={lx} y={ly} s={ls} />
          <OkDot x={lx} y={ly - 3 * ls} r={8} o={okL} />
          {t1 > 0.001 && <Txt x={tagX} y={tagY[0]} s={19} w={700} anchor={tagA} o={t1}>from last class</Txt>}
          {t2 > 0.001 && <Txt x={tagX} y={tagY[1]} s={19} w={700} anchor={tagA} fill={SEC} o={t2}>clinic LAN</Txt>}
        </g>
      )}
      {differO > 0.001 && <Txt x={P ? 438 : 736} y={ty - 42} s={19} w={600} anchor="end" fill={SEC} o={differO}>yours will differ</Txt>}
      {/* byte tiles */}
      {byteO > 0.001 && (
        <g opacity={(ex2 ? 1 : 1 - clear1) * byteO}>
          {pair > 0.001 && (() => {
            const HL = hexLayout(P, { n: 8, bytes: true, y: ty, groups, grow: [1, 1, 1, grow, grow, 1, 1, 1], pair })
            return [0, 1, 2, 3].map(k => {
              const r0 = HL.rects[2 * k], r1 = HL.rects[2 * k + 1]
              const gk = Math.max(hi[2 * k] || 0, hi[2 * k + 1] || 0)
              return <Glow key={k} x={r0.x} y={r0.y} w={r1.x + r1.w - r0.x} h={r0.h} k={gk} rx={8} />
            })
          })()}
          <HexTiles P={P} n={8} bytes y={ty} groups={groups} grow={[1, 1, 1, grow, grow, 1, 1, 1]} amber={amber} newTag={newTag} hi={pair > 0.001 ? [] : hi} brackets={brackets} pair={pair} o={tilesO0} />
          {ghostO > 0.001 && <text x={sr.x + sr.w / 2} y={sr.y + sr.h / 2 + (P ? 8 : 9)} fontSize={P ? 22 : 26} fontWeight="700" fontFamily={MONO} fill={SEC} textAnchor="middle" opacity={ghostO}>{flyText}</text>}
        </g>
      )}
      <BitBars P={P} o={barsO} o64={bar64} fill={barFill} hi={bmp(A, 'middle1', 1.2)} />
      {fly > 0.001 && fly < 0.999 && (
        <text x={mix(sr.x + sr.w / 2, P ? 270 : 480, fly)} y={mix(sr.y + sr.h / 2 + 9, bitG.y + 40, fly)} fontSize={P ? 22 : 26} fontWeight="800" fontFamily={MONO} fill={WARN} textAnchor="middle">{flyText}</text>
      )}
      {/* the bit row */}
      {bitO > 0.001 && (
        <g opacity={bitO} transform={rise > 0.001 ? `translate(0 ${-(bitG.y - ty) * rise})` : undefined}>
          <BitCells P={P} geo={geo} bits={ex2 ? (on(A, 'bits6') ? bitsTxt : null) : on(A, 'z8') || b >= 3 ? bitsTxt : null} typeP={ex2 || b >= 3 ? 1 : bitsTyped} cellO={cellO} place={1} placeHi={placeHi} state={st} sum={sumO > 0.001 ? '= 2' : undefined} sumO={sumO} sumAt="right" />
          {uniO > 0.001 && <Txt x={P ? 506 : bitCell(6)[0]} y={bitCell(6)[1] + 28} s={19} w={600} anchor={P ? 'end' : 'middle'} o={uniO}>universal/local bit</Txt>}
          {nibL && joinK < 0.5 && nibL.map(([d, k], j) => (k > 0.001 ? <Txt key={j} x={nibMid(j)} y={nibY} s={P ? 26 : 30} w={900} mono fill={WARN} o={k * (1 - joinK * 2)}>{d}</Txt> : null))}
          {b === 7 && nibOld > 0.001 && [['3', 0], ['c', 1]].map(([d, j]) => <Txt key={`o${j}`} x={nibMid(j)} y={nibY} s={P ? 26 : 30} w={900} mono fill={SEC} o={nibOld * (j === 1 ? 1 - pp(A, 'flip7', 0.3, 0.3) : 1)}>{d}</Txt>)}
          {joinK > 0.001 && <Txt x={(geo.cells[0].x + geo.cells[7].x + geo.cells[7].w) / 2} y={nibY} s={P ? 26 : 30} w={900} mono fill={WARN} o={joinK}>3e</Txt>}
        </g>
      )}
      {/* example 1's full address */}
      {b === 5 && full5 > 0.001 && (
        <g opacity={full5 * addrO}>
          <g transform={P ? `translate(${-30 * (1 - full5)} 0)` : `translate(${-40 * (1 - full5)} 0)`}>
            <HexTiles P={P} n={8} y={P ? ty - 70 : ty} groups={['2001', '0db8', '0010', '0001', '021b', '63ff', 'fe84', '45e6']} fill={[1, 1, 1, 1]} strike={{ 1: strike, 2: strike, 3: strike, 4: strike }} amber={[0, 0, 0, 0, 1]} layout={P ? 'two' : 'auto'} />
          </g>
        </g>
      )}
      {b === 5 && <MonoLine x={P ? 270 : 480} y={P ? 360 : 300} full={FULL} shown={fullShown} s={P ? 22 : 26} hi={bmp(A, 'address5', 1.6)} />}
      {/* b9 */}
      {a6O > 0.001 && <MonoLine x={P ? 270 : 480} y={300 + DY} full={a6Full} shown={a6Text} s={P ? 19 : 20} o={a6O} />}
      {llShown && <MonoLine x={P ? 270 : 480} y={300 + DY} full={LL} shown={llShown} s={22} marks={[{ from: 12, len: 5, k: llMark }]} />}
      {macTagO > 0.001 && <Pill x={P ? 270 : 480} y={P ? 356 + DY : 352} text={macTag} s={19} c={PRI} o={macTagO} />}
    </g>
  )
}

// =====================================================================================================================
// dual-stack — Run both
// =====================================================================================================================
const DS_SLOTS = ['Dual stack', 'Tunneling', 'NAT64']
function DualStack({ A, P }) {
  const b = A.b, t = A.t
  const L = lanGeo(P, 'full')
  // ---- b0: the two protocols
  const pillO = pp(A, 'both0', 0.4)
  const join = pp(A, 'everywhere1', 0.9, 0, easeInOut)
  const b0O = 1 - pp(A, 'three1', 0.4) // bars, chips, line, calendar
  const colX = P ? [140, 400] : [580, 820]
  const pillY = P ? 460 : 110
  const barY = P ? 500 : 160
  const chipY = P ? 562 : 228
  const barsO = pp(A, 'headers0', 0.4) * b0O
  const addrO = pp(A, 'addresses0', 0.35) * b0O
  const noTalk = pp(A, 'talk0', 0.4) * b0O
  const lineP = pp(A, 'talk0', 1.6, 0, lin)
  const xK = pp(A, 'directly0', 0.35)
  const calO = pp(A, 'day0', 0.3) * b0O
  const joinTo = P ? [330, 130] : [360, 130]
  // ---- tracker (b1 on)
  const trO = pp(A, 'three1', 0.4)
  const pulse = [0, 1, 2].map(i => bmp(A, 'situation1', 0.8, i * 0.45))
  const compat = 'compatibility requirements'
  const compatShown = on(A, 'compatibility1') ? typ(compat, tpc(A, 'compatibility1', compat, 0, 24)) : ''
  // phone: the trap tag takes the top lane in b4
  const compatO = P ? 1 - pp(A, 'trap4', 0.3) : 1
  // ---- second address lines
  const slotO = pp(A, 'device1', 0.4)
  const v6 = '+ IPv6'
  const v6Shown = on(A, 'v6line') ? typ(v6, pp(A, 'v6line', 0.5, 0, lin)) : ''
  const sideK = bmp(A, 'side1', 1.4)
  const r1Line = latest(A, [[v6Shown, 'v6line'], ['…:1', 'adds2'], ['…:1::1', 'double2']], '')
  const recLine = latest(A, [[v6Shown, 'v6line'], ['…:1::10', 'records2']], '')
  // ---- b2
  const labO = pp(A, 'twentythree2', 0.35) * (1 - pp(A, 'name3', 0.35))
  const fullO = 1 - pp(A, 'name3', 0.35)
  const r1Full = build(A, [['2001:db8:10:1', 'adds2'], ['::1', 'double2']], 10)
  const recFull = on(A, 'records2') ? typ('2001:db8:10:1::10', tpc(A, 'records2', '2001:db8:10:1::10', 0, 14)) : ''
  const r1v4 = Math.max(bmp(A, 'keeps2', 1.6), b === 4 ? pp(A, 'still', 0.4) : 0)
  const pingP1 = pp(A, 'nothing2', 0.9, 0, lin), pingP2 = pp(A, 'nothing2', 0.9, 0.5, lin)
  // ---- b3: the DNS card
  const dnsO = pp(A, 'name3', 0.4) * (1 - pp(A, 'cost4', 0.35))
  const aRow = P ? 'A → 192.168.10.10' : 'A → 192.168.10.10'
  const qRow = P ? 'AAAA → …:1::10' : 'AAAA → 2001:db8:10:1::10'
  const aShown = on(A, 'arec') ? typ(aRow, tpc(A, 'arec', aRow, 0, 26)) : ''
  const qShown = on(A, 'quad') ? typ(qRow, tpc(A, 'quad', qRow, 0, 26)) : ''
  const fourK = pp(A, 'four3', 0.35)
  const firstK = pp(A, 'first3', 0.35)
  const backK = pp(A, 'back3', 0.3)
  const dc = P ? { x0: 24, y0: 440, x1: 516, y1: 600, rowA: 506, rowQ: 548 } : { x0: 620, y0: 120, x1: 920, y1: 300, rowA: 188, rowQ: 244 }
  // ---- b4: costs
  const costs = [['address plans ×2', 'plans4'], ['firewall rules + ACLs ×2', 'rules4'], ['troubleshooting ×2', 'troubleshoot4']]
  const costYs = P ? [462, 502, 542] : [150, 200, 250]
  const trapO = pp(A, 'trap4', 0.3)
  const stillO = pp(A, 'still', 0.35)
  const shortO = pp(A, 'shortage4', 0.35)
  // ---- map nodes
  const addrHi = Math.max(sideK, b === 4 ? stillO : 0)
  const nodes = {
    cloud: { o: 0 }, WebHost: { o: 0 }, newPC: { o: 0 },
    R1: { addr2: r1Line || null, addr2Hi: sideK },
    FrontDesk: { addrHi, addr2: v6Shown || null, addr2Hi: sideK },
    ExamRoom: { addrHi, addr2: v6Shown || null, addr2Hi: sideK },
    Records: { addrHi, addr2: recLine || null, addr2Hi: Math.max(sideK, bmp(A, 'records2', 1.4)) },
  }
  const a2y = L.addrY + (P ? 22 : 24)
  const slotXs = ['FrontDesk', 'ExamRoom', 'Records'].map(id => L.nodes[id][0])
  const r1a2 = [L.r1Lbl[0], L.r1Lbl[1] + 24]
  const pings = [
    { path: ['FrontDesk', 'SW1', 'Records'], p: pingP1, ok: true, label: 'IPv4', o: b === 2 ? 1 : 0 },
    { path: ['FrontDesk', 'SW1', 'Records'], p: pingP2, ok: true, label: 'IPv6', o: b === 2 ? 1 : 0 },
  ]
  const r1LabelW = tw('R1 · .1', 19, 0.58)
  return (
    <g>
      <LanMap P={P} t={t} reduced={A.reduced} layout="full" nodes={nodes} pings={pings} />
      {/* R1's IPv4 tag glow (its name line) */}
      <Glow x={L.r1Lbl[0] - 4} y={L.r1Lbl[1] - 19} w={r1LabelW + 8} h={24} k={r1v4} rx={6} c={b === 4 ? WARN : WARN} />
      {/* the dashed second-line slots */}
      {slotO > 0.001 && !v6Shown && (
        <g opacity={slotO} data-obj="second lines">
          {slotXs.map((x, i) => <rect key={i} x={x - 44} y={a2y - 19} width="88" height="25" rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" />)}
          <rect x={r1a2[0] - 4} y={r1a2[1] - 19} width="88" height="25" rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" />
        </g>
      )}
      {/* b0: the two protocols */}
      {pillO > 0.001 && join < 0.999 && (
        <g opacity={pillO * (1 - clamp((join - 0.7) / 0.3))}>
          {['IPv4', 'IPv6'].map((p, i) => {
            const x = mix(colX[i], joinTo[0] + (i ? 90 : 30), join), y = mix(pillY, joinTo[1], join)
            const pu = Math.max(bmp(A, 'protocols0', 1.2, i * 0.3), i === 1 ? bmp(A, 'v6only0', 1.2) : bmp(A, 'talk0', 1.2, 0.6))
            return <g key={p}><Glow x={x - 38} y={y - 20} w={76} h={31} k={pu} rx={15} /><Pill x={x} y={y} text={p} s={20} c={PRI} /></g>
          })}
        </g>
      )}
      {join > 0.7 && <Pill x={joinTo[0]} y={joinTo[1]} text="IPv4 + IPv6" s={P ? 19 : 20} c={PRI} anchor="start" o={clamp((join - 0.7) / 0.3)} />}
      {barsO > 0.001 && (
        <g opacity={barsO}>
          {[[60, 'hdr'], [120, 'hdr']].map(([hw, txt], i) => (
            <WrapBar key={i} P={P} x={colX[i] - (P ? 100 : 100)} y={barY} h={P ? 38 : 40} bracket={false} blocks={[{ key: 'h', text: txt, w: P ? hw * 0.85 : hw, kind: 'outer' }, { key: 'd', text: 'data', w: (P ? 170 : 200) - (P ? hw * 0.85 : hw), kind: 'payload' }]} />
          ))}
        </g>
      )}
      {addrO > 0.001 && (
        <g opacity={addrO}>
          <Txt x={colX[0]} y={chipY} s={19} w={700} mono>192.168.10.11</Txt>
          <Txt x={colX[1]} y={chipY} s={19} w={700} mono>2001:db8:10:1::…</Txt>
        </g>
      )}
      {noTalk > 0.001 && (
        <g opacity={noTalk}>
          <line x1={colX[1] - 42} y1={pillY - 6} x2={mix(colX[1] - 42, colX[0] + 42, lineP)} y2={pillY - 6} stroke={SEC} strokeWidth="2.6" strokeDasharray="7 6" />
          <XBadge x={(colX[0] + colX[1]) / 2} y={pillY - 6} s={0.62} o={xK} tone="neutral" />
          <Txt x={(colX[0] + colX[1]) / 2} y={P ? pillY - 34 : 80} s={19} w={800} o={xK}>no direct talk</Txt>
        </g>
      )}
      {calO > 0.001 && (
        <g opacity={calO}>
          <StoryGlyph kind="calendar" x={P ? 196 : 640} y={P ? 590 : 270} s={1.1} c={PRI} />
          <Txt x={P ? 216 : 662} y={P ? 597 : 277} s={19} w={700} anchor="start">not overnight</Txt>
        </g>
      )}
      {/* tracker + the "compatibility requirements" tag */}
      {trO > 0.001 && <FeatureTracker P={P} n={3} slots={DS_SLOTS} fill={[pp(A, 'dual1', 0.6, 0, lin), 0, 0]} line numbered pulse={pulse} pLayout="row" pY={640} o={trO} />}
      {compatShown && compatO > 0.001 && <Pill x={P ? 506 : 40} y={46} text={compatShown} s={19} c={PRI} anchor={P ? 'end' : 'start'} w={tw(compat, 19) + 28} o={compatO} />}
      {/* b2 */}
      {labO > 0.001 && <LabStrip P={P} x={P ? 24 : 470} y={P ? 540 : 330} w={P ? 492 : 450} lab={23} text="Two Stacks" o={labO} />}
      {fullO > 0.001 && r1Full && (
        <g opacity={fullO} data-obj="full addresses">
          <Txt x={P ? 40 : 480} y={P ? 468 : 210} s={19} w={800} anchor="start">R1</Txt>
          <Txt x={P ? 130 : 580} y={P ? 468 : 210} s={P ? 19 : 20} w={700} mono anchor="start">{r1Full}</Txt>
          {recFull && <Txt x={P ? 40 : 480} y={P ? 502 : 246} s={19} w={800} anchor="start">Records</Txt>}
          {recFull && <Txt x={P ? 130 : 580} y={P ? 502 : 246} s={P ? 19 : 20} w={700} mono anchor="start">{recFull}</Txt>}
        </g>
      )}
      {/* b3: DNS answer card */}
      {dnsO > 0.001 && (
        <g opacity={dnsO} data-obj="dns answer">
          <Card x0={dc.x0} y0={dc.y0} x1={dc.x1} y1={dc.y1} title="DNS answers" s={P ? 19 : 20} />
          <Glow x={dc.x0 + 12} y={dc.rowQ - 20} w={P ? 52 : 56} h={26} k={fourK * (1 - 0.5 * firstK)} rx={6} />
          {aShown && <Txt x={dc.x0 + 18} y={dc.rowA} s={19} w={700} mono anchor="start">{aShown}</Txt>}
          {qShown && <Txt x={dc.x0 + 18} y={dc.rowQ} s={19} w={700} mono anchor="start">{qShown}</Txt>}
          {fourK > 0.001 && <Txt x={dc.x0 + 18} y={P ? dc.rowQ + 34 : dc.rowQ + 30} s={19} w={700} anchor="start" fill={SEC} o={fourK}>4 × as long</Txt>}
          {firstK > 0.001 && <g opacity={firstK}><OkDot x={P ? 380 : dc.x1 - 128} y={(P ? dc.rowQ + 34 : dc.rowQ + 30) - 6} r={9} /><Txt x={P ? 396 : dc.x1 - 112} y={P ? dc.rowQ + 34 : dc.rowQ + 30} s={19} w={800} anchor="start">tried first</Txt></g>}
          {backK > 0.001 && <Txt x={dc.x1 - 18} y={P ? dc.rowA : dc.rowA + 28} s={19} w={700} anchor="end" fill={SEC} o={backK}>fallback</Txt>}
        </g>
      )}
      {/* b4: costs */}
      {b === 4 && costs.map(([txt, k], i) => {
        const o = pp(A, k, 0.35)
        if (o <= 0.001) return null
        return <Pill key={k} x={P ? 40 : 620} y={costYs[i]} text={typ(txt, tpc(A, k, txt, 0, 30))} w={tw(txt, P ? 19 : 20) + 28} s={P ? 19 : 20} c={PRI} anchor="start" o={o} />
      })}
      {b === 4 && trapO > 0.001 && (P
        ? <g opacity={trapO}><Pill x={506} y={46} text={`trap${stillO > 0.5 ? ' · IPv4 still needed' : ''}`} s={19} c={WARN} anchor="end" /></g>
        : <g opacity={trapO}>
          <Pill x={620} y={310} text="trap" s={20} c={WARN} anchor="start" />
          {stillO > 0.001 && <Txt x={696} y={317} s={20} w={800} anchor="start" fill={WARN} o={stillO}>IPv4 still needed</Txt>}
        </g>)}
      {b === 4 && shortO > 0.001 && <Txt x={P ? 270 : 620} y={P ? 584 : 362} s={20} w={800} anchor={P ? 'middle' : 'start'} fill={WARN} o={shortO}>≠ fixes the shortage</Txt>}
    </g>
  )
}

// =====================================================================================================================
// tunnel — Carry IPv6 across IPv4
// =====================================================================================================================
// the tunnel's MTU room (MtuBar's role for the tunnel: a 1500 link, the outer header blocks at its left, the room bracket)
function MtuRoom({ P, x0, x1, y, h = 40, gre = 0, k1500 = 0, kRoom = 0, kRoom2 = 0, hi1480 = 0, hi1476 = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  const s = P ? 19 : 20
  // block widths from the bold text's measured width (≈ 0.66 em a character) + padding
  const hdrW = tw('IPv4 hdr 20', s, 0.66) + 20, greFull = tw('GRE 4', s, 0.66) + 20, greW = greFull * clamp(gre)
  const roomX = x0 + hdrW + greW
  const room = kRoom2 > 0.5 ? '1476' : '1480'
  const roomK = kRoom2 > 0.001 ? kRoom2 : kRoom
  return (
    <g opacity={o} data-obj="mtu room">
      <rect x={x0} y={y} width={x1 - x0} height={h} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <rect x={x0 + 2} y={y + 2} width={hdrW - 4} height={h - 4} rx="6" fill={tint('var(--text-secondary)', 16)} stroke={PRI} strokeWidth="2" />
      <Txt x={x0 + hdrW / 2} y={y + h / 2 + 7} s={s} w={800}>IPv4 hdr 20</Txt>
      {gre > 0.001 && (
        <g opacity={clamp(gre * 1.5)} transform={`translate(${-24 * (1 - clamp(gre))} 0)`}>
          <rect x={x0 + hdrW + 2} y={y + 2} width={Math.max(0, greFull - 4)} height={h - 4} rx="6" fill={tint('var(--text-secondary)', 16)} stroke={WARN} strokeWidth="2.6" />
          <Txt x={x0 + hdrW + greFull / 2} y={y + h / 2 + 7} s={s} w={800}>GRE 4</Txt>
        </g>
      )}
      {/* the room inside (amber: the wrapper's cost leaves less) */}
      <rect x={roomX + 6} y={y + 8} width={Math.max(0, x1 - roomX - 14)} height={h - 16} rx="5" fill={tint(WARN, 10)} stroke={WARN} strokeWidth="1.6" strokeDasharray="6 4" />
      {/* 1500 over the whole link */}
      {k1500 > 0.001 && (
        <g opacity={k1500}>
          <path d={`M ${x0 + 2} ${y - 4} L ${x0 + 2} ${y - 10} L ${x1 - 2} ${y - 10} L ${x1 - 2} ${y - 4}`} fill="none" stroke={PRI} strokeWidth="2.2" />
          <Lt x={(x0 + x1) / 2} y={y - 18} s={s} w={800}>link MTU 1500</Lt>
        </g>
      )}
      {roomK > 0.001 && (
        <g opacity={roomK}>
          <path d={`M ${roomX + 4} ${y + h + 4} L ${roomX + 4} ${y + h + 10} L ${x1 - 4} ${y + h + 10} L ${x1 - 4} ${y + h + 4}`} fill="none" stroke={WARN} strokeWidth="2.4" />
          <Glow x={(roomX + x1) / 2 - 90} y={y + h + 20} w={180} h={22} k={kRoom2 > 0.5 ? hi1476 : hi1480} rx={6} />
          <Lt x={(roomX + x1) / 2} y={y + h + 36} s={s} w={800}>{`room for IPv6: ${room}`}</Lt>
        </g>
      )}
    </g>
  )
}
// a WrapBar block's sub line drawn in the primary colour (the protocol numbers are the exam facts: panel E6)
function SubOn({ P, x, y, blocks, idx, text, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const L = wrapLayout(P, { x, y, blocks, h: 56 })
  const r = L.rects[idx]
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2 + 17
  return (
    <g opacity={o}>
      <Glow x={cx - tw(text, 19, 0.6) / 2 - 4} y={cy - 17} w={tw(text, 19, 0.6) + 8} h={22} k={hi} rx={6} />
      <Txt x={cx} y={cy} s={19} w={800}>{text}</Txt>
    </g>
  )
}

function Tunnel({ A, P }) {
  const b = A.b, t = A.t
  const G = clinicGeo(P, 'wan')
  const lk = G.link('HQ', 'South')
  const [hx, hy] = G.sites.HQ, [sx, sy] = G.sites.South
  // ---- map brightness: dims to 10% under the b3–b5 card, back for b6
  const cardIn = pp(A, 'sixin', 0.45)
  const cardOut = pp(A, 'firewall5', 0.45)
  const mapK = b >= 6 ? 0.1 + 0.9 * cardOut : 1 - 0.9 * cardIn
  const cardO = b >= 6 ? 1 - cardOut : cardIn
  // map TEXT goes fully out under the card (round 2: dim labels peeked past its edges)
  const lblK = b >= 6 ? cardOut : 1 - cardIn
  const hqO = 0.35 + 0.65 * pp(A, 'hq0', 0.4)
  const soO = 0.35 + 0.65 * pp(A, 'south0', 0.4)
  const wanO = 0.35 + 0.65 * pp(A, 'wan0', 0.4)
  const islO = pp(A, 'islands0', 0.6)
  const seaO = pp(A, 'sea0', 0.5)
  // ---- the tracker (slot 2 fills on b0 «tunneling»); phone row fades for the LabStrip from b2 on
  const trFill = [1, pp(A, 'tunneling0', 0.6, 0, lin), 0]
  const rowO = P ? 1 - pp(A, 'twentyfour2', 0.35) : 1
  // ---- labels (each loopback is the clinic's LAN: panel E4)
  const hqTagO = pp(A, 'hq0', 0.35), soTagO = pp(A, 'south0', 0.35)
  const linkLblO = pp(A, 'v4only', 0.35) * (1 - pp(A, 'inside2', 0.35))
  const yearO = pp(A, 'year0', 0.35) * (1 - pp(A, 'inside2', 0.35))
  // ---- b1: wrap at HQ, travel, unwrap at South
  const wrapO = pp(A, 'wraps1', 0.35) * (1 - pp(A, 'across1', 0.4, 0.3))
  const fresh = pp(A, 'wraps1', 0.4, 0.2)
  const tubeP = pp(A, 'across1', 0.5)
  const travel = pp(A, 'across1', 1.2, 0, easeInOut)
  const peel = pp(A, 'unwraps1', 0.6, 0.3)
  const chipVis = b === 1 && on(A, 'across1')
  const chipAt = [mix(lk.a[0], lk.b[0], travel), mix(lk.a[1], lk.b[1], travel)]
  const call1 = io(A, 'tunnels1', 'vxlan1', 0.3, 0.3)
  const call2 = b === 1 ? pp(A, 'vxlan1', 0.3) : b === 2 ? 1 - pp(A, 'twentyfour2', 0.3) : 0
  const wbX = P ? 146 : 580, wbY = P ? 560 : 170
  // ---- b2
  const labO = pp(A, 'twentyfour2', 0.35)
  const endHQ = bmp(A, 'hqs2', 1.4), endSo = bmp(A, 'souths2', 1.4)
  const a1 = on(A, 'one2') ? typ('172.16.2.1', tpc(A, 'one2', '172.16.2.1', 0, 14)) : ''
  const a2 = on(A, 'souths2', 0.4) ? typ('172.16.2.2', tpc(A, 'souths2', '172.16.2.2', 0.4, 14)) : ''
  const tun0O = pp(A, 'inside2', 0.35, 0.2) * (P ? 1 : 1 - pp(A, 'firewall5', 0.3))
  const tunAddrShown = !P && on(A, 'addresses2')
  const legendFull = 'Tunnel0 · 2001:db8:10:ffff::1 ↔ ::2'
  const legendFW = 'firewall sees: 172.16.2.1 → .2.2'
  const legendO = P ? pp(A, 'inside2', 0.35, 0.2) * (b === 3 ? 1 - cardIn : b === 4 || b === 5 ? 0 : 1) : 0
  const legendText = b >= 6 && on(A, 'sees5') ? typ(legendFW, tpc(A, 'sees5', legendFW, 0, 26)) : typ(legendFull, tpc(A, 'inside2', legendFull, 0.2, 28))
  const addrGlow = P ? bmp(A, 'addresses2', 1.4) : 0
  // ---- b3–b4: the card (b3 = 6in4, b4 = GRE, the PT fallback and the retired kinds)
  const c = P ? { x0: 24, y0: 284, x1: 516, y1: 520 } : { x0: 80, y0: 280, x1: 880, y1: 484 }
  const rowsO = 1 - pp(A, 'twenty4', 0.4)
  const r1y = 304, r2y = 372
  const rx = P ? 40 : 160
  const subW = tw('protocol 47', 19, 0.6) + 24
  const row1 = [{ key: 'v4', text: 'IPv4 hdr', sub: ' ', w: subW, kind: 'outer' }, { key: 'v6', text: 'IPv6 packet', kind: 'payload', hi: bmp(A, 'ipv63', 1.4) }]
  const row2 = [{ key: 'v4', text: 'IPv4', sub: ' ', w: subW, kind: 'outer' }, { key: 'gre', text: 'GRE', kind: 'outer' }, { key: 'v6', text: 'IPv6 packet', kind: 'payload' }]
  const sub41 = pp(A, 'fortyone3', 0.3), exam41 = b === 3 ? pp(A, 'exam3', 0.4) : b === 4 ? 1 - pp(A, 'gre3', 0.4) : 0
  const greO = pp(A, 'gre3', 0.35), sub47 = pp(A, 'fortyseven3', 0.3)
  const ptTag = build(A, [['if PT refuses 6in4', 'pt3'], [' · Lab 24', 'accept3']], 26)
  const ptHi = bmp(A, 'use3', 1.4)
  const tereO = pp(A, 'automatic3', 0.35)
  const strikeP = pp(A, 'retired3', 0.5)
  const namesO = pp(A, 'names3', 0.3)
  const tereY = P ? 488 : 452
  const tereW = [tw('Teredo', 19) + 28, tw('ISATAP', 19, 0.62) + 28]
  // ---- b5: MTU room
  const mtuO = pp(A, 'twenty4', 0.4, 0.2)
  const spaceO = b === 5 ? pp(A, 'space4', 0.35) : 0
  const labTag = 'Lab 24: 1480, or 1476 with GRE'
  const labTagShown = on(A, 'lab4') ? typ(labTag, tpc(A, 'lab4', labTag, 0, 30)) : ''
  const mtuY = P ? 350 : 340, labTagY = mtuY + 40 + 36 + 34
  // ---- b6: firewall
  const fwO = pp(A, 'firewall5', 0.4, 0.3)
  const fwAt = P ? [(lk.a[0] + lk.b[0]) / 2, (lk.a[1] + lk.b[1]) / 2] : [mix(lk.a[0], lk.b[0], 0.3), mix(lk.a[1], lk.b[1], 0.3)]
  const seesO = !P ? pp(A, 'sees5', 0.35) : 0
  const seesText = 'sees: 172.16.2.1 → .2.2'
  const parkK = pp(A, 'checks5', 0.8, 0, easeInOut)
  const parkT = P ? 0.62 : 0.5
  const parkAt = [mix(lk.a[0], lk.b[0], mix(0.05, parkT, parkK)), mix(lk.a[1], lk.b[1], mix(0.05, parkT, parkK))]
  const slip = pp(A, 'slip5', 0.35)
  const secK = pp(A, 'security5', 0.35)
  const tunAddrO = b >= 6 ? 1 - pp(A, 'checks5', 0.35) : 1
  // the sea's waves (decorative)
  const waves = P ? [[230, 212], [250, 312]] : [[330, 376], [410, 400], [490, 376]]
  return (
    <g>
      {/* islands + sea, under the map */}
      <g opacity={mapK}>
        {islO > 0.001 && [[hx, hy], [sx, sy]].map(([x, y], i) => (
          <g key={i} opacity={islO}>
            <circle cx={x} cy={y} r={P ? 66 : 76} fill={NET} opacity="0.7" />
            <Txt x={x} y={y - (P ? 40 : 46)} s={19} w={800} fill={SEC}>IPv6</Txt>
          </g>
        ))}
        {seaO > 0.001 && (
          <g opacity={0.2 * seaO} aria-hidden="true">
            {waves.map(([x, y], i) => <path key={i} d={`M ${x - 36} ${y} q 9 -8 18 0 t 18 0 t 18 0 t 18 0`} fill="none" stroke={PRI} strokeWidth="2.4" />)}
            <Txt x={P ? 240 : 380} y={P ? 254 : 360} s={20} w={800}>IPv4</Txt>
          </g>
        )}
      </g>
      <ClinicWan P={P} t={t} reduced={A.reduced} cloud={0} edges={0} towers={0} o={mapK}
        sites={{ HQ: { o: hqO, hi: bmp(A, 'hq0', 1.2) }, North: { o: 0.35 }, South: { o: soO, hi: bmp(A, 'south0', 1.2) } }}
        links={{ 'HQ-North': { kind: 'p2p', o: 0.35 }, 'North-South': { kind: 'p2p', o: 0.35 }, 'HQ-South': { kind: 'p2p', o: wanO, hi: bmp(A, 'wan0', 1.2) } }}
        tunnels={tubeP > 0.001 ? [{ from: 'HQ', to: 'South', route: 'link', enc: false, p: tubeP }] : []} />
      {/* map labels */}
      <g opacity={lblK}>
        {hqTagO > 0.001 && (P
          ? <g opacity={hqTagO}><Lt x={346} y={102} s={19} w={800} anchor="start">HQ LAN</Lt><Lt x={346} y={124} s={19} w={700} mono anchor="start">…:100::/64</Lt></g>
          : <Lt x={566} y={118} s={19} w={700} mono anchor="start" o={hqTagO}>HQ LAN …:100::/64</Lt>)}
        {soTagO > 0.001 && (P
          ? <g opacity={soTagO}><Lt x={440} y={512} s={19} w={800}>South LAN</Lt><Lt x={440} y={534} s={19} w={700} mono>…:120::/64</Lt></g>
          : <Lt x={920} y={316} s={19} w={700} mono anchor="end" o={soTagO}>South LAN …:120::/64</Lt>)}
        {linkLblO > 0.001 && (P
          ? <g opacity={linkLblO}><Lt x={318} y={360} s={19} w={800} anchor="end">IPv4 only</Lt><Lt x={318} y={384} s={19} w={700} anchor="end">172.16.2.0/30</Lt><line x1={326} y1={354} x2={lk.a[0] + (lk.b[0] - lk.a[0]) * ((354 - lk.a[1]) / (lk.b[1] - lk.a[1])) - 8} y2={354} stroke={PRI} strokeWidth="2" strokeLinecap="round" /></g>
          : <Lt x={646} y={286} s={19} w={800} anchor="start" o={linkLblO}>IPv4 only · 172.16.2.0/30</Lt>)}
        {yearO > 0.001 && (
          <g opacity={yearO}>
            <StoryGlyph kind="calendar" x={P ? 318 - tw('next year', 19) - 18 : 532} y={P ? 402 : 315} s={1} c={PRI} />
            <Lt x={P ? 318 : 640} y={P ? 408 : 322} s={19} w={700} anchor="end">next year</Lt>
          </g>
        )}
        {/* tube end glows + end addresses */}
        {endHQ > 0.001 && <circle cx={lk.a[0]} cy={lk.a[1]} r="16" fill={WARN} opacity={0.4 * endHQ} />}
        {endSo > 0.001 && <circle cx={lk.b[0]} cy={lk.b[1]} r="16" fill={WARN} opacity={0.4 * endSo} />}
        {a1 && <Lt x={P ? 306 : 566} y={P ? 176 : 196} s={19} w={700} mono anchor="start">{a1}</Lt>}
        {a2 && <Lt x={P ? 514 : 672} y={P ? 350 : 372} s={19} w={700} mono anchor="end">{a2}</Lt>}
        {!P && tun0O > 0.001 && <Lt x={600} y={230} s={19} w={800} anchor="start" o={tun0O}>Tunnel0</Lt>}
        {tunAddrShown && <Lt x={618} y={254} s={19} w={700} mono anchor="start" o={tunAddrO * tun0O}>2001:db8:10:ffff::1 ↔ ::2</Lt>}
        {/* phone legend */}
        {legendO > 0.001 && (
          <g opacity={legendO}>
            <Glow x={270 - 160} y={546} w={320} h={22} k={addrGlow} rx={6} />
            <Lt x={270} y={562} s={19} w={700} anchor="middle">{legendText}</Lt>
          </g>
        )}
        {/* b6 firewall */}
        {fwO > 0.001 && (
          <g opacity={fwO}>
            <Dev type="firewall" x={fwAt[0]} y={fwAt[1]} s={P ? 0.62 : 0.7} hi={secK} />
            {seesO > 0.001 && <Lt x={612} y={236} s={19} w={700} anchor="start" fill={secK > 0.5 ? WARN : PRI} o={seesO}>{seesText}</Lt>}
          </g>
        )}
        {b >= 6 && parkK > 0.001 && (
          <g>
            <Chip x={parkAt[0] - 29} y={parkAt[1]} parts={[{ t: 'IPv4', w: 56 }]} o={parkK} />
            <Chip x={parkAt[0] + 29} y={parkAt[1]} parts={[{ t: 'IPv6', w: 56, c: slip > 0.5 ? WARN : undefined }]} o={parkK} />
            {slip > 0.001 && <Lt x={parkAt[0] - 64} y={parkAt[1] + (P ? -26 : 30)} s={19} w={800} fill={WARN} anchor="end" o={slip}>not checked</Lt>}
          </g>
        )}
      </g>
      {/* b1: the wrap at HQ and the travelling packet */}
      {wrapO > 0.001 && <WrapBar P={P} x={wbX} y={wbY} bracket={false} blocks={[{ key: 'v4', text: 'IPv4 hdr', kind: 'outer', p: pp(A, 'wraps1', 0.5, 0.2), fresh }, { key: 'v6', text: 'IPv6 packet', kind: 'payload', hi: bmp(A, 'inside1', 1.4) }]} o={wrapO} />}
      {chipVis && (
        <g>
          <g opacity={1 - peel} transform={`translate(0 ${-24 * peel})`}><Chip x={chipAt[0] - 29} y={chipAt[1]} parts={[{ t: 'IPv4', w: 56 }]} /></g>
          <Chip x={chipAt[0] + 29 - 29 * peel} y={chipAt[1]} parts={[{ t: 'IPv6', w: 56 }]} o={1 - pp(A, 'tunnels1', 0.4, 0.6)} />
        </g>
      )}
      {call1 > 0.001 && <Pill x={P ? 506 : 40} y={46} text="1.4: tunnels" s={19} c={PRI} anchor={P ? 'end' : 'start'} o={call1} />}
      {call2 > 0.001 && <Pill x={P ? 506 : 40} y={46} text="same idea as VXLAN" s={19} c={PRI} anchor={P ? 'end' : 'start'} o={call2} />}
      {spaceO > 0.001 && <Pill x={P ? 506 : 40} y={46} text="every wrapper costs space" s={19} c={WARN} anchor={P ? 'end' : 'start'} o={spaceO} />}
      <FeatureTracker P={P} n={3} slots={DS_SLOTS} fill={trFill} line numbered pLayout="row" pY={640} rowO={rowO} />
      {labO > 0.001 && <LabStrip P={P} x={P ? 24 : 290} y={P ? 576 : 452} w={P ? 492 : 380} lab={24} text="Across the IPv4 Sea" o={labO * (b === 3 ? 1 - cardIn : b === 4 || b === 5 ? 0 : b >= 6 ? cardOut : 1)} />}
      {/* b3–b5: the card */}
      {cardO > 0.001 && (
        <g opacity={cardO} data-obj="tunnel card">
          <Card x0={c.x0} y0={c.y0} x1={c.x1} y1={c.y1} />
          {rowsO > 0.001 && (
            <g opacity={rowsO}>
              <WrapBar P={P} x={rx} y={r1y} h={56} bracket={false} blocks={row1} />
              <SubOn P={P} x={rx} y={r1y} blocks={row1} idx={0} text="protocol 41" o={sub41} hi={exam41} />
              <Pill x={rx + (P ? 296 : 302)} y={r1y + 34} text="6in4" s={19} c={PRI} anchor="start" />
              {greO > 0.001 && (
                <g opacity={greO}>
                  <WrapBar P={P} x={rx} y={r2y} h={56} bracket={false} blocks={row2} />
                  <SubOn P={P} x={rx} y={r2y} blocks={row2} idx={0} text="protocol 47" o={sub47} />
                </g>
              )}
              {ptTag && <g><Glow x={(P ? 270 : 860) - (P ? tw(ptTag, 19) / 2 : tw(ptTag, 19)) - 4} y={(P ? 452 : 406) - 17} w={tw(ptTag, 19) + 8} h={22} k={ptHi} rx={6} /><Txt x={P ? 270 : 860} y={P ? 452 : 406} s={19} w={700} anchor={P ? 'middle' : 'end'}>{ptTag}</Txt></g>}
              {tereO > 0.001 && (
                <g opacity={tereO}>
                  <g opacity={0.6}>
                    <Pill x={rx} y={tereY + 6} text="Teredo" s={19} anchor="start" w={tereW[0]} />
                    <Pill x={rx + tereW[0] + 10} y={tereY + 6} text="ISATAP" s={19} anchor="start" w={tereW[1]} />
                  </g>
                  {strikeP > 0.001 && <line x1={rx - 6} y1={tereY - 1} x2={rx - 6 + (tereW[0] + tereW[1] + 22) * strikeP} y2={tereY - 1} stroke={PRI} strokeWidth="3" strokeLinecap="round" />}
                  {namesO > 0.001 && <Txt x={rx + tereW[0] + tereW[1] + 28} y={tereY + 6} s={19} w={800} anchor="start" o={namesO}>recognize only</Txt>}
                </g>
              )}
            </g>
          )}
          {mtuO > 0.001 && (
            <g>
              <MtuRoom P={P} x0={P ? 40 : 160} x1={P ? 500 : 800} y={mtuY} o={mtuO} k1500={pp(A, 'fifteen4', 0.35)} kRoom={pp(A, 'eighty4', 0.35)} gre={pp(A, 'four4', 0.6)} kRoom2={pp(A, 'seventysix4', 0.35)} hi1480={bmp(A, 'e80b', 1.4)} hi1476={bmp(A, 's76b', 1.4)} />
              {labTagShown && (
                <g>
                  <Glow x={(P ? 270 : 480) - (tw(labTag, 19) / 2) - 4} y={labTagY - 17} w={tw(labTag, 19) + 8} h={22} k={Math.max(bmp(A, 'e80b', 1.2), bmp(A, 's76b', 1.2))} rx={6} />
                  <Txt x={P ? 270 : 480} y={labTagY} s={19} w={700}>{labTagShown}</Txt>
                </g>
              )}
            </g>
          )}
        </g>
      )}
    </g>
  )
}

// =====================================================================================================================
// nat64 — An IPv6-only phone meets an IPv4-only server
// =====================================================================================================================
// Ladder4: four actors, any-to-any rows. actors [{ name, sub, sub2, o, glow, empty (dashed "?" head), nameP }], rows
// [{ from, to, label, p, o, ok, hi, pulse }]
const L4 = { d: { xs: [110, 360, 610, 850], headY: 100, top: 170, pitch: 50 }, p: { xs: [64, 200, 336, 470], headY: 96, top: 160, pitch: 56 } }
function Ladder4({ P, actors, rows, lifeO = 0.35, o = 1 }) {
  if (!(o > 0.001)) return null
  const G = P ? L4.p : L4.d
  const end = G.top + 5 * G.pitch + (P ? 24 : 22)
  return (
    <g opacity={o} data-obj="ladder">
      {actors.map((a, k) => {
        const x = G.xs[k]
        const ao = dflt(a.o)
        const lifeTop = a.lifeTop ?? G.headY + (a.sub ? (P ? 30 : 32) : 14) + (a.sub2 ? (P ? 22 : 22) : 0)
        const w = P ? 104 : 150
        return (
          <g key={k} opacity={ao}>
            <line x1={x} y1={lifeTop} x2={x} y2={end} stroke={SEC} strokeWidth="3" strokeOpacity={lifeO} />
            <Glow x={x - w / 2} y={G.headY - 24} w={w} h={P ? 30 : 32} k={dflt(a.glow, 0)} rx={10} />
            {a.empty > 0.001 && <g opacity={a.empty}><rect x={x - w / 2} y={G.headY - 24} width={w} height={P ? 30 : 32} rx="9" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" /><Txt x={x} y={G.headY - 1} s={20} w={800} fill={SEC}>?</Txt></g>}
            {a.name && <Txt x={x} y={G.headY} s={P ? 19 : 20} w={800}>{typ(a.name, dflt(a.nameP))}</Txt>}
            {a.sub && <Txt x={x} y={G.headY + 22} s={19} w={600} fill={dflt(a.subHi, 0) > 0.5 ? PRI : SEC}>{a.sub}</Txt>}
            {dflt(a.subHi, 0) > 0.001 && <Glow x={x - tw(a.sub, 19) / 2 - 4} y={G.headY + 4} w={tw(a.sub, 19) + 8} h={24} k={a.subHi} rx={6} />}
          </g>
        )
      })}
      {rows.map((r, i) => {
        const ro = dflt(r.o)
        const p = clamp(dflt(r.p))
        if (ro <= 0.001 || p <= 0.001) return null
        const y = G.top + i * G.pitch
        const xa = G.xs[r.from], xb = G.xs[r.to]
        const sg = xb > xa ? 1 : -1
        const x1 = xa + 8 * sg, x2 = xb - 8 * sg
        const lx = (xa + xb) / 2
        return (
          <g key={i} opacity={ro}>
            {dflt(r.pulse, 0) > 0.001 && <line x1={x1} y1={y} x2={x2} y2={y} stroke={WARN} strokeWidth="10" strokeLinecap="round" opacity={0.35 * r.pulse} />}
            <Arrow x1={x1} y1={y} x2={x2} y2={y} p={p} c={PRI} w={3} />
            {r.label && <Lt x={lx} y={y - 10} s={19} w={800} o={clamp(p * 2 - 0.6) * dflt(r.labelO)}>{r.label}</Lt>}
            {dflt(r.ok, 0) > 0.001 && <OkDot x={x2 - 22 * sg} y={y + 16} r={9} o={r.ok} />}
          </g>
        )
      })}
    </g>
  )
}

// HexConv: four rows "<octet> ÷ 16 = q r … → hex". rows [{ oct, octO, divO, q, qO, r, rO, res, resO, resAmber, hi, sub, subO }]
const HC = {
  d: { x0: 120, x1: 840, y0: 200, ys: [262, 312, 362, 412], octX: 224, divX: 240, qX: 350, rX: 466, arX: 580, resX: 616, hdr: 230, qC: 384, rC: 496, side: 700 },
  p: { x0: 24, x1: 516, y0: 214, ys: [270, 334, 398, 462], octX: 82, divX: 92, qX: 168, rX: 286, arX: 384, resX: 500, hdr: 244, qC: 196, rC: 306, side: 270 },
}
function HexConv({ P, rows = [], hdrO = 0, frameO = 1, o = 1, children }) {
  if (!(o > 0.001)) return null
  const H = P ? HC.p : HC.d
  const ms = P ? 22 : 26
  return (
    <g opacity={o} data-obj="hex conversion">
      <rect x={H.x0} y={H.y0} width={H.x1 - H.x0} height={H.ys[3] - H.y0 + (P ? 46 : 30)} rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={frameO} />
      {hdrO > 0.001 && <g opacity={hdrO}><Txt x={H.qC} y={H.hdr} s={19} w={700} fill={SEC}>1st digit</Txt><Txt x={H.rC} y={H.hdr} s={19} w={700} fill={SEC}>2nd digit</Txt></g>}
      {rows.map((r, i) => {
        const y = H.ys[i]
        return (
          <g key={i}>
            <Glow x={H.x0 + 10} y={y - ms + 2} w={H.x1 - H.x0 - 20} h={ms + 12} k={dflt(r.hi, 0)} rx={8} />
            {dflt(r.octO, 0) > 0.001 && <Txt x={H.octX} y={y} s={ms} w={800} mono anchor="end" o={r.octO}>{r.oct}</Txt>}
            {dflt(r.divO, 0) > 0.001 && <Txt x={H.divX} y={y} s={P ? 21 : 24} w={700} anchor="start" fill={SEC} o={r.divO}>÷ 16</Txt>}
            {dflt(r.qO, 0) > 0.001 && <Txt x={H.qX} y={y} s={P ? 21 : 24} w={800} anchor="start" mono fill={r.qAmber ? WARN : PRI} o={r.qO}>{`= ${r.q}`}</Txt>}
            {dflt(r.rO, 0) > 0.001 && (
              <g>
                <Glow x={H.rX - 4} y={y - 22} w={tw(`r ${r.r}`, P ? 21 : 24, 0.6) + 8} h={30} k={dflt(r.rHi, 0)} rx={6} />
                <Txt x={H.rX} y={y} s={P ? 21 : 24} w={800} anchor="start" mono fill={r.rAmber ? WARN : PRI} o={r.rO}>{`r ${r.r}`}</Txt>
              </g>
            )}
            {dflt(r.resO, 0) > 0.001 && (
              <g opacity={r.resO}>
                <Txt x={H.arX} y={y} s={P ? 21 : 24} w={800} fill={SEC}>→</Txt>
                <Txt x={H.resX} y={y + 2} s={P ? 28 : 30} w={900} mono anchor={P ? 'end' : 'start'} fill={r.resAmber ? WARN : PRI}>{r.res}</Txt>
                {dflt(r.ok, 0) > 0.001 && <OkDot x={P ? H.resX - 54 : H.resX + 60} y={y - 9} r={9} o={r.ok} />}
              </g>
            )}
            {r.sub && dflt(r.subO, 0) > 0.001 && <Txt x={P ? 270 : H.side} y={P ? y + 30 : y} s={19} w={600} anchor={P ? 'middle' : 'start'} fill={SEC} o={r.subO}>{r.sub}</Txt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}
// the one-cell HexTable chip "12 = c" (HexTable's 'chip' layout, drawn locally)
function DigitChip({ x, y, dec, hex, o = 1, anchor = 'start' }) {
  if (!(o > 0.001)) return null
  const text = `${dec} = ${hex}`
  const w = tw(text, 20, 0.6) + 26
  const x0 = anchor === 'middle' ? x - w / 2 : x
  return (
    <g opacity={o} data-obj="hex chip">
      <rect x={x0} y={y - 22} width={w} height={32} rx="8" fill={tint('var(--accent-purple)', 12)} stroke="var(--purple-text)" strokeWidth="2" />
      <Txt x={x0 + w / 2} y={y} s={20} w={800} mono>{text}</Txt>
    </g>
  )
}

function Nat64({ A, P }) {
  const b = A.b, t = A.t
  const G = P ? L4.p : L4.d
  // ---- the ladder: fades out on b2 «thirty-two», back on b7 «NAT64», dims to 20% on b9 «Decoding»
  const ladO = b <= 1 ? 1 : b < 7 ? 1 - pp(A, 'thirtytwo2', 0.4) : b === 7 ? pp(A, 'nat647', 0.45) : b === 8 ? 1 : 1 - 0.9 * pp(A, 'decoding9', 0.4)
  const headBase = 0.6
  const phoneHead = headBase + (1 - headBase) * pp(A, 'phone0', 0.35)
  const webHead = headBase + (1 - headBase) * pp(A, 'webhost0', 0.35)
  const midO = 0.55 + 0.45 * pp(A, 'helpers1', 0.35)
  const dnsName = on(A, 'dns641') ? 'DNS64' : ''
  const natName = on(A, 'nat647') ? (P ? 'NAT64' : 'NAT64 gateway') : ''
  const actors = [
    { name: P ? 'Phone' : 'Dana\'s phone', sub: P ? 'IPv6' : 'IPv6 only', o: phoneHead, glow: Math.max(bmp(A, 'phone0', 1.2), b === 0 ? pp(A, 'all0', 0.3) : 0), subHi: Math.max(bmp(A, 'only0', 1.2)) },
    { name: dnsName, nameP: tpc(A, 'dns641', 'DNS64'), empty: 1 - pp(A, 'dns641', 0.3), o: midO, glow: Math.max(bmp(A, 'helpers1', 1), bmp(A, 'dns641', 1.4)) },
    { name: natName, nameP: tpc(A, 'nat647', natName || 'NAT64 gateway'), empty: 1 - pp(A, 'nat647', 0.3), o: midO, glow: Math.max(bmp(A, 'helpers1', 1), bmp(A, 'gateway7', 1.4), bmp(A, 'nat647', 1.2)) },
    { name: 'WebHost', sub: P ? 'IPv4' : 'IPv4 only', lifeTop: pp(A, 'ninetyeight0', 0.3) > 0.001 ? (P ? 152 : 160) : undefined, o: webHead, glow: bmp(A, 'webhost0', 1.2), subHi: bmp(A, 'ipv40', 1.4) },
  ]
  const row2Label = b >= 7 ? (P ? 'AAAA' : 'AAAA 64:ff9b::c633:640a') : ''
  const rows = [
    { from: 0, to: 1, label: 'AAAA? WebHost', p: pp(A, 'looks1', 0.7) },
    { from: 1, to: 0, label: row2Label, p: b >= 7 ? 1 : pp(A, 'makes1', 1.0, 0, lin) * 0.45, labelO: b >= 7 ? pp(A, 'nat647', 0.4, 0.3) : 1 },
    { from: 0, to: 2, label: P ? 'IPv6 packet' : 'IPv6 → 64:ff9b::c633:640a', p: pp(A, 'packet7', 0.8), pulse: bmp(A, 'route7', 1.2) },
    { from: 2, to: 3, label: P ? 'IPv4 packet' : 'IPv4 → 198.51.100.10', p: pp(A, 'translates7', 0.8) },
    { from: 3, to: 2, label: 'IPv4 reply', p: pp(A, 'reply8', 0.7) },
    { from: 2, to: 0, label: 'IPv6 reply', p: pp(A, 'back6', 0.8), ok: pp(A, 'back6', 0.3, 0.8) },
  ]
  // ---- b0 tags
  const carriersO = pp(A, 'carriers0', 0.35) * (1 - pp(A, 'helpers1', 0.3))
  const webAddrO = pp(A, 'ninetyeight0', 0.3)
  const webAddr = on(A, 'ninetyeight0') ? typ('198.51.100.10', tpc(A, 'ninetyeight0', '198.51.100.10', 0, 14)) : ''
  // ---- tracker + dock chip
  const trFill = [1, 1, pp(A, 'third0', 0.6, 0, lin)]
  const cross = [pp(A, 'help0', 0.35), pp(A, 'help0', 0.35, 0.2), 0]
  const trRowO = P ? (b === 9 ? 1 - pp(A, 'twentyfour9', 0.35) : 1) : 1
  const dockDone = pp(A, 'job8', 0.35)
  const dockText = dockDone > 0.5 ? 'Dana\'s phone ✓ · NAT64' : P ? 'Dana\'s phone → WebHost' : 'Dana\'s phone · IPv6-only → WebHost'
  const dockO = P ? (b === 0 ? 1 : b === 8 ? 1 : b === 9 ? 1 - pp(A, 'decoding9', 0.3) : 0) : 1
  // ---- b0: an IPv6 packet heads for WebHost and stops halfway (panel E1)
  const v6ChipT = 'IPv6 → WebHost'
  const v6ChipW = tw(v6ChipT, 19, 0.6) + 24
  const v6Go = b === 0 ? pp(A, 'ipv40', 1.6, 0.4, easeInOut) : 0
  const v6O = b === 0 ? pp(A, 'ipv40', 0.3, 0.4) : 0
  const v6Y = P ? 340 : 296
  const v6X = mix(G.xs[0] + v6ChipW / 2 - 6, (G.xs[0] + G.xs[3]) / 2, v6Go)
  const v6No = b === 0 ? pp(A, 'help0', 0.35) : 0
  // ---- b1: DNS64's side note, the IPv4 chip and the lane
  const noteO = pp(A, 'ipv41', 0.35) * (1 - pp(A, 'thirtytwo2', 0.35))
  const noteT = 'only A: 198.51.100.10'
  const chipFly = pp(A, 'putting1', 0.9, 0, easeInOut)
  const laneO = pp(A, 'prefix1', 0.35)
  const lane = P ? { x: 270, y: 540 } : { x: 480, y: 300 }
  const prefT = '64:ff9b::'
  const prefShown = on(A, 'prefix1') ? typ(prefT, tpc(A, 'prefix1', prefT, 0, 12)) : ''
  const usuallyO = pp(A, 'usually1', 0.3)
  const n96 = pp(A, 'ninetysix1', 0.25)
  // ---- b2: the 128-bit bar
  const bar = P ? { x0: 24, x1: 516, y: 110, h: 44 } : { x0: 160, x1: 800, y: 120, h: 44 }
  const barW = bar.x1 - bar.x0, split = bar.x0 + barW * 0.75
  const barO = pp(A, 'thirtytwo2', 0.45) * (1 - pp(A, 'hands6', 0.4))
  const slide = pp(A, 'thirtytwo2', 0.8, 0.2, easeInOut)
  const hexSub = pp(A, 'hex2', 0.3)
  const n96Hi = bmp(A, 'n96', 1.4)
  const sumO = pp(A, 'hundred2', 0.35)
  // the lane's prefix + chip ride up into the bar
  const laneMove = b === 2 ? slide : b > 2 ? 1 : 0
  // ---- HexConv
  const convO = pp(A, 'convert2', 0.4) * (1 - pp(A, 'nat647', 0.4))
  const octs = ['198', '51', '100', '10']
  const H = P ? HC.p : HC.d
  const convRows = octs.map((oct, i) => ({ oct, octO: pp(A, 'octet2', 0.3, i * 0.3), divO: pp(A, 'sixteen2', 0.3, i * 0.12) }))
  // row 1
  Object.assign(convRows[0], { q: '12', qO: pp(A, 'twelve3', 0.3), r: '6', rO: pp(A, 'six3', 0.3), res: 'c6', resO: pp(A, 'res198', 0.25) })
  // row 2 (the spoken guess, b4; answered b5)
  const g4 = b === 4
  Object.assign(convRows[1], {
    hi: b === 4 ? pp(A, 'fiftyone', 0.35) : 0,
    q: b >= 5 && on(A, 'fortyeight5') ? '3' : '?', qO: b >= 5 ? (on(A, 'fortyeight5') ? 1 : 0) : pp(A, 'sixteens4', 0.3), qAmber: g4,
    r: b >= 5 && on(A, 'left5') ? '3' : '?', rO: b >= 5 ? (on(A, 'left5') ? 1 : 0) : pp(A, 'sixteens4', 0.3), rAmber: g4, rHi: Math.max(g4 ? bmp(A, 'sixteens4', 1.2) : 0, bmp(A, 'remainder5', 1.4)),
    res: b >= 5 && on(A, 'r33') ? '33' : '??', resO: b >= 5 ? (on(A, 'r33') ? 1 : 0) : pp(A, 'hex4', 0.3), resAmber: g4, ok: pp(A, 'r33', 0.3, 0.3),
    sub: '3 × 16 = 48', subO: pp(A, 'fortyeight5', 0.35),
  })
  if (g4) convRows[1].qO = Math.max(convRows[1].qO, 0); if (g4 && bmp(A, 'sixteens4', 1.2) > 0.001) convRows[1].hi = Math.max(convRows[1].hi, 0.6)
  Object.assign(convRows[2], { q: '6', qO: pp(A, 'hundred5', 0.3), r: '4', rO: pp(A, 'four5', 0.3), res: '64', resO: pp(A, 'four5', 0.3, 0.4) })
  Object.assign(convRows[3], { q: '0', qO: pp(A, 'ten5', 0.3), r: '10', rO: pp(A, 'ten5', 0.3, 0.6), res: '0a', resO: pp(A, 'r0a', 0.25) })
  const hdrO = pp(A, 'remainder2', 0.3)
  const chipC = pp(A, 'c3', 0.3) * (b >= 5 ? 1 - pp(A, 'fortyeight5', 0.3) : 1)
  // ---- b6: the pairs → tiles → the address
  const tilesO = pp(A, 'pairs6', 0.45, 0.3) * (1 - pp(A, 'nat647', 0.4))
  const resFade = b >= 6 ? 1 - pp(A, 'pairs6', 0.35) : 1
  convRows.forEach(r => { r.resO = dflt(r.resO, 0) * resFade })
  const addrFull = '64:ff9b::c633:640a'
  const addrShown = build(A, [['64:ff9b::', 'hands6'], ['c633', 'cpart'], [':640a', 'apart']], 10)
  const addrO = 1 - pp(A, 'nat647', 0.4)
  const dotFull = '= 64:ff9b::198.51.100.10'
  const dotShown = build(A, [['= 64:ff9b::', 'ipv46'], ['198.51.100.10', 'dotted6']], 18)
  // ---- b7: tags between rows 3 and 4 (left of the NAT64 lifeline)
  const pref7 = pp(A, 'prefix7', 0.3) * (1 - pp(A, 'takes7', 0.3))
  const takes7 = pp(A, 'takes7', 0.3) * (1 - pp(A, 'translates7', 0.3))
  const transl = pp(A, 'translates7', 0.35, 0.5) * (b >= 8 ? 1 - pp(A, 'sends8', 0.3) : 1)
  const tagY = G.top + 2.5 * G.pitch + 7
  const tagX = P ? 326 : 600
  const lane7 = P ? pp(A, 'nat647', 0.4, 0.3) * (b === 8 ? 1 - pp(A, 'entry8', 0.3) : b === 9 ? 0 : 1) : 0
  // ---- b8: row 4's packet, the entry card
  const pkt4 = b === 8 ? pp(A, 'sends8', 1.0, 0, easeInOut) : 0
  const ownO = pp(A, 'own8', 0.35, 0.4) * (1 - pp(A, 'reply8', 0.3))
  const entryO = pp(A, 'entry8', 0.4) * (b === 9 ? 1 - pp(A, 'decoding9', 0.3) : 1)
  const ent2 = pp(A, 'port8', 0.35)
  const entTitle = P ? 'like 1.3\'s NAT gateway' : 'same idea as 1.3\'s NAT gateway'
  const entTitleShown = on(A, 'nat8') ? typ(entTitle, tpc(A, 'nat8', entTitle, 0, 28)) : ''
  const entHi = bmp(A, 'gw3', 1.6)
  const ec = P ? { x0: 140, y0: 494, x1: 516, y1: 604 } : { x0: 560, y0: 432, x1: 920, y1: 516 }
  // ---- b9: the decode
  const decO = pp(A, 'decoding9', 0.4)
  // one decode a line (panel E2: "33 = 51 · 64 = 100" read as a product)
  const dl = [
    build(A, [['c6 = 12×16 + 6', 'c9'], [' = 198', 'ninetyeight9']], 24),
    build(A, [['33 = 3×16 + 3 = 51', 'd51']], 26),
    build(A, [['64 = 6×16 + 4 = 100', 'hundred9']], 26),
    build(A, [['0a = 10', 'ten9']], 26),
    on(A, 'ten9', 0.9) ? typ('→ 198.51.100.10 ✓', pp(A, 'ten9', 0.6, 0.9, lin)) : '',
  ]
  const dYs = P ? [426, 454, 482, 510, 538] : [314, 342, 370, 398, 428]
  const labO = pp(A, 'twentyfour9', 0.35)
  const labP = on(A, 'paper9') ? 1 : 14 / 23
  const labSub = pp(A, 'nat649', 0.25)
  // the IPv4 chip (b1): from DNS64's lifeline to the lane, then up into the bar
  const chipT = '198.51.100.10'
  const chipW = tw(chipT, 19, 0.6) + 18
  const laneChipX = P ? lane.x + 10 : lane.x + 20
  const chipFrom = [G.xs[1] + 20, G.top + G.pitch * 1.2]
  const chipLane = [laneChipX, lane.y - 6]
  const chipBar = [split + (bar.x1 - split) / 2 - chipW / 2, bar.y + bar.h / 2]
  const chipPos = laneMove > 0.001 ? [mix(chipLane[0], chipBar[0], laneMove), mix(chipLane[1], chipBar[1], laneMove)] : [mix(chipFrom[0], chipLane[0], chipFly), mix(chipFrom[1], chipLane[1], chipFly)]
  const chipO = (b === 1 ? pp(A, 'putting1', 0.3) : b === 2 ? 1 : 0) * (b === 2 ? (P ? 1 - laneMove : 1 - clamp((laneMove - 0.85) / 0.15)) : 1)
  const prefPos = laneMove > 0.001 ? [mix(lane.x - (P ? 6 : 10), bar.x0 + 16, laneMove), mix(lane.y, bar.y + bar.h / 2 + 8, laneMove)] : [lane.x - (P ? 6 : 10), lane.y]
  const prefAnchor = laneMove > 0.5 ? 'start' : 'end'
  return (
    <g>
      <Ladder4 P={P} actors={actors} rows={rows} o={ladO} />
      {/* b0 tags (on the ladder) */}
      <g opacity={ladO}>
        {carriersO > 0.001 && <Txt x={P ? 26 : 40} y={P ? 140 : 146} s={19} w={700} anchor="start" fill={SEC} o={carriersO}>IPv6-only carriers</Txt>}
        {webAddrO > 0.001 && <Txt x={P ? 506 : G.xs[3]} y={P ? 140 : 146} s={19} w={700} mono anchor={P ? 'end' : 'middle'}>{webAddr}</Txt>}
        {noteO > 0.001 && (P
          ? <Txt x={270} y={486} s={19} w={700} o={noteO}>{noteT}</Txt>
          : <Lt x={380} y={226} s={19} w={700} anchor="start" o={noteO}>{noteT}</Lt>)}
        {pref7 > 0.001 && <Lt x={tagX} y={tagY} s={19} w={700} mono anchor="end" o={pref7} fill={WARN}>64:ff9b::/96</Lt>}
        {takes7 > 0.001 && <Lt x={tagX} y={tagY} s={19} w={700} mono anchor="end" o={takes7}>→ 198.51.100.10</Lt>}
        {transl > 0.001 && <Lt x={tagX} y={tagY} s={19} w={800} anchor="end" fill={WARN} o={transl}>translated</Lt>}
        {lane7 > 0.001 && <Txt x={270} y={506} s={19} w={700} mono o={lane7}>64:ff9b::c633:640a</Txt>}
        {pkt4 > 0.001 && pkt4 < 0.999 && <Pkt x={mix(G.xs[2], G.xs[3], pkt4)} y={G.top + 3 * G.pitch + 20} t="IPv4" s={P ? 1 : 0.9} />}
        {ownO > 0.001 && <Lt x={P ? 506 : (G.xs[2] + G.xs[3]) / 2} y={G.top + 3 * G.pitch + 24} s={19} w={600} anchor={P ? 'end' : 'middle'} fill={SEC} o={ownO}>{P ? 'from its own IPv4' : 'from the gateway\'s IPv4'}</Lt>}
      </g>
      {v6O > 0.001 && (
        <g opacity={v6O} data-obj="ipv6 packet">
          <rect x={v6X - v6ChipW / 2} y={v6Y - 17} width={v6ChipW} height={32} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" strokeDasharray="6 4" />
          <Txt x={v6X} y={v6Y + 6} s={19} w={800}>{v6ChipT}</Txt>
          {v6No > 0.001 && <XBadge x={v6X + v6ChipW / 2 + 20} y={v6Y - 1} s={0.62} o={v6No} tone="neutral" />}
          {v6No > 0.001 && <Txt x={v6X} y={v6Y + 44} s={19} w={800} o={v6No}>WebHost: no IPv6</Txt>}
          {b === 0 && <Txt x={v6X} y={v6Y + 70} s={19} w={800} o={pp(A, 'all0', 0.3)}>phone: no IPv4</Txt>}
        </g>
      )}
      {/* b8 entry card */}
      {entryO > 0.001 && (
        <g opacity={entryO} data-obj="translation entry">
          {P && <line x1={G.xs[2]} y1={G.top + 5 * G.pitch + 22} x2={G.xs[2]} y2={ec.y0} stroke={SEC} strokeWidth="2" strokeDasharray="5 4" />}
          <Card x0={ec.x0} y0={ec.y0} x1={ec.x1} y1={ec.y1} />
          {entTitleShown && <Txt x={ec.x0 + 16} y={ec.y0 + (P ? 26 : 22)} s={19} w={800} anchor="start">{entTitleShown}</Txt>}
          {[['Dana\'s phone ↔ port 50001', 1], ['another phone ↔ port 50002', ent2]].map(([txt, k], i) => (k > 0.001 ? (
            <g key={i} opacity={k}>
              <Glow x={ec.x0 + 8} y={ec.y0 + (P ? 36 : 30) + i * (P ? 30 : 26)} w={ec.x1 - ec.x0 - 16} h={P ? 26 : 24} k={i === 0 ? entHi : 0} rx={6} />
              {(() => { const cy = ec.y0 + (P ? 49 : 41) + i * (P ? 30 : 26); return <g aria-hidden="true"><rect x={ec.x0 + 22} y={cy - 10} width={12} height={20} rx={3} fill="none" stroke={PRI} strokeWidth="2" /><circle cx={ec.x0 + 28} cy={cy + 6} r={1.6} fill={PRI} /></g> })()}
              <Txt x={ec.x0 + 46} y={ec.y0 + (P ? 56 : 48) + i * (P ? 30 : 26)} s={19} w={700} anchor="start">{txt}</Txt>
            </g>
          ) : null))}
        </g>
      )}
      {/* b2: the 128-bit bar */}
      {barO > 0.001 && (
        <g opacity={barO} data-obj="128 bits">
          <rect x={bar.x0} y={bar.y} width={split - bar.x0} height={bar.h} rx="7" fill={NET} stroke={PRI} strokeWidth="2.2" />
          <Glow x={bar.x0} y={bar.y} w={split - bar.x0} h={bar.h} k={n96Hi} rx={7} />
          <rect x={split} y={bar.y} width={bar.x1 - split} height={bar.h} rx="7" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
          {slide >= 0.999 && <Txt x={bar.x0 + 16} y={bar.y + bar.h / 2 + 8} s={P ? 22 : 26} w={800} mono anchor="start">64:ff9b::</Txt>}
          {P && slide >= 0.999 && <Txt x={(split + bar.x1) / 2} y={bar.y + bar.h / 2 + 7} s={19} w={800}>IPv4</Txt>}
          {!P && slide >= 0.999 && <Txt x={(split + bar.x1) / 2} y={bar.y + bar.h / 2 + 7} s={19} w={700} mono>198.51.100.10</Txt>}
          <Txt x={(bar.x0 + split) / 2} y={bar.y + bar.h + 24} s={19} w={700} fill={SEC} o={slide}>96 bits</Txt>
          <Txt x={(split + bar.x1) / 2} y={bar.y + bar.h + 24} s={19} w={700} fill={SEC} o={slide}>{P || hexSub < 0.5 ? '32 bits' : '32 bits, in hex'}</Txt>
          {P && hexSub > 0.001 && <Txt x={(split + bar.x1) / 2} y={bar.y + bar.h + 46} s={19} w={700} fill={SEC} o={hexSub}>in hex</Txt>}
          {sumO > 0.001 && (
            <g opacity={sumO}>
              <path d={`M ${bar.x0 + 2} ${bar.y - 4} L ${bar.x0 + 2} ${bar.y - 10} L ${bar.x1 - 2} ${bar.y - 10} L ${bar.x1 - 2} ${bar.y - 4}`} fill="none" stroke={PRI} strokeWidth="2.2" />
              <Lt x={(bar.x0 + bar.x1) / 2} y={bar.y - 18} s={20} w={800}>96 + 32 = 128</Lt>
            </g>
          )}
        </g>
      )}
      {/* b1 lane: "64:ff9b::" + the IPv4 chip (rides up into the bar in b2) */}
      {b <= 2 && laneO > 0.001 && (
        <g opacity={b === 2 ? (P ? 1 - laneMove : 1 - clamp((laneMove - 0.85) / 0.15)) : laneO}>
          {b === 1 && <rect x={lane.x - (P ? 140 : 170)} y={lane.y - 34} width={P ? 290 : 360} height={48} rx="10" fill="var(--background)" opacity="0.9" />}
          <Txt x={prefPos[0]} y={prefPos[1]} s={P ? 22 : 26} w={800} mono anchor={prefAnchor}>{prefShown}</Txt>
          {usuallyO > 0.001 && b === 1 && <Txt x={lane.x - (P ? 66 : 84)} y={lane.y - 32} s={19} w={600} fill={SEC} o={usuallyO}>usually</Txt>}
          {n96 > 0.001 && b === 1 && <g opacity={n96}><Glow x={lane.x - (P ? 54 : 66)} y={lane.y + 10} w={P ? 44 : 50} h={24} k={1} rx={6} /><Txt x={lane.x - (P ? 32 : 41)} y={lane.y + 28} s={19} w={800} mono>/96</Txt></g>}
        </g>
      )}
      {chipO > 0.001 && (b === 1 ? chipFly > 0.001 || on(A, 'prefix1') : true) && (
        <g opacity={chipO} data-obj="ipv4 chip">
          <rect x={chipPos[0]} y={chipPos[1] - 16} width={chipW} height={30} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          <Txt x={chipPos[0] + 9} y={chipPos[1] + 6} s={19} w={700} mono anchor="start">{chipT}</Txt>
        </g>
      )}
      {/* HexConv */}
      {convO > 0.001 && (
        <HexConv P={P} rows={convRows} hdrO={hdrO} o={convO}>
          <DigitChip x={P ? 270 : H.side} y={P ? H.ys[0] + 32 : H.ys[0]} dec={12} hex="c" o={chipC} anchor={P ? 'middle' : 'start'} />
          <DigitChip x={P ? 270 : H.side} y={P ? H.ys[3] + 32 : H.ys[3]} dec={10} hex="a" o={pp(A, 'a5', 0.3) * (1 - pp(A, 'hands6', 0.3))} anchor={P ? 'middle' : 'start'} />
          {burstAt(A, 'res198', P ? H.resX - 18 : H.resX + 20, H.ys[0] - 10)}
          {burstAt(A, 'method5', P ? H.resX - 18 : H.resX + 20, H.ys[1] - 10)}
        </HexConv>
      )}
      {/* b6: tiles + the address */}
      {tilesO > 0.001 && (
        <HexTiles P={P} n={2} x={P ? 270 : 480} y={P ? 548 : 476} groups={['c633', '640a']} hi={[bmp(A, 'c6', 1.4), bmp(A, 'g640a', 1.4)]} o={tilesO} />
      )}
      {b >= 6 && addrO > 0.001 && addrShown && <MonoLine x={P ? 270 : 480} y={P ? 134 : 150} full={addrFull} shown={addrShown} s={P ? 24 : 28} o={addrO} />}
      {b >= 6 && addrO > 0.001 && dotShown && <MonoLine x={P ? 270 : 480} y={P ? 166 : 190} full={dotFull} shown={dotShown} s={19} o={addrO} />}
      {/* b9: the decode */}
      {decO > 0.001 && (
        <g opacity={decO} data-obj="decode">
          <Card x0={P ? 24 : 60} y0={P ? 396 : 282} x1={P ? 516 : 900} y1={P ? 556 : 446} />
          {dl.map((l, i) => (l ? <Txt key={i} x={P ? 270 : 480} y={dYs[i]} s={19} w={700} mono>{l}</Txt> : null))}
        </g>
      )}
      {labO > 0.001 && <LabStrip P={P} x={P ? 24 : 60} y={P ? 570 : 452} w={P ? 492 : 840} h={P ? 70 : 64} lab={24} text="NAT64 on paper" p={labP} sub={labSub > 0.001 ? 'Packet Tracer can\'t run NAT64' : ' '} subP={labSub} o={labO} />}
      {/* the tracker + the dock chip */}
      <FeatureTracker P={P} n={3} slots={DS_SLOTS} fill={trFill} cross={cross} line numbered pLayout="row" pY={640} rowO={trRowO} />
      {dockO > 0.001 && <Dock P={P} text={dockText} done={dockDone} hi={Math.max(bmp(A, 'job0', 1.2), bmp(A, 'job8', 1.4))} o={dockO} />}
      {burstAt(A, 'job8', P ? 506 - tw(dockText, 19, 0.56) - 34 : 48, 47)}
    </g>
  )
}

// =====================================================================================================================
// which-tool — Which tool fits?
// =====================================================================================================================
const WT_ROWS = [
  { d: 'adding IPv6, IPv4 keeps working', p: ['adding IPv6,', 'IPv4 keeps working'], ans: 'dual stack', k: 'adding0', a: 'dual0', from: 0 },
  { d: 'two IPv6 sites, IPv4-only link', p: ['two IPv6 sites,', 'IPv4-only link'], ans: 'tunneling', k: 'sites0', a: 'tunneling0', from: 1 },
  { d: 'IPv6-only clients → IPv4-only servers', p: ['IPv6-only clients →', 'IPv4-only servers'], ans: 'NAT64 + DNS64', k: 'clients0', a: 'nat640', from: 2 },
  { d: 'not enough IPv4 addresses', p: ['not enough IPv4', 'addresses'], ans: 'IPv6 + NAT64', k: 'enough1', a: 'ipv61', from: null },
]
// small tool glyphs beside the answers (panel E12): dual stack = two stacks, tunneling = a tube, NAT64 = a translator box
function ToolGlyph({ kind, x, y, o = 1 }) {
  if (!(o > 0.001)) return null
  if (kind === 'nat') return <g opacity={o} transform={`translate(${x} ${y}) scale(0.7)`}><Glyph kind="nat" c={PRI} /></g>
  if (kind === 'tube') return <g opacity={o}><rect x={x - 18} y={y - 7} width="36" height="14" rx="7" fill="none" stroke={PRI} strokeWidth="2.4" /><rect x={x - 8} y={y - 3} width="16" height="6" rx="3" fill={PRI} opacity="0.7" /></g>
  return (
    <g opacity={o}>
      {[-9, 9].map(dx => <g key={dx}>{[-8, 0, 8].map(dy => <rect key={dy} x={x + dx - 7} y={y + dy - 3} width="14" height="6" rx="1.5" fill="none" stroke={PRI} strokeWidth="1.8" />)}</g>)}
    </g>
  )
}
const WT_GLYPH = ['dual', 'tube', 'nat', 'nat']
function WhichTool({ A, P }) {
  const hdrO = 0.55 + 0.45 * pp(A, 'fits0', 0.4)
  const ys = P ? [210, 300, 390, 480] : [190, 260, 330, 400]
  const hdrPos = i => (P ? [270, 90 + i * 30] : [[200, 480, 760][i], 110])
  const ansPos = i => (P ? [500, ys[i] + 5] : [760, ys[i]])
  const ghost = pp(A, 'dual1', 0.8, 0, easeInOut)
  const ghostX = P ? 40 : 520
  const ghostAt = [mix(hdrPos(0)[0], ghostX + (P ? 60 : 0), ghost), mix(hdrPos(0)[1], P ? ys[3] + 80 : ys[3], ghost)]
  const tagO = pp(A, 'everywhere1', 0.25)
  return (
    <g>
      <g opacity={hdrO}>
        <FeatureTracker P={P} n={3} slots={DS_SLOTS} fill={[1, 1, 1]} layout="header" pLayout="stack" pulse={[0, 1, 2].map(i => bmp(A, 'fits0', 1, i * 0.25))} />
      </g>
      {WT_ROWS.map((r, i) => {
        const rowP = on(A, r.k) ? tpc(A, r.k, r.d, 0, 26) : 0
        const ansO = pp(A, r.a, 0.6, 0, easeInOut)
        const [ax, ay] = ansPos(i)
        const fromP = r.from != null ? hdrPos(r.from) : [ax, ay - 30]
        const fx = mix(fromP[0], ax, ansO), fy = mix(fromP[1], ay, ansO)
        const ansW = tw(r.ans, P ? 19 : 20) + 28
        const lines = P ? r.p : [r.d]
        const total = lines.join(' ').length
        const cardO = 0.3 + 0.3 * clamp(rowP * 3)
        return (
          <g key={i}>
            {/* phone: one card per question + answer pair, so the chip reads with its own question (panel r2 M1) */}
            {P && <rect x={24} y={ys[i] - 30} width={492} height={68} rx="12" fill={tint(SEC, 8)} stroke={SEC} strokeWidth="1.4" opacity={cardO} />}
            {/* the answer slot (set from frame 1) */}
            <rect x={(P ? ax - ansW : ax - ansW / 2)} y={ay - 12} width={ansW} height={30} rx="15" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={0.45 * (1 - clamp(ansO * 2))} />
            {lines.map((l, j) => {
              const before = lines.slice(0, j).join(' ').length
              const lp = clamp((rowP * total - before) / Math.max(1, l.length))
              return lp > 0.001 ? <Txt key={j} x={P ? 40 : 60} y={ys[i] + j * 26 + (P ? 0 : 7)} s={P ? 19 : 20} w={700} anchor="start">{typ(l, lp)}</Txt> : null
            })}
            {ansO > 0.001 && <Pill x={fx} y={fy + 6} text={r.ans} s={P ? 19 : 20} c={PRI} anchor={P ? 'end' : 'middle'} o={clamp(ansO * 2)} />}
            <ToolGlyph kind={WT_GLYPH[i]} x={P ? ax - ansW - 26 : ax - ansW / 2 - 28} y={ay - 2} o={clamp((ansO - 0.6) / 0.4)} />
          </g>
        )
      })}
      {ghost > 0.001 && (
        <g>
          <g opacity={0.55}><Pill x={ghostAt[0]} y={ghostAt[1] + 6} text="dual stack" s={P ? 19 : 20} c={SEC} anchor={P ? 'start' : 'middle'} /></g>
          <XBadge x={(P ? ghostAt[0] + 156 : ghostAt[0] + 90)} y={ghostAt[1] - 1} s={0.6} o={has(A, 'cant1') ? pp(A, 'cant1', 0.3) : pp(A, 'dual1', 0.3, 0.8)} tone="neutral" />
          {tagO > 0.001 && <Txt x={P ? ghostX : ghostX} y={P ? ghostAt[1] + 40 : ghostAt[1] + 38} s={19} w={700} anchor={P ? 'start' : 'middle'} fill={SEC} o={tagO}>still needs IPv4</Txt>}
        </g>
      )}
    </g>
  )
}

// =====================================================================================================================
// final — Dana's whiteboard, done
// =====================================================================================================================
// WB_DECK_18B (the plan's four cards; np-1-8c.js was to export it, drawn here until it does)
const WB_DECK_18B = [
  { id: 'tenants', title: 'Two customers', sub: 'both 10.0.0.0/24' },
  { id: 'riverside', title: 'Riverside', sub: 'VM moves, keeps IP', rack: 1 },
  { id: 'block', title: 'New block', sub: '2001:db8:10::/48' },
  { id: 'phone', title: 'Dana\'s phone', sub: 'IPv6-only → WebHost' },
]
const LA_D = [
  { a: 'VLAN · 12 bits, inside one network', b: 'VXLAN · 24 bits, across routed networks', ka: 'vlan2', kb: 'vxlan2' },
  { a: 'Link-local fe80:: · always there', b: 'APIPA 169.254 · DHCP failed', ka: 'll', kb: 'apipa2' },
  { a: 'One :: per address', b: 'never two', ka: 'double2', kb: 'two2' },
  { a: 'Dual stack runs both', b: 'tunneling wraps · NAT64 translates', ka: 'dual2', kb: 'wraps2', b1: 'tunneling wraps', kb2: 'translates2' },
]
const LA_P = [
  { a: 'VLAN 12 bits', b: 'VXLAN 24 bits', sub: 'one network · across routed ones', ka: 'vlan2', kb: 'vxlan2' },
  { a: 'fe80:: always there', b: '169.254 APIPA', sub: 'link-local is normal · APIPA = failed', ka: 'll', kb: 'apipa2' },
  { a: 'one ::', b: 'never two', sub: 'one run of zero groups per address', ka: 'double2', kb: 'two2' },
  { a: 'dual stack', b: 'tunnel · NAT64', sub: 'runs both · wraps · translates', ka: 'dual2', kb: 'wraps2', b1: 'tunnel', kb2: 'translates2' },
]
// VLAN's 12-bit ID vs VXLAN's 24-bit ID, as cells (panel E12)
function IdBars({ x0, y0, cw, o12 = 0, o24 = 0 }) {
  const row = (n, y, o) => (o > 0.001 ? <g opacity={clamp(o * 2)}>{Array.from({ length: n }, (_, i) => <rect key={i} x={x0 + i * cw + 0.6} y={y} width={cw - 1.2} height="10" rx="1.5" fill={tint('var(--text-secondary)', 45)} />)}</g> : null)
  return <g data-obj="id bars">{row(12, y0, o12)}{row(24, y0 + 22, o24)}</g>
}
function WrapFinal({ A, P }) {
  const b = A.b
  const boardO = 1 - pp(A, 'la', 0.45)
  const boardK = 0.7 + 0.3 * pp(A, 'whiteboard0', 0.4)
  const ans = (k, l1, l2, k2) => ({ answer: [l1, l2], answerP: [tpc(A, k, l1, 0, 24), tpc(A, k2 || k, l2, k2 ? 0 : 0.5, 24)] })
  const allPulse = bmp(A, 'done1', 1.2)
  const cards = [
    { ...ans('vnis0', 'VNI 10001 / 10002', 'same range, apart'), done: pp(A, 'vnis0', 0.4, 0.9), hi: Math.max(bmp(A, 'vnis0', 1.4), allPulse) },
    { ...ans('segment0', 'segment stretched', 'VTEPs + DCI', 'dci0'), done: pp(A, 'dci0', 0.4, 0.4), hi: Math.max(bmp(A, 'segment0', 1.4), allPulse) },
    { ...ans('sixtyfive1', '65,536 /64s', '/64 per LAN'), done: pp(A, 'sixtyfive1', 0.4, 0.9), hi: Math.max(pp(A, 'block1', 0.4) * (1 - pp(A, 'phone1', 0.4)), allPulse) },
    { ...ans('phone1', 'DNS64 + NAT64', '64:ff9b::c633:640a'), done: pp(A, 'phone1', 0.4, 1.2), hi: Math.max(bmp(A, 'phone1', 1.4), allPulse) },
  ]
  const W = P ? { c4: [272, 238], cw: 234, ch: 136 } : { c4: [322, 294], cw: 262, ch: 170 }
  // b1: the /48 read aloud (panel E14), beside the board (desktop) or under it (phone); gone on «phone»
  const blkO = b === 1 ? pp(A, 'block1', 0.35) * (1 - pp(A, 'phone1', 0.4)) : 0
  const blkT = '2001:db8:10::/48'
  const blkShown = b === 1 && on(A, 'block1') ? typ(blkT, tpc(A, 'block1', blkT, 0, 6)) : ''
  const blk = P ? { cx: 270, ly: 432, ty: 478, tw: 96 } : { cx: 770, ly: 212, ty: 282, tw: 64 }
  const tilesK = b === 1 ? pp(A, 'read1', 0.4) : 0
  const fourthK = b === 1 ? pp(A, 'fourth1', 0.4) : 0
  const tx0 = blk.cx - (4 * blk.tw + 24) / 2
  const tileX = i => tx0 + i * (blk.tw + 8)
  const pairs = (P ? LA_P : LA_D).map(pr => {
    const pa = tpc(A, pr.ka, pr.a, 0, 30)
    let pb
    if (pr.kb2) {
      const first = pr.b1.length / pr.b.length
      pb = on(A, pr.kb2) ? mix(first, 1, tpc(A, pr.kb2, pr.b.slice(pr.b1.length), 0, 30)) : first * tpc(A, pr.kb, pr.b1, 0, 30)
    } else pb = tpc(A, pr.kb, pr.b, 0, 30)
    const ps = P ? (pr.kb2 ? pp(A, pr.kb2, 0.25) : tpc(A, pr.kb, pr.sub, 0.3, 34)) : 1
    return { a: pr.a, b: pr.b, sub: pr.sub, pa, pb, ps, hi: P ? bmp(A, pr.ka, 1) : 0 }
  })
  return (
    <g>
      {boardO > 0.001 && (
        <g opacity={boardO * boardK}>
          <Whiteboard P={P} deck={WB_DECK_18B} cards={cards} />
          {/* card 4's tablet glyph (WbCard has no tablet icon) */}
          <g transform={`translate(${W.c4[0] + W.cw - (P ? 30 : 36)} ${W.c4[1] + W.ch - (P ? 26 : 32)}) scale(${P ? 0.7 : 0.8})`} opacity={0.8 * (1 - pp(A, 'phone1', 0.3))}><Glyph kind="tablet" c={SEC} /></g>
        </g>
      )}
      {blkO > 0.001 && (
        <g opacity={blkO} data-obj="the /48">
          <Glow x={blk.cx + tw('2001:db8:10::', P ? 24 : 26, 0.6) - tw(blkT, P ? 24 : 26, 0.6) / 2 - 3} y={blk.ly - (P ? 21 : 23)} w={tw('/48', P ? 24 : 26, 0.6) + 6} h={P ? 28 : 30} k={bmp(A, 'fortyeight1', 1.4)} rx={6} />
          <MonoLine x={blk.cx} y={blk.ly} full={blkT} shown={blkShown} s={P ? 24 : 26} />
          {tilesK > 0.001 && (
            <g opacity={tilesK}>
              {['2001', 'db8', '10', ''].map((g, i) => (
                <g key={i}>
                  <Glow x={tileX(i)} y={blk.ty} w={blk.tw} h={44} k={i === 3 ? fourthK : 0} rx={8} />
                  <rect x={tileX(i)} y={blk.ty} width={blk.tw} height="44" rx="8" fill={i < 3 ? NET : 'var(--surface)'} stroke={i === 3 ? (fourthK > 0.5 ? WARN : SEC) : PRI} strokeWidth="2.2" strokeDasharray={i === 3 ? '6 5' : undefined} />
                  {g && <Txt x={tileX(i) + blk.tw / 2} y={blk.ty + 30} s={22} w={800} mono>{g}</Txt>}
                </g>
              ))}
              <path d={`M ${tileX(0) + 2} ${blk.ty - 4} L ${tileX(0) + 2} ${blk.ty - 10} L ${tileX(2) + blk.tw - 2} ${blk.ty - 10} L ${tileX(2) + blk.tw - 2} ${blk.ty - 4}`} fill="none" stroke={PRI} strokeWidth="2.2" />
              <Lt x={(tileX(0) + tileX(2) + blk.tw) / 2} y={blk.ty - 16} s={19} w={800}>provider</Lt>
              <Lt x={tileX(3) + blk.tw / 2} y={blk.ty - 16} s={19} w={800} fill={fourthK > 0.5 ? WARN : PRI}>{'clinic\'s'}</Lt>
            </g>
          )}
        </g>
      )}
      {b === 2 && (
        <g opacity={pp(A, 'la', 0.4)}>
          {P
            ? <LookAlikes P layout="cards" heading="Four look-alikes" pairs={pairs} />
            : <g>
              {/* the four empty pair rows, set on «look-alikes» so the frame is never empty while the board leaves */}
              {pairs.map((pr, i) => <rect key={i} x={180} y={124 + i * 92} width={690} height={64} rx="10" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={0.5 * (1 - clamp(pr.pa * 3))} />)}
              <LookAlikes P={false} layout="lines" heading="Four look-alikes" x={160} y={110} pitch={92} pairs={pairs} />
            </g>}
          <IdBars x0={P ? 370 : 760} y0={P ? 110 : 134} cw={P ? 5.4 : 5.8} o12={pairs[0].pa} o24={pairs[0].pb} />
        </g>
      )}
    </g>
  )
}

registerAnims({
  'ipv6-slaac': Slaac,
  'eui64': Eui64,
  'dual-stack': DualStack,
  'ipv6-tunnel': Tunnel,
  'nat64': Nat64,
  'which-tool': WhichTool,
  'wrap-final': WrapFinal,
})
