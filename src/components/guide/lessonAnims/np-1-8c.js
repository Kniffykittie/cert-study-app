'use client'
// Chapter 1.8 Part 2 scenes, file c: open, vxlan-why, vxlan-wrap, vxlan-walk, headers (its b4–b5 MtuBar builder), tenants, dci.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3) + Part 1's shared sections. Cue keys come from
// ch-1-8b-lesson.js. Shared drawings: np-1-8.js (WrapBar, textW), np-1-7.js, np-1-6.js (Fabric, Dev, Lt, Hull, SiteBox,
// StoryGlyph), np-1-5.js (Whiteboard, DockChip), np-1-4.js (LabStrip), np-1-2.js (Glyph, Pkt), np-1-1.js (HeaderFields,
// hfLayout), KIT (LessonAnims.js).
// Drawings that live here: TenantBox, VmChip, MtuBar, ShipBox, WB_DECK_18B (MtuBar and WB_DECK_18B are EXPORTED to
// np-1-8e.js: tunnel b4 and final).
// - `wrap-open` (open): the clashing tenants → the 32 cells → the new block → the phone and WebHost → Dana's board
// - `vxlan-why` (vxlan-why): Riverside's routed fabric, VM-B's move, the stretched segment, 2¹² VLANs
// - `vxlan-wrap` (vxlan-wrap): overlay / underlay, the wrap, the crossing, VTEPs, the 24-bit VNI
// - `vxlan-walk` (vxlan-walk): one frame from VM-A to VM-B in five steps
// - `headers-mtu` (headers): np-1-1's header-fields (+ CC9 ruler) for b0–b3 with a few marks, then the MtuBar (b4–b5)
// - `vxlan-tenants` (tenants): two customers on one fabric, then VLAN vs VXLAN
// - `dci` (dci): two data centers, the DCI, BGP EVPN, the shipping container
import { KIT, registerAnims, backOut, easeInOut } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Whiteboard, DockChip, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, Hull, SiteBox, StoryGlyph, Fabric, fabricGeo, halfOf, pointAlong, L3Badge } from '@/components/guide/lessonAnims/np-1-6'
import { HeaderFields, hfLayout } from '@/components/guide/lessonAnims/np-1-1'
import { WrapBar, wrapLayout, textW, OkDot } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, Pill, XBadge, Burst, Qmark, tint, clamp, mix, supSpans } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const mw = (text, s) => String(text ?? '').length * s * 0.6
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const bumpK = (A, key, dur = 0.9, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 22) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// 0 before `inKey`, 1 after it, back to 0 after `outKey` (either may be in another beat)
const win = (A, inKey, outKey, din = 0.4, dout = 0.4, dIn = 0, dOut = 0) => A.p(inKey, din, dIn) * (outKey ? 1 - A.p(outKey, dout, dOut) : 1)
// a held swap: 1 from `key` for `hold` seconds (the 1.6 rule: a callback chip takes the lane, then gives it back)
const held = (A, key, hold = 2.5, d = 0.3) => A.p(key, d) * (1 - A.p(key, d, hold))
const ptsD = pts => pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
// a point on a quadratic curve
const quad = (a, c, b, k) => [(1 - k) ** 2 * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) ** 2 * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]]
const quadPts = (a, c, b, k = 1, n = 28) => Array.from({ length: n + 1 }, (_, i) => quad(a, c, b, (i / n) * k))

// ---------- small local drawings ----------

