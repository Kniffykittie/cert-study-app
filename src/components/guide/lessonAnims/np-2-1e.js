'use client'
// Chapter 2.1 Part 2 scenes, file e: fhrp-why, vip, hsrp, fhrp-kinds, one-trip, final.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED v3), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-2-1.js, np-1-7.js (LookAlikes), np-1-6.js (Dev, Link,
// Hull, Lt), np-1-5.js (Whiteboard), np-1-3.js (PktChip, Person), np-1-2.js (Appl, Glyph), KIT (LessonAnims.js).
// - `fhrp-why` (fhrp-why): BldgMap `stick`, StaffPC's ConfigCard, NewBldg fails, BldgR2 unused, the dashed VIP
// - `fhrp-vip` (vip): the FHRP title pill becomes the VipPill, real-address tags, the ArpCard and its ghost row, active /
//   standby
// - `hsrp-time` (hsrp): BldgMap `mini`, priority meters, the HsrpTimeline (playhead tied to "dies" = 1 s, "gone" = 10 s),
//   the MacRow, preemption's toggle
// - `fhrp-kinds`: the three-row table (phone: cards), GLBP's mini picture, the load balancer's VIP, OnCall
// - `one-trip`: OneTrip (the what-if path), one PktChip, three StopCards
// - `rs-final` (final): Dana's board (WB_DECK_21B) answered, then five look-alike cards
// Drawings that live here: ConfigCard, ArpCard, MacRow, VipPill, HsrpTimeline, OnCall, OneTrip + StopCards (imports
// Board21B + WB_DECK_21B from np-2-1c.js, BldgMap from np-2-1d.js).
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Link, Hull, Lt } from '@/components/guide/lessonAnims/np-1-6'
import { Person } from '@/components/guide/lessonAnims/np-1-3'
import { Board21B, WB_DECK_21B } from '@/components/guide/lessonAnims/np-2-1c'
import { BldgMap, bldgGeo, BLDG_ADDR, BLDG_ADDR_SHORT } from '@/components/guide/lessonAnims/np-2-1d'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import '@/components/guide/lessonAnims/np-2-1'

const { Txt, XBadge, Burst, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', FAULT = 'var(--error)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const smooth = x => x * x * (3 - 2 * x)
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// bold UI-font width (np-1-8 textW runs ≈ 10% short at 800; measured in Chromium for this file's labels)
const bw = (text, s, w = 700) => textW(text, s) * (w >= 800 ? 1.12 : 1.04)
const mw = (text, s = 19) => String(text ?? '').length * s * 0.6
// cue helpers that tolerate a cue the scene doesn't define
const has = (A, k) => !!k && A.has(k)
const on = (A, k, d = 0) => has(A, k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : on(A, k, delay) && A.reduced && since(A, k) - delay < dur ? 1 : 0 }
// typing progress of a text on its cue (≈ 22 characters a second, at least 0.35 s)
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
// fade in on `a`, out on `b`
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// a sequence of texts typed one after another from one cue: returns the typing progress of each
const seqType = (A, k, texts, delay = 0, rate = 22) => {
  let d = delay
  return texts.map(t => { const p = tpc(A, k, t, d, rate); d += Math.max(0.35, String(t).length / rate) + 0.08; return p })
}
const burstAt = (A, k, x, y, opts = {}) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst x={x} y={y} s={A.since(k) - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} up={opts.up} /> : null)
// a pop for an object's HALO (never its text): 1 → 1.04 → 1
const popS = (A, k, dur = 0.5) => 1 + 0.04 * bmp(A, k, dur)
const scaleAbout = (x, y, s) => (Math.abs(s - 1) < 0.001 ? undefined : `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`)

// ---------------------------------------------------------------------------------------------------------------------
// small local drawings
// a soft fill behind something (the plan's "glow": ≥ 0.4 s, never a colour change alone)
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 5 }) {
  if (!(k > 0.001)) return null
  return <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// an opaque pill tag: text 19 / 800 (20 on desktop when big), outline text-primary (solid) or dashed (ghost / slot)
function Tag({ x, y, text, shown, o = 1, s = 19, anchor = 'middle', hi = 0, tone, dash, pop = 1, strike = 0, mono, w: fw }) {
  if (!(o > 0.001) || !text) return null
  const w = (fw || (mono ? mw(text, s) : bw(text, s, 800))) + 24
  const h = s + 13
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  const y0 = y - h / 2
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'sec' ? SEC : PRI
  const txt = shown == null ? text : shown
  return (
    <g opacity={o} data-obj="tag">
      <g transform={scaleAbout(x0 + w / 2, y, pop)}>
        <Glow x={x0} y={y0} w={w} h={h} k={hi} rx={h / 2} c={tone === 'ok' ? OK : WARN} />
        <rect x={x0} y={y0} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke={c} strokeWidth="2" strokeDasharray={dash ? '6 5' : undefined} />
      </g>
      <Txt x={x0 + 12} y={y + s * 0.36} s={s} w={800} anchor="start" mono={mono} fill={tone === 'warn' ? 'var(--text-primary)' : dash ? SEC : PRI}>{txt}</Txt>
      {strike > 0.001 && <line x1={x0 + 8} y1={y} x2={x0 + 8 + (w - 16) * clamp(strike)} y2={y} stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />}
    </g>
  )
}
// expanding broadcast rings from a point
function Rings({ x, y, s, n = 3, gap = 0.4, dur = 1.2, r0 = 18, r1 = 110, reduced, c = PRI }) {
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
// a ✓ disc (success)
function OkDot({ x, y, r = 11, o = 1, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={r} fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.38}`} fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a small arrow (line + head) from a to b, drawn to progress p
function MiniArrow({ a, b, p = 1, c = PRI, w = 3, o = 1, dash }) {
  if (!(p > 0.001) || !(o > 0.001)) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const hx = ex - 11 * Math.cos(ang), hy = ey - 11 * Math.sin(ang)
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M ${ex} ${ey} L ${hx - 6.5 * Math.sin(ang)} ${hy + 6.5 * Math.cos(ang)} L ${hx + 6.5 * Math.sin(ang)} ${hy - 6.5 * Math.cos(ang)} Z`} fill={c} />
    </g>
  )
}