// a rounded label pill. ✓ draws in --success; warn = amber outline + text; dash = a dashed outline
export function Tag({ x, y, text = '', anchor = 'middle', s = 20, o = 1, p = 1, warn, glow = 0, mono, minW = 44, dash, c, fill = 'var(--surface)', P, w = 800, tc }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const W = Math.max(minW, (mono ? mw(text, s) : textW(text, s)) + 26), H = s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const parts = shown.split('✓')
  return (
    <g opacity={o} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.32 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={warn ? WARN : c || SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={w} textAnchor="middle" fill={tc || (warn ? WARN : PRI)} fontFamily={mono ? MONO : undefined}>
        {parts.map((t, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{supSpans(t, s, P)}</tspan>)}
      </text>
    </g>
  )
}
const tagW = (text, s = 20, mono) => Math.max(44, (mono ? mw(text, s) : textW(text, s)) + 26)
// a soft glow box
const Glow = ({ x0, y0, w, h, k, c = WARN, rx = 7 }) => (k > 0.001 ? <rect x={x0} y={y0} width={w} height={h} rx={rx} fill={c} opacity={0.32 * clamp(k)} /> : null)
// an expanding ring (0..1)
const RingP = ({ x, y, r = 16, p, c = PRI, grow = 1.9 }) => (p > 0.001 && p < 0.999 ? <circle cx={x} cy={y} r={mix(r, r * grow, p)} fill="none" stroke={c} strokeWidth="2.6" opacity={1 - p} /> : null)
// a dashed path through points, drawn by p
function PathD({ pts, p = 1, o = 1, c = PRI, w = 3, dash = '8 6', head }) {
  if (o <= 0.001 || p <= 0.001 || pts.length < 2) return null
  let tot = 0
  const segs = pts.slice(1).map((q, i) => { const l = Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); tot += l; return l })
  let left = tot * clamp(p)
  const out = [pts[0]]
  for (let i = 1; i < pts.length && left > 0; i++) { const l = segs[i - 1]; const k = Math.min(1, left / l); out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]); left -= l }
  const e = out[out.length - 1], f = out[Math.max(0, out.length - 2)]
  const a = Math.atan2(e[1] - f[1], e[0] - f[0])
  return (
    <g opacity={o}>
      <path d={ptsD(out)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash || undefined} strokeLinecap="round" strokeLinejoin="round" />
      {head && p > 0.95 && <path d={`M ${e[0]} ${e[1]} L ${e[0] - 13 * Math.cos(a) + 7 * Math.sin(a)} ${e[1] - 13 * Math.sin(a) - 7 * Math.cos(a)} L ${e[0] - 13 * Math.cos(a) - 7 * Math.sin(a)} ${e[1] - 13 * Math.sin(a) + 7 * Math.cos(a)} Z`} fill={c} />}
    </g>
  )
}
// a travelling chip of named parts (KIT Chip's look, own size: 20 desktop / 19 phone); returns its width via chipW
const chipPartW = (t, s) => Math.max(40, textW(t, s) + 22)
export const chipW = (parts, s) => parts.reduce((a, t) => a + chipPartW(t, s), 0) + (parts.length - 1) * 3
export function PartsChip({ x, y, parts = [], s = 20, h = 32, o = 1, hi = [], lid = [], partO = [], partDy = [], partDx = [], amber = [] }) {
  if (o <= 0.001) return null
  const W = chipW(parts, s)
  const ws = parts.map(t => chipPartW(t, s))
  const starts = ws.map((_, i) => x - W / 2 + ws.slice(0, i).reduce((a, b) => a + b + 3, 0))
  return (
    <g opacity={o} data-obj="chip">
      {parts.map((t, i) => {
        const w = ws[i]
        const x0 = starts[i]
        const po = dflt(partO[i])
        if (po <= 0.001) return null
        const dx = partDx[i] || 0, dy = partDy[i] || 0
        return (
          <g key={i} opacity={po} transform={dx || dy ? `translate(${dx} ${dy})` : undefined}>
            <Glow x0={x0 - 4} y0={y - h / 2 - 4} w={w + 8} h={h + 8} k={hi[i] || 0} rx={9} />
            <rect x={x0} y={y - h / 2} width={w} height={h} rx="7" fill="var(--surface)" stroke={(amber[i] || 0) > 0.5 ? WARN : SEC} strokeWidth="2.4" />
            <Txt x={x0 + w / 2} y={y + s * 0.36} s={s} w={800}>{t}</Txt>
            {(lid[i] || 0) > 0.001 && <rect x={x0 - 4} y={y - h / 2 - 4} width={w + 8} height={h + 8} rx="9" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 5" opacity={0.5 * lid[i]} />}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// Fabric slot geometry (np-1-6 Fabric draws three server slots per rack; these give their boxes and centres)
// ====================================================================================================================
function slotBox(P, G, r, k) {
  const rk = G.racks[r]
  const slotH = P ? 18 : 22
  return { x: rk[0] + 8, y: rk[1] + (P ? 10 : 12) + k * (slotH + (P ? 13 : 10)), w: rk[2] - rk[0] - 16, h: slotH }
}
const slotC = (P, G, r, k) => { const b = slotBox(P, G, r, k); return [b.x + b.w / 2, b.y + b.h / 2] }
// the bottom edge stays clear of the rack-label lane (at least 20 above its baseline, never inside the rack)
const rackHull = (G, r, pad = 8) => { const rk = G.racks[r]; return [rk[0] - pad, rk[1] - pad, rk[2] + pad, rk[3] + Math.max(2, Math.min(pad, G.rackLabelY - rk[3] - 20))] }

// ====================================================================================================================
// VmChip
// ====================================================================================================================
// VmChip({ P, x, y (centre), name, sub, subO, tag, tagO, tagP, tagWarn, o, hi, ring (0..1 a running ring) }) — a rounded
// rect with KIT Glyph `vm` and the name (20 desktop / 19 phone), its width = the text + 44 (motion S15); `sub` adds a
// second line inside ("VNI 5010"); `tag` = a small pill under the chip ("IP kept").
export function vmChipSize(P, name, sub) {
  const s = P ? 19 : 20
  const w = Math.max(textW(name, s) + 44, sub ? textW(sub, 19) + 22 : 0)
  const h = sub ? (P ? 52 : 56) : P ? 28 : 30
  return { w, h, s }
}
export function VmChip({ P, x, y, name, sub, subO = 1, tag, tagO = 1, tagP = 1, tagWarn, o = 1, hi = 0, ring = 0, glyph = 'vm', xray = 0 }) {
  if (o <= 0.001) return null
  const { w, h, s } = vmChipSize(P, name, subO > 0.001 ? sub : null)
  const x0 = x - w / 2, y0 = y - h / 2
  const two = sub && subO > 0.001
  const ly = two ? y0 + (P ? 21 : 22) : y + s * 0.36
  const gx = x0 + 15
  return (
    <g opacity={o} data-obj={`vm ${name}`}>
      <Glow x0={x0 - 6} y0={y0 - 6} w={w + 12} h={h + 12} k={hi} rx={12} />
      <rect x={x0} y={y0} width={w} height={h} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <g transform={`translate(${gx} ${two ? y0 + (P ? 14 : 15) : y}) scale(0.5)`}><Glyph kind={glyph} c={PRI} /></g>
      <Txt x={x0 + 31} y={ly} s={s} w={800} anchor="start">{name}</Txt>
      {two && <Txt x={x} y={y0 + h - 8} s={19} w={600} fill={SEC} o={subO}>{sub}</Txt>}
      {xray > 0.001 && <g opacity={xray}><StoryGlyph kind="xray" x={x0 + w - 18} y={y0 - 6} s={0.6} /></g>}
      {ring > 0.001 && ring < 0.999 && <rect x={x0 - 10 * ring} y={y0 - 10 * ring} width={w + 20 * ring} height={h + 20 * ring} rx={9 + 8 * ring} fill="none" stroke={PRI} strokeWidth="2.4" opacity={1 - ring} />}
      {tag && tagO > 0.001 && <Tag x={x} y={y0 + h + 19} text={tag} p={tagP} s={19} w={700} o={tagO} warn={tagWarn} P={P} />}
    </g>
  )
}

// ====================================================================================================================
// TenantBox
// ====================================================================================================================
// TenantBox({ P, x0, y0, w, h, title, titleO, addr, addrP, addrHi (amber), addrGlow (neutral), servers 0..1, serverHi
// [3], hi, docked: text (one-line chip form), o }) — a customer: an outlined box with a title, an address line (mono 22)
// and three server glyphs (desktop in a row under the address; phone at the box's right end).
export function TenantBox({ P, x0, y0, w, h, title, titleO = 1, addr, addrP = 1, addrHi = 0, addrGlow = 0, servers = 0, serverHi = [], hi = 0, o = 1, docked, dash }) {
  if (o <= 0.001) return null
  const fs = P ? 19 : 20
  if (docked) {
    return (
      <g opacity={o} data-obj="tenant chip">
        <Glow x0={x0 - 5} y0={y0 - 5} w={w + 10} h={h + 10} k={hi} rx={h / 2 + 5} />
        <rect x={x0} y={y0} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" strokeDasharray={dash ? '7 5' : undefined} />
        <Txt x={x0 + w / 2} y={y0 + h / 2 + fs * 0.36} s={fs} w={800}>{docked}</Txt>
      </g>
    )
  }
  const tY = P ? y0 + 27 : y0 + 32
  const aY = P ? y0 + 56 : y0 + 66
  const ax = x0 + (P ? 16 : 18)
  const srv = P ? [0, 1, 2].map(i => [x0 + w - 108 + i * 40, y0 + h / 2]) : [0, 1, 2].map(i => [x0 + w / 2 - 60 + i * 60, y0 + h - 30])
  const aw = mw(addr, 22)
  return (
    <g opacity={o} data-obj={`tenant ${title}`}>
      <Glow x0={x0 - 6} y0={y0 - 6} w={w + 12} h={h + 12} k={hi} rx={16} />
      <rect x={x0} y={y0} width={w} height={h} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      {titleO > 0.001 && <Txt x={ax} y={tY} s={fs} w={800} anchor="start" o={titleO}>{title}</Txt>}
      {addr && addrP > 0.001 && (
        <g>
          {addrHi > 0.001 && <rect x={ax - 6} y={aY - 22} width={aw + 12} height={30} rx="7" fill={tint(WARN, 30)} stroke={WARN} strokeWidth="2.4" opacity={clamp(addrHi)} />}
          <Glow x0={ax - 6} y0={aY - 22} w={aw + 12} h={30} k={addrGlow} c={PRI} />
          <Txt x={ax} y={aY} s={22} w={800} anchor="start" mono>{typ(addr, addrP)}</Txt>
        </g>
      )}
      {servers > 0.001 && srv.map(([sx, sy], i) => (
        <g key={i} opacity={clamp(servers * 3 - i)}>
          {(serverHi[i] || 0) > 0.001 && <circle cx={sx} cy={sy} r={P ? 18 : 22} fill={WARN} opacity={0.35 * serverHi[i]} />}
          <Dev type="server" x={sx} y={sy} s={P ? 0.36 : 0.42} />
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// MtuBar (headers b4–b5; EXPORTED for np-1-8e.js tunnel b4)
// ====================================================================================================================
// MtuBar({ P, x0, x1, y (bar top), h, max = 1600, ticks, tickLabels, tickO, raise 0..1, limit, limit2, segs, hdrs, room, o })
// — a link's MTU as a bar drawn to scale (bytes 0 … max over x0 … x1). Drawn locally because np-1-7 PlanBar has no scale
// break; the look is PlanBar's (outlined strip, ticks under it). Text is never scaled.
// - ticks [values] + tickLabels [values] (default: every tick) under the bar (desktop 20 at y + h + 26, phone 19 at
//   y + h + 24); tickO 0..1.
// - raise 0..1: the scale break. 0 … 1600 squeezes into the first 82% of the bar, a break glyph opens after it, and any
//   value above `max` (the jumbo 9000) lands on the bar's end.
// - limit { v, o, hi, pulse 0..1, label, labelP, labelAt [x, y, anchor], sub, subO, subAt, to: v2, toP 0..1 (slides the
//   line to v2), toLabel (replaces the label once toP ≥ 0.5) }: the limit line through the bar (12 above it).
// - limit2 { v, o, label, labelAt }: a second, dashed limit line.
// - segs [{ from, to, kind: 'used' | 'out', p (fills from `from`), o, label (inside, centred), labelO, hi, cross 0..1 (a
//   red ✕: a fault; crossTone 'neutral' for the neutral one), ok 0..1 (✓), frag 0..1 (splits into two pieces that drift
//   apart and fade), drop 0..1 (slides 30 down while it fades), neutral 0..1 (an 'out' piece loses its amber) }].
// - hdrs [{ text, w, o, p, fresh 0..1, hi }]: fixed-width header blocks at the bar's left end (not to scale: a 20-byte
//   header would be 8 units), drawn inside the strip; room { text, o, hi, glow }: a bracket over the rest of the bar up
//   to the limit line, its text above (tunnel: "1480").
export function mtuScale(P, { x0, x1, max = 1600, raise = 0 } = {}) {
  const k = easeInOut(clamp(raise))
  const xb = x0 + (x1 - x0) * 0.82
  const ppu = mix((x1 - x0) / max, (xb - 24 - x0) / Math.min(max, 1600), k)
  return { xb, k, xOf: v => (v > max ? mix(x1 + 40, x1, k) : x0 + v * ppu) }
}
export function MtuBar({ P, x0: X0, x1: X1, y: Y, h: H, max = 1600, ticks = [], tickLabels, tickO = 1, raise = 0, limit, limit2, segs = [], hdrs = [], room, o = 1 }) {
  if (o <= 0.001) return null
  const x0 = X0 ?? (P ? 40 : 80), x1 = X1 ?? (P ? 500 : 880), y = Y ?? (P ? 300 : 250), h = H ?? (P ? 44 : 50)
  const fs = P ? 19 : 20
  const S = mtuScale(P, { x0, x1, max, raise })
  const { xOf, xb, k } = S
  const W = P ? 540 : 960
  const lblY = y + h + (P ? 24 : 26)
  const els = []
  // the strip
  els.push(<rect key="strip" x={x0} y={y} width={x1 - x0} height={h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />)
  // header blocks at the left end
  let hx = x0
  hdrs.forEach((b, i) => {
    const bo = dflt(b.o) * clamp(dflt(b.p) * 1.5)
    const bw = b.w || textW(b.text, fs) + 24
    const slide = (1 - easeInOut(clamp(dflt(b.p)))) * -20
    if (bo > 0.001) {
      els.push(
        <g key={`h${i}`} opacity={bo} transform={slide ? `translate(${slide} 0)` : undefined}>
          <Glow x0={hx} y0={y} w={bw} h={h} k={b.hi || 0} />
          <rect x={hx + 3} y={y + 4} width={bw - 6} height={h - 8} rx="6" fill={tint(SEC, 18)} stroke={(b.fresh || 0) > 0.5 ? WARN : PRI} strokeWidth="2.2" />
          <Txt x={hx + bw / 2} y={y + h / 2 + fs * 0.36} s={fs} w={800}>{b.text}</Txt>
          {(b.fresh || 0) > 0.001 && <Pill x={hx + bw / 2} y={y - 14} text="NEW" s={19} c={WARN} o={b.fresh} />}
        </g>,
      )
    }
    hx += bw * clamp(dflt(b.p))
  })
  // the segments (a packet's fill, its overflow)
  segs.forEach((sg, i) => {
    const so = dflt(sg.o)
    const sp = clamp(dflt(sg.p))
    if (so <= 0.001 || sp <= 0.001) return
    const a = xOf(sg.from), b = xOf(sg.to)
    const bx = mix(a, b, sp)
    const out = sg.kind === 'out'
    const neu = clamp(sg.neutral || 0)
    const fr = clamp(sg.frag || 0)
    const fill = out ? tint(neu > 0.5 ? SEC : WARN, 45) : tint('var(--accent-blue)', 30)
    const stroke = out ? (neu > 0.5 ? SEC : WARN) : 'var(--accent-blue)'
    const yy = y + 6, hh = h - 12
    if (out && fr > 0.001) {
      const mid = (a + bx) / 2
      els.push(
        <g key={`s${i}`} opacity={so * (1 - clamp(fr * 1.6 - 0.6))}>
          <rect x={a + 10 * fr} y={yy - 14 * fr} width={Math.max(2, mid - a - 2)} height={hh} rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x={mid + 22 * fr} y={yy + 14 * fr} width={Math.max(2, bx - mid - 2)} height={hh} rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
        </g>,
      )
      return
    }
    const dr = clamp(sg.drop || 0)
    els.push(
      <g key={`s${i}`} opacity={so * (1 - dr)} transform={dr > 0.001 ? `translate(0 ${(30 * dr).toFixed(1)})` : undefined}>
        <Glow x0={a - 3} y0={yy - 3} w={bx - a + 6} h={hh + 6} k={sg.hi || 0} rx={6} />
        <rect x={a} y={yy} width={Math.max(2, bx - a)} height={hh} rx="5" fill={fill} stroke={stroke} strokeWidth="2.2" />
        {sg.label && <Txt x={(a + b) / 2} y={y + h / 2 + fs * 0.36} s={fs} w={800} o={dflt(sg.labelO) * clamp(sp * 2 - 1)}>{sg.label}</Txt>}
        {(sg.cross || 0) > 0.001 && <XBadge x={(a + bx) / 2} y={y + h / 2} s={P ? 0.6 : 0.7} o={sg.cross} tone={sg.crossTone} />}
        {(sg.ok || 0) > 0.001 && <OkDot x={Math.min(bx + 16, x1 - 12)} y={y + h / 2} r={11} o={sg.ok} />}
      </g>,
    )
  })
  // the scale break
  if (k > 0.001) {
    els.push(
      <g key="brk" opacity={k}>
        <rect x={xb - 6} y={y - 4} width={26} height={h + 8} fill="var(--background)" />
        {[0, 12].map(d => <line key={d} x1={xb - 4 + d} y1={y + h + 6} x2={xb + 6 + d} y2={y - 6} stroke={SEC} strokeWidth="2.4" />)}
      </g>,
    )
  }
  // room bracket (tunnel)
  if (room && dflt(room.o) > 0.001 && limit) {
    const rx0 = hx, rx1 = xOf(limit.v)
    const by = y - 10
    els.push(
      <g key="room" opacity={room.o}>
        <Glow x0={rx0} y0={y + 4} w={rx1 - rx0} h={h - 8} k={room.glow || 0} />
        <path d={`M ${rx0 + 3} ${by + 6} L ${rx0 + 3} ${by} L ${rx1 - 3} ${by} L ${rx1 - 3} ${by + 6}`} fill="none" stroke={WARN} strokeWidth="2.4" />
        <Txt x={(rx0 + rx1) / 2} y={by - 8} s={fs} w={800} fill={WARN}>{room.text}</Txt>
      </g>,
    )
  }
  // ticks
  if (tickO > 0.001) {
    const lab = tickLabels || ticks
    els.push(
      <g key="ticks" opacity={tickO}>
        {ticks.map(v => <line key={v} x1={xOf(v)} y1={y + h} x2={xOf(v)} y2={y + h + 7} stroke={SEC} strokeWidth="2" />)}
        {lab.map(v => <Txt key={`l${v}`} x={xOf(v)} y={lblY} s={fs} w={600} fill={SEC}>{String(v)}</Txt>)}
      </g>,
    )
  }
  // limit lines
  const LimLine = (L, key, dashed) => {
    const lo = dflt(L.o)
    if (lo <= 0.001) return null
    const tk = L.to != null ? easeInOut(clamp(dflt(L.toP, 0))) : 0
    const lx = L.to != null ? mix(xOf(L.v), xOf(L.to), tk) : xOf(L.v)
    const lab = L.to != null && tk >= 0.5 && L.toLabel ? L.toLabel : L.label
    const pu = clamp(L.pulse || 0)
    const at = L.labelAt || (P ? [lx - 4, y - 12, 'end'] : [lx, y - 22, 'middle'])
    const aw = textW(lab, fs)
    const ax = at[2] === 'middle' ? clamp(at[0], 30 + aw / 2, W - 30 - aw / 2) : at[2] === 'end' ? Math.max(at[0], 30 + aw) : at[0]
    return (
      <g key={key} opacity={lo}>
        <Glow x0={lx - 7} y0={y - 12} w={14} h={h + 20} k={L.hi || 0} rx={6} />
        <line x1={lx} y1={y - 10} x2={lx} y2={y + h + 8} stroke={dashed ? SEC : PRI} strokeWidth={3 + 2 * pu} strokeDasharray={dashed ? '6 5' : undefined} />
        {lab && <Txt x={ax} y={at[1]} s={fs} w={800} anchor={at[2]} o={clamp(dflt(L.labelO))}>{typ(lab, dflt(L.labelP))}</Txt>}
        {L.sub && dflt(L.subO) > 0.001 && <Txt x={(L.subAt || [lx - 14, y - 8])[0]} y={(L.subAt || [lx - 14, y - 8])[1]} s={19} w={600} anchor={(L.subAt || [0, 0, 'end'])[2] || 'end'} fill={SEC} o={L.subO}>{L.sub}</Txt>}
      </g>
    )
  }
  if (limit2) els.push(LimLine(limit2, 'lim2', true))
  if (limit) els.push(LimLine(limit, 'lim', false))
  return <g opacity={o} data-obj="mtu bar">{els}</g>
}

// ====================================================================================================================
// WB_DECK_18B (np-1-5 Whiteboard `deck`; EXPORTED for np-1-8e.js final)
// ====================================================================================================================
// Four job cards; each title carries its number ("job one … job four", v3 beginner NEW-2: the number is in the title
// line, which is the card's top-left corner, so it is never on a border). Phone subs ≤ 19 characters. Card art for
// `open` (rack / X-ray / tablet glyphs) is drawn by the scene at the card's bottom-right (see openCardArt).
export const WB_DECK_18B = [
  { id: 'customers', title: '1 · Two customers', sub: 'both 10.0.0.0/24' },
  { id: 'riverside', title: '2 · Riverside', sub: 'VM moves, keeps IP' },
  { id: 'block', title: '3 · New block', sub: '2001:db8:10::/48' },
  { id: 'phone', title: '4 · Dana’s phone', sub: 'IPv6-only → WebHost' },
]
// the dock-chip texts of the four jobs (open → solved)
export const WB_DOCK_18B = [
  ['Two customers · both 10.0.0.0/24', 'Two customers ✓ · VNIs'],
  ['Riverside · VM moves, keeps IP', 'Riverside ✓ · VTEPs + DCI'],
  ['New block · 2001:db8:10::/48', 'New block ✓ · /64 plan'],
  ['Dana’s phone · IPv6-only → WebHost', 'Dana’s phone ✓ · NAT64'],
]

// ====================================================================================================================
// open (`wrap-open`)
// ====================================================================================================================
function Gauge({ x, y, o = 1, k = 0.1 }) {
  if (o <= 0.001) return null
  const a = Math.PI * (1 - k)
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <path d="M -15 6 A 15 15 0 0 1 15 6" fill="none" stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      <path d="M -15 6 A 15 15 0 0 1 -11 -4" fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="6" x2={12 * Math.cos(a)} y2={6 - 12 * Math.sin(a)} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="0" cy="6" r="2.6" fill={PRI} />
    </g>
  )
}
function Bucket({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M -13 -9 L -10 12 L 10 12 L 13 -9 Z" fill="var(--surface)" />
      <ellipse cx="0" cy="-9" rx="13" ry="4" />
      <path d="M -13 -9 Q 0 -26 13 -9" strokeWidth="2" />
    </g>
  )
}
const DEVICE_KINDS = ['tablet', 'pc', 'server', 'tablet', 'pc', 'tablet', 'server', 'pc', 'tablet', 'pc', 'server', 'tablet', 'pc', 'tablet']
function MiniDevice({ kind, x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  if (kind === 'tablet') return <g opacity={o} transform={`translate(${x} ${y}) scale(${0.85 * s})`}><Glyph kind="tablet" c={SEC} /></g>
  return <Dev type={kind} x={x} y={y} s={(kind === 'server' ? 0.5 : 0.5) * s} o={o} />
}
function openGeo(P) {
  return P ? {
    outline: [120, 112, 420, 296], stripY: 270, sw: [0, 1, 2, 3, 4, 5].map(i => 145 + i * 50), swS: 0.28,
    cloud: [188, 90, 0.48], cloudT: [226, 98],
    park: [270, 224], clashY: 150, clashL: [180, 226], clashR: [360, 314], neq: [270, 157],
    boxes: [[34, 316, 472, 70], [34, 400, 472, 70]],
    leaders: [[[195, 316], [195, 282]], [[34, 435], [28, 435], [28, 270], [128, 270]]],
    which: [270, 270], whichQ: [334, 248],
    wall: [[40, 393], [496, 393]], wallQ: [500, 393],
    grid: { x0: 34, cols: 16, rows: [486, 510, 534], w: 24, h: 16, pitch: 29.5 },
    gauge: [506, 46, 'end'],
    cells: { x0: 62, y0: [150, 188], cols: 16, w: 26, h: 30 }, counter: [270, 252],
    devY: 320, devX: [62, 116, 170, 224, 278, 332, 386, 440, 494], pool: [270, 386], poolSub: [270, 412],
    clinic: [90, 430], block: [300, 500, 'middle'], blockS: 26, v6tag: [300, 462], typo: [300, 534], v4: [270, 572],
    phone: [110, 212], phoneL: [110, 262], phoneT: [110, 292], web: [430, 212], webL: [430, 262], webT: [430, 292], talk: [140, 254], talkQ: [270, 212],
    words: [[270, 432, 'middle'], [270, 466, 'middle']],
  } : {
    outline: [300, 120, 660, 300], stripY: 268, sw: [0, 1, 2, 3, 4, 5].map(i => 330 + i * 60), swS: 0.32,
    cloud: [392, 98, 0.55], cloudT: [440, 108],
    park: [480, 346], clashY: 186, clashL: [360, 446], clashR: [600, 514], neq: [480, 160],
    boxes: [[60, 140, 220, 140], [680, 140, 220, 140]],
    leaders: [[[280, 222], [313, 258]], [[680, 222], [647, 258]]],
    which: [480, 268], whichQ: [552, 246],
    wall: [[480, 126], [480, 222]], wallQ: [480, 172],
    grid: { x0: 128, cols: 16, rows: [340, 384, 428], w: 34, h: 22, pitch: 44 },
    gauge: [40, 46, 'start'],
    cells: { x0: 128, y0: [150], cols: 32, w: 22, h: 30 }, counter: [480, 222],
    devY: 300, devX: [150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800], pool: [650, 222], poolSub: [674, 254],
    clinic: [160, 420], block: [260, 430, 'start'], blockS: 30, v6tag: [404, 386], typo: [404, 472], v4: [720, 422],
    phone: [180, 232], phoneL: [180, 288], phoneT: [180, 320], web: [780, 232], webL: [780, 288], webT: [780, 320], talk: [214, 480], talkQ: [480, 232],
    words: [[728, 160, 'start'], [728, 196, 'start']], boardDx: 100,
  }
}
function WrapOpen({ A, P }) {
  const G = openGeo(P)
  const t = A.t
  const fs = P ? 19 : 20
  // ---- stage 1 (b0–b2): the data center and the two customers
  // the cloud picture stays until the next picture arrives on «out» (no empty frame in between)
  const s1 = (1 - 0.4 * A.p('second3', 0.5)) * (1 - A.p('out3', 0.5))
  const outO = mix(0.35, 1, A.p('packets0', 0.5))
  const [ox0, oy0, ox1, oy1] = G.outline
  const swY = G.stripY
  // the frame chip: slides along the strip on «packets», parks on «trouble», rises into the strip on «frame», stops on «which»
  const slide = A.p('packets0', 1.2, 0, easeInOut)
  const park = A.p('trouble0', 0.8, 0, easeInOut)
  const rise = A.p('frame2', 0.8, 0, easeInOut)
  const sw0 = G.sw[0], sw5 = G.sw[5]
  let cx = mix(sw0, sw5, slide), cy = swY
  cx = mix(cx, G.park[0], park); cy = mix(cy, G.park[1], park)
  cx = mix(cx, G.which[0], rise); cy = mix(cy, G.which[1], rise)
  const chipO = A.p('packets0', 0.35)
  const addrTag = A.p('addresses0', 0.35, 0, backOut)
  // the clash tags
  const clash = A.p('clash0', 0.6, 0, easeInOut)
  const clashO = A.p('clash0', 0.3) * (1 - A.p('cloud1', 0.4))
  const bumpS = bumpK(A, 'clash0', 0.35, 0.55)
  // tenants
  const tenO = A.p('customers1', 0.45)
  const servers = A.p('servers1', 0.8, 0, lin)
  const addrP = tp(A, 'range1', '10.0.0.0/24')
  const amber = bumpK(A, 'same2', 1.2)
  const pairHi = k => bumpK(A, 'twice2', 0.8, k * 0.35)
  const leaders = A.p('data1', 0.6)
  const whichQ = A.p('which2', 0.35, 0, backOut)
  const wall = A.p('apart2', 0.6)
  const grid = A.p('thousands2', 0.8)
  const twoHi = A.p('two2', 0.4)
  const cloudO = A.p('cloud1', 0.45)
  const callback = A.p('software0', 0.35) * (1 - A.p('packets0', 0.35))
  // ---- stage 2 (b3–b5): running out, the new block, the phone and WebHost
  const b3O = A.p('out3', 0.4) * (1 - A.p('puzzle5', 0.5))
  const gauge = A.p('out3', 0.4)
  const cells = A.p('thirtytwo3', 0.8, 0, lin)
  const counter = A.p('four3', 0.4, 0, backOut)
  const devK = A.since('devices3')
  const pool = A.p('pool3', 0.4)
  const empty = A.p('twenty3', 0.4)
  const s3 = 1 - A.p('questions6', 0.25)
  const clinicO = A.p('brightwaters4', 0.4)
  const blockP = tp(A, 'block4', '2001:db8:10::/48', 0, 26)
  const calm = A.p('read4', 0.4)
  const gLetters = A.p('letters4', 0.3) * (1 - A.p('colons4', 0.3)) * (1 - calm)
  const gColons = A.p('colons4', 0.3) * (1 - A.p('double4', 0.3)) * (1 - calm)
  const gDouble = A.p('double4', 0.3) * (1 - calm)
  const typo = A.p('typo4', 0.35, 0, backOut)
  const v6 = A.p('ipv64', 0.35, 0, backOut)
  // the IPv4 example pill leaves before WebHost arrives (otherwise it reads as WebHost's address); WebHost gets its own
  const v4 = A.p('easily4', 0.4, 0, backOut) * (1 - A.p('puzzle5', 0.4))
  const webAddrP = tp(A, 'webhost5', '198.51.100.10', 0.3)
  const ph = A.p('phone5', 0.45)
  const v6only = A.p('v6only', 0.35, 0, backOut)
  const web = A.p('webhost5', 0.45)
  const v4only = A.p('ipv45', 0.35, 0, backOut)
  const talk = A.p('talk5', 0.7, 0, easeInOut)
  // ---- stage 3 (b6–b7): Dana's board
  const board = A.p('questions6', 0.45, 0.15)
  const cardO = [A.p('customers6', 0.4, 0, backOut), A.p('riverside6', 0.4, 0, backOut), A.p('block6', 0.4, 0, backOut), A.p('phone6', 0.4, 0, backOut)]
  const wrapW = A.p('wrappers7', 0.4), addrW = A.p('addresses7', 0.4)
  const hi = [wrapW * (1 - 0.6 * addrW), wrapW * (1 - 0.6 * addrW), addrW, addrW]
  const startPulse = bumpK(A, 'start7', 0.9)
  const WB = wbGeo(P)
  const cards = WB_DECK_18B.map((c, i) => ({
    o: cardO[i], hi: hi[i],
    subO: [i === 1 ? A.p('move6', 0.4) : i === 3 ? A.p('webhost6', 0.3) : 1],
    rack: i === 1 ? A.p('riverside6', 0.4, 0.2) : 0,
    film: i === 1 ? A.p('xrays6', 0.4) : 0,
  }))
  const blockText = '2001:db8:10::/48'
  const bS = G.blockS
  const bx0 = G.block[2] === 'start' ? G.block[0] : G.block[0] - mw(blockText, bS) / 2
  const charX = i => bx0 + i * bS * 0.6
  const glowChars = (idx, k) => k > 0.001 && idx.map(i => <rect key={i} x={charX(i) - 1} y={G.block[1] - bS * 0.82} width={bS * 0.6 + 2} height={bS + 2} rx="4" fill={WARN} opacity={0.35 * k} />)
  const W = P ? 540 : 960
  return (
    <g>
      {/* ---------- stage 1 ---------- */}
      {s1 > 0.001 && (
        <g opacity={s1}>
          {grid > 0.001 && (
            <g opacity={0.3 * grid}>
              {G.grid.rows.flatMap((ry, r) => Array.from({ length: G.grid.cols }, (_, c) => {
                const gx = G.grid.x0 + c * G.grid.pitch
                return <g key={`${r}-${c}`}><rect x={gx} y={ry} width={G.grid.w} height={G.grid.h} rx="4" fill="none" stroke={SEC} strokeWidth="1.6" /><circle cx={gx + G.grid.w / 2} cy={ry + G.grid.h / 2} r="2.4" fill={SEC} /></g>
              }))}
            </g>
          )}
          <g opacity={outO}>
            <rect x={ox0} y={oy0} width={ox1 - ox0} height={oy1 - oy0} rx="18" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="10 7" />
            <line x1={G.sw[0]} y1={swY} x2={G.sw[5]} y2={swY} stroke={SEC} strokeWidth="2.4" />
            {G.sw.map((x, i) => <Dev key={i} type="switch" x={x} y={swY} s={G.swS} t={t} reduced={A.reduced} />)}
          </g>
          {cloudO > 0.001 && (
            <g opacity={cloudO}>
              <Dev type="cloud" x={G.cloud[0]} y={G.cloud[1]} s={G.cloud[2]} />
              <Txt x={G.cloudT[0]} y={G.cloudT[1]} s={fs} w={800} anchor="start">cloud provider</Txt>
            </g>
          )}
          {leaders > 0.001 && G.leaders.map((pts, i) => <PathD key={i} pts={pts} p={leaders} c={SEC} w={2.2} dash="6 6" />)}
          {[0, 1].map(i => {
            const [x0, y0, w, h] = G.boxes[i]
            return (
              <TenantBox key={i} P={P} x0={x0} y0={y0} w={w} h={h} o={tenO} title={i ? 'Customer B' : 'Customer A'} titleO={A.p(i ? 'b1' : 'ta', 0.3)}
                addr="10.0.0.0/24" addrP={addrP} addrHi={amber} servers={servers} serverHi={[0, 1, 2].map(pairHi)} hi={twoHi * 0.8} />
            )
          })}
          {wall > 0.001 && (
            <g opacity={wall}>
              <line x1={G.wall[0][0]} y1={G.wall[0][1]} x2={mix(G.wall[0][0], G.wall[1][0], P ? wall : 1)} y2={mix(G.wall[0][1], G.wall[1][1], P ? 1 : wall)} stroke={PRI} strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" />
              <Qmark x={G.wallQ[0]} y={G.wallQ[1]} s={P ? 0.42 : 0.55} />
            </g>
          )}
          {clashO > 0.001 && (
            <g opacity={clashO} transform={bumpS ? `translate(${(P ? 2 : 3) * Math.sin(A.since('clash0') * 60)} 0)` : undefined}>
              {[G.clashL, G.clashR].map(([a, b], i) => <rect key={i} x={mix(a, b, clash) - (P ? 22 : 30)} y={G.clashY - 13} width={P ? 44 : 60} height="26" rx="13" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />)}
              <Txt x={G.neq[0]} y={G.neq[1]} s={22} w={900} fill={WARN} o={clamp(clash * 3 - 2)}>≠?</Txt>
            </g>
          )}
          {chipO > 0.001 && (
            <g>
              {addrTag > 0.001 && <rect x={cx - 24} y={cy - 46} width="48" height="22" rx="11" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="5 4" opacity={addrTag} />}
              <PartsChip x={cx} y={cy} parts={['hdr', 'data']} s={19} h={30} o={chipO} />
              {whichQ > 0.001 && <Qmark x={G.whichQ[0]} y={G.whichQ[1]} s={(P ? 0.45 : 0.55) * whichQ} />}
            </g>
          )}
          <DockChip P={P} text="Part 1: software" mark="done" o={callback} />
        </g>
      )}
      {/* ---------- stage 2 ---------- */}
      {b3O > 0.001 && (
        <g opacity={b3O}>
          {gauge > 0.001 && (
            <g opacity={gauge}>
              {G.gauge[2] === 'start'
                ? <><Gauge x={G.gauge[0] + 16} y={G.gauge[1] - 2} /><Txt x={G.gauge[0] + 40} y={G.gauge[1] + 7} s={fs} w={800} anchor="start">running out</Txt></>
                : <><Gauge x={G.gauge[0] - 132} y={G.gauge[1] - 2} /><Txt x={G.gauge[0]} y={G.gauge[1] + 7} s={fs} w={800} anchor="end">running out</Txt></>}
            </g>
          )}
          {Array.from({ length: 32 }, (_, i) => {
            const C = G.cells
            const r = Math.floor(i / C.cols), c = i % C.cols
            const f = clamp(cells * 32 - i)
            const x = C.x0 + c * C.w, y = C.y0[r]
            return <rect key={i} x={x + 1} y={y} width={C.w - 2} height={C.h} rx="3" fill={f > 0.5 ? tint('var(--accent-blue)', 40) : 'none'} stroke="var(--accent-blue)" strokeWidth="1.5" opacity={A.p('out3', 0.3, 0.3) * (f > 0.5 ? 1 : 0.6)} />
          })}
          {counter > 0.001 && <Tag x={G.counter[0]} y={G.counter[1]} text="≈ 4.3 billion" s={22} o={clamp(counter)} P={P} />}
          {G.devX.map((dx, i) => {
            const k = Number.isFinite(devK) ? clamp((devK - i * 0.12) / 0.35) : devK > 0 ? 1 : 0
            if (k <= 0.001) return null
            const x = mix(W + 30, dx, easeInOut(k))
            return <MiniDevice key={i} kind={DEVICE_KINDS[i % DEVICE_KINDS.length]} x={x} y={G.devY} o={Math.min(1, k * 2)} />
          })}
          {pool > 0.001 && (
            <g opacity={pool}>
              {P
                ? <><Bucket x={G.pool[0] - 70} y={G.pool[1] - 7} /><Txt x={G.pool[0] - 48} y={G.pool[1]} s={fs} w={800} anchor="start">IPv4 pool</Txt></>
                : <><Bucket x={G.pool[0]} y={G.pool[1] - 6} /><Txt x={G.pool[0] + 24} y={G.pool[1] + 1} s={fs} w={800} anchor="start">IPv4 pool</Txt></>}
              <Txt x={G.poolSub[0]} y={G.poolSub[1]} s={fs} w={800} anchor={P ? 'middle' : 'start'} fill={WARN} o={empty}>2011: empty</Txt>
            </g>
          )}
        </g>
      )}
      {s3 > 0.001 && (
        <g opacity={s3}>
          {clinicO > 0.001 && <SiteBox P={P} x={G.clinic[0]} y={G.clinic[1]} hq name="Brightwater" o={clinicO} />}
          {blockP > 0.001 && (
            <g>
              {glowChars([5, 6, 7], gLetters)}
              {glowChars([4, 8], gColons)}
              {glowChars([11, 12], gDouble)}
              <Txt x={bx0} y={G.block[1]} s={bS} w={800} anchor="start" mono>{typ(blockText, blockP)}</Txt>
            </g>
          )}
          {v6 > 0.001 && <Tag x={G.v6tag[0]} y={G.v6tag[1]} text="IPv6" o={clamp(v6)} s={fs} P={P} />}
          {typo > 0.001 && <Tag x={G.typo[0]} y={G.typo[1]} text="✓ not a typo" s={19} w={700} o={clamp(typo) * (1 - A.p('puzzle5', 0.4))} P={P} />}
          {v4 > 0.001 && <Tag x={G.v4[0]} y={G.v4[1]} text="192.168.10.11" mono s={22} o={clamp(v4)} P={P} />}
          {ph > 0.001 && (
            <g opacity={ph}>
              <g transform={`translate(${G.phone[0]} ${G.phone[1]}) scale(1.4)`}><Glyph kind="tablet" c={PRI} /></g>
              <Txt x={G.phoneL[0]} y={G.phoneL[1]} s={fs} w={800}>Dana’s phone</Txt>
              <Tag x={G.phoneT[0]} y={G.phoneT[1]} text="IPv6 only" s={19} o={clamp(v6only)} P={P} />
            </g>
          )}
          {web > 0.001 && (
            <g opacity={web}>
              <Dev type="server" x={G.web[0]} y={G.web[1]} s={P ? 0.55 : 0.65} />
              <Txt x={G.webL[0]} y={G.webL[1]} s={fs} w={800}>WebHost</Txt>
              <Tag x={G.webT[0]} y={G.webT[1]} text="IPv4 only" s={19} o={clamp(v4only)} P={P} />
              {webAddrP > 0.001 && <Txt x={G.webT[0]} y={G.webT[1] + 34} s={19} w={800} mono>{typ('198.51.100.10', webAddrP)}</Txt>}
            </g>
          )}
          {talk > 0.001 && (
            <g>
              <line x1={G.talk[0]} y1={G.phone[1]} x2={mix(G.talk[0], G.talkQ[0] - 26, talk)} y2={G.phone[1]} stroke={PRI} strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" />
              <Qmark x={G.talkQ[0]} y={G.talkQ[1]} s={(P ? 0.55 : 0.65) * clamp(talk * 2 - 1)} />
            </g>
          )}
        </g>
      )}
      {/* ---------- stage 3 ---------- */}
      {board > 0.001 && (
        <g>
          <g transform={G.boardDx ? `translate(${G.boardDx} 0)` : undefined}>
          <Whiteboard P={P} o={1} frameO={board} deck={WB_DECK_18B} cards={cards} />
          {cardO.map((co, i) => {
            if (co <= 0.001) return null
            const [cx0, cy0] = WB.cards[i]
            const W2 = WB.cw, H2 = WB.ch
            if (i === 1) {
              const r2 = A.p('buildings6', 0.35, 0, backOut)
              return r2 > 0.001 && <g key={i} opacity={clamp(r2)} transform={`translate(${cx0 + W2 - (P ? 102 : 110)} ${cy0 + H2 - (P ? 24 : 28)}) scale(0.75)`}><Glyph kind="rack" c={SEC} /></g>
            }
            if (i === 3) return <g key={i} opacity={co} transform={`translate(${cx0 + W2 - (P ? 30 : 34)} ${cy0 + H2 - (P ? 30 : 34)}) scale(0.8)`}><Glyph kind="tablet" c={SEC} /></g>
            return null
          })}
          </g>
          {[[wrapW, 'new wrappers', [1]], [addrW, 'new addresses', [3]]].map(([k, text, which], i) => {
            if (k <= 0.001) return null
            const [x, y, an] = G.words[i]
            const pz = i === 0 ? startPulse : 0
            return (
              <g key={i} opacity={k}>
                {!P && which.map(ci => { const [cx0, cy0] = WB.cards[ci]; return <line key={ci} x1={x - 10} y1={y - 7} x2={cx0 + WB.cw + 4 + (G.boardDx || 0)} y2={cy0 + WB.ch / 2} stroke={SEC} strokeWidth="1.6" opacity={0.7} /> })}
                {pz > 0.001 && <rect x={(an === 'start' ? x : x - textW(text, 22) / 2) - 8} y={y - 24} width={textW(text, 22) + 16} height={32} rx="8" fill={WARN} opacity={0.3 * pz} />}
                <Txt x={x} y={y} s={22} w={800} anchor={an}>{text}</Txt>
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}
// ====================================================================================================================
// shared bits of the VXLAN scenes (Riverside's fabric: 2 spines, 4 leaves, racks)
// ====================================================================================================================
const RIV_DOCK = WB_DOCK_18B[1][0]
function badgePos(P, G) {
  const [shw, shh] = halfOf('switch', G.sS), [lhw, lhh] = halfOf('switch', G.lS)
  return [...G.spines.map(([x, y]) => [x + shw + (P ? 2 : 6), y - shh - 4]), ...G.leaves.map(([x, y]) => [x + lhw + (P ? 2 : 6), y - lhh - 4])]
}
// glows behind the L3 badges (drawn under the Fabric)
const BadgeGlow = ({ P, G, k, c = PRI }) => (k > 0.001 ? <g>{badgePos(P, G).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={P ? 20 : 24} fill={c} opacity={0.3 * clamp(k)} />)}</g> : null)
// the dashed hull over racks 1 and 4 with a dashed bridge over racks 2–3 (one stretched segment)
function SegHull({ P, G, o = 1, p = 1, glow = 0, racks = [0, 3], lift = 0, plane }) {
  if (o <= 0.001) return null
  const rs = racks.map(r => rackHull(G, r))
  const k = easeInOut(clamp(lift))
  const box = (r, i) => {
    if (!plane || k <= 0.001) return r
    const tgt = plane.boxes[i]
    return r.map((v, j) => mix(v, tgt[j], k))
  }
  const bs = rs.map(box)
  const by = mix(rs[0][1], plane ? plane.bridgeY : rs[0][1], k)
  return (
    <g opacity={o}>
      {bs.map((r, i) => <Hull key={i} rect={r} p={p} glow={glow} r={12} />)}
      {bs.length > 1 && <line x1={bs[0][2]} y1={by} x2={mix(bs[0][2], bs[1][0], clamp(p * 1.4 - 0.4))} y2={by} stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" opacity={clamp(p * 2 - 1)} />}
    </g>
  )
}
// vxlan-why's subnet tags: 12 units under the Fabric's own label lane, clear of the one-segment outline
function rackTagAt(P, G, i) { const rk = G.racks[i]; return [(rk[0] + rk[2]) / 2, P ? 458 : 474] }

// ====================================================================================================================
// vxlan-why
// ====================================================================================================================
function VxlanWhy({ A, P }) {
  const G = fabricGeo(P, 2, 4)
  const fs = P ? 19 : 20
  const W = P ? 540 : 960
  const t = A.t
  // b5: the fabric steps back to 15% on «second» (the counting stage's empty cells arrive then) and leaves on «VLAN»
  const out = mix(1, 0.15, A.p('second5', 0.5)) * (1 - A.p('vlan5', 0.5))
  const rk = mix(0.35, 1, A.p('four0', 0.6))
  const nodeK = mix(0.35, 1, A.p('four0', 0.6, 0.3))
  const badge = A.p('routed0', 0.4)
  const leafHi = [0, 1, 2, 3].map(i => bumpK(A, 'leaf0', 0.6, i * 0.25) + bumpK(A, 'clusters4', 0.01))
  const spineHi = [0, 1].map(i => bumpK(A, 'spines0', 0.7, i * 0.3))
  const flash = bumpK(A, 'block1', 0.8)
  const cables = {}
  for (let l = 0; l < 4; l++) for (let s = 0; s < 2; s++) cables[`${l}-${s}`] = { hi: flash }
  const wayGlow = bumpK(A, 'way1', 1.0)
  const amberGlow = bumpK(A, 'routed4', 1.0)
  // subnet tags in the rack-label lane
  const subnetO = A.p('subnet1', 0.4)
  const subTagO = i => subnetO * (i === 1 || i === 2 ? 1 - A.p('same4', 0.4) : 1)
  const loop = A.p('loops1', 0.4) * (1 - A.p('problem2', 0.4))
  const okBlock = A.p('block1', 0.35, 0.5, backOut) * (1 - A.p('problem2', 0.4))
  // VM-B
  const vmO = A.p('virtual2', 0.4)
  const start = slotC(P, G, 0, 1), end = slotC(P, G, 3, 1)
  const ctrl = [(start[0] + end[0]) / 2, 2 * (P ? 84 : 70) - start[1]]
  const mv = A.p('four2', 1.2, 0, easeInOut)
  const lift = Math.sin(Math.PI * mv) * 0
  const vmAt = quad(start, ctrl, end, mv)
  const trail = mv > 0.001 ? quadPts(start, ctrl, end, mv) : null
  const trailO = 1 - A.p('seven3', 0.4)
  const ring = Number.isFinite(A.since('running')) && A.since('running') >= 0 ? clamp(A.since('running') / 0.8) : 0
  const tagText = A.on('subnet3') ? 'IP of subnet 1' : 'IP kept'
  const tagO = A.p('address2', 0.35) * (A.on('subnet3') ? A.p('subnet3', 0.3, 0.2) : 1)
  const tagWarn = 0
  const vmSize = vmChipSize(P, 'VM-B')
  const tagWd = tagW(tagText, 19)
  // phones: the pill sits under rack 4's label (on the chip it covered rack 3 and "net 3")
  const tagX = P ? Math.min(G.racks[3][0] / 2 + G.racks[3][2] / 2, 516 - tagWd / 2) : Math.min(vmAt[0], W - 34 - tagWd / 2)
  // b3
  const arrow = A.p('points3', 0.7, 0, easeInOut) * (1 - A.p('same4', 0.4))
  const pk = A.p('nobody3', 0.9, 0, easeInOut)
  const lf0 = G.leaves[0], sp0 = G.spines[0]
  const pktAt = pointAlong([sp0, lf0, start], pk)
  const fault = A.p('nobody3', 0.3, 0.9) * (1 - A.p('same4', 0.4))
  // b4
  const hull = A.p('same4', 0.8)
  const segTag = A.p('segment4', 0.4, 0, backOut)
  const clusters = A.p('clusters4', 0.4)
  const bcast = Number.isFinite(A.since('bcast')) ? clamp(A.since('bcast') / 1.4) : 0
  const app = A.p('applications4', 0.4, 0, backOut)
  // b5–b6
  const vlanTag = A.p('vlan5', 0.35, 0, backOut)
  const cells = A.p('twelve5', 0.8, 0, lin)
  const cellsO = A.p('second5', 0.3, 0.3)
  const l1a = A.p('two5', 0.3), l1b = A.p('ninetysix5', 0.3), l2 = tp(A, 'reserved5', '− 2 (IDs 0 and 4095)'), l3 = A.p('leaves5', 0.35, 0, backOut)
  const company = A.p('plenty6', 0.4)
  const grid = A.p('thousands6', 0.6)
  const dots = A.p('separate6', 0.6)
  const fill = A.p('fast6', 0.9, 0, lin)
  // dock: Riverside's chip; on phones the 1.7 callback takes the lane for 2.5 s; «Remember» swaps in card 1's chip
  const cb = held(A, 'seven3', 2.5)
  const sw = held(A, 'remember6', 2.5)
  const dockO = A.p('riverside0', 0.4)
  const cs = slotBox(P, G, 0, 1)
  const cellX0 = P ? 114 : 316, cellW = P ? 26 : 27.33, cellY = P ? 200 : 196, cellH = 26
  const lx = P ? 132 : 356, ly = P ? [266, 294, 322] : [262, 290, 318], lfs = P ? 21 : 22
  const gridG = P ? { x0: 262, cols: 12, rows: [372, 392, 412, 432], w: 17, h: 13, pitch: 20.8 } : { x0: 560, cols: 12, rows: [366, 388, 410, 432], w: 24, h: 16, pitch: 28.5 }
  const barY = P ? 458 : 464, barX = P ? [262, 492] : [560, 880]
  const comp = P ? [24, 380, 226, 96] : [56, 372, 280, 96]
  return (
    <g>
      {out > 0.001 && (
        <g opacity={out}>
          <BadgeGlow P={P} G={G} k={badge * Math.max(wayGlow, 0)} />
          <BadgeGlow P={P} G={G} k={badge * amberGlow} c={WARN} />
          <Fabric P={P} t={t} reduced={A.reduced} o={1} spineO={nodeK} leafO={nodeK} racks={clamp(rk / nodeK)} rackLabels={1 - subnetO} bands={nodeK} spineHi={spineHi} leafHi={leafHi} cables={cables} badge={badge} rackHi={[bumpK(A, 'one2', 0.8), 0, 0, 0]} />
          {[0, 1, 2, 3].map(i => {
            const o = subTagO(i)
            if (o <= 0.001) return null
            const [x, y] = rackTagAt(P, G, i)
            const hiK = i === 0 ? bumpK(A, 'subnet3', 1.2) : 0
            const amb = i === 3 ? A.p('different3', 0.35) : 0
            return (
              <g key={i} opacity={o}>
                <Glow x0={x - 44} y0={y - 18} w={88} h={26} k={hiK} />
                <Lt x={x} y={y} s={19} w={700} fill={amb > 0.5 ? WARN : PRI}>{P ? `net ${i + 1}` : `subnet ${i + 1}`}</Lt>
              </g>
            )
          })}
          {A.p('xrays', 0.35) > 0.001 && <StoryGlyph kind="xray" x={slotC(P, G, 0, 0)[0]} y={slotC(P, G, 0, 0)[1]} s={P ? 0.6 : 0.75} o={A.p('xrays', 0.35)} />}
          {loop > 0.001 && (
            <g opacity={loop}>
              <StoryGlyph kind="loop" x={P ? 310 : 500} y={P ? 215 : 210} s={P ? 1.6 : 2.2} c={SEC} />
              <XBadge x={P ? 336 : 532} y={P ? 196 : 186} s={0.7} tone="neutral" />
            </g>
          )}
          {okBlock > 0.001 && <OkDot x={P ? 270 : 480} y={P ? 250 : 252} r={12} o={clamp(okBlock)} />}
          <SegHull P={P} G={G} o={hull} p={hull} glow={bumpK(A, 'bcast', 0.9)} />
          {segTag > 0.001 && <Tag x={P ? 270 : 500} y={P ? 540 : 494} text="one layer 2 segment?" s={19} w={700} o={clamp(segTag)} P={P} />}
          {clusters > 0.001 && [1, 2].map(r => {
            const [x, y] = slotC(P, G, r, 1)
            return (
              <g key={r} opacity={clusters}>
                <line x1={x} y1={y - 8} x2={x} y2={rackHull(G, 0)[1]} stroke={PRI} strokeWidth="2" strokeDasharray="4 4" />
                <circle cx={x} cy={y} r={P ? 6 : 7} fill={PRI} />
              </g>
            )
          })}
          {bcast > 0.001 && bcast < 0.999 && (() => {
            const a = slotC(P, G, 1, 1), b = slotC(P, G, 2, 1)
            // one cluster server broadcasts to the other: rings grow out of rack 2's dot until they reach rack 3's
            const reach = b[0] - a[0]
            return <g><circle cx={a[0]} cy={a[1]} r={P ? 9 : 10} fill={WARN} opacity={1 - bcast} />{[0, 0.35].map(d => { const q = clamp(bcast * 1.5 - d); return q > 0.001 && q < 0.999 && <circle key={d} cx={a[0]} cy={a[1]} r={mix(10, reach, q)} fill="none" stroke={WARN} strokeWidth="3" opacity={1 - q} /> })}</g>
          })()}
          {app > 0.001 && (() => {
            const [x, y] = slotC(P, G, 1, 0)
            return <g opacity={clamp(app)}><rect x={x - 16} y={y - 12} width="32" height="24" rx="4" fill="var(--surface)" /><g transform={`translate(${x} ${y}) scale(${P ? 0.5 : 0.6})`}><Glyph kind="folder" c={PRI} /></g></g>
          })()}
          {trail && <PathD pts={trail} o={0.7 * trailO} c={SEC} w={2.4} />}
          {arrow > 0.001 && <PathD pts={quadPts([end[0] - 10, end[1] - (P ? 30 : 34)], [(start[0] + end[0]) / 2, P ? 220 : 230], [start[0] + 10, start[1] - (P ? 22 : 26)], arrow)} c={PRI} w={2.6} head />}
          {pk > 0.001 && pk < 0.999 && <Pkt x={pktAt[0]} y={pktAt[1]} t="" w={30} />}
          {fault > 0.001 && <XBadge x={start[0]} y={start[1]} s={P ? 0.6 : 0.7} o={fault} />}
          {fault > 0.001 && <rect x={cs.x} y={cs.y} width={cs.w} height={cs.h} rx="3" fill="none" stroke={FAULT} strokeWidth="2" strokeDasharray="4 3" opacity={fault} />}
          {vmO > 0.001 && (
            <g>
              <VmChip P={P} x={vmAt[0]} y={vmAt[1] - lift} name="VM-B" o={vmO} hi={bumpK(A, 'vmb', 1.0)} ring={ring} />
              {tagO > 0.001 && <Tag x={tagX} y={P ? 492 : vmAt[1] + vmSize.h / 2 + 19} text={tagText} s={19} w={700} o={tagO * clamp(mv * 3 - 2 + (mv > 0.999 ? 1 : 0))} warn={tagWarn} P={P} />}
            </g>
          )}
        </g>
      )}
      {/* the counting stage (b5–b6) */}
      {vlanTag > 0.001 && <Tag x={P ? 270 : 480} y={P ? 160 : 150} text="VLAN ID" s={fs} o={clamp(vlanTag)} P={P} />}
      {cellsO > 0.001 && Array.from({ length: 12 }, (_, i) => {
        const f = clamp(cells * 12 - i)
        return <rect key={i} x={cellX0 + i * cellW + 1} y={cellY} width={cellW - 2} height={cellH} rx="3" fill={f > 0.5 ? tint('var(--accent-blue)', 40) : 'none'} stroke="var(--accent-blue)" strokeWidth="1.5" opacity={cellsO * (f > 0.5 ? 1 : 0.35)} />
      })}
      {cellsO > 0.001 && <Txt x={cellX0 + 12 * cellW + 12} y={cellY + 19} s={19} w={700} anchor="start" fill={SEC} o={clamp(cells * 2 - 1)}>12 bits</Txt>}
      {l1a > 0.001 && <Txt x={lx} y={ly[0]} s={lfs} w={800} anchor="start" o={l1a} P={P}>{l1b > 0.001 ? '2¹² = 4,096' : '2¹²'}</Txt>}
      {l2 > 0.001 && <Txt x={lx} y={ly[1]} s={lfs} w={800} anchor="start">{typ('− 2 (IDs 0 and 4095)', l2)}</Txt>}
      {l3 > 0.001 && <Txt x={lx} y={ly[2]} s={lfs} w={900} anchor="start" fill={WARN} o={clamp(l3)}>= 4,094 VLANs</Txt>}
      {company > 0.001 && (
        <g opacity={company}>
          <rect x={comp[0]} y={comp[1]} width={comp[2]} height={comp[3]} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
          <Txt x={comp[0] + 16} y={comp[1] + 30} s={fs} w={800} anchor="start">One company</Txt>
          {['10', '20', '30'].map((v, i) => <Tag key={v} x={comp[0] + 16 + i * (P ? 58 : 66)} y={comp[1] + 66} anchor="start" text={`V${v}`} s={19} w={700} P={P} />)}
          <OkDot x={comp[0] + comp[2] - 24} y={comp[1] + 66} r={12} />
        </g>
      )}
      {grid > 0.001 && (
        <g opacity={grid}>
          {gridG.rows.flatMap((ry, r) => Array.from({ length: gridG.cols }, (_, c) => {
            const gx = gridG.x0 + c * gridG.pitch
            return (
              <g key={`${r}-${c}`}>
                <rect x={gx} y={ry} width={gridG.w} height={gridG.h} rx="3" fill="none" stroke={SEC} strokeWidth="1.5" />
                {dots > 0.001 && [0.25, 0.5, 0.75].map(f => <circle key={f} cx={gx + gridG.w * f} cy={ry + gridG.h / 2} r={P ? 1.6 : 2} fill={PRI} opacity={dots} />)}
              </g>
            )
          }))}
          <rect x={barX[0]} y={barY} width={barX[1] - barX[0]} height="12" rx="6" fill="none" stroke={SEC} strokeWidth="1.6" />
          {fill > 0.001 && <rect x={barX[0]} y={barY} width={(barX[1] - barX[0]) * fill} height="12" rx="6" fill={tint('var(--accent-blue)', 45)} />}
          {fill > 0.85 && <path d={`M ${barX[1] - 4} ${barY - 3} L ${barX[1] + 10 + 14 * clamp((fill - 0.85) / 0.15)} ${barY + 2} L ${barX[1] + 4} ${barY + 6} L ${barX[1] + 16 + 12 * clamp((fill - 0.85) / 0.15)} ${barY + 12} L ${barX[1] - 4} ${barY + 15} Z`} fill={WARN} stroke={WARN} strokeWidth="1.5" opacity={clamp((fill - 0.85) / 0.15)} />}
          <Txt x={barX[1]} y={barY + 34} s={19} w={800} anchor="end" fill={fill >= 0.999 ? WARN : SEC} o={A.p('fast6', 0.3)}>4,094 VLANs</Txt>
        </g>
      )}
      <DockChip P={P} text={RIV_DOCK} o={dockO * (1 - (P ? cb : 0)) * (1 - sw)} />
      <DockChip P={P} text={WB_DOCK_18B[0][0]} o={sw} />
      {P
        ? <DockChip P={P} text="1.7: an IP works only in its subnet" o={cb} />
        : <DockChip P={P} text="1.7: an address works only on its own subnet" x={920} anchor="end" o={A.p('seven3', 0.4) * (1 - A.p('second5', 0.4))} />}
    </g>
  )
}
// own rack labels (so one can change: rack 2's "vswitch in a hypervisor", phones' VTEP lane)
function RackLabels({ P, G, o = 1, hide = [], text = {}, textO = {} }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {G.racks.map((rk, i) => {
        if (hide.includes(i)) return null
        const x = (rk[0] + rk[2]) / 2
        const alt = text[i], ak = clamp(dflt(textO[i], 0))
        return (
          <g key={i}>
            {ak < 0.999 && <Lt x={x} y={G.rackLabelY} s={19} w={600} fill={SEC} o={1 - ak}>{G.rackLabel(i)}</Lt>}
            {alt && ak > 0.001 && <Lt x={x} y={G.rackLabelY} s={19} w={600} fill={SEC} o={ak}>{alt}</Lt>}
          </g>
        )
      })}
    </g>
  )
}
// the overlay plane above the spines and where the hull lands on it
function planeGeo(P, G) {
  const pl = P ? { pts: [[70, 72], [490, 72], [470, 100], [50, 100]], bridgeY: 86 } : { pts: [[200, 72], [800, 72], [776, 98], [176, 98]], bridgeY: 85 }
  const yy = P ? [77, 95] : [77, 93]
  pl.boxes = [0, 3].map(r => { const rk = G.racks[r]; return [rk[0] + 4, yy[0], rk[2] - 4, yy[1]] })
  return pl
}
// VTEP pill + address positions per layout (leaf 1 and leaf 4)
function vtepGeo(P, G) {
  if (P) {
    const x1 = (G.racks[0][0] + G.racks[0][2]) / 2, x4 = (G.racks[3][0] + G.racks[3][2]) / 2
    return { pill: [[x1, 454, 'middle'], [x4, 454, 'middle']], addr: [[x1, 492, 'middle'], [506, 492, 'end']] }
  }
  return { pill: [[184, 292, 'end'], [814, 292, 'start']], addr: [[40, 324, 'start'], [920, 324, 'end']] }
}
function VtepTags({ P, G, o = [1, 1], hi = [0, 0], addrP = [0, 0], name = ['VTEP', 'VTEP'] }) {
  const V = vtepGeo(P, G)
  const addrs = ['10.255.0.1', '10.255.0.4']
  return (
    <g>
      {[0, 1].map(i => dflt(o[i]) > 0.001 && (
        <g key={i} opacity={o[i]}>
          <Tag x={P && i === 1 ? Math.min(V.pill[i][0], 506 - tagW(name[i], 19) / 2) : V.pill[i][0]} y={V.pill[i][1]} anchor={V.pill[i][2]} text={name[i]} s={19} glow={hi[i]} P={P} c={PRI} />
          {addrP[i] > 0.001 && <Lt x={V.addr[i][0]} y={V.addr[i][1]} s={19} w={700} anchor={V.addr[i][2]}>{typ(addrs[i], addrP[i])}</Lt>}
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// vxlan-wrap
// ====================================================================================================================
function VxlanWrap({ A, P }) {
  const G = fabricGeo(P, 2, 4)
  const t = A.t
  const fs = P ? 19 : 20
  // fabric level: 60% → full on «routed», 15% on «cross» (in place), full again on «routers»
  const fab = mix(mix(mix(0.6, 1, A.p('routed0', 0.5)), 0.15, A.p('cross2', 0.5)), 1, A.p('routers3', 0.5))
  // the L3 badges have made their point by the time the VTEPs are named (and the pills sit where they were)
  // the L3 badges have made their point by «top» (the overlay plane floats up over the spines' badge row)
  const badgeK = 1 - A.p('top0', 0.5)
  const badgePulse = bumpK(A, 'exactly0', 1.0)
  const unchanged = A.p('exactly0', 0.35) * (1 - A.p('links1', 0.4))
  // the plane
  const PL = planeGeo(P, G)
  const plane = A.p('top0', 0.8, 0, easeInOut) * (1 - A.p('cross2', 0.5))
  const solid = A.p('virt', 0.4)
  const lift = A.p('top0', 0.9, 0.3, lin) * (1 - A.p('cross2', 0.7, 0, lin))
  const cablesHi = bumpK(A, 'links1', 0.9)
  const cables = {}
  for (let l = 0; l < 4; l++) for (let s = 0; s < 2; s++) cables[`${l}-${s}`] = { hi: cablesHi }
  const underlay = A.p('underlay1', 0.35, 0, backOut)
  const overlay = A.p('overlay1', 0.35, 0, backOut) * (1 - A.p('cross2', 0.4))
  const sdwanK = A.p('sdwan1', 0.35, 0, backOut) * (1 - A.p('cross2', 0.4))
  const sdHeld = held(A, 'sdwan1', 2.5)
  // the wrap
  const wrapO = A.p('wraps2', 0.4) * (1 - A.p('routers3', 0.4))
  const udpP = A.p('udp2', 0.5), ipP = A.p('ip2', 0.5)
  const freshU = A.p('udp2', 0.3) * (1 - A.p('ip2', 0.4)), freshI = A.p('ip2', 0.3) * (1 - A.p('encapsulation2', 0.4))
  const encK = A.p('encapsulation2', 0.4)
  const pktHi = bumpK(A, 'packet2', 0.9)
  const frameHi = bumpK(A, 'entire2', 1.0) + pktHi
  const subO = A.p('header2', 0.35)
  const blocks = [
    { key: 'ip', text: 'IP', kind: 'outer', p: ipP, fresh: freshI, hi: pktHi },
    { key: 'udp', text: 'UDP', kind: 'outer', p: udpP, fresh: freshU, hi: pktHi },
    { key: 'frame', text: 'Ethernet frame', sub: subO > 0.5 ? 'header + data' : undefined, kind: 'payload', w: P ? undefined : 240, hi: frameHi },
  ]
  // keep the frame block where it first appears: lay the outer blocks out to its left from the start
  const Lw = wrapLayout(P, { x: 0, y: 0, blocks, h: 56 })
  const wx = P ? 170 : 360 - (Lw.rects[2].x - Lw.rects[0].x)
  // the crossing chip
  const chipO = A.p('routers3', 0.35) * (1 - A.p('carries3', 0.3, 0.8))
  const lf = G.leaves, sp = G.spines
  const cross = A.p('crosses3', 1.4, 0, easeInOut)
  const [ccx0, ccy] = pointAlong([lf[0], sp[0], lf[3]], cross)
  const peel = A.p('comes3', 0.7)
  const drop = A.p('carries3', 0.7, 0, easeInOut)
  const cs = P ? 19 : 19
  const cws = ['IP', 'UDP', 'frame'].map(q => chipPartW(q, cs))
  const CW = cws[0] + cws[1] + cws[2] + 6
  const offIU = -CW / 2 + (cws[0] + 3 + cws[1]) / 2, offF = -CW / 2 + cws[0] + cws[1] + 6 + cws[2] / 2
  const vmAt = slotC(P, G, 3, 1)
  const Wf = P ? 540 : 960
  const ccx = clamp(ccx0, 30 + CW / 2, Wf - 30 - CW / 2)
  const fAt = [mix(ccx + offF, vmAt[0], drop), mix(ccy, vmAt[1], drop)]
  const ghost = bumpK(A, 'switch3', 0.8)
  const udpTag = A.p('fortyseven3', 0.35, 0, backOut)
  // VTEPs
  const vtepO = A.p('vtep4', 0.4, 0, backOut)
  // «names»: the two leaves that will be named glow first (the beat's first event)
  const leafHi = [bumpK(A, 'names4', 1.2) + bumpK(A, 'vtep4', 1.0) + bumpK(A, 'leaf4', 0.7), 0, 0, bumpK(A, 'names4', 1.2, 0.3) + bumpK(A, 'vtep4', 1.0) + bumpK(A, 'leaf4', 0.7, 0.25)]
  const hyper = A.p('hypervisor4', 0.4)
  const hyperLbl = hyper * (1 - A.p('vni5', 0.4))
  const vmsP = bumpK(A, 'vms4', 0.9)
  const addrP = [tp(A, 'address4', '10.255.0.1'), tp(A, 'address4', '10.255.0.4', 0.4)]
  // VNI
  const vniTag = A.p('vni5', 0.35, 0, backOut)
  const card = A.p('vlan5', 0.4)
  const grow = A.p('twentyfour5', 0.8, 0, easeInOut)
  const l1 = A.p('two5', 0.35), l2 = A.p('sixteen5', 0.35), l3 = A.p('ninetyfour5', 0.35, 0, backOut)
  // dock / top lane
  const pillText = A.on('extensible0') ? 'VXLAN = Virtual Extensible LAN' : 'VXLAN'
  const pillP = A.on('extensible0') ? (5 + 25 * A.p('extensible0', 1.0, 0, lin)) / 30 : 1
  const pillO = P ? held(A, 'vxlan0', 3) : A.p('vxlan0', 0.35)
  const dockO = 1 - (P ? Math.max(pillO, udpTag, sdHeld) : 0)
  const hullGlow = 0
  const cardBox = P ? [24, 120, 516, 316] : [150, 70, 810, 230]
  const n12 = P ? { x0: 114, w: 26, y: 160 } : { x0: 316, w: 27.33, y: 112 }
  const n24 = P ? { x0: 114, w: 26, y: [160, 192] } : { x0: 168, w: 26, y: 112 }
  const cellPos = i => {
    if (P) return [n24.x0 + (i % 12) * 26, n24.y[Math.floor(i / 12)]]
    return i < 12 ? [mix(n12.x0 + i * n12.w, n24.x0 + i * n24.w, grow), n12.y] : [n24.x0 + i * n24.w, n24.y]
  }
  const cellW = P ? 26 : mix(n12.w, n24.w, grow)
  const lblY = P ? 146 : 98
  const lines = P ? [240, 268, 296] : [172, 202, 202]
  return (
    <g>
      <BadgeGlow P={P} G={G} k={badgePulse * badgeK} />
      <g opacity={fab}>
        <Fabric P={P} t={t} reduced={A.reduced} bands={0} rackLabels={0} badge={badgeK} cables={cables} leafHi={leafHi} />
      </g>
      <RackLabels P={P} G={G} o={fab} hide={P && vtepO > 0.5 ? [0, 3] : []} text={{ 1: P ? null : 'vswitch in a hypervisor' }} textO={{ 1: P ? 0 : hyperLbl }} />
      {unchanged > 0.001 && <Tag x={P ? 24 : 40} y={P ? 172 : 170} anchor="start" text="unchanged" s={19} o={unchanged} P={P} />}
      {/* the plane and the hull */}
      {plane > 0.001 && (
        <g opacity={plane}>
          <path d={ptsD(PL.pts) + ' Z'} fill={tint('var(--accent-purple)', 10)} fillOpacity="0.6" stroke="var(--purple-text)" strokeWidth="2.4" strokeDasharray={solid > 0.5 ? undefined : '9 7'} transform={`translate(0 ${(1 - plane) * 30})`} />
        </g>
      )}
      <SegHull P={P} G={G} o={mix(0.8, 1, plane)} p={1} glow={hullGlow} lift={lift} plane={PL} />
      {/* desktop: the left column beside the plane; phone: the top lane's free left end (nothing sits on the plane) */}
      {overlay > 0.001 && <Tag x={P ? 24 : 40} y={P ? 46 : 85} anchor="start" text="overlay" s={19} o={overlay} P={P} c="var(--purple-text)" />}
      {sdwanK > 0.001 && <Tag x={P ? 506 : 40} y={P ? 46 : 140} anchor={P ? 'end' : 'start'} text="SD-WAN: an overlay too" s={19} o={P ? sdHeld : sdwanK} P={P} />}
      {underlay > 0.001 && <Tag x={P ? 270 : 40} y={P ? 470 : 214} anchor={P ? 'middle' : 'start'} text="underlay" s={19} o={underlay * (P ? 1 - A.p('vtep4', 0.3) : 1)} P={P} />}
      {/* the wrap */}
      {wrapO > 0.001 && (
        <g opacity={wrapO}>
          {P
            ? <WrapBar P={P} x={170} y={220 - 112} vertical bw={200} h={56} blocks={blocks} bracket={{ text: 'layer 2 encapsulation', o: encK }} />
            : <WrapBar P={P} x={wx} y={150} h={56} blocks={blocks} bracket={{ text: 'layer 2 encapsulation', o: encK }} />}
        </g>
      )}
      {/* the hypervisor's virtual switch in rack 2 */}
      {hyper > 0.001 && (() => {
        const [x, y] = slotC(P, G, 1, 1)
        const b = slotBox(P, G, 1, 1)
        return (
          <g opacity={hyper}>
            <rect x={b.x - 2} y={b.y - 3} width={b.w + 4} height={b.h + 6} rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="1.8" />
            <g transform={`translate(${x - (P ? 9 : 14)} ${y}) scale(${(P ? 0.36 : 0.44) * (1 + 0.25 * vmsP)})`}><Glyph kind="vm" c={PRI} /></g>
            <g transform={`translate(${x + (P ? 10 : 15)} ${y}) scale(${P ? 0.16 : 0.2})`}><rect x="-54" y="-20" width="108" height="40" rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="6" /></g>
          </g>
        )
      })()}
      {/* VM-B, already moved */}
      <VmChip P={P} x={vmAt[0]} y={vmAt[1]} name="VM-B" hi={bumpK(A, 'carries3', 0.9, 0.6)} />
      <Tag x={Math.min(vmAt[0], (P ? 540 : 960) - 34 - tagW('IP kept', 19) / 2)} y={vmAt[1] + vmChipSize(P, 'VM-B').h / 2 + 19} text="IP kept" s={19} w={700} P={P} />
      {ghost > 0.001 && (() => {
        const sz = vmChipSize(P, 'VM-B')
        return <rect x={vmAt[0] - sz.w / 2 - 12} y={vmAt[1] - sz.h / 2 - 12} width={sz.w + 24} height={sz.h + 24} rx="12" fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="7 5" opacity={ghost} />
      })()}
      {chipO > 0.001 && (
        <g opacity={chipO}>
          <PartsChip x={ccx + offIU} y={ccy - 34 * peel} parts={['IP', 'UDP']} s={cs} h={30} o={1 - peel} />
          <PartsChip x={fAt[0]} y={fAt[1]} parts={['frame']} s={cs} h={30} o={1 - A.p('carries3', 0.3, 0.55)} />
        </g>
      )}
      <VtepTags P={P} G={G} o={[vtepO, vtepO]} hi={[bumpK(A, 'leaf4', 0.7), bumpK(A, 'leaf4', 0.7, 0.25)]} addrP={addrP} />
      {vniTag > 0.001 && <Tag x={P ? 270 : 500} y={P ? 520 : 494} text="VNI" s={19} o={clamp(vniTag)} P={P} c={PRI} />}
      {/* the VNI card */}
      {card > 0.001 && (
        <g opacity={card}>
          <rect x={cardBox[0]} y={cardBox[1]} width={cardBox[2] - cardBox[0]} height={cardBox[3] - cardBox[1]} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
          <Txt x={P ? 270 : 480} y={lblY} s={fs} w={800} o={1 - clamp(grow * 2)}>VLAN ID: 12 bits</Txt>
          <Txt x={P ? 270 : 480} y={lblY} s={fs} w={800} o={clamp(grow * 2 - 1)}>VNI: 24 bits</Txt>
          {Array.from({ length: 24 }, (_, i) => {
            const [x, y] = cellPos(i)
            const co = i < 12 ? 1 : (P ? A.p('twentyfour5', 0.25, (i - 12) * 0.04) : clamp(grow * 2 - 1))
            if (co <= 0.001) return null
            return <rect key={i} x={x + 1} y={y} width={cellW - 2} height={26} rx="3" fill={i < 12 ? tint('var(--accent-blue)', 40) : tint('var(--accent-purple)', 40)} stroke={i < 12 ? 'var(--accent-blue)' : 'var(--purple-text)'} strokeWidth="1.5" opacity={co} />
          })}
          {l1 > 0.001 && <Txt x={P ? 270 : 480} y={lines[0]} s={22} w={800} o={l1}>2²⁴ = 16,777,216</Txt>}
          {l2 > 0.001 && <Txt x={P ? 270 : 470} y={lines[1]} s={fs} w={800} anchor={P ? 'middle' : 'end'} o={l2}>≈ 16 million segments</Txt>}
          {l3 > 0.001 && <Txt x={P ? 270 : 492} y={lines[2]} s={fs} w={800} anchor={P ? 'middle' : 'start'} fill={WARN} o={clamp(l3)}>vs 4,094</Txt>}
        </g>
      )}
      {/* top lane */}
      <DockChip P={P} text={RIV_DOCK} o={dockO} />
      {pillO > 0.001 && <Tag x={P ? 506 : 920} y={P ? 46 : 47} anchor="end" text={pillText} p={pillP} s={fs} o={pillO} P={P} c={PRI} />}
      {udpTag > 0.001 && <Tag x={P ? 270 : 920} y={P ? 46 : 96} anchor={P ? 'middle' : 'end'} text="UDP 4789" mono s={22} o={clamp(udpTag)} P={P} />}
    </g>
  )
}
// ====================================================================================================================
// vxlan-walk
// ====================================================================================================================
const WALK_STEPS = [
  ['follow0', 'Follow one frame', 'Follow one frame'],
  ['one1', 'Step 1 of 5 · Leaf1 looks it up', '1/5 · look it up'],
  ['two2', 'Step 2 of 5 · wrap it', '2/5 · wrap it'],
  ['guess3', 'Your guess', 'Your guess'],
  // the guess is answered on «VTEPs'»: step 3 (routing) is what the spine just did
  ['vteps', 'Step 3 of 5 · route it', '3/5 · route it'],
  ['four6', 'Step 4 of 5 · unwrap it', '4/5 · unwrap it'],
  ['five7', 'Step 5 of 5 · delivered', '5/5 · delivered'],
]
function StepLane({ A, P }) {
  let cur = -1
  WALK_STEPS.forEach(([k], i) => { if (A.on(k)) cur = i })
  if (cur < 0) return null
  const [k, d, ph] = WALK_STEPS[cur]
  const k2 = A.p(k, 0.35)
  const prev = cur > 0 ? WALK_STEPS[cur - 1] : null
  return (
    <g>
      {prev && k2 < 0.999 && <Txt x={P ? 506 : 480} y={P ? 53 : 48} s={P ? 21 : 22} w={800} anchor={P ? 'end' : 'middle'} o={1 - k2}>{P ? prev[2] : prev[1]}</Txt>}
      <Txt x={P ? 506 : 480} y={P ? 53 : 48} s={P ? 21 : 22} w={800} anchor={P ? 'end' : 'middle'} o={k2}>{P ? ph : d}</Txt>
    </g>
  )
}
// The wrapped packet while it travels (b3–b6): all five pieces stay on it (the spine reads only the outside, so the inside
// is dimmed, never deleted). Desktop one row; phones two rows (Eth / IP / UDP over VNI / frame) so nothing drops below 19.
const PKT_PARTS = ['Eth', 'IP', 'UDP', 'VNI', 'frame']
function pktLayout(P, x, y) {
  const s = 19, h = 30
  const ws = PKT_PARTS.map(t => chipPartW(t, s))
  const rowsIdx = P ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]]
  const rowW = rowsIdx.map(r => r.reduce((a, i) => a + ws[i], 0) + (r.length - 1) * 3)
  const maxW = Math.max(...rowW)
  const W = P ? 540 : 960
  const cx = clamp(x, 30 + maxW / 2, W - 30 - maxW / 2)
  const rects = []
  rowsIdx.forEach((r, ri) => {
    let at = cx - rowW[ri] / 2
    const cy = P ? y + (ri ? 16 : -16) : y
    r.forEach(i => { rects[i] = { x: at, y: cy - h / 2, w: ws[i], h, cx: at + ws[i] / 2, cy }; at += ws[i] + 3 })
  })
  return { rects, cx, maxW, bottom: Math.max(...rects.map(q => q.y + q.h)), s }
}
function WrappedPkt({ P, x, y, o = 1, partO = [], ring = [], dy = [], drop }) {
  if (o <= 0.001) return null
  const L = pktLayout(P, x, y)
  return (
    <g opacity={o} data-obj="wrapped packet">
      {PKT_PARTS.map((t, i) => {
        const r = L.rects[i]
        const po = dflt(partO[i])
        if (po <= 0.001) return null
        let ox = 0, oy = dflt(dy[i], 0)
        if (i === 4 && drop) { ox = drop.x - r.cx; oy = drop.y - r.cy }
        return (
          <g key={t} opacity={po} transform={ox || oy ? `translate(${ox.toFixed(1)} ${oy.toFixed(1)})` : undefined}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" />
            <Txt x={r.cx} y={r.cy + 7} s={L.s} w={800}>{t}</Txt>
            {(ring[i] || 0) > 0.001 && <rect x={r.x - 5} y={r.y - 5} width={r.w + 10} height={r.h + 10} rx="10" fill="none" stroke={PRI} strokeWidth="3" opacity={clamp(ring[i])} />}
          </g>
        )
      })}
    </g>
  )
}
function VxlanWalk({ A, P }) {
  const G = fabricGeo(P, 2, 4)
  const t = A.t
  const fs = P ? 19 : 20
  const W = P ? 540 : 960
  const lf = G.leaves, sp = G.spines
  const aAt = slotC(P, G, 0, 1), bAt0 = slotC(P, G, 3, 1)
  // VM-B with its two-line chip stays inside the phone frame
  const bAt = P ? [Math.min(bAt0[0], 512 - vmChipSize(P, 'VM-B', 'VNI 5010').w / 2), bAt0[1]] : bAt0
  // VMs
  const vmaO = A.p('vma', 0.4, 0, backOut)
  const subO = A.p('fifty0', 0.4)
  const dimK = 1 - 0.5 * bumpK(A, 'inside4', 1.4)
  const kept = A.on('moved7') ? 'IP kept ✓' : 'IP kept'
  const keptP = A.on('moved7') ? tp(A, 'moved7', 'IP kept ✓') : 1
  const bSize = vmChipSize(P, 'VM-B', subO > 0.001 ? 'VNI 5010' : null)
  // leaf names
  const nm1 = A.p('leaf10', 0.35), nm4 = A.p('leaf40', 0.35)
  const leafHi = [bumpK(A, 'leaf10', 0.8) + bumpK(A, 'port1', 0.7), 0, 0, bumpK(A, 'leaf40', 0.8) + bumpK(A, 'itself6', 1.0)]
  // the frame "to VM-B's MAC" beside VM-A, then into Leaf 1
  const frO = A.p('frame', 0.35, 0, backOut) * (1 - A.p('leaf11', 0.4, 0.4))
  const frIn = A.p('leaf11', 0.6, 0, easeInOut)
  const frHome = P ? [140, 522] : [230, 470]
  const frAt = [mix(frHome[0], lf[0][0], frIn), mix(frHome[1], lf[0][1], frIn)]
  const portPulse = bumpK(A, 'port1', 0.8)
  // lookup card
  const card = A.p('looks1', 0.4, 0, backOut) * (1 - A.p('two2', 0.4))
  const l2 = tp(A, 'finds1', '→ VTEP 10.255.0.4')
  const found = A.p('found', 0.35, 0, backOut)
  const later = A.p('learned1', 0.35, 0, backOut) * (1 - A.p('two2', 0.4))
  const CB = P ? [120, 178, 300, 64] : [90, 168, 280, 64]
  // the wrapper (b2) and its peel (b6)
  const fresh = (k, nk) => A.p(k, 0.3) * (1 - A.p(nk, 0.4))
  const ipText = A.on('ip4') ? 'IP .0.1 → .0.4' : 'IP .0.1 →'
  const ipW = textW('IP .0.1 → .0.4', P ? 19 : 19) + 24
  const peelK = (k, d) => A.p(k, 0.5, d)
  const mkBlocks = mode => [
    { key: 'eth', text: 'Eth', kind: 'outer', p: mode === 'wrap' ? A.p('ethernet2', 0.5) : 1, fresh: mode === 'wrap' ? A.p('ethernet2', 0.3) * (1 - A.p('guess3', 0.3)) : 0, peel: mode === 'peel' ? peelK('strips6', 0) : 0 },
    { key: 'ip', text: mode === 'wrap' ? ipText : 'IP .0.1 → .0.4', w: ipW, kind: 'outer', p: mode === 'wrap' ? A.p('outer2', 0.5) : 1, fresh: mode === 'wrap' ? fresh('outer2', 'ethernet2') : 0, peel: mode === 'peel' ? peelK('strips6', 0.4) : 0 },
    { key: 'udp', text: 'UDP 4789', kind: 'outer', p: mode === 'wrap' ? A.p('udp2', 0.5) : 1, fresh: mode === 'wrap' ? fresh('udp2', 'outer2') : 0, peel: mode === 'peel' ? peelK('strips6', 0.8) : 0 },
    { key: 'vni', text: 'VNI 5010', kind: 'outer', p: mode === 'wrap' ? A.p('vxlan2', 0.5) : 1, fresh: mode === 'wrap' ? fresh('vxlan2', 'udp2') : 0, hi: mode === 'peel' ? bumpK(A, 'reads6', 0.9) : 0, peel: mode === 'peel' ? peelK('reads6', 0.8) : 0 },
    { key: 'frame', text: 'frame', kind: 'payload', o: mode === 'peel' ? 1 - A.p('delivers6', 0.2) : 1 },
  ]
  const wrapO = A.p('two2', 0.4) * (1 - A.p('crosses3', 0.4))
  const blocksW = mkBlocks('wrap')
  const vStack = { x: 150, y: 500, bw: 240, h: 30 }
  // the wrapped packet: Leaf 1 → Spine 1 on «crosses» (b3), waits there through the answer, → Leaf 4 on «Step three» (b5)
  const toSpine = A.p('crosses3', 0.9, 0, easeInOut)
  const toLeaf4 = A.p('step5', 1.0, 0, easeInOut)
  const pktO = A.p('crosses3', 0.3) * (1 - A.p('five7', 0.3))
  // it lands just above Leaf 4 (clear of its VTEP pill, address and name)
  const at4 = P ? [lf[3][0], 250] : [700, 220]
  const pAt = [mix(mix(lf[0][0], sp[0][0], toSpine), at4[0], toLeaf4), mix(mix(lf[0][1], sp[0][1], toSpine), at4[1], toLeaf4)]
  // the spine reads only the outside: the inside dims (Eth 60%, UDP / VNI / frame 35%) until Leaf 4 receives it
  const dimIn = A.p('crosses3', 0.6, 0.9) * (1 - A.p('four6', 0.5))
  const flyOff = i => A.p('strips6', 0.5, i * 0.25)
  const vniOff = A.p('reads6', 0.5, 0.8)
  const pktPartO = [mix(1, 0.6, dimIn) * (1 - flyOff(0)), 1 - flyOff(1), mix(1, 0.35, dimIn) * (1 - flyOff(2)), mix(1, 0.35, dimIn) * (1 - vniOff), mix(1, 0.35, dimIn) * (1 - A.p('delivers6', 0.3, 0.75))]
  const pktDy = [-40 * flyOff(0), -40 * flyOff(1), -40 * flyOff(2), -40 * vniOff, 0]
  const pktRing = [0, bumpK(A, 'outside3', 1.2) + bumpK(A, 'vteps', 1.2), 0, bumpK(A, 'reads6', 0.8), 0]
  const deliver = A.p('delivers6', 0.8, 0, easeInOut)
  const PL = pktLayout(P, pAt[0], pAt[1])
  const fr0 = PL.rects[4]
  const pktDrop = deliver > 0.001 ? { x: mix(fr0.cx, bAt[0], deliver), y: mix(fr0.cy, bAt[1] - bSize.h / 2 - 20, deliver) } : null
  const notRead = A.p('never4', 0.35, 0, backOut) * (1 - A.p('step5', 0.3))
  const nrX = P ? (PL.rects[3].x + PL.rects[4].x + PL.rects[4].w) / 2 : (PL.rects[2].x + PL.rects[4].x + PL.rects[4].w) / 2
  const q = A.p('addresses3', 0.35, 0, backOut) * (1 - A.p('vteps', 0.3))
  const ans = A.p('vteps', 0.4) * (1 - A.p('spines5', 0.4))
  const ans2 = A.p('four4', 0.4)
  const okA = A.p('four4', 0.35, 0.3, backOut) * (1 - A.p('spines5', 0.4))
  const router = A.p('router4', 0.4, 0, backOut) * (1 - A.p('spines5', 0.4))
  // b5 flows + lab strip
  const flows = A.p('spines5', 0.4) * (1 - A.p('four6', 0.4))
  const lab = A.p('nineteen5', 0.4, 0, backOut) * (1 - A.p('four6', 0.4))
  const spineHi = [0, bumpK(A, 'both5', 1.0)]
  // b7
  const from = A.p('plugged7', 0.35, 0, backOut)
  const ghost = A.p('switch7', 0.35) * (1 - A.p('switch7', 0.4, 2.5))
  const hullGlow = bumpK(A, 'wrapper7', 0.8) + A.p('job7', 0.5) * 0.7
  const segPulse = bumpK(A, 'seg7', 1.0)
  const pk = A.p('answers7', 1.0, 0, easeInOut)
  const pkAt = pointAlong([sp[0], lf[3], [bAt[0], bAt[1] - 40]], pk)
  const okB = A.p('answers7', 0.35, 1.0, backOut)
  const labelsO = 1
  const V = vtepGeo(P, G)
  const ansText = A.on('four4') ? '10.255.0.1 → 10.255.0.4' : '10.255.0.1'
  return (
    <g>
      <Fabric P={P} t={t} reduced={A.reduced} bands={0} rackLabels={0} leafHi={leafHi} spineHi={spineHi} rackHi={[segPulse, 0, 0, segPulse]}
        flows={flows > 0.001 ? [{ via: 0, from: 0, to: 3, o: flows, phase: 0 }, { via: 1, from: 0, to: 3, o: flows, phase: 0.5 }] : []} />
      <RackLabels P={P} G={G} o={labelsO} hide={P ? [0, 1, 2, 3] : frO > 0.001 ? [0] : []} />
      <SegHull P={P} G={G} o={0.8} p={1} glow={hullGlow} />
      {/* leaf names (desktop above the leaves; phone in the VTEP pills) */}
      {!P && nm1 > 0.001 && <Lt x={lf[0][0]} y={262} s={19} w={800} o={nm1}>Leaf1</Lt>}
      {!P && nm4 > 0.001 && <Lt x={lf[3][0]} y={262} s={19} w={800} o={nm4}>Leaf4</Lt>}
      <VtepTags P={P} G={G} hi={[0, bumpK(A, 'vtep1', 1.0) + bumpK(A, 'found', 0.8) + bumpK(A, 'itself6', 1.0)]} addrP={[1, 1]}
        name={P ? [A.on('leaf10') ? 'Leaf1 · VTEP' : 'VTEP', A.on('leaf40') ? 'Leaf4 · VTEP' : 'VTEP'] : ['VTEP', 'VTEP']} />
      {/* VM-A's port */}
      {portPulse > 0.001 && <line x1={aAt[0]} y1={aAt[1] - 16} x2={lf[0][0]} y2={lf[0][1] + 12} stroke={WARN} strokeWidth={3} opacity={portPulse} />}
      <VmChip P={P} x={aAt[0]} y={aAt[1]} name="VM-A" sub="VNI 5010" subO={subO} o={vmaO * dimK} hi={bumpK(A, 'vma', 1.0)} />
      <VmChip P={P} x={bAt[0]} y={bAt[1]} name="VM-B" sub="VNI 5010" subO={subO} o={dimK} hi={bumpK(A, 'vmb', 1.0) + bumpK(A, 'normal7', 1.0) + bumpK(A, 'delivers6', 0.9, 0.7)} />
      <Tag x={Math.min(bAt[0], W - 34 - tagW(kept, 19) / 2)} y={bAt[1] + bSize.h / 2 + 19} text={kept} p={keptP} s={19} w={700} glow={bumpK(A, 'moved0', 1.0)} P={P} />
      {okB > 0.001 && <OkDot x={bAt[0] + bSize.w / 2 + 2} y={bAt[1] - bSize.h / 2 - 2} r={11} o={clamp(okB)} />}
      {from > 0.001 && <Tag x={P ? 506 : 770} y={P ? 526 : 496} anchor={P ? 'end' : 'middle'} text="from VM-A ✓" s={19} w={700} o={clamp(from)} P={P} />}
      {/* the frame to VM-B's MAC */}
      {frO > 0.001 && (
        P
          ? <WrapBar P={P} x={frAt[0] - 65} y={frAt[1] - 16} h={32} blocks={[{ text: 'to VM-B’s MAC', kind: 'payload', w: 130 }]} bracket={false} o={frO} />
          : <WrapBar P={P} x={frAt[0] - 78} y={frAt[1] - 17} h={34} blocks={[{ text: 'to VM-B’s MAC', kind: 'payload', w: 150 }]} bracket={false} o={frO} />
      )}
      {/* lookup card */}
      {card > 0.001 && (
        <g opacity={card}>
          <rect x={CB[0]} y={CB[1]} width={CB[2]} height={CB[3]} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          <Txt x={CB[0] + 16} y={CB[1] + 26} s={19} w={800} anchor="start">VNI 5010 · VM-B’s MAC</Txt>
          <Txt x={CB[0] + 16} y={CB[1] + 52} s={19} w={800} anchor="start">{typ('→ VTEP 10.255.0.4', l2)}</Txt>
          {found > 0.001 && <OkDot x={CB[0] + CB[2] - 4} y={CB[1] + 4} r={12} o={clamp(found)} />}
        </g>
      )}
      {later > 0.001 && <Tag x={P ? 270 : 384} y={P ? 268 : 222} anchor={P ? 'middle' : 'start'} text="how it knew: later" s={19} w={700} dash o={clamp(later)} P={P} />}
      {/* the wrapper being built */}
      {wrapO > 0.001 && (
        <g opacity={wrapO}>
          {P
            ? <WrapBar P={P} x={vStack.x} y={vStack.y} vertical bw={vStack.bw} h={vStack.h} blocks={blocksW} bracket={false} />
            : <WrapBar P={P} x={120} y={168} h={46} blocks={blocksW} bracket={false} />}
        </g>
      )}
      {/* the chip at the spine */}
      <WrappedPkt P={P} x={pAt[0]} y={pAt[1]} o={pktO} partO={pktPartO} ring={pktRing} dy={pktDy} drop={pktDrop} />
      {notRead > 0.001 && <Tag x={nrX} y={PL.bottom + 20} text="not read" s={19} w={700} dash o={clamp(notRead)} P={P} />}
      {q > 0.001 && <Qmark x={sp[0][0]} y={P ? 84 : 76} s={0.6 * clamp(q)} />}
      {ans > 0.001 && (P
        ? <g opacity={ans}>
            <Txt x={sp[0][0]} y={62} s={19} w={800} mono>10.255.0.1 →</Txt>
            <Txt x={sp[0][0]} y={84} s={19} w={800} mono o={ans2}>10.255.0.4</Txt>
            {okA > 0.001 && <OkDot x={sp[0][0] + 78} y={78} r={11} o={clamp(okA)} />}
            <Burst x={sp[0][0] + 78} y={78} s={A.since('praise')} r={14} reduced={A.reduced} />
          </g>
        : <g opacity={ans}>
            <Txt x={500} y={78} s={20} w={800} mono>{ansText}</Txt>
            {okA > 0.001 && <OkDot x={500 + mw(ansText, 20) / 2 + 20} y={71} r={12} o={clamp(okA)} />}
            <Burst x={500 + mw(ansText, 20) / 2 + 20} y={71} s={A.since('praise')} r={16} reduced={A.reduced} />
          </g>)}
      {router > 0.001 && (() => {
        const R = P ? [96, 232, 444, 276] : [40, 150, 340, 194]
        return (
          <g opacity={clamp(router)}>
            <rect x={R[0]} y={R[1]} width={R[2] - R[0]} height={R[3] - R[1]} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
            <g transform={`translate(${R[0] + 24} ${(R[1] + R[3]) / 2}) scale(0.75)`}><Glyph kind="router" c={PRI} /></g>
            <Txt x={R[0] + 46} y={(R[1] + R[3]) / 2 + 7} s={19} w={700} anchor="start">reads the outside first</Txt>
          </g>
        )
      })()}
      {lab > 0.001 && <LabStrip P={P} x={P ? 24 : 300} y={P ? 576 : 480} w={P ? 492 : 360} h={P ? 50 : 36} lab={19} text="two equal paths" o={lab} p={tp(A, 'nineteen5', 'Lab 19 · two equal paths', -0.4)} />}
      {/* "as if plugged into the same switch": both VMs on one ghost switch, in the band under the racks */}
      {ghost > 0.001 && (() => {
        const [gx, gy] = P ? [270, 600] : [340, 494]
        const d = P ? 120 : 92
        return (
          <g opacity={ghost}>
            <line x1={gx - d} y1={gy} x2={gx + d} y2={gy} stroke={SEC} strokeWidth="2.4" />
            <Dev type="switch" x={gx} y={gy} s={P ? 0.7 : 0.8} ghost={1} />
            {[-1, 1].map(k => <g key={k} transform={`translate(${gx + k * d} ${gy}) scale(0.9)`}><rect x="-20" y="-15" width="40" height="30" rx="5" fill="var(--surface)" /><Glyph kind="vm" c={PRI} /></g>)}
            <Txt x={P ? gx : gx + d + 34} y={P ? gy + 42 : gy + 7} s={19} w={800} anchor={P ? 'middle' : 'start'}>as if one switch</Txt>
          </g>
        )
      })()}
      {pk > 0.001 && pk < 0.999 && <Pkt x={pkAt[0]} y={pkAt[1]} t="to VM-B" />}
      <StepLane A={A} P={P} />
    </g>
  )
}
// ====================================================================================================================
// headers (`headers-mtu`): np-1-1 header-fields for b0–b3 (+ a few glows), then the MtuBar (b4–b5)
// ====================================================================================================================
function HeadersMtu({ A, P, scene }) {
  const v = scene.visual
  // phones: the 25-character "to the next hop (a spine)" runs past x 516 in the 272-unit value column (plan limit 24)
  const sc = P ? { ...scene, visual: { ...v, cols: v.cols.map((c, i) => (i ? c : { ...c, vals: { ...c.vals, eth: 'to the next hop (spine)' } })) } } : scene
  const L = hfLayout(P, v.fields)
  const { top, rh, lx: hlx, colX, sz, W } = L
  const valY = i => top + i * rh + rh / 2 + 6
  const vx = colX[0] + 12
  const cw = sz * 0.6
  const charGlow = (row, from, to, k, key) => (k > 0.001 ? <rect key={key} x={vx + from * cw - 3} y={valY(row) - sz * 0.9} width={(to - from + 1) * cw + 6} height={sz * 1.2} rx="5" fill={WARN} opacity={0.35 * clamp(k)} /> : null)
  const rowGlow = (row, k, key) => { const r = L.row(row); return k > 0.001 ? <rect key={key} x={r.x - 4} y={r.y - 4} width={r.w + 8} height={r.h + 8} rx="13" fill={WARN} opacity={0.22 * clamp(k)} /> : null }
  const tableO = 1 - A.p('links4', 0.4)
  const rulOn = A.p('add', 0.45)
  const rulUp = rulOn * (1 - A.p('links4', 0.4))
  const marks = 1 - rulUp
  const outside = A.p('outside0', 0.35, 0, backOut)
  const spine = A.p('spine0', 0.35, 0, backOut)
  const size14 = bumpK(A, 'fourteen0', 1.0)
  const lidO = A.p('untouched2', 0.4)
  const origVal = sc.visual.cols[0].vals.orig
  // MTU stage
  const mtuO = A.p('links4', 0.5, 0.2)
  const raise = A.p('raise5', 1.0, 0, easeInOut)
  const out = A.p('adds4', 0.5, 0, easeInOut)
  // «dropped»: a neutral ✕ lands on the 50-byte overflow, which then slides 30 down and fades; «chopped»: a copy of the
  // 1550 packet appears under the bar and splits into "1500" and "50 + headers" (both gone again on «raise»)
  const cross = A.p('dropped4', 0.3, 0, backOut) * (1 - A.p('raise5', 0.3))
  const dropK = A.p('dropped4', 0.5, 0.45) * (1 - A.p('raise5', 0.4))
  const chopO = A.p('chopped4', 0.3) * (1 - A.p('raise5', 0.3))
  const chopGap = 24 * A.p('chopped4', 0.6, 0.3, easeInOut)
  const plus = A.p('adds4', 0.35, 0.3) * (1 - A.p('raise5', 0.3))
  const gt = A.p('fits4', 0.35, 0, backOut) * (1 - A.p('raise5', 0.3))
  const fit = A.p('fit5', 0.4)
  const G = P ? { x0: 40, x1: 500, y: 300, h: 44 } : { x0: 80, x1: 880, y: 250, h: 50 }
  const S = mtuScale(P, { x0: G.x0, x1: G.x1, max: 1600, raise })
  const lx = S.xOf(1500)
  const fs = P ? 19 : 20
  const ticks = P ? [0, 500, 1000, 1500] : [0, 250, 500, 750, 1000, 1250, 1500]
  const tickLabels = plus > 0.5 ? (P ? [0, 1000] : ticks.filter(v => v !== 1500)) : P ? [0, 1000, 1500] : ticks
  return (
    <g>
      {tableO > 0.001 && (
        <g opacity={tableO}>
          <g opacity={marks}>
            {rowGlow(2, bumpK(A, 'knows1', 1.0), 'k1')}
          </g>
          <HeaderFields A={A} P={P} scene={sc} />
          {/* the dimmed table peeks out left of the ruler card on desktop: cover that strip while the ruler is up */}
          {!P && rulUp > 0.001 && (
            <g opacity={rulUp}>
              <rect x={24} y={top - 6} width={54} height={L.bottom - top + 12} fill="var(--surface)" opacity="0.96" />
              <path d={`M 78 ${top - 6} L 38 ${top - 6} Q 24 ${top - 6} 24 ${top + 8} L 24 ${L.bottom - 8} Q 24 ${L.bottom + 6} 38 ${L.bottom + 6} L 78 ${L.bottom + 6}`} fill="none" stroke="var(--border)" strokeWidth="1.5" />
            </g>
          )}
          {/* the running total, 14 → 34 → 42, beside where the ruler's own "= 50 bytes" lands on «fifty» */}
          {/* «cost»: the 50-byte total glows (the ruler stays up until «links») */}
          {bumpK(A, 'cost3', 1.2) > 0.001 && <rect x={P ? 380 : 740} y={P ? 380 : 150} width={P ? 128 : 118} height={P ? 28 : 28} rx="7" fill={WARN} opacity={0.35 * bumpK(A, 'cost3', 1.2)} />}
          {(() => {
            const steps = [['fourteen3', 14], ['twenty3', 34], ['eight3', 42], ['eight3k2', 50]]
            let n = 0
            steps.forEach(([k, v]) => { if (A.on(k)) n = v })
            const ro = A.p('fourteen3', 0.3) * (1 - A.p('fifty3', 0.25))
            if (!n || ro <= 0.001) return null
            return <Txt x={P ? 500 : 850} y={P ? 400 : 170} s={P ? 19 : 20} w={900} anchor="end" o={ro}>{`= ${n} bytes`}</Txt>
          })()}
          <g opacity={marks}>
            {size14 > 0.001 && <rect x={hlx - 8} y={top + rh / 2 + 6} width={84} height={22} rx="5" fill={WARN} opacity={0.35 * size14} />}
            {charGlow(1, 0, 22, bumpK(A, 'vtep1', 1.0), 'v')}
            {charGlow(2, 9, 12, bumpK(A, 'fortyseven1', 1.2), 'p')}
            {charGlow(3, 9, 17, bumpK(A, 'bits24', 1.2), 'b')}
            {charGlow(4, 0, origVal.length - 1, bumpK(A, 'data2', 1.0), 'd')}
            {lidO > 0.001 && <rect x={vx - 8} y={valY(4) - sz - 6} width={mw(origVal, sz) + 16} height={sz + 16} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 5" opacity={lidO} />}
            {outside > 0.001 && <Tag x={P ? 28 : 800} y={P ? 124 : 62} anchor={P ? 'start' : 'middle'} text="outside → in" s={19} o={clamp(outside)} P={P} />}
          </g>
        </g>
      )}
      {mtuO > 0.001 && (
        <g opacity={mtuO}>
          <MtuBar P={P} {...G} ticks={ticks} tickLabels={tickLabels} raise={raise}
            limit={{
              v: 1500, label: 'MTU 1500', labelP: tp(A, 'mtu4', 'MTU 1500'), hi: bumpK(A, 'hundred4', 1.0) + bumpK(A, 'maximum4', 1.0, 0.6) + bumpK(A, 'carry4', 1.0), pulse: bumpK(A, 'carry4', 0.8),
              labelAt: P ? [lx - 4, 266, 'end'] : [lx, 212, 'middle'],
              sub: P ? 'max transmission unit' : 'maximum transmission unit', subO: A.p('maximum4', 0.4) * (1 - A.p('raise5', 0.3)), subAt: P ? [lx - 4, 290, 'end'] : [lx - 16, 240, 'end'],
              to: 9000, toP: raise, toLabel: '9000 (jumbo)',
            }}
            limit2={{ v: 1600, o: A.p('sixteen5', 0.4), label: P ? null : '≥ 1600', labelAt: [S.xOf(1600) + 8, G.y + G.h + 26, 'start'] }}
            segs={[
              { from: 0, to: 1500, p: A.p('full4', 0.8, 0, lin), label: 'VM’s packet 1500', hi: bumpK(A, 'fit5', 1.0) },
              { from: 1500, to: 1550, kind: 'out', p: out, cross, crossTone: 'neutral', drop: dropK, neutral: fit, ok: fit },
            ]} />
          {plus > 0.001 && <Txt x={P ? 506 : S.xOf(1500) + 4} y={P ? 368 : G.y + G.h + 26} s={fs} w={900} anchor={P ? 'end' : 'start'} fill={WARN} o={plus}>+ 50</Txt>}
          {/* the 50 bytes just summed: on «links» the ruler's row shrinks into one gold "50" block that waits at the right,
              and on «adds» it drops onto the end of the VM's packet (where the overflow segment takes over) */}
          {(() => {
            const k = A.p('links4', 0.8, 0, easeInOut)
            const d = A.p('adds4', 0.5, 0, easeInOut)
            const bo = A.p('links4', 0.2) * (1 - A.p('adds4', 0.3, 0.4))
            if (bo <= 0.001) return null
            const from = P ? [40, 245, 450, 94] : [170, 182, 680, 36]
            const wait = P ? [458, 196, 44, 30] : [878, 136, 44, 30]
            const land = [S.xOf(1500), G.y + 6, Math.max(6, S.xOf(1550) - S.xOf(1500)), G.h - 12]
            const r = from.map((v, i) => mix(mix(v, wait[i], k), land[i], d))
            return (
              <g opacity={bo}>
                <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="5" fill={tint(WARN, 45)} stroke={WARN} strokeWidth="2" />
                {r[2] > 36 && r[2] < 90 && <Txt x={r[0] + r[2] / 2} y={r[1] + r[3] / 2 + 7} s={19} w={900}>50</Txt>}
              </g>
            )
          })()}
          {gt > 0.001 && <Txt x={P ? 270 : 480} y={P ? 400 : 372} s={P ? 21 : 22} w={900} fill={WARN} o={clamp(gt)}>1550 &gt; 1500</Txt>}
          {A.p('jumbo5', 0.35) > 0.001 && <Tag x={P ? 270 : 920} y={P ? 400 : 372} anchor={P ? 'middle' : 'end'} text="jumbo frames" s={19} o={A.p('jumbo5', 0.35)} P={P} />}
          {chopO > 0.001 && (() => {
            const by = P ? 426 : 392, bh = P ? 22 : 24
            const xa = S.xOf(0), xb = S.xOf(1500), xc = S.xOf(1550)
            return (
              <g opacity={chopO}>
                <rect x={xa} y={by - bh / 2} width={xb - xa - 1} height={bh} rx="5" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="2" />
                <Txt x={(xa + xb) / 2} y={by + 7} s={19} w={800}>1500</Txt>
                <rect x={xb + 1 + chopGap} y={by - bh / 2} width={Math.max(4, xc - xb - 1)} height={bh} rx="4" fill={tint(WARN, 45)} stroke={WARN} strokeWidth="2" />
                <Txt x={xc + chopGap + 4} y={by + bh / 2 + 24} s={19} w={700} anchor="end" fill={SEC} o={clamp(chopGap / 24)}>50 + headers</Txt>
              </g>
            )
          })()}
          {P && A.p('sixteen5', 0.35) > 0.001 && <Txt x={270} y={436} s={fs} w={800} o={A.p('sixteen5', 0.35)}>or at least 1600</Txt>}
          {A.p('space5', 0.35) > 0.001 && <Tag x={P ? 270 : 480} y={P ? 476 : 430} text="every wrapper costs space" s={fs} o={clamp(A.p('space5', 0.35, 0, backOut))} P={P} c={PRI} />}
        </g>
      )}
    </g>
  )
}
// ====================================================================================================================
// tenants (`vxlan-tenants`)
// ====================================================================================================================
const TEN_SERVERS = { A: [[0, 0], [0, 1], [2, 0]], B: [[1, 0], [1, 1], [3, 0]] }
const TEN_ROWS = [
  { label: 'ID size', key: 'bits12', a: ['12 bits · 4,094', 'bits12'], b: ['24 bits · ≈ 16 million', 'bits24'] },
  { label: 'How it travels', key: 'tag3', a: ['a tag inside the frame', 'tag3'], b: ['whole frame in UDP/IP', 'wrapped4'] },
  { label: 'Reach', key: 'network3', a: ['one switched network', 'campus3'], b: ['any routed network', 'routed4'], sub: ['+ between data centers', '+ data center links', 'centers4'] },
  { label: 'Extra size', key: 'four4', a: ['4 bytes', 'four4'], b: ['≈ 50 bytes', 'fifty4'], sub: ['raise the MTU', 'raise the MTU', 'fifty4', 0.3], pop: true },
]
// b3–b4 as pictures under the two columns (the ID-size row stays text): VLAN = a frame with a thin 4-byte tag, inside ONE
// switched network; VXLAN = the same frame behind a 50-byte wrapper, carried over a routed link between two data
// centers. Both bars use one scale (so +4 vs +50 is visible), and every outline is on screen from «mix-up».
function TravelReach({ A, P }) {
  const set = A.p('mixup', 0.5, 0.3)
  if (set <= 0.001) return null
  const fs = P ? 19 : 20
  const G = P
    ? { box: [24, 250, 258, 404], sw: [50, 272], barY: 330, f0: 36, ppu: 0.133, tagAt: 0.12, cap: [141, 368], net: [141, 394],
        dc: [[282, 248, 342, 296], [456, 248, 516, 296]], link: 272, bar1: 292, vcap: [[398, 366], [398, 390], [398, 414]] }
    : { box: [284, 236, 572, 404], sw: [316, 262], barY: 330, f0: 316, ppu: 0.147, tagAt: 0.12, cap: [428, 368], net: [428, 394],
        dc: [[612, 232, 684, 288], [836, 232, 908, 288]], link: 260, bar1: 618, vcap: [[760, 366], [760, 392], [760, 418]] }
  const fw = 1500 * G.ppu, bh = P ? 22 : 24
  const tag = A.p('tag3', 0.4), netK = A.p('network3', 0.4), camp = A.p('campus3', 0.35)
  const wrapK = A.p('wrapped4', 0.5), routed = A.p('routed4', 0.4), centers = A.p('centers4', 0.35)
  const four = A.p('four4', 0.35, 0, backOut), fifty = A.p('fifty4', 0.25)
  const go = A.p('routed4', 1.0, 0.3, easeInOut)
  const lx0 = G.dc[0][2], lx1 = G.dc[1][0]
  const ww = 50 * G.ppu
  const vx0 = G.bar1 + ww * wrapK
  return (
    <g opacity={set} data-obj="travel and reach">
      {/* VLAN: one switched network */}
      <rect x={G.box[0]} y={G.box[1]} width={G.box[2] - G.box[0]} height={G.box[3] - G.box[1]} rx="14" fill="none" stroke={netK > 0.5 ? PRI : SEC} strokeWidth={mix(1.8, 2.6, netK)} strokeDasharray="8 6" opacity={mix(0.5, 1, netK)} />
      <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={P ? 0.32 : 0.38} o={mix(0.5, 1, netK)} hi={bumpK(A, 'network3', 1.0)} />
      <rect x={G.f0} y={G.barY - bh / 2} width={fw} height={bh} rx="5" fill={tag > 0.001 ? tint('var(--accent-blue)', 25) : 'none'} stroke="var(--accent-blue)" strokeWidth="2" opacity={mix(0.5, 1, tag)} />
      {tag > 0.001 && <Txt x={G.f0 + fw * 0.6} y={G.barY + 7} s={19} w={700} o={tag}>frame 1500</Txt>}
      {tag > 0.001 && <rect x={G.f0 + fw * G.tagAt} y={G.barY - bh / 2 - 4} width={Math.max(4, 4 * G.ppu)} height={bh + 8} rx="1.5" fill={WARN} opacity={tag} />}
      {four > 0.001 && <Txt x={G.f0 + fw * G.tagAt + 2} y={G.barY - bh / 2 - 10} s={fs} w={900} fill={WARN} o={clamp(four)}>+4</Txt>}
      <Txt x={G.cap[0]} y={G.cap[1]} s={19} w={700} fill={SEC} o={tag}>{typ('a tag inside the frame', tp(A, 'tag3', 'a tag inside the frame', 0.2))}</Txt>
      <Txt x={G.net[0]} y={G.net[1]} s={19} w={800} o={camp}>one switched network</Txt>
      {/* VXLAN: a routed link between two data centers */}
      {G.dc.map(([x0, y0, x1, y1], i) => (
        <g key={i} opacity={mix(0.5, 1, Math.max(routed, centers))}>
          <Glow x0={x0 - 4} y0={y0 - 4} w={x1 - x0 + 8} h={y1 - y0 + 8} k={bumpK(A, 'centers4', 1.2, i * 0.3)} rx={10} />
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + 7} s={19} w={800} o={centers}>{`DC ${i + 1}`}</Txt>
        </g>
      ))}
      <line x1={lx0} y1={G.link} x2={lx1} y2={G.link} stroke={routed > 0.5 ? PRI : SEC} strokeWidth="3" opacity={mix(0.5, 1, routed)} />
      <g transform={`translate(${(lx0 + lx1) / 2} ${G.link}) scale(${P ? 0.6 : 0.7})`} opacity={mix(0.5, 1, routed)}><circle r="16" fill="var(--background)" /><Glyph kind="router" c={PRI} /></g>
      {go > 0.001 && go < 0.999 && <rect x={mix(lx0, lx1, go) - 9} y={G.link - 16} width="18" height="12" rx="3" fill={WARN} stroke={PRI} strokeWidth="1.4" />}
      <rect x={vx0} y={G.barY - bh / 2} width={fw} height={bh} rx="5" fill={wrapK > 0.001 ? tint('var(--accent-blue)', 25) : 'none'} stroke="var(--accent-blue)" strokeWidth="2" opacity={mix(0.5, 1, wrapK)} />
      {wrapK > 0.001 && <Txt x={vx0 + fw * 0.55} y={G.barY + 7} s={19} w={700} o={wrapK}>frame 1500</Txt>}
      {wrapK > 0.001 && <rect x={G.bar1} y={G.barY - bh / 2 - 4} width={ww * wrapK} height={bh + 8} rx="2" fill={tint(WARN, 60)} stroke={WARN} strokeWidth="2" />}
      {fifty > 0.001 && <Txt x={G.bar1} y={G.barY - bh / 2 - 10} s={fs} w={900} anchor="start" fill={WARN} o={fifty}>+50</Txt>}
      <Txt x={G.vcap[0][0]} y={G.vcap[0][1]} s={19} w={700} fill={SEC} o={wrapK}>{typ('whole frame in UDP/IP', tp(A, 'wrapped4', 'whole frame in UDP/IP', 0.2))}</Txt>
      <Txt x={G.vcap[1][0]} y={G.vcap[1][1]} s={19} w={800} o={routed}>any routed network</Txt>
      <Txt x={G.vcap[2][0]} y={G.vcap[2][1]} s={19} w={800} o={centers}>between data centers</Txt>
    </g>
  )
}
function VxlanTenants({ A, P }) {
  const G = fabricGeo(P, 2, 4)
  const t = A.t
  const fs = P ? 19 : 20
  const K = P ? 1 : 0.85
  const sxy = p => (P ? p : [480 + (p[0] - 480) * K, 440 + (p[1] - 440) * K])
  const fabO = mix(0.6, 1, A.p('providers0', 0.5)) * (1 - A.p('mixup', 0.5))
  const stage = 1 - A.p('mixup', 0.5)
  const boxes = P ? [[24, 66, 240, 34], [276, 66, 240, 34]] : [[40, 66, 290, 48], [630, 66, 290, 48]]
  const btxt = P ? ['A · 10.0.0.0/24', 'B · 10.0.0.0/24'] : ['Customer A · 10.0.0.0/24', 'Customer B · 10.0.0.0/24']
  const clash = bumpK(A, 'both0', 1.4)
  const g24 = bumpK(A, 'twentyfour0', 1.2)
  const same = bumpK(A, 'identical2', 1.2)
  const leafPts = G.leaves.map(sxy)
  const spPts = G.spines.map(sxy)
  const srvO = { A: A.p('as', 0.4), B: A.p('bs', 0.4) }
  const fence = A.p('same1', 0.4)
  const vniO = { A: A.p('one0', 0.35), B: A.p('two', 0.35) }
  const neq = A.p('very1', 0.4)
  const vtepHi = bumpK(A, 'vtep1', 1.0)
  // the frame from A (rack 1) to A (rack 3)
  const slotS = (r, k) => sxy(slotC(P, G, r, k))
  const fromS = slotS(0, 0), toS = slotS(2, 0)
  const frO = A.p('frame', 0.35, 0, backOut) * (1 - A.p('identical2', 0.4))
  const go = A.p('reach1', 1.2, 0, easeInOut)
  // the frame waits under rack 1 (not on top of A's server) until «reach»
  const cW2 = chipW(['VNI 10001', 'frame'], 19)
  const waitAt = [Math.max(fromS[0], 30 + cW2 / 2), P ? 492 : 494]
  const fAt = pointAlong([waitAt, [waitAt[0], fromS[1]], leafPts[0], spPts[0], leafPts[2], toS], go)
  const arrived = A.p('reach1', 0.35, 1.2, backOut) * (1 - A.p('mixup', 0.4))
  const okMid = A.p('never2', 0.35, 0, backOut)
  const likeV = A.p('vlans2', 0.35, 0, backOut)
  const grid = A.p('millions2', 0.6)
  const job = A.p('job2', 0.4)
  // the table
  const tab = A.p('mixup', 0.5, 0.3)
  const hx = P ? [24, 276] : [300, 620]
  const headY = P ? 140 : 130
  const rowY = i => (P ? 190 + i * 80 : 196 + i * 66)
  const gridG = P ? { x0: 222, cols: 16, rows: [482, 495, 508], w: 14, h: 9, pitch: 18.2 } : { x0: 280, cols: 24, rows: [480, 498], w: 20, h: 13, pitch: 26 }
  return (
    <g>
      {stage > 0.001 && (
        <g opacity={stage}>
          <g opacity={fabO / Math.max(0.001, stage)}>
            <g transform={P ? undefined : 'translate(480 440) scale(0.85) translate(-480 -440)'}>
              <Fabric P={P} t={t} reduced={A.reduced} bands={0} rackLabels={0} />
            </g>
            {leafPts.map(([x, y], i) => <Tag key={i} x={x} y={y - (P ? 30 : 30)} text="VTEP" s={19} glow={vtepHi} P={P} c={PRI} />)}
          </g>
          {['A', 'B'].map((who, wi) => TEN_SERVERS[who].map(([r, k], i) => {
            const [x, y] = slotS(r, k)
            const w = P ? 40 : 58, h = P ? 22 : 22
            const o = clamp(srvO[who] * 3 - i * 0.6)
            if (o <= 0.001) return null
            const ring = who === 'A' && r === 2 && k === 0 ? arrived : 0
            return (
              <g key={`${who}${i}`} opacity={o}>
                <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="5" fill="var(--surface)" stroke={PRI} strokeWidth={mix(1.6, 2.8, fence)} strokeDasharray={who === 'B' && fence > 0.5 ? '5 4' : undefined} />
                <Txt x={x} y={y + 7} s={19} w={900}>{who}</Txt>
                {ring > 0.001 && <OkDot x={x + w / 2 + 2} y={y - h / 2 - 2} r={10} o={clamp(ring)} />}
              </g>
            )
          }))}
          {['A', 'B'].map(who => [0, 1].map(j => {
            const r = who === 'A' ? [0, 2][j] : [1, 3][j]
            const rk = G.racks[r]
            const [x] = sxy([(rk[0] + rk[2]) / 2, 0])
            const o = vniO[who]
            if (o <= 0.001) return null
            const num = who === 'A' ? '10001' : neq > 0.5 ? '10002 ≠' : '10002'
            const fill = who === 'B' && neq > 0.5 ? WARN : PRI
            // phones: racks are 110 apart, so the tag takes two lines (VNI / the number)
            if (P) return <g key={`${who}${j}`} opacity={o}><Lt x={x} y={442} s={19} w={700} fill={fill}>VNI</Lt><Lt x={x} y={464} s={19} w={700} fill={fill}>{num}</Lt></g>
            return <Lt key={`${who}${j}`} x={x} y={462} s={19} w={700} fill={fill} o={o}>{`VNI ${num}`}</Lt>
          }))}
          {frO > 0.001 && <PartsChip x={fAt[0]} y={fAt[1]} parts={['VNI 10001', 'frame']} s={19} h={30} o={frO * (1 - A.p('reach1', 0.3, 1.1))} hi={[bumpK(A, 'carries1', 1.2), 0]} />}
          {grid > 0.001 && (
            <g>
              <g opacity={0.25 * grid}>
                {gridG.rows.flatMap((ry, r) => Array.from({ length: gridG.cols }, (_, c) => <rect key={`${r}-${c}`} x={gridG.x0 + c * gridG.pitch} y={ry} width={gridG.w} height={gridG.h} rx="3" fill="none" stroke={PRI} strokeWidth="1.5" />))}
              </g>
              <Txt x={P ? 24 : 40} y={P ? 500 : 502} s={19} w={800} anchor="start" o={grid}>VNI: ≈ 16 million</Txt>
            </g>
          )}
          {boxes.map(([x0, y0, w, h], i) => (
            <g key={i}>
              <Glow x0={x0 - 6} y0={y0 - 6} w={w + 12} h={h + 12} k={same} c={PRI} rx={(h + 12) / 2} />
              <TenantBox P={P} x0={x0} y0={y0} w={w} h={h} docked={btxt[i]} hi={clash} />
              {g24 > 0.001 && (() => { const tWd = textW(btxt[i], fs); const e = x0 + w / 2 + tWd / 2; const gw = textW('/24', fs) + 6; return <rect x={e - gw + 1} y={y0 + h / 2 - 13} width={gw} height={24} rx="5" fill={WARN} opacity={0.4 * g24} /> })()}
            </g>
          ))}
          {okMid > 0.001 && <OkDot x={P ? 270 : 480} y={P ? 180 : 90} r={11} o={clamp(okMid)} />}
          {likeV > 0.001 && <Tag x={P ? 270 : 480} y={P ? 216 : 128} text="like VLANs" s={19} o={clamp(likeV)} P={P} />}
        </g>
      )}
      {tab > 0.001 && (
        <g opacity={tab}>
          <Txt x={hx[0]} y={headY} s={fs} w={800} anchor="start" fill={SEC} o={A.p('vlan3', 0.35)}>VLAN (802.1Q)</Txt>
          <Txt x={hx[1]} y={headY} s={fs} w={800} anchor="start" fill={SEC} o={A.p('vxlan3', 0.35)}>VXLAN</Txt>
          <line x1={P ? 24 : 60} y1={headY + 14} x2={P ? 516 : 900} y2={headY + 14} stroke="var(--border)" strokeWidth="1.5" />
          <line x1={hx[1] - 18} y1={headY - 26} x2={hx[1] - 18} y2={rowY(0) + (P ? 40 : 24)} stroke="var(--border)" strokeWidth="1.5" />
          {TEN_ROWS.slice(0, 1).map((r, i) => {
            const y = rowY(i)
            const lo = A.p(r.key, 0.35)
            // the last row lands on the beat's last words: it pops whole (a typed line would never finish)
            const ao = r.pop ? A.p(r.a[1], 0.25) : tp(A, r.a[1], r.a[0]), bo = r.pop ? A.p(r.b[1], 0.25) : tp(A, r.b[1], r.b[0])
            const subP = r.sub ? (r.pop ? A.p(r.sub[2], 0.25, r.sub[3] || 0) : tp(A, r.sub[2], r.sub[0], r.sub[3] || 0)) : 0
            const cy = P ? y + 26 : y
            return (
              <g key={i}>
                {lo > 0.001 && <Txt x={P ? 24 : 60} y={y} s={fs} w={800} anchor="start" o={lo}>{r.label}</Txt>}
                {ao > 0.001 && <Txt x={hx[0]} y={cy} s={fs} w={P ? 600 : 700} anchor="start" o={r.pop ? ao : 1}>{r.pop ? r.a[0] : typ(r.a[0], ao)}</Txt>}
                {bo > 0.001 && <Txt x={hx[1]} y={cy} s={fs} w={P ? 600 : 700} anchor="start" o={r.pop ? bo : 1}>{r.pop ? r.b[0] : typ(r.b[0], bo)}</Txt>}
                {subP > 0.001 && <Txt x={hx[1]} y={cy + 26} s={19} w={600} anchor="start" fill={SEC} o={r.pop ? subP : 1}>{r.pop ? (P ? r.sub[1] : r.sub[0]) : typ(P ? r.sub[1] : r.sub[0], subP)}</Txt>}
              </g>
            )
          })}
          <TravelReach A={A} P={P} />
        </g>
      )}
      <DockChip P={P} text={WB_DOCK_18B[0][1]} mark="done" o={job} hi={bumpK(A, 'job2', 1.0)} />
    </g>
  )
}
// ====================================================================================================================
// dci
// ====================================================================================================================
// two data centers, each a mini fabric (2 spines, 2 leaves, 2 racks), no text inside
function dciGeo(P) {
  const site = (box, cx, y) => {
    const sp = P ? [[cx - 60, y.sp], [cx + 60, y.sp]] : [[cx - 60, y.sp], [cx + 60, y.sp]]
    const lf = [[cx - 60, y.lf], [cx + 60, y.lf]]
    const rw = P ? 48 : 60
    const racks = lf.map(([x]) => [x - rw / 2, y.r0, x + rw / 2, y.r1])
    return { box, sp, lf, racks }
  }
  return P ? {
    sites: [site([24, 90, 516, 280], 270, { sp: 150, lf: 196, r0: 214, r1: 270 }), site([24, 380, 516, 570], 270, { sp: 440, lf: 486, r0: 504, r1: 560 })],
    name: [[40, 118], [40, 408]], fails: [500, 112], link: [[270, 280], [270, 380]], dci: [254, 302, 'end'], dciText: [[254, 342], [254, 364]], swS: 0.34,
    seg: [270, 596], nameOnly: [500, 591, 'end'], card: [24, 572, 516, 650], caution: [292, 318], loop: [440, 452],
  } : {
    sites: [site([60, 150, 400, 420], 230, { sp: 220, lf: 290, r0: 316, r1: 400 }), site([560, 150, 900, 420], 730, { sp: 220, lf: 290, r0: 316, r1: 400 })],
    name: [[76, 182], [576, 182]], fails: [230, 446], link: [[400, 285], [560, 285]], dci: [480, 258, 'middle'], dciText: [[480, 456]], swS: 0.42,
    seg: [480, 494], nameOnly: [508, 109, 'end'], card: [520, 70, 920, 148], caution: [480, 220], loop: [850, 250],
  }
}
function rackSlots(P, rk) {
  const sh = P ? 12 : 16, gap = P ? 5 : 8
  const top = rk[1] + (P ? 6 : 8)
  return [0, 1, 2].map(k => ({ x: rk[0] + 6, y: top + k * (sh + gap), w: rk[2] - rk[0] - 12, h: sh }))
}
function MiniSite({ P, S, t, reduced, o = 1, hi = 0, hiC = WARN, swS }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = S.box
  return (
    <g opacity={o} data-obj="data center">
      {hi > 0.001 && <rect x={x0 - 4} y={y0 - 4} width={x1 - x0 + 8} height={y1 - y0 + 8} rx="19" fill={hiC} fillOpacity={0.1 * clamp(hi)} stroke={hiC} strokeWidth="5" strokeOpacity={0.8 * clamp(hi)} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={SEC} strokeWidth="2.4" />
      {S.lf.flatMap((l, i) => S.sp.map((s, j) => <line key={`${i}${j}`} x1={l[0]} y1={l[1] - 8} x2={s[0]} y2={s[1] + 8} stroke={SEC} strokeWidth="2" />))}
      {S.sp.map(([x, y], i) => <Dev key={`s${i}`} type="switch" x={x} y={y} s={swS} t={t} reduced={reduced} />)}
      {S.lf.map(([x, y], i) => <Dev key={`l${i}`} type="switch" x={x} y={y} s={swS} t={t} reduced={reduced} />)}
      {S.racks.map((rk, i) => (
        <g key={`r${i}`}>
          <rect x={rk[0]} y={rk[1]} width={rk[2] - rk[0]} height={rk[3] - rk[1]} rx="5" fill="none" stroke={SEC} strokeWidth="2" />
          {rackSlots(P, rk).map((b, k) => <rect key={k} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="1.3" />)}
        </g>
      ))}
    </g>
  )
}
// the shipping container picture (Part-2-only): car, container + its number, truck → ship, two cranes
function shipGeo(P) {
  return P ? {
    box: [170, 218, 370, 282], car: [242, 258], carS: 2.0, num: [334, 244], tag: [374, 250], cranes: [50, 490], ground: 340, craneTop: 190,
    truck: { y: 286 }, rows: [400, 430, 460, 490], iconX: 60, textX: 88,
    breaks: [270, 400, 'middle'], ok: [242, 204], bar: [90, 436, 240, 30], raise: [270, 506, 'middle'],
  } : {
    box: [180, 226, 400, 296], car: [262, 268], carS: 2.4, num: [362, 254], tag: [404, 262], cranes: [90, 500], ground: 360, craneTop: 180,
    truck: { y: 300 }, rows: [210, 250, 290, 330], iconX: 580, textX: 612,
    breaks: [560, 210, 'start'], ok: [262, 206], bar: [580, 252, 220, 34], raise: [560, 338, 'start'],
  }
}
function Crane({ x, ground, top, dir = 1, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke={hi > 0.3 ? WARN : SEC} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${x - 12} ${ground} L ${x} ${top} L ${x + 12} ${ground}`} />
      <path d={`M ${x - 6} ${(ground + top) / 2} L ${x + 6} ${(ground + top) / 2}`} strokeWidth="2" />
      <path d={`M ${x} ${top} L ${x + dir * 78} ${top}`} />
      <path d={`M ${x + dir * 70} ${top} L ${x + dir * 70} ${top + 34}`} strokeWidth="2" />
      <path d={`M ${x + dir * 64} ${top + 34} L ${x + dir * 76} ${top + 34}`} strokeWidth="2" />
    </g>
  )
}
function ShipBox({ P, A, o = 1 }) {
  if (o <= 0.001) return null
  const G = shipGeo(P)
  const [bx0, by0, bx1, by1] = G.box
  const car = A.p('car5', 0.4, 0, backOut)
  const close = A.p('box', 0.7, 0, easeInOut)
  const num = A.p('number5', 0.35, 0, backOut)
  const truckIn = A.p('trucks6', 0.6, 0, easeInOut)
  const shipIn = A.p('trucks6', 0.6, 0.6, easeInOut)
  const dest = bumpK(A, 'destination6', 1.2)
  const cranes = A.p('ports6', 0.4)
  const craneHi = bumpK(A, 'vteps6', 1.2)
  const drop = 6 * truckIn
  const W = bx1 - bx0, H = by1 - by0
  const cy0 = by0 + drop
  const half = W / 2
  const ty = G.truck.y + drop
  // the set on «picture»: the dock line, the water and the empty (dashed) container waiting for the car
  const setO = A.p('picture5', 0.5, 0.3)
  return (
    <g opacity={o} data-obj="ship box">
      <line x1={P ? 24 : 60} y1={G.ground} x2={P ? 516 : 540} y2={G.ground} stroke={SEC} strokeWidth="2" opacity={0.6} />
      <path d={`M ${P ? 30 : 70} ${G.ground + 14} ${Array.from({ length: P ? 16 : 16 }, () => `q 7.5 -6 15 0 t 15 0`).join(' ')}`} fill="none" stroke={SEC} strokeWidth="2" opacity={0.5 * setO} />
      {setO > 0.001 && close < 0.999 && <rect x={bx0} y={by0} width={W} height={H} rx="4" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" opacity={setO * (1 - close)} />}
      <Crane x={G.cranes[0]} ground={G.ground} top={G.craneTop} dir={1} o={cranes} hi={craneHi} />
      <Crane x={G.cranes[1]} ground={G.ground} top={G.craneTop} dir={-1} o={cranes} hi={craneHi} />
      {/* the truck, then the ship */}
      {truckIn > 0.001 && (1 - shipIn) > 0.001 && (
        <g opacity={(1 - shipIn) * truckIn} transform={`translate(${(1 - truckIn) * -120} 0)`} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinejoin="round">
          <rect x={bx0 - 6} y={ty} width={W + 12} height="12" rx="3" fill="var(--surface)" />
          <path d={`M ${bx1 + 10} ${ty + 12} L ${bx1 + 10} ${ty - 30} L ${bx1 + 40} ${ty - 30} L ${bx1 + 52} ${ty - 12} L ${bx1 + 52} ${ty + 12} Z`} fill="var(--surface)" />
          {[bx0 + 24, bx0 + W * 0.5, bx1 - 20, bx1 + 34].map((x, i) => <circle key={i} cx={x} cy={ty + 18} r="7" fill="var(--surface)" />)}
        </g>
      )}
      {shipIn > 0.001 && (
        <g opacity={shipIn} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinejoin="round">
          <path d={`M ${bx0 - 40} ${ty} L ${bx1 + 50} ${ty} L ${bx1 + 24} ${ty + 36} L ${bx0 - 14} ${ty + 36} Z`} fill="var(--surface)" />
          <path d={`M ${bx0 - 50} ${ty + 46} q 15 -8 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0`} strokeWidth="2" />
        </g>
      )}
      {/* the car (the original frame) */}
      {car > 0.001 && <StoryGlyph kind="car" x={G.car[0]} y={G.car[1] + drop} s={G.carS} c={PRI} o={clamp(car)} />}
      {/* the container closing around it */}
      {close > 0.001 && (
        <g>
          <rect x={bx0 + half * (1 - close)} y={cy0} width={W * close} height={H} rx="4" fill="none" stroke={PRI} strokeWidth="3" />
          {[0.25, 0.5, 0.75].map(f => <line key={f} x1={bx0 + W * f} y1={cy0 + 6} x2={bx0 + W * f} y2={cy0 + H - 6} stroke={SEC} strokeWidth="1.4" opacity={0.6 * clamp(close * 2 - 1)} />)}
          {num > 0.001 && <Txt x={G.num[0]} y={G.num[1] + drop} s={P ? 19 : 20} w={900} mono o={clamp(num)}>5010</Txt>}
          <g opacity={clamp(close * 2 - 1)}>
            <Glow x0={bx1 - 2} y0={cy0 + H / 2 - 20} w={30} h={40} k={dest} />
            <rect x={bx1 + 2} y={cy0 + H / 2 - 14} width="20" height="28" rx="3" fill="var(--surface)" stroke={dest > 0.3 ? WARN : PRI} strokeWidth="2" />
            <path d={`M ${bx1 + 6} ${cy0 + H / 2} L ${bx1 + 17} ${cy0 + H / 2} M ${bx1 + 13} ${cy0 + H / 2 - 4} L ${bx1 + 17} ${cy0 + H / 2} L ${bx1 + 13} ${cy0 + H / 2 + 4}`} fill="none" stroke={PRI} strokeWidth="2" />
          </g>
        </g>
      )}
    </g>
  )
}
const SHIP_TAGS = [
  ['car5', 'car', '= the original frame'],
  ['number5', 'box', '= VXLAN header + VNI'],
  ['underlay6', 'ship', '= the routed underlay'],
  ['vteps6', 'crane', '= the VTEPs'],
]
function ShipIcon({ kind, x, y }) {
  if (kind === 'car') return <StoryGlyph kind="car" x={x} y={y} s={0.8} c={SEC} />
  if (kind === 'box') return <g><rect x={x - 15} y={y - 9} width="30" height="18" rx="2" fill="none" stroke={SEC} strokeWidth="2" /><Txt x={x} y={y + 5} s={19} w={900} o={0}>.</Txt></g>
  if (kind === 'ship') return <path d={`M ${x - 16} ${y - 4} L ${x + 16} ${y - 4} L ${x + 10} ${y + 8} L ${x - 10} ${y + 8} Z`} fill="none" stroke={SEC} strokeWidth="2" strokeLinejoin="round" />
  return <path d={`M ${x - 8} ${y + 10} L ${x - 4} ${y - 10} L ${x} ${y + 10} M ${x - 4} ${y - 10} L ${x + 14} ${y - 10} L ${x + 14} ${y - 2}`} fill="none" stroke={SEC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
}
function Dci({ A, P }) {
  const D = dciGeo(P)
  const t = A.t
  const fs = P ? 19 : 20
  const sitesO = 1 - A.p('picture5', 0.5)
  const mainO = mix(0.35, 1, A.p('main0', 0.5)), backO = mix(0.35, 1, A.p('second0', 0.5))
  const flash = bumpK(A, 'hit3', 0.9)
  const linkSolid = A.p('links0', 0.5)
  const [la, lb] = D.link
  // data chips (b1)
  const chips = []
  const cs = A.since('copy1'), ss = A.since('share1')
  if (Number.isFinite(cs) && cs >= 0 && cs < 3.2) for (let i = 0; i < 3; i++) { const k = (cs - i * 0.45) / 1.1; if (k > 0 && k < 1) chips.push(['f', k]) }
  if (Number.isFinite(ss) && ss >= 0 && ss < 2.6) for (let i = 0; i < 2; i++) { const k = (ss - i * 0.5) / 1.1; if (k > 0 && k < 1) chips.push(['b', k]) }
  const takeHi = bumpK(A, 'take1', 1.2)
  // the archive
  const S0 = D.sites[0], S1 = D.sites[1]
  // phones: the archive sits on the rack's top slot so its "IP kept?" pill stays inside the site box, clear of the DCI pill
  const slotMid = S => { const b = rackSlots(P, S.racks[0])[P ? 0 : 1]; return [b.x + b.w / 2, b.y + b.h / 2] }
  const a0 = slotMid(S0), a1 = slotMid(S1)
  const ctrl = P ? [560, (a0[1] + a1[1]) / 2] : [(a0[0] + a1[0]) / 2, -40]
  const archO = A.p('archive1', 0.4, 0, backOut)
  const arcO = A.p('move1', 0.5) * (1 - A.p('changing2', 0.4)) * (1 + 0.6 * bumpK(A, 'farther1', 0.8))
  const mv = A.p('moves2', 1.0, 0, easeInOut)
  const vAt = quad(a0, ctrl, a1, mv)
  const tagO = A.p('address1', 0.35, 0, backOut)
  const tagText = A.on('changing2') ? 'IP kept ✓' : 'IP kept?'
  const vsz = vmChipSize(P, 'X-ray archive')
  const W = P ? 540 : 960
  const vx = clamp(vAt[0], 30 + vsz.w / 2, W - 30 - vsz.w / 2)
  // VTEPs and the wrapped frame across the DCI
  const vtepO = A.p('vteps2', 0.4, 0, backOut)
  const vPill = S => (P ? [S.lf[0][0] - 22, S.lf[0][1] - 20, 'end'] : [S.lf[0][0], S.lf[0][1] - 30, 'middle'])
  const wrapO = A.p('wrap2', 0.35, 0, backOut) * (1 - A.p('carries2', 0.3, 1.0))
  const go = A.p('carries2', 1.0, 0, easeInOut)
  const cAt = pointAlong([[S0.lf[0][0] + (P ? 60 : 0), S0.lf[0][1]], la, lb, [S1.lf[0][0] + (P ? 60 : 0), S1.lf[0][1]]], go)
  // segment hull
  const segP = A.p('segment2', 0.7)
  const shrink = A.p('designs3', 0.8, 0, easeInOut)
  const hullOf = S => {
    const r0 = S.racks[0], r1 = S.racks[1]
    const full = [r0[0] - 8, r0[1] - 8, r1[2] + 8, r1[3] + 8]
    const one = [r0[0] - 8, r0[1] - 8, r0[2] + 8, r0[3] + 8]
    return full.map((v, i) => mix(v, one[i], shrink))
  }
  const h0 = hullOf(S0), h1 = hullOf(S1)
  const segTag = A.p('segment2', 0.35, 0, backOut)
  const needK = A.p('need3', 0.35)
  // b3
  const caution = A.p('caution3', 0.35, 0, backOut)
  const bc = A.p('broadcast3', 1.2, 0, easeInOut)
  const bcO = A.on('broadcast3') && A.since('broadcast3') < 1.6 ? 1 - clamp((A.since('broadcast3') - 1.2) / 0.4) : 0
  const bcAt = pointAlong([[(S0.box[0] + S0.box[2]) / 2, (S0.box[1] + S0.box[3]) / 2], la, lb, [(S1.box[0] + S1.box[2]) / 2, (S1.box[1] + S1.box[3]) / 2]], bc)
  const loop = A.p('loop3', 0.4) * (1 - A.p('learn4', 0.3))
  // b4
  const promised = P ? held(A, 'promised4', 2.5) : A.p('promised4', 0.35) * (1 - A.p('picture5', 0.4))
  const card = A.p('learn4', 0.4, 0, backOut) * (1 - A.p('picture5', 0.4))
  // the learning table is its own card (desktop: under the "from step one" pill; phone: the band under the backup site)
  const ROW1 = 'VM-A’s MAC → 10.255.0.1 (learned)', ROW2 = 'VM-B’s MAC → 10.255.0.4'
  const r1 = tp(A, 'notes4', ROW1, 0.2), r2 = tp(A, 'bgp4', ROW2, 0.4)
  // «unwraps»: at the backup site's VTEP a frame pops out of its wrapper (the VNI piece lifts off)
  const unw = A.p('unwraps4', 0.6, 0, easeInOut)
  const unwO = A.p('unwraps4', 0.3) * (1 - A.p('notes4', 0.4, 0.8))
  // «share»: a copy of the card slides to the main site; «flooding»: a ghost "flood" with a neutral ✕
  const shareK = A.p('share4', 1.2, 0, easeInOut)
  const shareO = A.p('share4', 0.3) * (1 - A.p('picture5', 0.4))
  const floodO = A.on('flooding4') && A.since('flooding4') < 2.4 ? Math.min(1, A.since('flooding4') / 0.3) * (1 - clamp((A.since('flooding4') - 1.6) / 0.8)) : 0
  const bgp = A.p('bgp4', 0.35)
  const nameOnly = A.p('details4', 0.35, 0, backOut) * (1 - A.p('picture5', 0.4))
  // dock
  const job = A.p('job2', 0.4)
  const dockO = 1 - (P ? promised : 0)
  // ship (b5–b7)
  const ship = A.p('picture5', 0.5, 0.3)
  const SG = shipGeo(P)
  const tagsO = 1 - A.p('breaks7', 0.4)
  const breaks = A.p('breaks7', 0.35, 0, backOut)
  const okCar = A.p('bigger7', 0.35, 0, backOut)
  const bar = A.p('vxlan7', 0.4)
  const grow = A.p('fifty7', 0.6, 0, easeInOut)
  const mtu = A.p('mtu7', 0.3)
  const CD = D.card
  return (
    <g>
      {sitesO > 0.001 && (
        <g opacity={sitesO}>
          <MiniSite P={P} S={S0} t={t} reduced={A.reduced} o={mainO} hi={flash} swS={D.swS} />
          <MiniSite P={P} S={S1} t={t} reduced={A.reduced} o={backO} hi={Math.max(flash, takeHi)} hiC={takeHi > flash ? PRI : WARN} swS={D.swS} />
          <Lt x={D.name[1][0]} y={D.name[1][1]} s={fs} w={800} anchor="start" o={A.p('second0', 0.4)}>Backup data center</Lt>
          {bumpK(A, 'backup0', 1.0) > 0.001 && <Glow x0={D.name[1][0] - 6} y0={D.name[1][1] - 20} w={textW('Backup data center', fs) + 12} h={28} k={bumpK(A, 'backup0', 1.0)} />}
          <Lt x={D.name[0][0]} y={D.name[0][1]} s={fs} w={800} anchor="start" o={A.p('main0', 0.4)}>Main data center</Lt>
          <Tag x={D.fails[0]} y={D.fails[1]} anchor={P ? 'end' : 'middle'} text="if it fails" s={19} dash o={A.p('fails0', 0.35) * (1 - A.p('copy1', 0.4))} P={P} />
          {/* the link (the DCI) */}
          <line x1={la[0]} y1={la[1]} x2={lb[0]} y2={lb[1]} stroke={linkSolid > 0.5 ? PRI : SEC} strokeWidth={mix(2.4, 6, linkSolid)} strokeDasharray={linkSolid > 0.5 ? undefined : '8 6'} opacity={mix(0.35, 1, linkSolid)} />
          {!P && A.p('interconnect0', 0.35) > 0.001 && <line x1={480} y1={296} x2={480} y2={436} stroke={SEC} strokeWidth="1.6" strokeDasharray="4 4" opacity={A.p('interconnect0', 0.35)} />}
          {D.dciText.length > 1
            ? <g opacity={tp(A, 'interconnect0', 'x', 0) > 0 ? A.p('interconnect0', 0.35) : 0}><Lt x={D.dciText[0][0]} y={D.dciText[0][1]} s={19} w={700} anchor="end">data center</Lt><Lt x={D.dciText[1][0]} y={D.dciText[1][1]} s={19} w={700} anchor="end">interconnect</Lt></g>
            : <Lt x={D.dciText[0][0]} y={D.dciText[0][1]} s={19} w={700} o={A.p('interconnect0', 0.35)}>data center interconnect</Lt>}
          <Tag x={D.dci[0]} y={D.dci[1]} anchor={D.dci[2]} text="DCI" s={fs} o={clamp(A.p('dci0', 0.3, 0, backOut))} P={P} c={PRI} />
          {chips.map(([d, k], i) => {
            const [x, y] = d === 'f' ? [mix(la[0], lb[0], k), mix(la[1], lb[1], k)] : [mix(lb[0], la[0], k), mix(lb[1], la[1], k)]
            return <rect key={i} x={x - 9} y={y - 7} width="18" height="14" rx="3" fill={d === 'f' ? tint('var(--accent-blue)', 50) : tint(WARN, 50)} stroke={PRI} strokeWidth="1.5" />
          })}
          {/* the stretched segment */}
          {segP > 0.001 && (
            <g>
              <Hull rect={h0} p={segP} r={10} />
              <Hull rect={h1} p={segP} r={10} />
              {P
                ? <path d={`M ${h0[2]} ${(h0[1] + h0[3]) / 2} L ${h0[2] + 70} ${(h0[1] + h0[3]) / 2} L ${h1[2] + 70} ${(h1[1] + h1[3]) / 2} L ${h1[2]} ${(h1[1] + h1[3]) / 2}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" opacity={clamp(segP * 2 - 1)} />
                : <path d={`M ${h0[2]} ${h0[3] - 14} L ${h1[0]} ${h1[3] - 14}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" opacity={clamp(segP * 2 - 1)} />}
            </g>
          )}
          {segTag > 0.001 && <Tag x={D.seg[0]} y={D.seg[1]} text={needK > 0.5 ? 'stretch only what needs it' : 'one segment'} s={19} w={700} o={clamp(segTag) * (P ? 1 - card : 1)} P={P} />}
          {/* the archive and its move */}
          {arcO > 0.001 && <PathD pts={quadPts(a0, ctrl, a1)} o={clamp(arcO) * 0.8} c={WARN} w={2.4} />}
          {vtepO > 0.001 && [S0, S1].map((S, i) => { const [x, y, an] = vPill(S); return <Tag key={i} x={x} y={y} anchor={an} text="VTEP" s={19} o={clamp(vtepO)} glow={i ? bumpK(A, 'learn4', 1.0) : 0} P={P} c={PRI} /> })}
          {archO > 0.001 && <VmChip P={P} x={vx} y={vAt[1]} name="X-ray archive" glyph="vm" o={archO} xray={1} hi={bumpK(A, 'moves2', 0.6, 1.0)} />}
          {tagO > 0.001 && <Tag x={vx} y={vAt[1] + vsz.h / 2 + (P ? 17 : 19)} text={tagText} s={19} w={700} warn={!A.on('changing2')} o={clamp(tagO)} P={P} />}
          {wrapO > 0.001 && <PartsChip x={cAt[0]} y={cAt[1]} parts={['VNI', 'frame']} s={19} h={30} o={clamp(wrapO)} />}
          {caution > 0.001 && <Tag x={D.caution[0]} y={D.caution[1]} anchor={P ? 'start' : 'middle'} text="caution" s={19} warn o={clamp(caution) * (1 - A.p('learn4', 0.3))} P={P} />}
          {bcO > 0.001 && <g opacity={bcO}><circle cx={bcAt[0]} cy={bcAt[1]} r={P ? 26 : 34} fill="none" stroke={WARN} strokeWidth="3" /><circle cx={bcAt[0]} cy={bcAt[1]} r={P ? 14 : 18} fill="none" stroke={WARN} strokeWidth="2.4" /></g>}
          {loop > 0.001 && <StoryGlyph kind="loop" x={D.loop[0]} y={D.loop[1]} s={P ? 1.4 : 1.8} c={WARN} o={loop} />}
          {unwO > 0.001 && (() => {
            const [lx0, ly0] = S1.lf[0]
            return <PartsChip x={P ? lx0 + 70 : lx0 + 105} y={ly0 - (P ? 0 : 35)} parts={['VNI', 'frame']} s={19} h={30} o={unwO} partO={[1 - unw, 1]} partDy={[-30 * unw, 0]} hi={[0, bumpK(A, 'unwraps4', 0.9, 0.5)]} />
          })()}
          {shareO > 0.001 && (() => {
            const pts = P ? [[516, 610], [526, 610], [526, 176], [518, 176]] : [[520, 140], [430, 140], [430, 262], [214, 262]]
            const at = pointAlong(pts, shareK)
            return (
              <g>
                <PathD pts={pts} p={Math.min(1, shareK * 1.4)} c={PRI} w={2.4} head />
                {shareK < 0.98 && <g opacity={shareO}><rect x={at[0] - 16} y={at[1] - 11} width="32" height="22" rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><path d={`M ${at[0] - 10} ${at[1] - 4} L ${at[0] + 10} ${at[1] - 4} M ${at[0] - 10} ${at[1] + 3} L ${at[0] + 6} ${at[1] + 3}`} stroke={PRI} strokeWidth="1.8" /></g>}
              </g>
            )
          })()}
          {floodO > 0.001 && (
            <g opacity={floodO}>
              <Tag x={P ? 300 : 480} y={P ? 330 : 214} anchor={P ? 'start' : 'middle'} text="flood" s={19} w={700} dash P={P} />
              <XBadge x={P ? 300 + tagW('flood', 19) + 16 : 480 + tagW('flood', 19) / 2 + 16} y={P ? 330 : 214} s={0.6} tone="neutral" />
            </g>
          )}
          {card > 0.001 && (
            <g opacity={card}>
              <rect x={CD[0]} y={CD[1]} width={CD[2] - CD[0]} height={CD[3] - CD[1]} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              <Glow x0={CD[0] + 6} y0={CD[1] + 4} w={CD[2] - CD[0] - 12} h={28} k={bumpK(A, 'bgp4', 1.0)} />
              <Txt x={CD[0] + 16} y={CD[1] + 24} s={fs} w={800} anchor="start">{bgp > 0.001 ? 'MAC → VTEP · via BGP EVPN' : 'MAC → VTEP'}</Txt>
              <Txt x={CD[0] + 16} y={CD[1] + 48} s={19} w={700} anchor="start">{typ(ROW1, r1)}</Txt>
              <Txt x={CD[0] + 16} y={CD[1] + 70} s={19} w={700} anchor="start">{typ(ROW2, r2)}</Txt>
            </g>
          )}
          {nameOnly > 0.001 && <Tag x={D.nameOnly[0]} y={D.nameOnly[1]} anchor={D.nameOnly[2]} text="name only" s={19} w={600} o={clamp(nameOnly)} P={P} />}
        </g>
      )}
      {/* the shipping container */}
      <ShipBox P={P} A={A} o={ship} />
      {ship > 0.001 && SHIP_TAGS.map(([k, icon, text], i) => {
        const o = A.p(k, 0.35) * tagsO
        if (o <= 0.001) return null
        const y = SG.rows[i]
        return <g key={i} opacity={o}><ShipIcon kind={icon} x={SG.iconX} y={y - 6} /><Txt x={SG.textX} y={y} s={fs} w={800} anchor="start">{text}</Txt></g>
      })}
      {breaks > 0.001 && <Tag x={SG.breaks[0]} y={SG.breaks[1]} anchor={SG.breaks[2]} text="where it breaks" s={fs} warn o={clamp(breaks)} P={P} />}
      {okCar > 0.001 && <OkDot x={SG.ok[0]} y={SG.ok[1]} r={12} o={clamp(okCar)} />}
      {bar > 0.001 && (() => {
        const [x, y, w, h] = SG.bar
        const ext = 50 * grow
        return (
          <g opacity={bar}>
            <rect x={x} y={y} width={w} height={h} rx="6" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="2.2" />
            <Txt x={x + w / 2} y={y + h / 2 + 7} s={19} w={800}>frame</Txt>
            {ext > 0.5 && <rect x={x + w + 2} y={y} width={ext} height={h} rx="5" fill={tint(WARN, 45)} stroke={WARN} strokeWidth="2.2" />}
            <Txt x={x + w + 60} y={y + h / 2 + 7} s={fs} w={900} anchor="start" fill={WARN} o={clamp(grow * 2 - 1)}>+ 50</Txt>
          </g>
        )
      })()}
      {mtu > 0.001 && <Txt x={SG.raise[0]} y={SG.raise[1]} s={fs} w={800} anchor={SG.raise[2]} o={mtu}>→ raise the MTU</Txt>}
      {/* top lane */}
      <DockChip P={P} text={WB_DOCK_18B[1][0]} o={dockO * (1 - job)} />
      <DockChip P={P} text={WB_DOCK_18B[1][1]} mark="done" o={dockO * job} hi={bumpK(A, 'job2', 1.0)} />
      {promised > 0.001 && <DockChip P={P} text="from step one: how Leaf1 knew" x={P ? undefined : 920} anchor={P ? undefined : 'end'} o={promised} />}
    </g>
  )
}


registerAnims({
  'wrap-open': WrapOpen,
  'vxlan-why': VxlanWhy,
  'vxlan-wrap': VxlanWrap,
  'vxlan-walk': VxlanWalk,
  'headers-mtu': HeadersMtu,
  'vxlan-tenants': VxlanTenants,
  'dci': Dci,
})