// =====================================================================================================================
// fhrp-kinds — Three FHRPs, and VIPs elsewhere
// =====================================================================================================================
const KIND_ROWS = [
  { k: 'hsrp0', cells: ['HSRP', 'Cisco', 'active / standby', 'off by default'], p1: 'HSRP · Cisco', p2: 'active / standby · preempt off' },
  { k: 'vrrp1', cells: ['VRRP', 'open standard', 'master / backup', 'on by default'], p1: 'VRRP · open standard', p2: 'master / backup · preempt on' },
  { k: 'glbp2', cells: ['GLBP', 'Cisco', 'several forwarders', '—'], p1: 'GLBP · Cisco', p2: 'several forwarders' },
]
const KIND_COLS = [60, 170, 330, 540]
function FhrpKinds({ A, P }) {
  const b = A.b, t = A.t
  const tableO = b < 3 ? 1 : b === 3 ? 1 - pp(A, 'device3', 0.5) : 0 // crossfades with the VIP slot (no empty frame)
  const headO = b === 0 ? mix(0.35, 1, pp(A, 'only0', 0.5)) : 1
  const slotO = b === 0 ? pp(A, 'three0', 0.4) : 1
  // each row's typing progress per cell (rows typed in earlier beats are whole)
  const rowP = KIND_ROWS.map((r, i) => (b > i ? [1, 1, 1, 1] : b === i ? seqType(A, r.k, r.cells) : [0, 0, 0, 0]))
  const rolesHi = b === 0 ? bmp(A, 'active0', 1.4) : 0
  const preHi = b === 0 ? bmp(A, 'preemption0', 1.4) : 0
  const vendorO = b === 1 ? pp(A, 'vendors1', 0.4) : b > 1 ? 1 : 0
  const newerP = b === 1 ? tpc(A, 'newer1', '(newer: active / backup)') : b > 1 ? 1 : 0
  const onHi = b === 1 ? bmp(A, 'on1', 1.4) : 0
  // GLBP's mini picture
  const picO = b === 2 ? pp(A, 'load2', 0.45) : b > 2 ? 1 : 0
  const arrP = b === 2 ? pp(A, 'several2', 0.6) : b > 2 ? 1 : 0
  const macO = b === 2 ? pp(A, 'mac2', 0.4) : b > 2 ? 1 : 0
  const idleO = b === 2 ? pp(A, 'idle2', 0.35) : b > 2 ? 1 : 0
  const idleX = b === 2 ? pp(A, 'idle2', 0.4, 0.45) : b > 2 ? 1 : 0
  const els = []
  if (tableO > 0.001) {
    if (!P) {
      const rowY = [170, 250, 340]
      els.push(
        <g key="tab" opacity={tableO} data-obj="fhrp table">
          {['Protocol', 'Made by', 'Roles', 'Preemption'].map((h, i) => <Txt key={h} x={KIND_COLS[i]} y={110} s={20} w={800} anchor="start" fill={SEC} o={headO}>{h}</Txt>)}
          <line x1={48} y1={126} x2={700} y2={126} stroke="var(--border)" strokeWidth="2" opacity={headO} />
          {KIND_ROWS.map((r, i) => {
            const y = rowY[i]
            const typed = rowP[i][0] > 0.001
            const hBox = i === 1 ? 78 : 46
            return (
              <g key={r.k}>
                {slotO > 0.001 && <rect x={48} y={y - 31} width={652} height={hBox} rx="10" fill={typed ? 'var(--surface)' : 'none'} stroke={typed ? 'var(--border)' : SEC} strokeWidth="2" strokeDasharray={typed ? undefined : '7 6'} opacity={slotO} />}
                <Glow x={KIND_COLS[2] - 6} y={y - 22} w={bw(r.cells[2], 20) + 12} h={30} k={i === 0 ? rolesHi : 0} />
                <Glow x={KIND_COLS[3] - 6} y={y - 22} w={bw(r.cells[3], 20) + 12} h={30} k={i === 0 ? preHi : i === 1 ? onHi : 0} />
                {r.cells.map((c, ci) => rowP[i][ci] > 0.001 && <Txt key={ci} x={KIND_COLS[ci]} y={y} s={20} w={ci === 0 ? 800 : 700} anchor="start">{typ(c, rowP[i][ci])}</Txt>)}
                {i === 1 && newerP > 0.001 && <Txt x={KIND_COLS[2]} y={y + 26} s={19} w={600} anchor="start" fill={SEC}>{typ('(newer: active / backup)', newerP)}</Txt>}
                {i === 1 && <Tag x={KIND_COLS[1] - 6} y={y + 29} text="any vendor" anchor="start" o={vendorO} pop={popS(A, 'vendors1')} />}
              </g>
            )
          })}
          {picO > 0.001 && <GlbpPic P={P} o={picO} arrP={arrP} macO={macO} idleO={idleO} idleX={idleX} t={t} reduced={A.reduced} />}
        </g>,
      )
    } else {
      const cards = [[88, 190], [206, 340], [356, 568]]
      els.push(
        <g key="tab" opacity={tableO} data-obj="fhrp cards">
          <Txt x={24} y={66} s={19} w={800} anchor="start" fill={SEC} o={headO}>Protocol · maker · roles · preemption</Txt>
          {KIND_ROWS.map((r, i) => {
            const [y0, y1] = cards[i]
            const typed = rowP[i][0] > 0.001
            const l1 = `${r.cells[0]} · ${r.cells[1]}`, l2 = r.p2
            const p1 = Math.min(1, (rowP[i][0] + rowP[i][1]) / 2), p2 = Math.min(1, (rowP[i][2] + rowP[i][3]) / 2)
            const hi = i === 0 ? Math.max(rolesHi, preHi) : i === 1 ? onHi : 0
            return (
              <g key={r.k}>
                {slotO > 0.001 && <rect x={24} y={y0} width={492} height={y1 - y0} rx="12" fill={typed ? 'var(--surface)' : 'none'} stroke={typed ? 'var(--border)' : SEC} strokeWidth="2" strokeDasharray={typed ? undefined : '7 6'} opacity={slotO} />}
                <Glow x={34} y={y0 + 54} w={bw(l2, 19) + 12} h={28} k={hi} />
                {p1 > 0.001 && <Txt x={40} y={y0 + 40} s={20} w={800} anchor="start">{typ(l1, p1)}</Txt>}
                {p2 > 0.001 && <Txt x={40} y={y0 + 74} s={19} w={700} anchor="start">{typ(l2, p2)}</Txt>}
                {i === 1 && newerP > 0.001 && <Txt x={40} y={y0 + 106} s={19} w={600} anchor="start" fill={SEC}>{typ('(newer: active / backup)', newerP)}</Txt>}
                {i === 1 && <Tag x={500} y={y0 + 34} text="any vendor" anchor="end" o={vendorO} pop={popS(A, 'vendors1')} />}
              </g>
            )
          })}
          {picO > 0.001 && <GlbpPic P={P} o={picO} arrP={arrP} macO={macO} idleO={idleO} idleX={idleX} t={t} reduced={A.reduced} />}
        </g>,
      )
    }
  }
  if (b >= 3) els.push(<LbAndOnCall key="lb" A={A} P={P} />)
  return <g>{els}</g>
}
// GLBP: one VIP, two forwarding routers, each with its own virtual MAC; the "idle" standby is struck (neutral)
function GlbpPic({ P, o, arrP, macO, idleO, idleX }) {
  const G = P
    ? { vip: [410, 400], r: [[350, 462], [470, 462]], s: 0.8, arr: 34, tag: 548, idle: [40, 520] }
    : { vip: [815, 160], r: [[760, 228], [870, 228]], s: 0.8, arr: 44, tag: 320, idle: [815, 360] }
  return (
    <g opacity={o} data-obj="glbp">
      {G.r.map((q, i) => <line key={i} x1={G.vip[0]} y1={G.vip[1] + 14} x2={q[0]} y2={q[1] - 22 * G.s} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" />)}
      <Tag x={G.vip[0]} y={G.vip[1]} text="VIP .1" s={19} />
      {G.r.map((q, i) => (
        <g key={i}>
          <Dev type="router" x={q[0]} y={q[1]} s={G.s} />
          <MiniArrow a={[q[0], q[1] + 30 * G.s]} b={[q[0], q[1] + 30 * G.s + G.arr]} p={arrP} />
          <Txt x={q[0]} y={G.tag} s={19} w={700} o={macO} mono>{`vMAC ${i + 1}`}</Txt>
        </g>
      ))}
      <Tag x={G.idle[0]} y={G.idle[1]} text="idle" anchor={P ? 'start' : 'middle'} o={idleO} dash tone="sec" strike={idleX} />
      {idleX > 0.001 && <XBadge x={G.idle[0] + (P ? 92 : 50)} y={G.idle[1]} s={0.6} o={idleX} tone="neutral" />}
    </g>
  )
}
// b3–b5: the load balancer's VIP, then the on-call analogy (OnCall)
function LbAndOnCall({ A, P }) {
  const b = A.b, t = A.t
  const lbO = b === 3 ? 1 : b === 4 ? 1 - pp(A, 'oncall4', 0.5) : 0
  const G = P
    // phone: the load balancer drawn twice as large (round 1: a tiny icon in an empty frame)
    ? { lb: [270, 300], srv: [[150, 480], [390, 480]], cust0: [270, 110], vip: [270, 224], slotR: 80, tagAt: [270, 590], chip: [102, 300], site: [270, 488], lbS: 1.8, ra: 62 }
    : { lb: [300, 270], srv: [[620, 180], [620, 360]], cust0: [70, 270], vip: [300, 214], slotR: 50, tagAt: [300, 344], chip: [300, 158], site: [652, 277], lbS: 1, ra: 34 }
  const els = []
  if (lbO > 0.001) {
    const slotO = pp(A, 'device3', 0.4)
    const slotHi = bmp(A, 'device3', 1.4)
    const lbP = pp(A, 'balancer3', 0.5)
    const vipK = pp(A, 'balancer3', 0.6, 0, smooth)
    // the VIP pill sits in the empty slot on "device" and settles onto the balancer on "balancer"
    const vipAt = [G.lb[0], mix(G.lb[1], G.vip[1], vipK)]
    const tagO = pp(A, 'virtual3', 0.4)
    const metO = pp(A, 'met3', 0.4)
    const srvO = pp(A, 'booking3', 0.45)
    const custP = pp(A, 'customers3', 1.0, 0, smooth)
    const custO = pp(A, 'customers3', 0.3)
    const skip = pp(A, 'healthy3', 0.4)
    const hop = pp(A, 'healthy3', 0.6, 0.1, smooth)
    const okO = pp(A, 'healthy3', 0.25, 0.6)
    const cust = P ? [G.cust0[0], mix(G.cust0[1], G.vip[1] - 34, custP)] : [mix(G.cust0[0], G.lb[0] - 92, custP), G.lb[1]]
    const custAt = hop > 0.001 ? [mix(cust[0], G.srv[1][0] + (P ? 0 : -86), hop), mix(cust[1], G.srv[1][1] + (P ? -62 : 0), hop)] : cust
    els.push(
      <g key="lb" opacity={lbO} data-obj="load balancer">
        {slotO > 0.001 && lbP < 0.999 && (
          <g opacity={slotO * (1 - lbP)}>
            <circle cx={G.lb[0]} cy={G.lb[1]} r={G.slotR + 8} fill={WARN} opacity={0.25 * slotHi} />
            <circle cx={G.lb[0]} cy={G.lb[1]} r={G.slotR} fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" />
          </g>
        )}
        {G.srv.map((q, i) => (
          <g key={i} opacity={srvO}>
            <Link a={[G.lb[0], G.lb[1]]} b={q} ra={G.ra} rb={30} p={srvO} grey={i === 0 ? skip : 0} />
            <Dev type="server" x={q[0]} y={q[1]} s={P ? 0.85 : 0.95} hi={i === 1 ? okO : 0} glowColor={OK} />
            {i === 0 && skip > 0.001 && <XBadge x={q[0] + 30} y={q[1] - 28} s={0.6} o={skip} tone="neutral" />}
          </g>
        ))}
        {srvO > 0.001 && <Txt x={G.site[0]} y={G.site[1]} s={19} w={700} anchor={P ? 'middle' : 'start'} o={srvO} fill={SEC}>booking site</Txt>}
        {lbP > 0.001 && <Appl x={G.lb[0]} y={G.lb[1]} kind="fork" s={G.lbS} o={lbP} stroke={PRI} />}
        <Tag x={vipAt[0]} y={vipAt[1]} text="VIP" o={slotO} pop={popS(A, 'balancer3')} />
        <Tag x={G.tagAt[0]} y={G.tagAt[1]} text="VIP = not tied to one device" o={tagO} pop={popS(A, 'virtual3')} />
        <Tag x={G.chip[0]} y={G.chip[1]} text="chapter 1.2" o={metO} tone="sec" pop={popS(A, 'met3')} />
        {custO > 0.001 && <Tag x={custAt[0]} y={custAt[1]} text="customer" o={custO} tone="sec" />}
        {okO > 0.001 && <OkDot x={G.srv[1][0] + 30} y={G.srv[1][1] - 30} o={okO} />}
      </g>,
    )
  }
  if (b >= 4) els.push(<OnCall key="oc" A={A} P={P} t={t} />)
  return <g>{els}</g>
}
// The analogy: an on-call number card, two doctors and a phone handed between them; for "where it breaks", two small
// routers replace the persons and announce the change themselves.
function OnCall({ A, P, t }) {
  const b = A.b
  const o = b === 4 ? pp(A, 'oncall4', 0.5, 0.2) : 1
  if (!(o > 0.001)) return null
  const G = P
    ? { card: [60, 104, 480, 172], vipTag: [270, 204], p: [[150, 320], [390, 320]], name: 372, tag: 410, phoneDx: 36, breaks: [270, 478], q: [430, 282] }
    : { card: [330, 118, 630, 186], vipTag: [646, 152], p: [[340, 300], [620, 300]], name: 350, tag: 388, phoneDx: 40, breaks: [480, 440], q: [654, 262] }
  const [cx0, cy0, cx1, cy1] = G.card
  const k4 = b === 4
  const d1 = k4 ? pp(A, 'doctor4', 0.4) : 1
  const carry = k4 ? pp(A, 'carries4', 0.4) : 1
  const grey1 = k4 ? pp(A, 'unavailable4', 0.4) * (1 - pp(A, 'num4', 0.5)) : 0
  const hand = k4 ? pp(A, 'handed4', 0.9, 0, smooth) * (1 - pp(A, 'num4', 0.8, 0, smooth)) : 0
  const p2 = k4 ? pp(A, 'backup4', 0.4) : 1
  const p2Hi = k4 ? bmp(A, 'backup4', 1.4) : 0
  const vipTag = k4 ? pp(A, 'num4', 0.4) : 1
  const actTag = k4 ? pp(A, 'active4', 0.4) : 1
  const stbTag = k4 ? pp(A, 'standby4', 0.4) : 1
  // b5: where it breaks
  const breaksO = b >= 5 ? (b === 5 ? pp(A, 'breaks5', 0.4) : 1) : 0
  const qO = b === 5 ? io(A, 'person5', 'routers5', 0.35, 0.35) : 0
  const swap = b === 5 ? pp(A, 'routers5', 0.6) : b > 5 ? 1 : 0
  const helloS = b === 5 ? since(A, 'hellos5') : -Infinity
  const arpS = b === 5 ? since(A, 'arp5') : -Infinity
  const phoneAt = [mix(G.p[0][0], G.p[1][0], hand) + G.phoneDx, G.p[0][1] - 4]
  const els = []
  els.push(
    <g key="card" data-obj="on-call card">
      <rect x={cx0} y={cy0} width={cx1 - cx0} height={cy1 - cy0} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.5" />
      <g transform={`translate(${cx0 + 36} ${(cy0 + cy1) / 2})`}><Glyph kind="phone" c={PRI} /></g>
      <Txt x={cx0 + 66} y={(cy0 + cy1) / 2 + 7} s={20} w={800} anchor="start">on-call number</Txt>
    </g>,
  )
  els.push(<Tag key="vt" x={G.vipTag[0]} y={G.vipTag[1]} text="= VIP" anchor={P ? 'middle' : 'start'} o={vipTag} pop={popS(A, 'num4')} />)
  G.p.forEach((q, i) => {
    const personO = (i === 0 ? d1 : p2) * (1 - swap)
    const hi = i === 1 ? p2Hi : k4 ? bmp(A, 'doctor4', 1.4) : 0
    els.push(
      <g key={`p${i}`}>
        <circle cx={q[0]} cy={q[1]} r={34} fill={WARN} opacity={0.28 * hi} />
        <g opacity={personO * (i === 0 ? 1 - 0.6 * grey1 : 1)}><g transform={`translate(${q[0]} ${q[1]}) scale(1.5) translate(${-q[0]} ${-q[1]})`}><Person x={q[0]} y={q[1]} /></g></g>
        {swap > 0.001 && <Dev type="router" x={q[0]} y={q[1]} s={0.85} o={swap} />}
        <Txt x={q[0]} y={G.name} s={19} w={700} fill={SEC} o={(i === 0 ? d1 : p2) * (1 - swap)}>{i === 0 ? 'doctor on call' : 'backup doctor'}</Txt>
        <Txt x={q[0]} y={G.name} s={19} w={700} fill={SEC} o={swap}>{i === 0 ? 'router 1' : 'router 2'}</Txt>
        <Tag x={q[0]} y={G.tag} text={i === 0 ? '= active router' : '= standby'} o={i === 0 ? actTag : stbTag} pop={popS(A, i === 0 ? 'active4' : 'standby4')} />
      </g>,
    )
  })
  if (carry * (1 - swap) > 0.001) els.push(<g key="ph" opacity={carry * (1 - swap)} transform={`translate(${phoneAt[0]} ${phoneAt[1]}) scale(0.9)`}><Glyph kind="phone" c={PRI} /></g>)
  if (qO > 0.001) {
    els.push(
      <g key="q" opacity={qO} transform={`translate(${G.q[0]} ${G.q[1]})`}>
        <rect x="-15" y="-15" width="30" height="30" rx="15" fill="var(--surface)" stroke={WARN} strokeWidth="2.2" />
        <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
      </g>,
    )
  }
  if (Number.isFinite(helloS) && helloS >= 0) {
    // two hellos cross from router 1 to router 2, then they stop (the next one never comes)
    const [a, c] = G.p
    for (let i = 0; i < 2; i++) {
      const q = (helloS - i * 0.9) / 0.8
      if (q < 0 || q > 1) continue
      els.push(<circle key={`h${i}`} cx={mix(a[0] + 34, c[0] - 34, q)} cy={a[1]} r="6.5" fill={PRI} opacity={A.reduced ? 1 : 1 - 0.3 * q} />)
    }
    if (A.reduced && helloS < 2) els.push(<circle key="hr" cx={(a[0] + c[0]) / 2} cy={a[1]} r="6.5" fill={PRI} />)
  }
  if (Number.isFinite(arpS) && arpS >= 0) els.push(<Rings key="arp" x={G.p[1][0]} y={G.p[1][1]} s={arpS} reduced={A.reduced} r1={P ? 90 : 120} />)
  els.push(<Tag key="br" x={G.breaks[0]} y={G.breaks[1]} text="where it breaks" tone="warn" o={breaksO} pop={popS(A, 'breaks5')} />)
  return <g opacity={o} data-obj="on-call">{els}</g>
}

// =====================================================================================================================
// VipPill — "VIP 172.16.40.1" (+ "+ virtual MAC") with dashed leaders to one or both routers
// =====================================================================================================================
// leaders: [{ to: [x, y], o }]; swing (0..1) moves a single leader from `from` to `to` (hsrp b3 / b7); dashed = a what-if
// slot (fhrp-why b2); line2 { text, o, hi }; addrP types the address
function VipPill({ x, y, text = 'VIP 172.16.40.1', lead = 'VIP ', addrP = 1, line2, o = 1, hi = 0, dashed, anchor = 'middle', s = 20, leaders = [], pop = 1, P }) {
  if (!(o > 0.001)) return null
  const t2 = line2 && dflt(line2.o) > 0.001 ? line2.text : null
  const w = Math.max(String(text).length * s * 0.5, t2 ? bw(t2, 19, 700) : 0) + 28
  const h = t2 ? 62 : s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  const y0 = t2 ? y - 17 - s * 0.6 : y - h / 2
  const shown = lead + typ(text.slice(lead.length), addrP)
  return (
    <g opacity={o} data-obj="vip">
      {leaders.map((l, i) => dflt(l.o) > 0.001 && <line key={i} x1={x0 + w / 2} y1={y0 + h} x2={l.to[0]} y2={l.to[1]} stroke={SEC} strokeWidth="2.2" strokeDasharray="6 6" opacity={dflt(l.o)} />)}
      <g transform={scaleAbout(x0 + w / 2, y0 + h / 2, pop)}>
        <Glow x={x0} y={y0} w={w} h={h} k={hi} rx={h / 2} />
        <rect x={x0} y={y0} width={w} height={h} rx={t2 ? 16 : h / 2} fill="var(--surface)" stroke={dashed ? SEC : PRI} strokeWidth="2.4" strokeDasharray={dashed ? '7 6' : undefined} />
      </g>
      <Txt x={x0 + w / 2} y={t2 ? y0 + 26 : y + s * 0.36} s={s} w={800} fill={dashed ? SEC : PRI}>{shown}</Txt>
      {t2 && (
        <g opacity={dflt(line2.o)}>
          <Glow x={x0 + 10} y={y0 + 36} w={w - 20} h={22} k={line2.hi || 0} />
          <Txt x={x0 + w / 2} y={y0 + 53} s={19} w={700}>{t2}</Txt>
        </g>
      )}
    </g>
  )
}

// =====================================================================================================================
// one-trip — One packet, end to end (a what-if: Dana's planned link from the new building to R1)
// =====================================================================================================================
function tripGeo(P) {
  return P ? {
    nodes: { StaffPC: ['pc', 80, 100], BldgSW: ['switch', 190, 100], NewBldg: ['router', 320, 80], BldgR2: ['router', 450, 80], R1: ['router', 320, 260], ISP: ['router', 460, 260], BackupISP: ['router', 150, 360], cloud: ['cloud', 300, 380], WebHost: ['server', 450, 380] },
    names: { StaffPC: [80, 138], BldgSW: [190, 134], NewBldg: [342, 86], BldgR2: [472, 124], R1: [296, 266], ISP: [460, 232], BackupISP: [150, 404], WebHost: [450, 426] },
    s: 0.72, cloudS: 0.6, vip: [334, 150, 'start'], elbow: [[190, 86], [190, 44], [450, 44], [450, 60]], active: [338, 114, 'start'], vipTo: { NewBldg: [334, 98], BldgR2: [436, 98] },
    plannedA: [320, 128], plannedB: [320, 232], plannedTag: [334, 196, 'start'],
    chipForm: [134, 210], chipPark: [154, 296], chipW: 232,
    bldOut: [24, 30, 516, 174], bldTag: [36, 164], clinicOut: [270, 220, 370, 324], clinicTag: [320, 344, 'middle'],
    banner: [24, 440], natPill: [320, 304], privTag: [44, 242],
  } : {
    nodes: { StaffPC: ['pc', 90, 130], BldgSW: ['switch', 220, 130], NewBldg: ['router', 370, 100], BldgR2: ['router', 370, 190], R1: ['router', 560, 330], ISP: ['router', 560, 230], BackupISP: ['router', 720, 326], cloud: ['cloud', 840, 280], WebHost: ['server', 880, 180] },
    names: { StaffPC: [90, 176], BldgSW: [220, 166], NewBldg: [316, 106], BldgR2: [316, 196], R1: [526, 337], ISP: [526, 237], BackupISP: [720, 294], WebHost: [880, 236] },
    s: 0.85, cloudS: 0.7, vip: [470, 56, 'middle'], active: [406, 98, 'start'], vipTo: { NewBldg: [394, 92], BldgR2: [396, 178] },
    plannedA: [392, 122], plannedB: [540, 306], plannedTag: [474, 274, 'end'],
    chipForm: [190, 356], chipPark: [380, 356], chipW: 232,
    bldOut: [40, 30, 580, 244], bldTag: [56, 232], clinicOut: [496, 290, 592, 402], clinicTag: [534, 286, 'end'],
    banner: [40, 296], natPill: [560, 382], privTag: [276, 300],
    // R1's route card sits in the band under BackupISP, joined to R1 by a short leader (round 1 had it top right, where it
    // and the inside-list / PAT rows covered WebHost: round 2); the inside list and the PAT row live in stop card ③
    routeCard: [604, 360, 904, 410],
  }
}
// the packet's contents, a PktChip-sized card (220 wide, three mono lines) whose lines change where it stands
function TripChip({ x, y, w = 232, o = 1, l1, l1alt, altO = 0, l2, l2P = 1, strike = 0, strikeHi = 0, l3, l3P = 0, glow = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, tx = x0 + 12
  return (
    <g opacity={o} data-obj="packet">
      <Glow x={x0} y={y - 38} w={w} h={76} k={glow} rx={10} pad={7} />
      <rect x={x0} y={y - 38} width={w} height={76} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.5" />
      <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill={SEC} o={1 - altO}>{l1}</Txt>
      {l1alt && altO > 0.001 && <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill={SEC} o={altO}>{l1alt}</Txt>}
      {strikeHi > 0.001 && <rect x={tx - 3} y={y - 9} width={mw(l2) + 6} height={22} rx="4" fill={WARN} opacity={0.4 * strikeHi} />}
      <Txt x={tx} y={y + 7} s={19} w={700} mono anchor="start" o={strike > 0.5 ? 0.55 : 1}>{typ(l2, l2P)}</Txt>
      {strike > 0.001 && <line x1={tx} y1={y + 1} x2={tx + mw(l2) * clamp(strike)} y2={y + 1} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
      {l3 && l3P > 0.001 && <Txt x={tx} y={y + 29} s={19} w={700} mono anchor="start">{typ(l3, l3P)}</Txt>}
    </g>
  )
}
// the three stop cards: desktop side by side, phone one at a time (b4: three compact rows)
function StopCards({ P, cards = [], show, compact }) {
  if (!P) {
    return (
      <g data-obj="stop cards">
        {cards.map((c, i) => {
          // round 2: card ③ is wider (it carries the inside list and the PAT row that used to sit on WebHost)
          const x0 = [40, 320, 600][i], cw = [270, 270, 320][i], y0 = 420
          return (
            <g key={i}>
              <Glow x={x0} y={y0} w={cw} h={94} k={c.glow || 0} rx={12} />
              <rect x={x0} y={y0} width={cw} height={94} rx="12" fill={c.tp > 0.001 ? 'var(--surface)' : 'none'} stroke={c.tp > 0.001 ? PRI : SEC} strokeWidth="2" strokeDasharray={c.tp > 0.001 ? undefined : '7 6'} />
              {c.tp > 0.001 && <Txt x={x0 + 16} y={y0 + 27} s={20} w={800} anchor="start">{typ(c.title, c.tp)}</Txt>}
              {(c.lines || []).map((l, j) => dflt(l.p, 0) > 0.001 && (
                <g key={j}>
                  <Glow x={x0 + 12} y={y0 + 38 + j * 26} w={(l.mono ? mw(l.text) : bw(l.text, 19)) + 8} h={22} k={l.hi || 0} rx={5} pad={1} />
                  <Txt x={x0 + 16} y={y0 + 54 + j * 26} s={19} w={700} anchor="start" mono={l.mono} fill={l.ghost ? SEC : PRI} o={l.ghost ? 0.6 : 1}>{typ(l.text, l.p)}</Txt>
                </g>
              ))}
            </g>
          )
        })}
      </g>
    )
  }
  if (compact > 0.001) {
    return (
      <g data-obj="stop cards" opacity={compact}>
        {cards.map((c, i) => {
          const y0 = 470 + i * 58
          return (
            <g key={i}>
              <Glow x={24} y={y0} w={492} h={50} k={c.glow || 0} rx={12} />
              <rect x={24} y={y0} width={492} height={50} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              <Txt x={40} y={y0 + 32} s={20} w={800} anchor="start">{c.title}</Txt>
              <Txt x={500} y={y0 + 32} s={19} w={700} anchor="end" fill={SEC}>{c.short}</Txt>
            </g>
          )
        })}
      </g>
    )
  }
  const c = cards[show]
  if (!c) return <rect x={24} y={470} width={492} height={170} rx="12" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
  return (
    <g data-obj="stop card" opacity={dflt(c.o)}>
      <Glow x={24} y={470} w={492} h={170} k={c.glow || 0} rx={12} />
      <rect x={24} y={470} width={492} height={170} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <Txt x={40} y={500} s={20} w={800} anchor="start">{typ(c.title, c.tp)}</Txt>
      {(c.plines || c.lines || []).map((l, j) => dflt(l.p, 0) > 0.001 && (
        <g key={j}>
          {l.strike > 0.001 && <line x1={40} y1={(l.y || 530 + j * 34) - 6} x2={40 + mw(l.text) * clamp(l.strike)} y2={(l.y || 530 + j * 34) - 6} stroke={WARN} strokeWidth="3" />}
          <Txt x={40} y={l.y || 530 + j * 34} s={19} w={700} anchor="start" mono={l.mono} fill={l.ghost ? SEC : PRI} o={l.ghost ? 0.6 : 1}>{typ(l.text, l.p)}</Txt>
        </g>
      ))}
    </g>
  )
}
function OneTrip({ A, P }) {
  const b = A.b, t = A.t
  const G = tripGeo(P)
  const N = G.nodes
  const at = id => [N[id][1], N[id][2]]
  const namesO = b === 0 ? mix(0.4, 1, pp(A, 'together0', 0.5)) : 1
  const plannedHi = b === 0 ? bmp(A, 'plan0', 1.4) : 0
  const plannedP = b === 0 ? pp(A, 'cable0', 0.8) : 1
  const bannerO = b === 0 ? pp(A, 'picture0', 0.4) : 1
  const downO = b === 0 ? pp(A, 'down0', 0.35) : 1
  const webHi = b === 0 ? bmp(A, 'webhost0', 1.4) : 0
  const bldO = b === 1 ? pp(A, 'buildings1', 0.5) : b > 1 ? 1 : 0
  const bldHi = b === 1 ? bmp(A, 'buildings1', 1.4) : 0
  const clinicO = b === 2 ? pp(A, 'clinic2', 0.5) : b > 2 ? 1 : 0
  const clinicHi = b === 2 ? bmp(A, 'clinic2', 1.4) : 0
  const activeO = b === 1 ? pp(A, 'forwards1', 0.4) : b > 1 ? 1 : 0
  const ghostR2 = b === 1 ? io(A, 'bldgr21', null, 0.4) * (1 - pp(A, 'bldgr21', 0.6, 1.6)) : 0
  const r1Hi = b === 3 ? bmp(A, 'r13', 1.4) : 0
  const natHi = b === 3 ? bmp(A, 'pat3b', 1.4) : 0
  const staffHi = b === 4 ? bmp(A, 'never4', 1.6) : 0
  // the travelling packet (a small dot chip) along the path
  const S = at('StaffPC'), SW = at('BldgSW'), NB = at('NewBldg'), R1 = at('R1'), BK = at('BackupISP'), CL = at('cloud'), WH = at('WebHost')
  const VIPP = P ? [G.vip[0] + 20, G.vip[1]] : [G.vip[0], G.vip[1] + 16]
  const bkSide = [mix(R1[0], BK[0], 0.35), mix(R1[1], BK[1], 0.35)]
  const seg = (pts, q) => { // position along a polyline at q (0..1)
    const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))
    let d = clamp(q) * L.reduce((a, c) => a + c, 0)
    for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? clamp(d / L[i]) : 0; return [mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)] } d -= L[i] }
    return pts[pts.length - 1]
  }
  let dot = null, dotO = 0
  if (b === 0) { dot = S; dotO = pp(A, 'webhost0', 0.4) }
  if (b === 1) {
    const q1 = pp(A, 'vip1', 1.0, 0, smooth), q2 = pp(A, 'forwards1', 0.5, 0, smooth)
    dot = q2 > 0.001 ? seg([VIPP, NB], q2) : seg([S, SW, VIPP], q1); dotO = 1
  }
  if (b === 2) {
    const q = pp(A, 'r12', 1.0, 0, smooth), q2 = pp(A, 'carries2', 0.6, 0, smooth)
    dot = q2 > 0.001 ? seg([R1, bkSide], q2) : seg([NB, R1], q); dotO = 1
  }
  if (b === 3) {
    const qr = pp(A, 'reply3', 1.6, 0, lin), qh = pp(A, 'home3', 1.2, 0, smooth)
    if (qh > 0.001) dot = seg([R1, NB, SW, S], qh)
    else if (qr > 0.001) dot = qr < 0.5 ? seg([bkSide, BK, CL, WH], qr * 2) : seg([WH, CL, BK, R1], (qr - 0.5) * 2)
    else dot = bkSide
    // phone: the parked card already shows the packet at R1, and the dot would sit on it
    dotO = P && !(qr > 0.001 || qh > 0.001) ? 0 : 1
  }
  if (b === 4) { dot = S; dotO = 0 }
  const homeOk = b === 3 ? pp(A, 'home3', 0.3, 1.2) : b > 3 ? 1 : 0
  // the card with the packet's addresses
  const chipO = b === 0 ? pp(A, 'webhost0', 0.4) : 1
  const parkK = b === 2 ? pp(A, 'r12', 1.0, 0, smooth) : b === 3 ? 1 - pp(A, 'home3', 1.0, 0.2, smooth) : b > 3 ? 0 : 0
  const chipAt = [mix(G.chipForm[0], G.chipPark[0], parkK), mix(G.chipForm[1], G.chipPark[1], parkK)]
  const strike = b === 3 ? pp(A, 'rewrites3', 0.5) : 0
  const privK = b === 3 ? pp(A, 'private3', 0.4) * (1 - pp(A, 'rewrites3', 0.4)) : 0
  const strikeHi = b === 3 ? Math.max(bmp(A, 'source3', 1.0), privK) : 0
  const own = b === 3 ? tpc(A, 'own3', '→ 192.0.2.2') : 0
  // round 2: a real port, the next free one after pat-table's 49200 / 49201
  const port = b === 3 ? tpc(A, 'port3a', ':49202') : 0
  const replyK = b === 3 ? pp(A, 'reply3', 0.4) : 0
  const homeK = b === 3 ? pp(A, 'home3', 0.4) : b > 3 ? 1 : 0
  let chip
  if (b >= 3 && homeK > 0.001) chip = { l1: 'reply from WebHost', l2: homeK > 0.5 ? 'to 172.16.40.2' : 'to 192.0.2.2:49202', l2P: homeK > 0.5 ? clamp((homeK - 0.5) * 2) : 1 }
  else if (replyK > 0.001) chip = { l1: 'to WebHost', l1alt: 'reply from WebHost', altO: replyK, l2: replyK > 0.5 ? 'to 192.0.2.2:49202' : 'from 172.16.40.2', l2P: 1, strike: replyK > 0.5 ? 0 : strike, l3: replyK > 0.5 ? null : '→ 192.0.2.2:49202', l3P: 1 }
  else chip = { l1: 'to WebHost', l2: 'from 172.16.40.2', strike, strikeHi, l3: `${typ('→ 192.0.2.2', own)}${port > 0.001 ? typ(':49202', port) : ''}`, l3P: own > 0.001 ? 1 : 0 }
  // R1's route lines (desktop mini card), the NAT row, the PAT-list tag
  const nbLineP = b === 2 ? tpc(A, 'match2', 'NewBldg: S* 0.0.0.0/0 → R1') : b > 2 ? 1 : 0
  const leftO = b === 2 ? pp(A, 'left2', 0.4) : b > 2 ? 1 : 0
  const ghostK = b === 2 ? pp(A, 'left2', 0.5, 0.5) : b > 2 ? 1 : 0
  const floatP = b === 2 ? tpc(A, 'floating2', 'S* [250/0] via 192.0.2.1') : b > 2 ? 1 : 0
  // b3 (re-recorded): "added to the list of inside addresses R1 translates"
  const listP = b === 3 ? tpc(A, 'list3', 'inside list + 172.16.40.0/24') : b > 3 ? 1 : 0
  const rowP = b === 3 ? tpc(A, 'records3', '172.16.40.2 → 192.0.2.2:49202') : b > 3 ? 1 : 0
  const rowIn = b === 3 ? pp(A, 'records3', 0.4) : b > 3 ? 1 : 0
  // stop cards
  const c1 = { title: '① Gateway', short: 'VIP .1 → NewBldg', tp: b === 1 ? tpc(A, 'stop1', '① Gateway') : b > 1 ? 1 : 0, lines: [{ text: 'VIP .1 → NewBldg (active)', p: b === 1 ? tpc(A, 'vip1', 'VIP .1 → NewBldg (active)') : b > 1 ? 1 : 0 }], glow: b === 4 ? bmp(A, 'gateway4', 1.4) : 0 }
  const c2 = {
    title: '② Route', short: 'floating static', tp: b === 2 ? tpc(A, 'stop2', '② Route') : b > 2 ? 1 : 0,
    lines: [{ text: 'only /0 matches', p: b === 2 ? tpc(A, 'carries2', 'only /0 matches') : b > 2 ? 1 : 0 }, { text: 'floating static (AD 250)', p: b === 2 ? tpc(A, 'carries2', 'floating static (AD 250)', 0.6) : b > 2 ? 1 : 0 }],
    plines: [
      { text: 'NewBldg: 0.0.0.0/0 → R1', p: nbLineP, y: 532, mono: true },
      { text: 'S* [1/0] via 203.0.113.2', p: leftO, ghost: ghostK > 0.5, strike: ghostK, y: 568, mono: true },
      { text: 'S* [250/0] via 192.0.2.1', p: floatP, y: 604, mono: true },
    ],
    glow: b === 4 ? bmp(A, 'route4', 1.4) : 0,
  }
  const c3 = {
    title: '③ Translation', short: 'PAT at R1', tp: b === 3 ? tpc(A, 'stop3', '③ Translation') : b > 3 ? 1 : 0,
    // desktop: the inside list (on «list») and the recorded row (on «records»), moved here from the map (round 2)
    lines: [{ text: 'inside list + 172.16.40.0/24', p: listP }, { text: 'PAT → 192.0.2.2:49202', mono: true, p: rowP, hi: b === 3 ? bmp(A, 'records3', 1.4) : 0 }],
    plines: [
      { text: 'inside list + 172.16.40.0/24', p: listP, y: 534 },
      { text: '172.16.40.2 → 192.0.2.2:49202', p: rowP, y: 570, mono: true },
    ],
    glow: b === 4 ? bmp(A, 'translation4', 1.4) : 0,
  }
  const show = b <= 1 ? (b === 1 && on(A, 'stop1') ? 0 : -1) : b === 2 ? 1 : 2
  const compact = b === 4 ? 1 : 0
  const els = []
  // outlines
  {
    const [x0, y0, x1, y1] = G.bldOut
    if (bldO > 0.001) els.push(<g key="bo" opacity={bldO}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={WARN} strokeWidth="10" opacity={0.3 * bldHi} /><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="9 7" /><Txt x={G.bldTag[0]} y={G.bldTag[1]} s={19} w={700} anchor="start" fill={SEC}>new building</Txt></g>)
    const [a0, b0, a1, b1] = G.clinicOut
    if (clinicO > 0.001) els.push(<g key="co" opacity={clinicO}><rect x={a0} y={b0} width={a1 - a0} height={b1 - b0} rx="16" fill="none" stroke={WARN} strokeWidth="10" opacity={0.3 * clinicHi} /><rect x={a0} y={b0} width={a1 - a0} height={b1 - b0} rx="16" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="9 7" /><Lt x={G.clinicTag[0]} y={G.clinicTag[1]} s={19} w={700} anchor={G.clinicTag[2]} fill={SEC}>main clinic</Lt></g>)
  }
  // links
  const L = (a, c, props = {}) => <Link key={`${a}-${c}`} a={at(a)} b={at(c)} ra={30} rb={30} t={t} reduced={A.reduced} {...props} />
  els.push(L('StaffPC', 'BldgSW'), L('BldgSW', 'NewBldg'), L('R1', 'BackupISP'), L('BackupISP', 'cloud', { rb: 36 }), L('cloud', 'WebHost', { ra: 36 }))
  els.push(<Link key="isp-cloud" a={at('ISP')} b={CL} ra={24} rb={36} o={0.45} t={t} reduced={A.reduced} />)
  // phone: BldgSW → BldgR2 runs above the row (a straight line would cross NewBldg)
  els.push(G.elbow ? <path key="sw-r2" d={G.elbow.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ')} fill="none" stroke={SEC} strokeWidth="3" strokeLinejoin="round" /> : L('BldgSW', 'BldgR2'))
  els.push(<Link key="isp" a={R1} b={at('ISP')} ra={28} rb={24} o={0.6} cut={downO} />)
  // the planned link (dashed, a what-if)
  els.push(<line key="pl0" x1={G.plannedA[0]} y1={G.plannedA[1]} x2={G.plannedB[0]} y2={G.plannedB[1]} stroke={SEC} strokeWidth="2.4" strokeDasharray="8 7" opacity={0.4} />)
  if (plannedP > 0.001) els.push(<line key="pl1" x1={G.plannedA[0]} y1={G.plannedA[1]} x2={mix(G.plannedA[0], G.plannedB[0], plannedP)} y2={mix(G.plannedA[1], G.plannedB[1], plannedP)} stroke={PRI} strokeWidth="2.6" strokeDasharray="8 7" />)
  els.push(<Tag key="plt" x={G.plannedTag[0]} y={G.plannedTag[1]} anchor={G.plannedTag[2]} text="planned" dash tone="sec" hi={plannedHi} pop={popS(A, 'plan0')} o={b <= 1 ? 1 : b === 2 ? 1 - A.p('#2', 0.5) : 0} />)
  // devices + names
  Object.entries(N).forEach(([id, [type, x, y]]) => {
    const hi = id === 'WebHost' ? webHi : id === 'NewBldg' ? (b === 1 ? bmp(A, 'forwards1', 1.4) : 0) : id === 'R1' ? r1Hi : id === 'StaffPC' ? staffHi : 0
    els.push(<Dev key={id} type={type} x={x} y={y} s={id === 'cloud' ? G.cloudS : G.s} t={t} reduced={A.reduced} o={id === 'ISP' ? 0.55 : 1} hi={hi} ghost={id === 'ISP' ? 0.3 : 0} />)
    if (!G.names[id]) return
    const [nx, ny] = G.names[id]
    const anchor = (!P && ['NewBldg', 'BldgR2', 'R1', 'ISP'].includes(id)) || (P && id === 'R1') ? 'end' : P && id === 'NewBldg' ? 'start' : 'middle'
    els.push(<Txt key={`n${id}`} x={nx} y={ny} s={19} w={700} anchor={anchor} o={namesO * (id === 'ISP' ? 0.7 : 1)} fill={SEC}>{id}</Txt>)
  })
  els.push(<Tag key="act" x={G.active[0]} y={G.active[1]} anchor={G.active[2]} text="Active" o={activeO} pop={popS(A, 'forwards1')} />)
  if (ghostR2 > 0.001) els.push(<line key="g2" x1={VIPP[0]} y1={VIPP[1]} x2={N.BldgR2[1] + (P ? 0 : 22)} y2={N.BldgR2[2] - (P ? 24 : 0)} stroke={SEC} strokeWidth="2.6" strokeDasharray="6 6" opacity={ghostR2} />)
  // the VIP above the two routers
  els.push(<VipPill key="vip" x={G.vip[0]} y={G.vip[1]} anchor={G.vip[2]} s={P ? 19 : 20} leaders={P ? [] : [{ to: G.vipTo.NewBldg }, { to: G.vipTo.BldgR2 }]} hi={b === 1 ? bmp(A, 'vip1', 1.2) : 0} />)
  // NAT pill at R1
  els.push(<Tag key="nat" x={G.natPill[0]} y={G.natPill[1]} text="NAT" hi={natHi} pop={popS(A, 'pat3b')} />)
  // banner
  els.push(<Tag key="ban" x={G.banner[0]} y={G.banner[1]} anchor="start" text="what if · Dana’s plan" dash tone="sec" o={bannerO} pop={popS(A, 'picture0')} />)
  if (!P) {
    // NewBldg's default route
    if (nbLineP > 0.001) els.push(<Txt key="nbl" x={60} y={262} s={19} w={700} mono anchor="start">{typ('NewBldg: S* 0.0.0.0/0 → R1', nbLineP)}</Txt>)
    // R1's route card, under BackupISP, joined to R1 by a short leader
    const [rx0, ry0, rx1, ry1] = G.routeCard
    if (leftO > 0.001) {
      els.push(
        <g key="r1c" opacity={leftO} data-obj="R1 routes">
          <line x1={rx0} y1={ry0 + 18} x2={R1[0] + 24} y2={R1[1] + 8} stroke={SEC} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
          <rect x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={rx0 + 12} y={ry0 + 21} s={19} w={700} mono anchor="start" fill={ghostK > 0.5 ? SEC : PRI} o={1 - 0.45 * ghostK}>S* [1/0] via 203.0.113.2</Txt>
          {ghostK > 0.001 && <line x1={rx0 + 10} y1={ry0 + 15} x2={rx0 + 10 + 280 * ghostK} y2={ry0 + 15} stroke={WARN} strokeWidth="2.6" />}
          {floatP > 0.001 && <Txt x={rx0 + 12} y={ry0 + 43} s={19} w={700} mono anchor="start">{typ('S* [250/0] via 192.0.2.1', floatP)}</Txt>}
        </g>,
      )
    }
  }
  els.push(<Tag key="priv" x={G.privTag[0]} y={G.privTag[1]} anchor="start" text="private" tone="warn" o={privK} pop={popS(A, 'private3')} />)
  // the packet card and the dot
  els.push(<TripChip key="chip" x={chipAt[0]} y={chipAt[1]} o={chipO} glow={b === 3 ? bmp(A, 'rewrites3', 1.2) : 0} {...chip} />)
  if (dot && dotO > 0.001) els.push(<g key="dot" opacity={dotO}><circle cx={dot[0]} cy={dot[1]} r={13} fill={tint(PRI, 25)} stroke={PRI} strokeWidth="2.5" /><circle cx={dot[0]} cy={dot[1]} r={4} fill={PRI} /></g>)
  if (homeOk > 0.001) els.push(<OkDot key="ok" x={S[0] + 30} y={S[1] - 30} o={homeOk} />)
  els.push(<StopCards key="sc" P={P} cards={[c1, c2, c3]} show={show} compact={compact} />)
  return <g>{els}</g>
}
// =====================================================================================================================
// final — Dana's whiteboard, done; then five look-alikes
// =====================================================================================================================
// the board's answers come from WB_DECK_21B (≤ 19 characters a line), except card 3's, which reads "subinterfaces" /
// "on a trunk" here (round 1: "subinterfaces +" / "trunk" read as a broken line)
const WB_ANS = WB_DECK_21B.map(d => (d.n === 3 ? ['subinterfaces', 'on a trunk'] : d.answer))
// five look-alike cards (round 1: one column of five on phones, never paged; desktop 2 × 2 + a full-width fifth card;
// each with a 40 × 28 thumbnail drawn on its cue; the SVI pair says what b1 now says)
const LOOK = [
  { a: 'AD', b: 'metric', sub: 'ranks sources ↔ ranks paths', ka: 'distance1', kb: 'metric1', th: 'ruler' },
  { a: 'longest prefix', b: 'lowest AD', sub: 'a /24 beats AD 1', ka: 'longer1', kb: 'dist1b', th: 'nest' },
  { a: 'dynamic NAT', b: 'PAT', sub: 'own address ↔ shared by port', ka: 'dynamic1', kb: 'pat1', th: 'pool' },
  { a: 'HSRP', b: 'VRRP', sub: 'Cisco ↔ open standard', ka: 'hsrp1', kb: 'vrrp1', th: 'pair' },
  { a: 'subinterface', b: 'SVI', sub: 'on a router ↔ a VLAN’s interface in a switch', pSub: 'router ↔ VLAN’s interface in a switch', ka: 'subinterface1', kb: 'svi1', th: 'subif' },
]
// the thumbnails (40 × 28, top-left at x, y): small versions of the scenes' own pictures
function LookThumb({ kind, x, y, o = 1, sc = 1 }) {
  if (!(o > 0.001)) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const g = {
    // AD ↔ metric: a distance ruler and a "1 + 1" path triangle
    ruler: <g><line x1="0" y1="20" x2="16" y2="20" {...st} />{[0, 8, 16].map(v => <line key={v} x1={v} y1="16" x2={v} y2="24" {...st} />)}<path d="M 28 5 L 22 23 L 39 23 Z" {...st} />{[[28, 5], [22, 23], [39, 23]].map(([a, c], k) => <circle key={k} cx={a} cy={c} r="2.6" fill={PRI} />)}</g>,
    // longest ↔ lowest AD: a /22 bar over a nested /24 bar with a drop line
    nest: <g><rect x="0" y="3" width="40" height="7" rx="2" {...st} /><rect x="16" y="14" width="12" height="7" rx="2" fill={PRI} /><line x1="22" y1="21" x2="22" y2="28" {...st} strokeDasharray="2 2" /></g>,
    // dynamic NAT ↔ PAT: a pool of slots, then many arrows into one
    pool: <g>{[0, 1, 2].map(c => [0, 1].map(r => <rect key={`${c}${r}`} x={c * 6} y={6 + r * 9} width="4.5" height="6" rx="1" {...st} strokeWidth="1.6" />))}<path d="M 22 4 L 37 14 M 22 14 L 37 14 M 22 24 L 37 14" {...st} /><circle cx="38" cy="14" r="2.6" fill={PRI} /></g>,
    // HSRP ↔ VRRP: two routers sharing one gateway
    pair: <g><circle cx="8" cy="16" r="7" {...st} /><circle cx="32" cy="16" r="7" {...st} /><line x1="15" y1="16" x2="25" y2="16" {...st} strokeDasharray="2 3" /><circle cx="20" cy="4" r="3" fill={PRI} /></g>,
    // subinterface ↔ SVI: a router with three subinterfaces, a switch with a layer 3 box
    subif: <g><circle cx="7" cy="14" r="6" {...st} />{[6, 14, 22].map(v => <line key={v} x1="13" y1="14" x2="18" y2={v} {...st} strokeWidth="1.6" />)}<rect x="22" y="8" width="18" height="12" rx="2" {...st} /><rect x="27" y="11" width="8" height="6" rx="1" fill={PRI} /></g>,
  }[kind]
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${sc})`} aria-hidden="true">{g}</g>
}
function LookCards({ A, P }) {
  const headP = tpc(A, 'lookalikes1', 'Look-alikes')
  const els = [<Txt key="h" x={P ? 24 : 60} y={P ? 56 : 58} s={20} w={900} anchor="start">{typ('Look-alikes', headP)}</Txt>]
  LOOK.forEach((pr, i) => {
    const pa = tpc(A, pr.ka, pr.a, 0, 30), pb = tpc(A, pr.kb, pr.b, 0, 30)
    const sub = P && pr.pSub ? pr.pSub : pr.sub
    const ps = tpc(A, pr.kb, sub, 0.2, 34)
    // round 2: one column of five tall rows with big glyphs, filling the frame (the 2×2 left the bottom half empty)
    const [cx, cy, cw] = P ? [24, 76 + i * 84, 492] : [60, 78 + i * 78, 840]
    const ch = P ? 74 : 70
    if (!(pa > 0.001)) {
      els.push(<rect key={i} x={cx} y={cy} width={cw} height={ch} rx="10" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" />)
      return
    }
    const title = `${typ(pr.a, pa)}${pb > 0.001 ? ` ↔ ${typ(pr.b, pb)}` : ''}`
    els.push(
      <g key={i} data-obj="look-alike">
        <Glow x={cx} y={cy} w={cw} h={ch} k={bmp(A, pr.ka, 1.2)} rx={10} />
        <rect x={cx} y={cy} width={cw} height={ch} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
        <LookThumb kind={pr.th} x={cx + 16} y={cy + ch / 2 - 22} sc={1.5} o={clamp(pa * 3)} />
        <Txt x={cx + 92} y={cy + ch / 2 - 4} s={20} w={800} anchor="start">{title}</Txt>
        {ps > 0.001 && <Txt x={cx + 92} y={cy + ch / 2 + 22} s={19} w={700} anchor="start" fill={SEC}>{typ(sub, ps)}</Txt>}
      </g>,
    )
  })
  const n1 = tpc(A, 'l3b1', 'layer 3 switch: routes between VLANs', 0, 48)
  if (n1 > 0.001) els.push(<Txt key="l3" x={P ? 24 : 60} y={P ? 540 : 500} s={19} w={700} anchor="start">{typ('layer 3 switch: routes between VLANs', n1)}</Txt>)
  return <g opacity={pp(A, 'lookalikes1', 0.4)}>{els}</g>
}
function RsFinal({ A, P }) {
  const b = A.b
  const deck = WB_DECK_21B
  const boardO = b === 0 ? 1 : 1 - pp(A, 'lookalikes1', 0.45)
  const G = P ? { cards: [[34, 96], [272, 96], [34, 238], [272, 238]], check: [218, 22] } : { cards: [[56, 104], [322, 104], [56, 294], [322, 294]], check: [242, 26] }
  // answers: card 1 types from "OSPF" to "twenty-four", card 2 from "Private" to "PAT", cards 3 and 4 on their word
  const span = (k1, k2, text) => {
    if (!on(A, k1)) return 0
    const t1 = since(A, k1), t2 = on(A, k2) ? since(A, k2) : -Infinity
    const dur = Number.isFinite(t2) ? t1 - t2 : null
    if (dur != null && dur > 0) return clamp(t1 / Math.max(0.35, dur))
    return clamp(t1 / Math.max(1.6, String(text).length / 10))
  }
  const p1 = b > 0 ? 1 : span('ospf0', 'twentyfour0', WB_ANS[0].join(' '))
  const p2 = b > 0 ? 1 : span('private0', 'pat0', WB_ANS[1][0])
  const p3 = b > 0 ? 1 : tpc(A, 'subinterfaces0', WB_ANS[2].join(' '))
  const p4 = b > 0 ? 1 : tpc(A, 'fhrps0', WB_ANS[3][0])
  // spread one progress over the answer's lines
  const lines = (ans, p) => { const tot = ans.join('').length; let left = p * tot; return ans.map(l => { const q = clamp(left / l.length); left -= l.length; return q }) }
  const boardHi = b === 0 ? bmp(A, 'back0', 1.4) : 0
  // round 1: each card is ticked as its answer finishes (the ✓ lands, the glyph fades); a card's answer types over it, so
  // its sub lines after the first fade
  const ps = [p1, p2, p3, p4]
  const doneK = ps.map(p => clamp((p - 0.85) / 0.15))
  const his = [Math.max(boardHi, b === 0 ? bmp(A, 'route0', 1.4) : 0), Math.max(boardHi, b === 0 ? bmp(A, 'front0', 1.4) : 0), Math.max(boardHi, b === 0 ? bmp(A, 'subinterfaces0', 1.4) : 0), Math.max(boardHi, b === 0 ? bmp(A, 'fhrps0', 1.4) : 0)]
  const cards = (deck || []).map((d, i) => {
    const n = ((P && d.pLines) || d.lines || []).length
    return { o: 1, done: doneK[i], hi: his[i], answer: WB_ANS[i], answerP: lines(WB_ANS[i], ps[i]), subO: Array.from({ length: n }, (_, k) => (k === 0 ? 1 : 1 - clamp(ps[i] * 3))) }
  })
  const els = []
  if (boardO > 0.001 && deck) {
    els.push(<g key="wb" opacity={boardO}><Board21B P={P} deck={deck} cards={cards} /></g>)
    if (b === 0) {
      // a burst on each ✓ as it lands (≈ when the answer finishes typing)
      ;[['twentyfour0', 0], ['pat0', 0], ['subinterfaces0', 1.05], ['fhrps0', 0.55]].forEach(([k, d], i) => {
        els.push(<g key={`bu${i}`}>{burstAt(A, k, G.cards[i][0] + G.check[0], G.cards[i][1] + G.check[1], { r: P ? 18 : 22, delay: d })}</g>)
      })
    }
  }
  if (b === 1) els.push(<LookCards key="la" A={A} P={P} />)
  return <g>{els}</g>
}
// =====================================================================================================================
// ConfigCard, ArpCard, MacRow — small opaque cards (19 / 700 + mono 19)
// =====================================================================================================================
// rows: [{ text, mono, p, o, hi, ok, ghost, x (ghost ✕ progress), dy }]; title optional
function InfoCard({ x0, y0, x1, y1, o = 1, rows = [], hi = 0, frameP = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="info card">
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={10} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={frameP} />
      {rows.map((r, i) => {
        const ro = dflt(r.o)
        if (!(ro > 0.001) || !(dflt(r.p) > 0.001)) return null
        const tx = r.tx ?? x0 + 14
        const shown = typ(r.text, dflt(r.p))
        const w = r.mono ? mw(r.text) : bw(r.text, 19)
        return (
          <g key={i} opacity={ro}>
            <Glow x={tx - 4} y={r.y - 17} w={w + 8} h={22} k={r.hi || 0} c={r.okHi ? OK : WARN} rx={5} pad={2} />
            <Txt x={tx} y={r.y} s={19} w={r.bold ? 800 : 700} mono={r.mono} anchor="start" fill={r.ghost ? SEC : r.warn ? 'var(--text-primary)' : PRI}>{shown}</Txt>
            {(r.x || 0) > 0.001 && <XBadge x={x1 - 12} y={r.y - 6} s={0.55} o={r.x} tone="neutral" />}
            {(r.ok || 0) > 0.001 && <OkDot x={tx + w + 18 + (r.okDx || 0)} y={r.y - 6} r={9} o={r.ok} />}
          </g>
        )
      })}
    </g>
  )
}

// =====================================================================================================================
// HsrpTimeline — hellos, pings, the hold bar and the playhead on a seconds axis
// =====================================================================================================================
function hsrpGeo(P) {
  return P
    ? { x0: 40, x1: 500, t0: -3, t1: 12, ping: 438, hello: 494, axis: 520, hold: [528, 536], ticks: 566, ev: 606, lblX: 40, lblPing: 418, lblHello: 501, lblHelloX: 147, hellos: [-3, 0] }
    : { x0: 120, x1: 860, t0: -6, t1: 12, ping: 340, hello: 390, axis: 430, hold: [438, 446], ticks: 470, ev: 500, lblX: 104, lblPing: 346, lblHello: 396, hellos: [-6, -3, 0] }
}
function HsrpTimeline({ P, o = 1, ticksO = 0, playhead = null, phO = 0, hellosO = 0, hello0Hi = 0, slots = [], bracketO = 0, holdP = 0, holdLbl = null, helloWarn = 0, pings = null, backPop = 0, events = [] }) {
  if (!(o > 0.001)) return null
  const G = hsrpGeo(P)
  const X = tt => mix(G.x0, G.x1, (tt - G.t0) / (G.t1 - G.t0))
  const els = []
  els.push(<line key="ax" x1={G.x0} y1={G.axis} x2={G.x1} y2={G.axis} stroke={SEC} strokeWidth="2.4" />)
  for (let tt = G.t0; tt <= G.t1; tt += 3) {
    els.push(<line key={`tk${tt}`} x1={X(tt)} y1={G.axis} x2={X(tt)} y2={G.axis + 7} stroke={SEC} strokeWidth="2" />)
    if (ticksO > 0.001) els.push(<Txt key={`tl${tt}`} x={P && tt === G.t0 ? X(tt) - 8 : P && tt === G.t1 ? X(tt) + 8 : X(tt)} y={G.ticks} s={19} w={700} mono anchor={P && tt === G.t0 ? 'start' : P && tt === G.t1 ? 'end' : 'middle'} o={ticksO} fill={SEC}>{`${tt < 0 ? '−' : ''}${Math.abs(tt)} s`}</Txt>)
  }
  // row labels
  if (hellosO > 0.001) els.push(<Txt key="lh" x={G.lblHelloX ?? G.lblX} y={G.lblHello} s={19} w={700} anchor={P ? 'start' : 'end'} o={hellosO} fill={helloWarn > 0.5 ? 'var(--text-primary)' : SEC}>hellos</Txt>)
  if (helloWarn > 0.001) els.push(<rect key="lhw" x={P ? G.lblHelloX - 4 : G.lblX - 62} y={G.lblHello - 18} width={66} height={24} rx="6" fill={WARN} opacity={0.4 * helloWarn} />)
  if (pings && pings.o > 0.001) els.push(<Txt key="lp" x={G.lblX} y={G.lblPing} s={19} w={700} anchor={P ? 'start' : 'end'} o={pings.o} fill={SEC}>pings</Txt>)
  // the hold bar (amber), from the last hello (0 s)
  if (holdP > 0.001) els.push(<rect key="hb" x={X(0)} y={G.hold[0]} width={(X(10) - X(0)) * clamp(holdP)} height={G.hold[1] - G.hold[0]} rx="3" fill={WARN} />)
  if (holdLbl && holdLbl.o > 0.001 && !P) {
    els.push(
      <g key="hl" opacity={holdLbl.o}>
        {/* centred over the hold bar, between the hello row and the axis (panel round 1: it sat on the tick labels) */}
        <Glow x={(X(0) + X(10)) / 2 + bw('hold time 10 s', 19) / 2 - bw('10 s', 19) - 2} y={G.hold[0] - 28} w={bw('10 s', 19) + 4} h={20} k={holdLbl.hi || 0} rx={5} pad={2} />
        <Txt x={(X(0) + X(10)) / 2 - bw('hold time 10 s', 19) / 2} y={G.hold[0] - 14} s={19} w={700} anchor="start">{typ('hold time 10 s', holdLbl.p)}</Txt>
      </g>,
    )
  }
  // hellos: solid dots, then dashed empty slots
  if (hellosO > 0.001) {
    G.hellos.forEach((h, i) => {
      const last = h === 0
      els.push(
        <g key={`h${h}`} opacity={hellosO}>
          {last && hello0Hi > 0.001 && <circle cx={X(h)} cy={G.hello} r={18} fill={WARN} opacity={0.35 * hello0Hi} />}
          <circle cx={X(h)} cy={G.hello} r={P ? 9 : 10} fill={PRI} />
        </g>,
      )
      if (i === 0 && P) return
    })
    slots.forEach(s => { if (s.o > 0.001) els.push(<circle key={`s${s.t}`} cx={X(s.t)} cy={G.hello} r={P ? 9 : 10} fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="4 4" opacity={s.o} />) })
  }
  if (bracketO > 0.001) {
    const a = X(-3), c = X(0), y = G.hello - 22
    els.push(
      <g key="br" opacity={bracketO}>
        <path d={`M ${a} ${y + 6} L ${a} ${y} L ${c} ${y} L ${c} ${y + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />
        <Txt x={(a + c) / 2} y={y - 6} s={19} w={800}>3 s</Txt>
      </g>,
    )
  }
  // pings: ✓ before 1 s, red ✕ from 1 to 10 s (lost replies), ✓ after
  if (pings && pings.o > 0.001) {
    const step = P ? 1 : 1
    for (let tt = P ? -2 : -5; tt <= 12; tt += step) {
      const lost = tt >= 1 && tt <= 10
      const show = clamp((pings.reach - tt) * 2)
      if (!(show > 0.001)) continue
      const pop = tt > 10 ? 1 + 0.35 * backPop : 1
      els.push(lost
        ? <XBadge key={`p${tt}`} x={X(tt)} y={G.ping} s={P ? 0.55 : 0.64} o={show * pings.o} />
        : <OkDot key={`p${tt}`} x={X(tt)} y={G.ping} r={P ? 10 : 12} s={pop} o={show * pings.o} />)
    }
  }
  if (pings && (pings.lostO || 0) > 0.001) els.push(<Txt key="lost" x={X(5.5)} y={P ? 420 : G.ping - 24} s={19} w={700} fill="var(--error-text)" o={pings.lostO}>10 lost replies</Txt>)
  // event pills
  events.forEach((e, i) => { if (e.o > 0.001) els.push(<Tag key={`e${i}`} x={P ? Math.min(500 - bw(e.text, 19, 800) / 2 - 12, Math.max(40 + bw(e.text, 19, 800) / 2 + 12, X(e.t))) : X(e.t)} y={G.ev} text={e.text} tone={e.tone} o={e.o} pop={e.pop || 1} />) })
  if (P && holdLbl && holdLbl.o > 0.001) els.push(<Tag key="hlp" x={270} y={G.ev} text="hold time 10 s" shown={typ('hold time 10 s', holdLbl.p)} tone="warn" o={holdLbl.o} hi={holdLbl.hi || 0} />)
  // the playhead
  if (playhead != null && phO > 0.001) {
    const x = X(playhead)
    els.push(
      <g key="ph" opacity={phO} data-obj="playhead">
        <line x1={x} y1={G.ping - 26} x2={x} y2={G.axis + 8} stroke={PRI} strokeWidth="2.6" />
        <path d={`M ${x - 8} ${G.ping - 34} L ${x + 8} ${G.ping - 34} L ${x} ${G.ping - 24} Z`} fill={PRI} />
      </g>,
    )
  }
  return <g opacity={o} data-obj="hsrp timeline">{els}</g>
}

// =====================================================================================================================
// the new building's map (BldgMap from np-2-1d.js when it is exported; a local stand-in until then)
// =====================================================================================================================
// BldgMap `mini` (np-2-1d.js) and its positions
function bldgMini(P) {
  const G = bldgGeo(P, 'mini').nodes
  const out = { names: {} }
  Object.entries(G).forEach(([id, q]) => { out[id] = [q.x, q.y]; out.names[id] = [q.name[0], q.name[1]] })
  return out
}
function MiniMap({ P, t, reduced, nodes = {}, links = {} }) {
  return <BldgMap P={P} t={t} reduced={reduced} mode="mini" nodes={nodes} links={links} />
}
// the dock chip in the top lane (fhrp-why → hsrp): desktop start x 40, phone end x 506
function Dock({ P, text, done = 0, o = 1, hi = 0 }) {
  if (!(o > 0.001) || !text) return null
  const s = P ? 19 : 20, H = P ? 32 : 34
  const W = textW(text, s) * 1.04 + 48
  const x0 = P ? 506 - W : 40, y0 = 30, cy = y0 + H / 2
  return (
    <g opacity={o} data-obj="dock chip">
      <Glow x={x0} y={y0} w={W} h={H} k={hi} rx={H / 2} />
      <rect x={x0} y={y0} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <circle cx={x0 + 20} cy={cy} r="6" fill={done > 0.5 ? 'var(--purple-text)' : SEC} />
      <Txt x={x0 + 36} y={cy + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
    </g>
  )
}
// a priority meter: a short vertical bar filled to priority / 255, its number beside it
function Meter({ x, y0, y1, value, o = 1, ghost = null, warn = 0, hi = 0, numAt, numAnchor = 'middle' }) {
  if (!(o > 0.001)) return null
  const h = y1 - y0
  const fillH = value == null ? 0 : (h * value) / 255
  return (
    <g opacity={o} data-obj="meter">
      <Glow x={x - 5} y={y0} w={10} h={h} k={hi} rx={4} pad={6} />
      <rect x={x - 5} y={y0} width={10} height={h} rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {fillH > 0 && <rect x={x - 5} y={y1 - fillH} width={10} height={fillH} rx="3" fill={warn > 0.5 ? WARN : PRI} />}
      {ghost != null && <rect x={x - 8} y={y1 - (h * ghost) / 255 - 2} width={16} height={4} fill={SEC} />}
      {value != null && <Txt x={numAt[0]} y={numAt[1]} s={19} w={800} mono anchor={numAnchor} fill={PRI}>{String(value)}</Txt>}
      {value != null && warn > 0.001 && <rect x={numAnchor === 'end' ? numAt[0] - 38 : numAnchor === 'start' ? numAt[0] - 2 : numAt[0] - 19} y={numAt[1] - 17} width={38} height={22} rx="5" fill={WARN} opacity={0.35 * warn} />}
    </g>
  )
}

// =====================================================================================================================
// hsrp — Election, failover and preemption
// =====================================================================================================================
function HsrpTime({ A, P }) {
  const b = A.b, t = A.t
  const M = bldgMini(P)
  const L = P
    // phone (panel round 1): the HSRP pill merges into the dock chip; one note slot (x 30, y 384) holds group 1 / elect /
    // priority 0–255 / Lab 28 / the tie / the preempt toggle / better router / faster uplink in turn, each replacing the
    // last, with the MacRow on the right half of that row; the gateway card is one line under StaffPC
    // round 2: the MacRow moves up beside StaffPC so the note row is the note's alone
    ? { vip: [270, 80], group: [270, 120], meter: { NewBldg: [104, 82, 120], BldgR2: [446, 82, 120] }, num: { NewBldg: [94, 107, 'end'], BldgR2: [456, 107, 'start'] }, role: { NewBldg: [140, 176, 'middle'], BldgR2: [400, 176, 'middle'] }, note: [30, 384], slotR: [400, 212], q: [270, 118], mac: [176, 282], card: [24, 330, 424, 362] }
    // desktop: each gauge sits OUTSIDE its router with an 11-unit gap and clear of the names (round 1: it covered the "N"
    // of NewBldg); the preempt toggle opens under the MacRow, not on BldgSW and "group 1"
    : { vip: [480, 40], hsrp: [580, 40], group: [480, 100], elect: [480, 136], meter: { NewBldg: [254, 74, 120], BldgR2: [704, 74, 120] }, num: { NewBldg: [244, 90, 'end'], BldgR2: [712, 92, 'start'] }, role: { NewBldg: [236, 130, 'end'], BldgR2: [720, 118, 'start'] }, slotN: [236, 170, 'end'], slotR: [720, 154], toggle: [730, 248], q: [480, 100], mac: [576, 198], card: [196, 250, 420, 302], lab: [560, 222, 900, 278] }
  // --- states across beats
  const pri0 = b === 0 ? (on(A, 'hundred0') ? 100 : null) : 100
  const newPri = b === 0 ? pri0 : b === 1 ? (on(A, 'ten1') ? 110 : 100) : 110
  const newWarn = b === 1 ? pp(A, 'ten1', 0.3) : 0
  const meterO = b === 0 ? pp(A, 'priority0', 0.4) : 1
  const tied = b === 1 ? io(A, 'tied1', 'active1', 0.35, 0.35) : 0
  const dies = b === 2 ? pp(A, 'dies2', 0.35) : b >= 3 && b < 5 ? 1 : b === 5 ? 1 - pp(A, 'back5', 0.4) : 0
  // roles: who's active
  const nbActive = b === 1 ? pp(A, 'wins1', 0.35) : b === 2 ? 1 - pp(A, 'dies2', 0.3) : b === 7 ? pp(A, 'back7', 0.4) : 0
  const r2Active = b === 3 ? pp(A, 'active3', 0.35) : b >= 4 && b < 7 ? 1 : b === 7 ? 1 - pp(A, 'back7', 0.4) : 0
  const r2Standby = b === 1 ? pp(A, 'active1', 0.3) : b === 2 ? 1 : b === 7 ? pp(A, 'back7', 0.4) : 0
  const nbStandby = b === 6 ? pp(A, 'higher6', 0.4) : b === 7 ? 1 - pp(A, 'back7', 0.4) : 0
  const nbOk = b === 1 ? pp(A, 'active1', 0.3) : b === 7 ? pp(A, 'returns7', 0.3) : 0
  const r2Ok = b === 3 ? pp(A, 'active3', 0.3) : 0
  // the VIP's leader: both (b0) → NewBldg (b1–b2) → BldgR2 (b3 «takes» … b7 «back») → NewBldg
  const toR2 = b === 3 ? pp(A, 'takes3', 0.7, 0, smooth) : b >= 4 && b < 7 ? 1 : b === 7 ? 1 - pp(A, 'back7', 0.7, 0, smooth) : 0
  const bothK = b === 0 ? 1 : b === 1 ? 1 - pp(A, 'active1', 0.4) : 0
  const NBp = [M.NewBldg[0] + (P ? 22 : 26), M.NewBldg[1] - 8], R2p = [M.BldgR2[0] - (P ? 22 : 26), M.BldgR2[1] - 8]
  const leadTo = [mix(NBp[0], R2p[0], toR2), mix(NBp[1], R2p[1], toR2)]
  const leaders = bothK > 0.001 ? [{ to: NBp }, { to: R2p, o: bothK }] : [{ to: leadTo }]
  // --- timeline
  const tDies = A.has('dies2') ? since(A, 'dies2') : -Infinity
  const span = A.has('gone2') && b === 2 && Number.isFinite(since(A, 'dies2')) ? since(A, 'dies2') - since(A, 'gone2') : 9.2
  let ph = null
  if (b === 2) {
    if (on(A, 'dies2')) ph = Math.min(10, 1 + (9 * tDies) / Math.max(1, span))
    else if (on(A, 'clock2')) ph = 0
  } else if (b === 3) ph = 10
  else if (b === 4) ph = 10 + 2 * pp(A, 'back4', 0.8, 0, smooth)
  else if (b > 4) ph = 12
  const phO = b === 2 ? pp(A, 'clock2', 0.3) * (1 - 0) : b >= 3 && b <= 4 ? 1 : b > 4 ? 0.35 : 0
  const holdP = ph == null ? 0 : b === 2 && !on(A, 'dies2') ? 0 : clamp(ph / 10)
  const hellosO = b === 2 ? pp(A, 'hello2', 0.4) : b > 2 ? 1 : 0
  const slots = [3, 6, 9].map(s => ({ t: s, o: ph != null && b >= 2 && on(A, 'dies2') ? clamp((ph - s) * 3) : b > 2 ? 1 : 0 }))
  const pingReach = b === 4 ? (on(A, 'pings4') ? mix(-6, 10, pp(A, 'pings4', 1.4, 0, lin)) + (on(A, 'back4') ? 2 * pp(A, 'back4', 0.8, 0, lin) + 0.5 : 0) : -99) : b > 4 ? 13 : -99
  const events = [
    { t: 1, text: 'NewBldg dies', tone: 'warn', o: b === 2 ? pp(A, 'dies2', 0.35) * (P ? 1 - pp(A, 'hold2', 0.3) : 1) : b > 2 && !P ? 1 : 0 },
    b === 7 && on(A, 'returns7')
      ? { t: 10, text: 'NewBldg back (preempt)', o: pp(A, 'returns7', 0.35), pop: popS(A, 'returns7') }
      : { t: 10, text: 'BldgR2 active', o: b === 3 ? pp(A, 'active3', 0.35) : b > 3 ? (b === 7 ? 1 - pp(A, 'returns7', 0.2) : 1) : 0, pop: popS(A, 'active3') },
  ]
  const holdLbl = b === 2 ? { o: pp(A, 'hold2', 0.3), p: tpc(A, 'hold2', 'hold time 10 s'), hi: bmp(A, 'sec2b', 1.4) } : b > 2 ? { o: P ? 0 : 1, p: 1 } : null
  // --- cards
  const gwHi = b === 4 ? bmp(A, 'gateway4', 1.4) : 0
  const gwOk = b === 4 ? pp(A, 'gateway4', 0.3) : b > 4 ? 1 : 0
  const arpP = b === 4 ? tpc(A, 'cache4', 'ARP .1 → virtual MAC') : b > 4 ? 1 : 0
  const arpOk = b === 4 ? pp(A, 'cache4', 0.3, 1.0) : b > 4 ? 1 : 0
  const macP = b === 3 ? tpc(A, 'switch3', 'virtual MAC → Gi0/1') : b > 3 ? 1 : 0
  const macRe = b === 3 ? pp(A, 'switch3', 0.5, 1.4) : b > 3 ? 1 : 0
  const macText = `virtual MAC → ${macRe > 0.5 ? 'Gi0/2' : 'Gi0/1'}`
  const macWarn = macRe > 0.5 ? (b === 3 ? 1 : 0.6) : 0
  // --- map nodes
  const nodes = {
    NewBldg: { hi: Math.max(b === 1 ? bmp(A, 'always1', 1.4) : 0, b === 7 ? bmp(A, 'main7', 1.4) : 0, b === 5 ? bmp(A, 'back5', 1.2) : 0), dark: dies, dead: b === 2 || b === 3 || b === 4 ? dies : 0 },
    BldgR2: { hi: Math.max(b === 2 ? bmp(A, 'decides2', 1.4) : 0, b === 3 ? bmp(A, 'active3', 1.4) : 0, b === 6 ? bmp(A, 'stays6', 1.4) : 0) },
    StaffPC: { hi: b === 4 ? bmp(A, 'noticed4', 1.6) : 0 },
    BldgSW: {},
  }
  const links = { trunk: { thick: 1 }, trunk2: { hi: b === 3 ? bmp(A, 'behind3', 1.6) : 0 } }
  const els = []
  els.push(<MiniMap key="map" P={P} t={t} reduced={A.reduced} nodes={nodes} links={links} />)
  // the group line + tags between the routers
  const groupO = b === 0 ? pp(A, 'group0', 0.4) : b < 5 ? 1 : 1 - pp(A, 'preemption5', 0.3)
  if (groupO > 0.001) {
    const y = P ? M.NewBldg[1] + 20 : M.NewBldg[1]
    els.push(<line key="gl" x1={P ? M.NewBldg[0] + 30 : 334} y1={y} x2={P ? M.BldgR2[0] - 30 : 584} y2={y} stroke={SEC} strokeWidth="2.2" strokeDasharray="6 6" opacity={groupO} />)
    if (!P) els.push(<Tag key="gt" x={L.group[0]} y={L.group[1]} text="group 1" o={groupO} pop={popS(A, 'group0')} />)
  }
  if (!P) {
    const electO = b === 0 ? io(A, 'elect0', 'zero0', 0.35, 0.3) : 0
    const rangeO = b === 0 ? pp(A, 'zero0', 0.35) : b === 1 ? 1 - pp(A, 'tied1', 0.3) : 0
    els.push(<Tag key="el" x={L.elect[0]} y={L.elect[1]} text="elect" o={electO} tone="sec" />)
    els.push(<Tag key="rg" x={L.elect[0]} y={L.elect[1]} text="priority 0–255" o={rangeO} pop={popS(A, 'zero0')} />)
    els.push(<Tag key="tie" x={L.elect[0]} y={L.elect[1]} text="tie: .125 < .126" tone="warn" o={tied} />)
  } else {
    // the phone's note slot: [text, cue, tone, out-cue]; the latest spoken entry shows
    const notes = b === 0 ? [['group 1', 'group0'], ['elect', 'elect0', 'sec'], ['priority 0–255', 'zero0']]
      : b === 1 ? [['priority 0–255', '#1'], ['Lab 28', 'lab1', 'sec'], ['tie: .125 < .126', 'tied1', 'warn'], ['', 'active1']]
        : b === 4 ? [['Lab 28: ping -t .1, shut G0/0.10', 'pings4', 'sec']]
          : b === 5 ? [['preempt', 'preemption5'], ['preempt off · default', 'off5']]
          : b === 6 ? [['preempt off · default', '#6']]
            : b === 7 ? [['preempt off · default', '#7'], ['preempt on · NewBldg', 'on7', 'ok'], ['Lab 28', 'lab7', 'sec'], ['better router', 'better7'], ['faster uplink', 'faster7']] : []
    const cur = notes.filter(([, k]) => (k[0] === '#' ? true : on(A, k))).pop()
    if (cur && cur[0]) {
      const fresh = cur[1][0] === '#' ? 1 : pp(A, cur[1], 0.3)
      const hi = b === 6 ? bmp(A, 'off6', 1.4) : b === 5 ? bmp(A, 'off5', 1.2) : 0
      els.push(<Tag key="note" x={L.note[0]} y={L.note[1]} anchor="start" text={cur[0]} tone={cur[2]} o={fresh} hi={hi} pop={cur[1][0] === '#' ? 1 : popS(A, cur[1])} />)
    }
  }
  // meters
  ;['NewBldg', 'BldgR2'].forEach(id => {
    const [mx, y0, y1] = L.meter[id]
    const val = id === 'NewBldg' ? newPri : pri0
    els.push(<Meter key={`m${id}`} x={mx} y0={y0} y1={y1} value={tied > 0.5 && id === 'NewBldg' ? 100 : val} ghost={tied > 0.001 ? 100 : null} o={meterO * (id === 'NewBldg' && dies > 0.5 ? 0.45 : 1)} warn={id === 'NewBldg' ? Math.max(newWarn * (1 - tied), b === 5 ? bmp(A, 'higherpriority5', 1.4) : 0) : 0} hi={id === 'NewBldg' ? (b === 1 ? bmp(A, 'always1', 1.4) : 0) : 0} numAt={L.num[id]} numAnchor={L.num[id][2]} />)
  })
  // role tags
  const nbTxt = nbStandby > 0.5 ? '110 · Standby' : 'Active'
  els.push(<Tag key="rn" x={L.role.NewBldg[0]} y={L.role.NewBldg[1]} anchor={L.role.NewBldg[2]} text={nbTxt} o={Math.max(nbActive, nbStandby)} pop={popS(A, nbStandby > 0.5 ? 'higher6' : 'wins1')} />)
  if (nbOk > 0.001) els.push(<OkDot key="nok" x={M.NewBldg[0] + (P ? -30 : 34)} y={M.NewBldg[1] - (P ? 26 : 30)} o={nbOk} />)
  const r2Txt = r2Active > 0.5 || (b === 3 && on(A, 'active3')) ? 'Active' : 'Standby'
  const wouldO = b === 1 ? io(A, 'bldgr21', 'active1', 0.35, 0.3) : 0
  els.push(<Tag key="rr" x={L.role.BldgR2[0]} y={L.role.BldgR2[1]} anchor={L.role.BldgR2[2]} text={r2Txt} o={Math.max(r2Active, r2Standby * (1 - r2Active)) * (1 - wouldO)} pop={popS(A, b === 6 ? 'stays6' : 'active3')} />)
  els.push(<Tag key="ww" x={L.role.BldgR2[0]} y={L.role.BldgR2[1]} anchor={L.role.BldgR2[2]} text="would win" dash tone="warn" o={wouldO} />)
  if (wouldO > 0.001) { const [x, y] = M.BldgR2; els.push(<rect key="wwo" x={x - 34} y={y - 36} width={68} height={72} rx="14" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="7 6" opacity={wouldO} />) }
  if (r2Ok > 0.001) els.push(<OkDot key="rok" x={M.BldgR2[0] + (P ? 30 : -34)} y={M.BldgR2[1] - (P ? 26 : 30)} o={r2Ok} />)
  // the slot under NewBldg: Lab 28 (b1) / Lab 28 → better router → faster uplink (b7)
  const slotN = b === 1 ? [['Lab 28', 'lab1']] : b === 7 ? [['Lab 28', 'lab7'], ['better router', 'better7'], ['faster uplink', 'faster7']] : []
  const cur = slotN.filter(([, k]) => on(A, k)).pop()
  if (cur && !P) els.push(<Tag key="sn" x={L.slotN[0]} y={L.slotN[1]} anchor={L.slotN[2]} text={cur[0]} tone={cur[0] === 'Lab 28' ? 'sec' : undefined} o={pp(A, cur[1], 0.3)} pop={popS(A, cur[1])} />)
  // "until it fails" (b6)
  els.push(<Tag key="uf" x={L.slotR[0]} y={L.slotR[1]} anchor={P ? 'middle' : 'start'} text="until it fails" tone="sec" o={b === 6 ? 0.7 * pp(A, 'fails6', 0.4) : 0} />)
  // preemption's toggle (b5–b7) and the "?" (b5)
  const togO = b === 5 ? pp(A, 'preemption5', 0.4) : b > 5 ? 1 : 0
  if (togO > 0.001 && !P) {
    const onK = b === 7 ? pp(A, 'on7', 0.3) : 0
    const offShown = b === 5 ? on(A, 'off5') : true
    const l1 = onK > 0.5 ? 'preempt: on' : offShown ? 'preempt: off' : 'preempt'
    const l2 = onK > 0.5 ? 'set on NewBldg' : offShown ? '(HSRP default)' : ''
    const [x, y] = L.toggle
    const hi = Math.max(b === 6 ? bmp(A, 'off6', 1.4) : 0, b === 5 ? bmp(A, 'off5', 1.2) : 0, b === 7 ? bmp(A, 'on7', 1.2) : 0)
    els.push(
      <g key="tog" opacity={togO} data-obj="toggle">
        <g transform={scaleAbout(x, y, popS(A, b === 7 ? 'on7' : 'off5'))}>
          <Glow x={x - 80} y={y - 26} w={160} h={52} k={hi} rx={14} />
          <rect x={x - 80} y={y - 26} width={160} height={52} rx="14" fill="var(--surface)" stroke={onK > 0.5 ? OK : PRI} strokeWidth="2.4" />
        </g>
        <Txt x={x} y={y - 4} s={19} w={800}>{l1}</Txt>
        {l2 && <Txt x={x} y={y + 19} s={19} w={600} fill={SEC}>{l2}</Txt>}
      </g>,
    )
  }
  if (b === 5 && on(A, 'now5')) {
    els.push(
      <g key="q" opacity={pp(A, 'now5', 0.3)} transform={`translate(${L.q[0]} ${L.q[1]}) scale(${popS(A, 'now5')})`}>
        <circle r="14" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
        <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
      </g>,
    )
  }
  // b5 «role»: a ghost "Active" drifts toward NewBldg and back (what preemption would do)
  if (b === 5 && on(A, 'role5')) {
    const s = since(A, 'role5')
    const k = s < 0.8 ? smooth(s / 0.8) : s < 1.6 ? 1 : 1 - smooth(clamp((s - 1.6) / 0.8))
    const from = P ? L.role.BldgR2 : L.role.BldgR2, to = L.role.NewBldg
    els.push(<Tag key="gh" x={mix(from[0] + (P ? 0 : 40), to[0] + (P ? 0 : -36), k)} y={mix(from[1], to[1], k)} text="Active" dash tone="sec" o={0.8 * clamp(s * 3) * (s < 2.4 ? 1 : 0)} />)
  }
  // the VIP + HSRP pill
  els.push(<VipPill key="vip" x={L.vip[0]} y={L.vip[1]} s={P ? 19 : 20} leaders={leaders} />)
  if (!P) els.push(<Tag key="hs" x={L.hsrp[0]} y={L.hsrp[1]} anchor="start" text="HSRP (Cisco)" o={b === 0 ? pp(A, 'hsrp0', 0.4) : 1} pop={popS(A, 'hsrp0')} />)
  // the gratuitous ARP from BldgR2 through BldgSW
  if (b === 3 && on(A, 'gratuitous3')) els.push(<Rings key="garp" x={M.BldgR2[0]} y={M.BldgR2[1]} s={since(A, 'gratuitous3')} r1={P ? 150 : 220} reduced={A.reduced} />)
  // StaffPC's cards
  const [cx0, cy0, cx1, cy1] = L.card
  if (P) {
    els.push(<InfoCard key="cfg" x0={cx0} y0={cy0} x1={cx1} y1={cy1} hi={gwHi} rows={[
      { text: 'gateway 172.16.40.1', y: 352, ok: arpP > 0.001 ? 0 : gwOk },
      { text: '· ARP → vMAC', y: 352, tx: cx0 + 14 + bw('gateway 172.16.40.1', 19) + 8, p: arpP, ok: arpOk, okDx: 8 },
    ]} />)
  } else {
    // round 2: one card right of StaffPC (the top-left cards pressed on NewBldg's gauge)
    els.push(<InfoCard key="cfg" x0={cx0} y0={cy0} x1={cx1} y1={cy1} hi={gwHi} rows={[
      { text: 'gateway 172.16.40.1', y: cy0 + 22, ok: gwOk },
      { text: 'ARP .1 → virtual MAC', y: cy0 + 46, p: arpP, ok: arpOk, okDx: 2 },
    ]} />)
  }
  // b4: where this test happens in the lab (round 2)
  if (!P && b === 4 && on(A, 'pings4')) {
    const [lx0, ly0, lx1, ly1] = L.lab
    els.push(<InfoCard key="lab28" x0={lx0} y0={ly0} x1={lx1} y1={ly1} o={pp(A, 'pings4', 0.4)} rows={[
      { text: 'Lab 28 · ping -t 172.16.40.1', y: ly0 + 24, bold: true },
      { text: 'then shut NewBldg G0/0.10', y: ly0 + 48 },
    ]} />)
  }
  // the MacRow
  if (macP > 0.001) {
    const [mx, my] = L.mac
    els.push(
      <g key="mac" data-obj="mac row">
        <rect x={mx - 12} y={my - 22} width={P ? 516 - mx + 12 : 340} height={30} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
        <Glow x={mx + mw('virtual MAC → ', 19) - 3} y={my - 18} w={mw('Gi0/2') + 6} h={24} k={macWarn} rx={5} pad={1} />
        <Txt x={mx} y={my} s={19} w={700} mono anchor="start">{macRe > 0.001 ? macText : typ(macText, macP)}</Txt>
      </g>,
    )
  }
  // the timeline
  els.push(<HsrpTimeline key="tl" P={P} ticksO={b === 2 ? pp(A, 'hello2', 0.4) : b > 2 ? 1 : 0} playhead={ph} phO={phO} hellosO={hellosO} hello0Hi={b === 2 ? bmp(A, 'clock2', 1.4) : 0} slots={slots} bracketO={b === 2 ? pp(A, 'three2', 0.35) : b === 3 ? 1 : b === 4 ? 1 - pp(A, 'pings4', 0.3) : 0} holdP={holdP} holdLbl={holdLbl} helloWarn={b === 2 ? pp(A, 'stop2', 0.3) : b > 2 ? 1 : 0} pings={{ o: b >= 4 ? 1 : 0, reach: pingReach, lostO: b === 4 ? pp(A, 'pings4', 0.4, 1.2) : b > 4 ? 1 : 0 }} backPop={b === 4 ? bmp(A, 'back4', 0.6) : 0} events={events} />)
  // the dock chip
  const done = b === 4 ? pp(A, 'done4', 0.3) : b > 4 ? 1 : 0
  const dockTxt = done > 0.5 ? (P ? 'Second router ✓ · HSRP' : 'Second router ✓ · FHRP') : P && (b > 0 || on(A, 'hsrp0')) ? 'Second router · HSRP (Cisco)' : 'Second router · same gateway'
  els.push(<Dock key="dock" P={P} text={dockTxt} done={done} hi={Math.max(b === 4 ? bmp(A, 'done4', 1.2) : 0, P && b === 0 ? bmp(A, 'hsrp0', 1.2) : 0)} />)
  return <g>{els}</g>
}
// =====================================================================================================================
// fhrp-why + vip — the new building's map (BldgMap `stick`), StaffPC's ConfigCard, the VIP
// =====================================================================================================================
function stickLanes(P) {
  return P ? {
    card: [24, 302, 244, 358], cardRows: [324, 348], cardTx: 38,
    vip: [270, 90], vip2: [270, 106], title: [270, 90],
    realTag: { NewBldg: [150, 158], BldgR2: [400, 158] }, role: { NewBldg: [150, 192, 'middle'], BldgR2: [400, 192, 'middle'] },
    spof: [150, 192, 'middle'], q: [275, 120], ear: [474, 192], clock: [24, 246],
    arp: [24, 532, 516, 598], arpRows: [556, 584], who: [270, 228, 'middle'],
  } : {
    card: [40, 302, 250, 358], cardRows: [324, 348], cardTx: 54,
    vip: [480, 60], vip2: [480, 64], title: [600, 46],
    realTag: { NewBldg: [300, 180], BldgR2: [660, 180] }, role: { NewBldg: [262, 112, 'end'], BldgR2: [698, 112, 'start'] },
    spof: [300, 216, 'middle'], q: [480, 110], ear: [846, 112], clock: [60, 282],
    arp: [40, 200, 324, 292], arpRows: [224, 252, 280], who: [300, 362, 'start'],
  }
}
// the stick map + its VLAN hulls. Phone hulls are drawn here, wider than BldgMap's (±86) for ExamPC and LabPC, whose
// 13-character addresses touched the dashed boxes (panel round 1); hulls { v10 | v20 | v30: { o, glow } }
const PHONE_HULLS = { v10: [10, 384, 178, 520], v20: [180, 384, 360, 520], v30: [362, 384, 530, 520] }
function StickMap({ P, t, reduced, nodes, links, hulls }) {
  if (!P) return <BldgMap P={P} t={t} reduced={reduced} mode="stick" nodes={nodes} links={links} hulls={hulls} />
  return (
    <g>
      {Object.entries(hulls).map(([k, v]) => <Hull key={k} rect={PHONE_HULLS[k]} o={dflt(v.o)} glow={v.glow || 0} r={16} w={2.2} />)}
      <BldgMap P={P} t={t} reduced={reduced} mode="stick" nodes={nodes} links={links} />
    </g>
  )
}
// the packet dot travelling on the map
function Dot({ at, o = 1, x: badX = 0, fault, bx = 22, by = -18 }) {
  if (!at || !(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="packet">
      <circle cx={at[0]} cy={at[1]} r={12} fill={tint(PRI, 25)} stroke={PRI} strokeWidth="2.5" />
      <circle cx={at[0]} cy={at[1]} r={4} fill={PRI} />
      {badX > 0.001 && <XBadge x={at[0] + bx} y={at[1] + by} s={0.6} o={badX} tone={fault ? undefined : 'neutral'} />}
    </g>
  )
}
const polyAt = (pts, q) => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))
  let d = clamp(q) * L.reduce((a, c) => a + c, 0)
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? clamp(d / L[i]) : 0; return [mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)] } d -= L[i] }
  return pts[pts.length - 1]
}
function FhrpWhy({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick').nodes
  const Ln = stickLanes(P)
  const pt = id => [G[id].x, G[id].y]
  // --- the map
  const r2O = b === 1 ? pp(A, 'second1', 0.5) : b > 1 ? 1 : 0
  const nbDark = b === 0 ? pp(A, 'fails0', 0.35) : b === 1 ? (on(A, 'everything1') ? pp(A, 'everything1', 0.35, 0.9) : 1 - pp(A, 'second1', 0.4)) : b === 2 ? 1 - pp(A, 'either2', 0.4) : 0
  const staffOff = b === 0 ? pp(A, 'off0', 0.3) : b === 1 ? 1 - pp(A, 'second1', 0.4) : 0
  const r2Grey = b === 1 ? pp(A, 'told1', 0.4) : b === 2 ? 1 - pp(A, 'either2', 0.4) : 0
  const nodes = {
    NewBldg: { hi: b === 0 ? bmp(A, 'newbldg0', 1.4) : 0, dark: nbDark, dead: nbDark },
    BldgR2: { o: r2O * (1 - 0.55 * r2Grey), nameO: b === 1 ? pp(A, 'bldgr21', 0.4) : 1 },
    BldgSW: {},
    StaffPC: { offline: staffOff, addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).StaffPC, addrO: 1 },
    ExamPC: { addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).ExamPC, addrO: 1 },
    LabPC: { addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).LabPC, addrO: 1 },
  }
  const links = { trunk: { thick: 1 }, trunk2: { o: r2O, p: b === 1 ? pp(A, 'second1', 0.6, 0.2) : 1, hi: b === 1 ? bmp(A, 'network1', 1.4) : 0 } }
  const hulls = { v10: { o: 1, glow: b === 0 ? bmp(A, 'staff0', 1.6) : 0 }, v20: { o: 1 }, v30: { o: 1 } }
  const els = [<StickMap key="map" P={P} t={t} reduced={A.reduced} nodes={nodes} links={links} hulls={hulls} />]
  // --- NewBldg's ".1" tag (b0) / BldgR2 "unused" (b1)
  els.push(<Tag key="nb1" x={Ln.realTag.NewBldg[0]} y={Ln.realTag.NewBldg[1]} text=".1" mono o={b === 0 ? pp(A, 'newbldg0', 0.35) : 1} pop={popS(A, 'newbldg0')} />)
  els.push(<Tag key="unused" x={Ln.realTag.BldgR2[0]} y={Ln.realTag.BldgR2[1]} text="unused" dash tone="sec" o={r2Grey} />)
  els.push(<Tag key="spof" x={Ln.spof[0]} y={Ln.spof[1]} anchor={Ln.spof[2]} text="single point of failure" tone="warn" o={b === 1 ? pp(A, 'failure1', 0.35) : b === 2 ? 1 - pp(A, 'either2', 0.4) : 0} pop={popS(A, 'failure1')} />)
  // "Does that fix it? Not by itself": a "?" that turns into a neutral ✕
  if (b === 1 && on(A, 'itself1')) {
    const s = since(A, 'itself1')
    const qO = clamp(s / 0.3) * (1 - clamp((s - 0.7) / 0.3))
    const xO = clamp((s - 0.7) / 0.3) * (1 - pp(A, 'everything1', 0.4))
    els.push(<g key="q" opacity={qO} transform={`translate(${Ln.q[0]} ${Ln.q[1]})`}><circle r="15" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" /><text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text></g>)
    els.push(<XBadge key="qx" x={Ln.q[0]} y={Ln.q[1]} s={0.8} o={xO} tone="neutral" />)
  }
  // --- the packet: b0 StaffPC → switch (stops, red ✕); b1 StaffPC → switch → NewBldg (stops, red ✕)
  const S = [G.StaffPC.x, G.StaffPC.y - 30], SW = pt('BldgSW'), NB = pt('NewBldg')
  if (b === 0 && on(A, 'off0')) els.push(<Dot key="d0" at={SW} x={1} fault />)
  if (b === 1 && on(A, 'everything1')) { const q = pp(A, 'everything1', 1.0, 0, smooth); els.push(<Dot key="d1" at={polyAt([S, SW, NB], q)} x={pp(A, 'everything1', 0.3, 1.0)} fault bx={32} by={4} />) }
  // --- the ConfigCard
  const frameP = b === 0 ? pp(A, 'pc0', 0.4) : 1
  const gwP = b === 0 ? tpc(A, 'gateway0', 'Default gateway') : 1
  // the value types from "StaffPC's" to "one" (≈ 4 s)
  // b0 (re-recorded): "StaffPC's gateway, on NewBldg, is one seventy-two …": the value types from "is" (≈ 0.9 s after
  // «NewBldg») with the spoken address (≈ 3 s)
  const valP = b === 0 ? (on(A, 'newbldg0') ? clamp((since(A, 'newbldg0') - 0.9) / 3.0) : 0) : 1
  const ghostK = b === 2 ? io(A, 'hand2', 'either2', 0.4, 0.4) : 0
  const cardHi = Math.max(b === 1 ? bmp(A, 'gateway1', 1.4) : 0, b === 2 ? bmp(A, 'hand2', 1.2) : 0)
  const [cx0, cy0, cx1, cy1] = Ln.card
  els.push(
    <g key="cfg" opacity={frameP} data-obj="config card">
      <InfoCard x0={cx0} y0={cy0} x1={cx1} y1={cy1} hi={cardHi} rows={[
        { text: 'Default gateway', y: Ln.cardRows[0], p: gwP, bold: true },
        { text: '172.16.40.1', mono: true, y: Ln.cardRows[1], p: valP },
      ]} />
      {ghostK > 0.001 && (
        <g opacity={ghostK}>
          <line x1={Ln.cardTx + mw('172.16.40') - 2} y1={Ln.cardRows[1] - 6} x2={Ln.cardTx + mw('172.16.40.1') + 2} y2={Ln.cardRows[1] - 6} stroke={SEC} strokeWidth="2.6" />
          <rect x={Ln.cardTx + mw('172.16.40.1') + 6} y={Ln.cardRows[1] - 18} width={mw('.126') + 8} height={24} rx="5" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="4 3" />
          <Txt x={Ln.cardTx + mw('172.16.40.1') + 10} y={Ln.cardRows[1]} s={19} w={700} mono anchor="start" fill={SEC}>.126</Txt>
        </g>
      )}
    </g>,
  )
  // "two in the morning"
  const clkO = b === 2 ? io(A, 'morning2', 'either2', 0.35, 0.35) : 0
  if (clkO > 0.001) {
    const [x, y] = Ln.clock
    els.push(
      <g key="clk" opacity={clkO}>
        <Tag x={x + 36} y={y} anchor="start" text="2:00 a.m." tone="sec" />
        <circle cx={x + 22} cy={y} r="9" fill="none" stroke={PRI} strokeWidth="2.2" />
        <path d={`M ${x + 22} ${y - 5} L ${x + 22} ${y} L ${x + 26} ${y + 2}`} fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" />
      </g>,
    )
  }
  // «either»: the address floats up from the card to sit between the two routers, a dashed VIP slot on neither
  if (b === 2 && on(A, 'either2')) {
    const k = pp(A, 'either2', 0.8, 0.1, smooth)
    const from = [Ln.cardTx + mw('172.16.40.1') / 2 + 20, Ln.cardRows[1] - 6]
    els.push(<VipPill key="vip" x={mix(from[0], Ln.vip[0], k)} y={mix(from[1], Ln.vip[1], k)} text="172.16.40.1" lead="" dashed s={P ? 19 : 20} o={pp(A, 'either2', 0.3)} />)
  }
  els.push(<Dock key="dock" P={P} text="Second router · same gateway" o={b === 0 ? pp(A, 'job0', 0.4) : 1} hi={b === 0 ? bmp(A, 'job0', 1.2) : 0} />)
  return <g>{els}</g>
}
function FhrpVip({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick').nodes
  const Ln = stickLanes(P)
  const pt = id => [G[id].x, G[id].y]
  const nbGhost = b === 2 ? io(A, 'dead2', 'share2', 0.4, 0.5) : 0
  const okPC = b === 1 ? pp(A, 'pc1', 0.3) : 0
  const nodes = {
    NewBldg: { hi: b === 3 ? bmp(A, 'forwards3', 1.4) : 0, o: 1 - 0.55 * nbGhost },
    BldgR2: { hi: b === 3 ? bmp(A, 'listens3', 1.4) : 0 },
    BldgSW: {},
    StaffPC: { addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).StaffPC, addrO: 1, hi: b === 2 ? bmp(A, 'arp2', 1.2) : 0 },
    // only the staff subinterface (.1) is shared: ExamPC's gateway is .129 and LabPC's .193, so they dim (SME, round 1)
    ExamPC: { addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).ExamPC, addrO: 0.4, o: 0.4 },
    LabPC: { addr: (P ? BLDG_ADDR_SHORT : BLDG_ADDR).LabPC, addrO: 0.4, o: 0.4 },
  }
  const els = [<StickMap key="map" P={P} t={t} reduced={A.reduced} nodes={nodes} links={{ trunk: { thick: 1 }, trunk2: {}, exam: { o: 0.4 }, lab: { o: 0.4 } }} hulls={{ v10: { o: 1 }, v20: { o: 0.4 }, v30: { o: 0.4 } }} />]
  if (okPC > 0.001) els.push(<OkDot key="okStaffPC" x={G.StaffPC.x + (P ? 26 : 34)} y={G.StaffPC.y - (P ? 26 : 30)} o={okPC} />)
  // --- the title pill → the VipPill
  const titleO = b === 0 ? io(A, 'fhrp0', P ? 'vip0' : null, 0.4, 0.3) : P ? 0 : 1
  els.push(<Tag key="title" x={Ln.title[0]} y={Ln.title[1]} anchor={P ? 'middle' : 'start'} text="FHRP · first hop redundancy" s={P ? 19 : 20} o={titleO} pop={popS(A, 'fhrp0')} />)
  const solid = b === 0 ? pp(A, 'vip0', 0.4) : 1
  const leadO = b === 0 ? pp(A, 'share0', 0.5) : 1
  // the address types octet by octet: "172." on "Here", "16." on "sixteen", "40.1" on "address"
  const addr = b === 0 && on(A, 'vip0') ? (on(A, 'addr0') ? '172.16.40.1' : on(A, 'sixteen0') ? '172.16.' : on(A, 'here0') ? '172.' : '') : '172.16.40.1'
  const mac = b === 2 ? pp(A, 'mac2', 0.4) : b > 2 ? 1 : 0
  const two = P ? mac : 0
  const vy = P ? mix(Ln.vip[1], Ln.vip2[1], smooth(two)) : Ln.vip[1]
  const NBp = [G.NewBldg.x + 24, G.NewBldg.y - 10], R2p = [G.BldgR2.x - 24, G.BldgR2.y - 10]
  const vipHi = Math.max(b === 0 ? bmp(A, 'gateway0', 1.2) : 0, b === 0 ? bmp(A, 'addr0', 1.2) : 0, b === 1 ? bmp(A, 'frees1', 1.4) : 0, b === 2 ? bmp(A, 'moves2', 1.4) : 0)
  const l2Hi = Math.max(b === 2 ? bmp(A, 'share2', 1.4) : 0, b === 2 ? bmp(A, 'moves2', 1.4) : 0)
  const vipCommon = { x: Ln.vip[0], y: vy, s: P ? 19 : 20, leaders: [{ to: NBp, o: leadO }, { to: R2p, o: leadO }], line2: mac > 0.001 ? { text: '+ virtual MAC', o: mac, hi: l2Hi } : null, hi: vipHi }
  if (solid < 0.999) els.push(<VipPill key="vipd" {...vipCommon} text="172.16.40.1" lead="" dashed o={(1 - solid) * (P ? 1 - titleO : 1)} />)
  if (solid > 0.001) els.push(<VipPill key="vip" {...vipCommon} text={`VIP ${addr}`} o={solid} pop={popS(A, 'vip0')} />)
  // --- real-address tags
  const nbRe = b === 1 ? pp(A, 'moves1', 0.5) : b > 1 ? 1 : 0
  const nbTxt = nbRe > 0.5 ? '.125' : '.1'
  const nbP = nbRe > 0.5 ? (b === 1 ? clamp((since(A, 'moves1') - 0.25) / 0.5) : 1) : 1
  els.push(<Tag key="rn" x={Ln.realTag.NewBldg[0]} y={Ln.realTag.NewBldg[1]} text={nbTxt} shown={typ(nbTxt, nbP)} mono tone={b === 1 && nbRe > 0.5 ? 'warn' : undefined} hi={b === 1 ? Math.max(bmp(A, 'real1', 1.4), bmp(A, 'moves1', 1.4)) : 0} pop={popS(A, 'real1')} w={mw('.125')} />)
  const r2SlotO = b === 1 ? pp(A, 'bldgr21', 0.35) : b > 1 ? 1 : 0
  const r2P = b === 1 ? tpc(A, 'twentysix1', '.126') : b > 1 ? 1 : 0
  els.push(<Tag key="rr" x={Ln.realTag.BldgR2[0]} y={Ln.realTag.BldgR2[1]} text=".126" shown={r2P > 0.001 ? typ('.126', r2P) : ''} mono dash={!(r2P > 0.001)} o={r2SlotO} w={mw('.125')} />)
  // --- StaffPC's ConfigCard (".1", glowing ✓ on «already»)
  const [cx0, cy0, cx1, cy1] = Ln.card
  els.push(<InfoCard key="cfg" x0={cx0} y0={cy0} x1={cx1} y1={cy1} hi={Math.max(b === 0 ? bmp(A, 'gateway0', 1.4) : 0, b === 3 ? bmp(A, 'which3', 1.4) : 0)} rows={[
    { text: 'Default gateway', y: Ln.cardRows[0], bold: true },
    { text: '172.16.40.1', mono: true, y: Ln.cardRows[1], ok: b === 0 ? pp(A, 'already0', 0.3) : 1, hi: b === 0 ? bmp(A, 'already0', 1.4) : 0, okHi: true },
  ]} />)
  // --- ARP: a broadcast ring from StaffPC "who has .1?", then the cache
  if (b === 2 && on(A, 'arp2')) {
    const s = since(A, 'arp2')
    els.push(<Rings key="arp" x={G.StaffPC.x} y={G.StaffPC.y} s={s} r1={P ? 90 : 130} reduced={A.reduced} />)
    els.push(<Tag key="who" x={Ln.who[0]} y={Ln.who[1]} anchor={Ln.who[2]} text="who has .1?" tone="sec" o={clamp(s / 0.3) * (1 - pp(A, 'caches2', 0.3))} />)
  }
  const arpO = b === 2 ? pp(A, 'caches2', 0.4) : b > 2 ? 1 : 0
  if (arpO > 0.001) {
    const [ax0, ay0, ax1, ay1] = Ln.arp
    const realP = b === 2 ? tpc(A, 'caches2', '172.16.40.1 → virtual MAC', 0.3) : 1
    const ghostP = b === 2 ? tpc(A, 'belonged2', '… → NewBldg’s own MAC') * (1 - pp(A, 'share2', 0.4)) : 0
    const ghostX = b === 2 ? pp(A, 'dead2', 0.3) : 0
    const realHi = b === 2 ? bmp(A, 'caches2b', 1.4) : 0
    const rows = P
      ? [{ text: 'ARP cache', y: Ln.arpRows[0], bold: true }, ghostP > 0.001 ? { text: '… → NewBldg’s own MAC', y: Ln.arpRows[1], p: ghostP, ghost: true, x: ghostX } : { text: '172.16.40.1 → virtual MAC', y: Ln.arpRows[1], p: realP, hi: realHi }]
      : [{ text: 'ARP cache', y: Ln.arpRows[0], bold: true }, { text: '172.16.40.1 → virtual MAC', y: Ln.arpRows[1], p: realP, hi: realHi }, { text: '… → NewBldg’s own MAC', y: Ln.arpRows[2], p: ghostP, o: ghostP > 0.001 ? 1 : 0, ghost: true, x: ghostX }]
    els.push(<InfoCard key="arpc" x0={ax0} y0={ay0} x1={ax1} y1={ay1} o={arpO} rows={rows} />)
  }
  // --- active / standby (b3)
  const actO = b === 3 ? pp(A, 'active3', 0.35) : 0
  const stbO = b === 3 ? pp(A, 'standby3', 0.35) : 0
  els.push(<Tag key="act" x={Ln.role.NewBldg[0]} y={Ln.role.NewBldg[1]} anchor={Ln.role.NewBldg[2]} text="Active" o={actO} pop={popS(A, 'active3')} />)
  els.push(<Tag key="stb" x={Ln.role.BldgR2[0]} y={Ln.role.BldgR2[1]} anchor={Ln.role.BldgR2[2]} text="Standby" o={stbO} pop={popS(A, 'standby3')} />)
  const earO = b === 3 ? pp(A, 'listens3', 0.35) : 0
  if (earO > 0.001) els.push(<g key="ear" opacity={earO} transform={`translate(${Ln.ear[0]} ${Ln.ear[1]}) scale(0.9)`}><Glyph kind="ear" c={PRI} /></g>)
  // «forwards»: StaffPC's packet runs to the VIP and through NewBldg with ✓
  if (b === 3 && on(A, 'forwards3')) {
    const S = [G.StaffPC.x, G.StaffPC.y - 30], SW = pt('BldgSW'), V = [Ln.vip[0], vy + (P ? 18 : 18)], NB = pt('NewBldg')
    const q = pp(A, 'forwards3', 1.2, 0, smooth)
    els.push(<Dot key="fw" at={polyAt([S, SW, V, NB], q)} o={1 - pp(A, 'forwards3', 0.3, 1.6)} />)
    els.push(<OkDot key="fwok" x={G.NewBldg.x + (P ? -30 : 34)} y={G.NewBldg.y - 30} o={pp(A, 'forwards3', 0.3, 1.2)} />)
  }
  els.push(<Dock key="dock" P={P} text="Second router · same gateway" />)
  return <g>{els}</g>
}

registerAnims({
  'fhrp-why': FhrpWhy,
  'fhrp-vip': FhrpVip,
  'hsrp-time': HsrpTime,
  'fhrp-kinds': FhrpKinds,
  'one-trip': OneTrip,
  'rs-final': RsFinal,
})
