'use client'
// Chapter 2.3 Part 2 scenes, file e: psk, roles, login, leaver, guest, portal.
// Source of truth: docs/video-plans/network-plus-2-3b.md (APPROVED v2), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (docs/video-plans/network-plus-2-3.md). Cue keys come from ch-2-3b-lesson.js. Shared
// drawings: np-2-3.js (ApCell, Client), np-1-4.js (LogLines, MsgLadder, LabStrip), np-1-5.js (DockChip), np-1-6.js (Dev,
// Lt, Hull, Link, L3Badge, StoryGlyph), np-1-7.js (StepList), np-2-1a.js (CmdCard, TagPill, TopChip), np-1-2.js (Glyph).
// - `psk-problems` (psk): HqAir `lot` callback, the two models' heads, the problems list, Client badges
// - `dot1x-roles` (roles): RoleRow (supplicant / authenticator / authentication server, then the headquarters names)
// - `dot1x-steps` (login): Ladder3, the shared Rail (four steps), CertCard, the TLS tube, the key's path
// - `dot1x-leaver` (leaver): VsRows (PSK vs Enterprise), HqAir `lot` callback with the directory panel, PromiseRow
// - `guest-layers` (guest): HqAir `guest`, StepList (the five layers), CmdCard (GUEST-IN)
// - `captive-portal` (portal): MsgLadder, PhoneScreen, the Rail's step badges, HqAir `summary`, LabStrip
// Drawings that live here (exported): HqAir + hqGeo + hqPoint + hqPath + WlcBox (the headquarters map, SIX full-size layouts:
// lot, guest, summary, join, local, branch; used by np-2-3d and np-2-3f), Rail (+ railGeo), VsRows (+ vsGeo), RoleRow,
// Ladder3, CertCard, PhoneScreen, SensorGlyph.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, Hull, L3Badge, StoryGlyph, halfOf, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { ApCell, Client, AP_S, CLIENT_S, clientHalf } from '@/components/guide/lessonAnims/np-2-3'
import { TagPill, CmdCard, TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { LabStrip, MsgLadder } from '@/components/guide/lessonAnims/np-1-4'
import { StepList } from '@/components/guide/lessonAnims/np-1-7'
import { KeyChip, keyChipW, PromiseRow, ClientList } from '@/components/guide/lessonAnims/np-2-3d'

const { Txt, XBadge, Burst, Check, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', FAULT = 'var(--error)'
const FAULT_TEXT = 'var(--error-text)', SURF = 'var(--surface)', PURPLE = 'var(--purple-text)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// bold UI-font width (np-1-8 textW runs ≈ 10% short at 800)
export const bw = (text, s = 19, w = 700) => textW(text, s) * (w >= 800 ? 1.12 : 1.04)
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
const x0Of = (x, w, anchor) => (anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x)
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const polyLen = pts => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)
// a polyline offset sideways by d (for the CAPWAP tubes' two lines)
function offsetPts(pts, d) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [p[0] - ((b[1] - a[1]) / L) * d, p[1] + ((b[0] - a[0]) / L) * d]
  })
}
// the part of a polyline from 0 to q (0..1 of its length)
function partPts(pts, q) {
  const L = polyLen(pts), out = [pts[0]]
  let d = L * clamp(q)
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    if (d >= s) { out.push(pts[i]); d -= s; continue }
    out.push(lerpP(pts[i - 1], pts[i], s ? d / s : 0))
    break
  }
  return out
}

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers that tolerate a cue the scene doesn't define (A.since is ±Infinity for a cue in another beat)
const has = (A, k) => !!k && A.has(k)
const on = (A, k, d = 0) => has(A, k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
// a cue from an earlier beat reads as long past (1e6), so staggers and holds computed from it stay settled
const since = (A, k) => { if (!has(A, k)) return -Infinity; const s = A.since(k); return s === Infinity ? 1e6 : s }
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// a glow that lasts while a cue is "current": rises on k, falls on the next cue (or after hold seconds)
const glowOn = (A, k, hold = 1.6) => { const s = since(A, k); return Number.isFinite(s) && s >= 0 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const burstAt = (A, k, x, y, opts = {}) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst key={`bu-${k}-${x}-${y}`} x={x} y={y} s={A.since(k) - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} color={opts.color} up={opts.up} /> : null)

// ---------------------------------------------------------------------------------------------------------------------
// small shared drawings
// a soft "glow" (≥ 0.4 s): a ≤ 10% tint + a 2-unit outline, so the text inside keeps its contrast
export function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 5 }) {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.03 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2, W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return (
    <g opacity={clamp(k)}>
      <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.09} />
      <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill="none" stroke={c} strokeWidth="2" />
    </g>
  )
}
// an opaque pill (y = its vertical centre; text 19 / 800); tone warn | ok | fault | sec | neutral; dash = a ghost / slot
export function Pill({ x, y, text, p = 1, o = 1, s = 19, anchor = 'middle', hi = 0, tone, dash, strike = 0, check = 0, xMark = 0, w: fw, icon, iconW = 0 }) {
  if (!(o > 0.001) || !text) return null
  const w = (fw || bw(text, s, 800)) + 24 + iconW
  const h = s + 13
  const x0 = x0Of(x, w, anchor)
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'fault' ? FAULT : tone === 'sec' || dash ? SEC : PRI
  return (
    <g opacity={o} data-obj="tag">
      <Glow x={x0} y={y - h / 2} w={w} h={h} k={hi} rx={h / 2} c={tone === 'ok' ? OK : tone === 'fault' ? FAULT : WARN} />
      <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill={tone === 'warn' ? `color-mix(in srgb, ${WARN} 14%, var(--surface))` : SURF} stroke={c} strokeWidth="2" strokeDasharray={dash ? '6 5' : undefined} />
      {icon && <g transform={`translate(${x0 + 12 + iconW / 2} ${y})`}>{icon}</g>}
      <Txt x={x0 + 12 + iconW} y={y + s * 0.36} s={s} w={800} anchor="start" fill={tone === 'fault' ? FAULT_TEXT : dash ? SEC : PRI}>{typ(text, p)}</Txt>
      {strike > 0.001 && <line x1={x0 + 8} y1={y} x2={mix(x0 + 8, x0 + w - 8, clamp(strike))} y2={y} stroke={SEC} strokeWidth="2.6" />}
      {check > 0.001 && <OkDot x={x0 + w + 4} y={y} o={check} r={11} />}
      {xMark > 0.001 && <XBadge x={x0 + w + 4} y={y} s={0.6} o={xMark} tone="neutral" />}
    </g>
  )
}
// a ✓ disc (success)
export function OkDot({ x, y, r = 11, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y})`}>
      <circle r={r} fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.38}`} fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a chip riding a path: a rounded box (text 19 / 800; mono = a fixed-width box for scrambled text), or a dot when `text` is empty
export function RideChip({ x, y, text, o = 1, tone, dash, s = 19, hi = 0, mono }) {
  if (!(o > 0.001)) return null
  if (!text) return <circle cx={x} cy={y} r={8} fill={tone === 'warn' ? WARN : tone === 'fault' ? FAULT : PRI} opacity={o} />
  const W = (mono ? monoW(text, s) : bw(text, s, 800)) + 22, H = s + 9
  const c = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : tone === 'ok' ? OK : SEC
  return (
    <g opacity={o} data-obj="chip">
      <Glow x={x - W / 2} y={y - H / 2} w={W} h={H} k={hi} rx={8} />
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="8" fill={tone === 'warn' ? `color-mix(in srgb, ${WARN} 14%, var(--surface))` : SURF} stroke={c} strokeWidth="2.4" strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={x} y={y + s * 0.36} s={s} w={800} mono={mono} fill={tone === 'fault' ? FAULT_TEXT : PRI}>{text}</Txt>
    </g>
  )
}
// a line of text typed in (halo by default, so a line behind never cuts a word), with an optional glow and a strike
export function TLine({ x, y, text, p = 1, o = 1, anchor = 'start', s = 19, w = 700, hi = 0, fill = PRI, mono, halo = true, strike = 0, warnBox = 0 }) {
  if (!(o > 0.001) || !text || !(p > 0.001)) return null
  const full = String(text)
  const W = mono ? monoW(full, s) : bw(full, s, w)
  const x0 = x0Of(x, W, anchor)
  const shown = typ(full, p)
  return (
    <g opacity={o}>
      {warnBox > 0.001 && <rect x={x0 - 6} y={y - s - 2} width={W + 12} height={s + 10} rx="6" fill="none" stroke={WARN} strokeWidth="2" strokeDasharray="5 4" opacity={clamp(warnBox)} />}
      <Glow x={x0 - 2} y={y - s} w={W + 4} h={s + 6} k={hi} rx={6} pad={3} />
      {halo
        ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill} mono={mono}>{shown}</Lt>
        : <Txt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill} mono={mono}>{shown}</Txt>}
      {strike > 0.001 && <line x1={x0 - 3} y1={y - s * 0.32} x2={mix(x0 - 3, x0 + W + 3, clamp(strike))} y2={y - s * 0.32} stroke={SEC} strokeWidth="2.6" />}
    </g>
  )
}
// a key glyph (a secret the device holds, A2)
export function KeyGlyph({ x, y, s = 1, o = 1, c = PRI, grey = 0 }) {
  if (!(o > 0.001)) return null
  const col = grey > 0.5 ? SEC : c
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-7" cy="0" r="6" fill="none" stroke={col} strokeWidth="2.6" />
      <path d="M -1 0 L 11 0 M 7 0 L 7 5 M 11 0 L 11 4" fill="none" stroke={col} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}
// a person glyph (one login / one leaver)
export function PersonGlyph({ x, y, s = 1, o = 1, c = PRI, dashed }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeDasharray={dashed ? '4 3' : undefined}>
      <circle cx="0" cy="-8" r="6" />
      <path d="M -11 13 Q -11 0 0 0 Q 11 0 11 13" />
    </g>
  )
}
// a small sensor (leaver b5): a disc with two arcs
export function SensorGlyph({ x, y, s = 1, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="sensor">
      {hi > 0.001 && <circle r="24" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x="-15" y="-15" width="30" height="30" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <circle cx="0" cy="3" r="4" fill={PRI} />
      <path d="M -7 -4 A 9 9 0 0 1 7 -4 M -10 -8 A 14 14 0 0 1 10 -8" fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

// ====================================================================================================================
// WlcBox — the wireless LAN controller (WLC-2504): a flat rack appliance with a Wi-Fi mark and three LEDs.
// half = [38, 17] × s. hi = soft glow; ghost = dashed outline.
// ====================================================================================================================
export const WLC_HALF = [38, 17]
export function WlcBox({ x, y, s = 1, o = 1, hi = 0, ghost = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const hw = WLC_HALF[0] * s, hh = WLC_HALF[1] * s
  const blink = reduced ? 1 : 0.55 + 0.45 * Math.cos(t * 3)
  return (
    <g opacity={o} data-obj="controller">
      {hi > 0.001 && <rect x={x - hw - 8} y={y - hh - 8} width={hw * 2 + 16} height={hh * 2 + 16} rx="12" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x={x - hw} y={y - hh} width={hw * 2} height={hh * 2} rx={6 * s} fill={ghost > 0.5 ? 'none' : SURF} stroke={ghost > 0.5 ? SEC : PRI} strokeWidth="2.6" strokeDasharray={ghost > 0.5 ? '6 5' : undefined} />
      {ghost <= 0.5 && (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <g fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round">
            <path d="M -27 4 A 8 8 0 0 1 -15 4" /><path d="M -31 -1 A 14 14 0 0 1 -11 -1" />
          </g>
          <circle cx="-21" cy="7" r="2.6" fill={PRI} />
          {[0, 10, 20].map((dx, i) => <circle key={dx} cx={dx + 6} cy="0" r="3.2" fill={i === 0 ? OK : PRI} opacity={i === 0 ? blink : 0.55} />)}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// HqAir + hqGeo — the headquarters map (Labs 31–34), six full-size layouts (A8: never scaled).
// ====================================================================================================================
// hqGeo(P, layout, { from, k }) → { layout, nodes, links, tubes, hulls, gates, outline, lot, boxes, wan, cloud, fence, ssid }
//   layouts: 'lot' (open, psk, leaver) | 'guest' (guest) | 'summary' (portal b8–b9) | 'join' (join, compact) | 'local'
//   (local b0–b3) | 'branch' (local b4–b6). `from` + `k` (0..1) = a match-cut morph: every node in both layouts glides
//   from its `from` place to its `layout` place; a node in only one layout fades with (1 − k) / k.
// nodes[id] = { type, x, y, s, name, nameAt [x, y, anchor], sub, subAt, kind, ap (clients: the AP their air link goes
//   to), cell { rx, ry } (APs) }. types: 'switch' | 'pc' | 'server' (np-1-6 Dev), 'wlc' (WlcBox), 'ap' (ApCell; kind
//   'ap' | 'lap'), 'client' (np-2-3 Client; kind laptop | tablet | phone | printer | reader).
// Node ids by layout:
//   lot:     CoreSW, ap1, ap2 (unnamed access points), t1, t2 ("tablet"), StaffLaptop, laptop, printer, vetPhone
//   guest:   CoreSW, LAP2, StaffPC2, AuthServer (desktop only), GuestPhone, phone2, phone3 (o 0 by default)
//   summary: CoreSW, StaffPC2, LAP2, GuestPhone
//   join:    WLC1, CoreSW, LAP1, LAP2, StaffLaptop (o 0 by default)
//   local:   WLC1, CoreSW, StaffPC2, LAP1, LAP2, StaffLaptop, GuestPhone
//   branch:  WLC1, CoreSW, bAP ("access point", a lap), bSW ("switch"), bPrinter ("printer")
// links[id] = { a, b, pts, port: { text, at } }: wired links (ids 'CoreSW-LAP1' etc.; the WLC1–CoreSW link is 'gi01').
// tubes { lap1, lap2 } = the CAPWAP path's points (LAP → CoreSW → WLC1); tubeLabels { above: [x, y], below: [x, y] }.
//
// HqAir({ P, t, reduced, layout, morph { from, k }, o, nodes, links, ports, hulls, tubes, tubeLabels, gates, chips,
//   fence, cloud, l3, outline, lot, car, ssidTag, boxes, wan, under, children })
// - nodes { id: overrides }: o (default 1; phone2 / phone3 / StaffLaptop in join default 0), hi, at [x, y] (move it),
//   nameO / name / nameAt, subO / sub; Dev nodes also dark / ghost / q / dead; APs take every ApCell prop (`cell: {}` =
//   the layout's size; a cell is drawn only when the scene passes one; `ssid`, `ch`, `gate`, `whatIf`, `arcs`…); clients
//   take every Client prop (keyChip, badge, tag, bars, dropped, ghost, kind…) plus `air` (their air link, drawn by HqAir:
//   { o (default 1), p, style 'dotted' | 'solid' | 'warn' (amber dashed), hi, x (neutral ✕ 0..1), xAt (0..1 along),
//   fault (red ✕), q (a "?" pill on it), to (another AP id), ok (✓ 0..1 at its middle) }).
// - links { id: { o, p, hi, dash, flow, dir, stop, warn } } (dash = a dashed line; warn = amber); ports { linkId: { text
//   (default the layout's port), o (default 0), hi, at (0..1 along) } } — the Gi0/1 tag sits at 30% by default; while
//   tubes show, pass `at: 0.85` (motion M16) or `o: 0`.
// - hulls { v60 | v30 | v10 | any: { o, p, glow, pts | rect, label, labelO, labelP, labelAt [x, y, anchor] } } — defaults
//   per layout (guest v30, join v60, local v60 / v10).
// - tubes { lap1 | lap2: { o, p (draw from the LAP), hi, flow } } (no padlock: a scene draws its own on the span);
//   tubeLabels { above | below: { text, o, p, at } } (desktop above y − 26 / below y + 32 of the span; phones pass `at`).
// - gates { guestIn: { o, text, sub, subO, hi, at [x, y], side, textDx (default 0: nudges the label away from the gate so a
//   chip parked on it stays clear) } } — the GUEST-IN gate on CoreSW's VLAN 30 side.
// - chips [{ path: [nodeId | [x, y], …], p (0..1 along the path), text ('' = a dot), o, tone, dash, hi, stop (neutral ✕ at
//   the chip), dy }] — packets riding wired + air paths (centre to centre).
// - fence { o, tag, tagO, hi } (StaffPC2 + AuthServer's dashed fence; guest layout); cloud { o, label, labelO, labelP, hi,
//   glyph 'dashboard', path (0..1: a dashed path from CoreSW, guest) }; l3 0..1 or { o, hi } (CoreSW's L3 badge).
// - lot layout: outline { o, label ('Headquarters'), labelP, labelO, dim (0..1 → 40%) }, lot { o, labelO } (the parking
//   bay + "parking lot"), car { o, p (slide into the bay) }, ssidTag { text, o, p, hi, at } (the SSID under the cells).
// - branch layout: boxes { hq | branch: { o, titleO, hi } }, wan { o, p, warn, dash, hi, label, labelO, sub, subO }.
// - under: drawn after the hulls and cells (before the links); children: drawn last.
const ID = ['ap1', 'ap2']
function nodeDefs(P, layout) {
  const sw = P ? 0.8 : 0.9
  const apS = AP_S(P), cS = CLIENT_S(P)
  const N = {}
  const add = (id, o) => { N[id] = { s: o.type === 'client' ? cS : o.type === 'ap' ? apS : o.type === 'wlc' ? (P ? 0.85 : 1) : sw, ...o } }
  const devName = (x, y, type, s, side = 'below') => {
    const [hw, hh] = type === 'wlc' ? [WLC_HALF[0] * s, WLC_HALF[1] * s] : halfOf(type, s)
    if (side === 'above') return [x, y - hh - 10, 'middle']
    if (side === 'right') return [x + hw + 10, y + 7, 'start']
    if (side === 'left') return [x - hw - 10, y + 7, 'end']
    return [x, y + hh + 22, 'middle']
  }
  const sub = nm => [nm[0], nm[1] + 24, nm[2]]
  const sw_ = (x, y, side = 'below') => add('CoreSW', { type: 'switch', x, y, name: 'CoreSW', nameAt: devName(x, y, 'switch', sw, side) })
  const pc = (x, y) => { const nm = devName(x, y, 'pc', sw); add('StaffPC2', { type: 'pc', x, y, name: 'StaffPC2', nameAt: nm, sub: '10.61.10.10', subAt: sub(nm) }) }
  const wlc = (x, y, side = 'below') => { const s = P ? 0.85 : 1; const nm = devName(x, y, 'wlc', s, side); add('WLC1', { type: 'wlc', x, y, s, name: 'WLC1', nameAt: nm, sub: '10.61.60.2', subAt: sub(nm) }) }
  const ap = (id, x, y, opts = {}) => add(id, { type: 'ap', kind: 'ap', x, y, ...opts })
  const lapRight = (x, y) => [x + (P ? 30 : 42), y + 7, 'start']
  const cl = (id, kind, x, y, name, apId, opts = {}) => add(id, { type: 'client', kind, x, y, name, ap: apId, ...opts })
  if (layout === 'lot') {
    if (!P) {
      sw_(320, 126)
      ap('ap1', 180, 240, { cell: { rx: 120, ry: 80 } }); ap('ap2', 460, 240, { cell: { rx: 120, ry: 80 } })
      const names = ['tablet', 'tablet', 'StaffLaptop', 'laptop', 'printer']
      ;[['t1', 'tablet', 110], ['t2', 'tablet', 210], ['StaffLaptop', 'laptop', 320], ['laptop', 'laptop', 430], ['printer', 'printer', 530]]
        .forEach(([id, kind, x], i) => cl(id, kind, x, 380, names[i], i < 3 ? 'ap1' : 'ap2', { nameAt: [x, 420, 'middle'] }))
      cl('vetPhone', 'phone', 700, 330, 'vet’s phone', 'ap2', { nameAt: [700, 374, 'middle'] })
    } else {
      sw_(270, 120)
      N.CoreSW.nameAt = [270, 166, 'middle']
      ap('ap1', 150, 220, { cell: { rx: 100, ry: 70 } }); ap('ap2', 390, 220, { cell: { rx: 100, ry: 70 } })
      ;[['t1', 'tablet', 62, 'tablet'], ['t2', 'tablet', 145, 'tablet'], ['StaffLaptop', 'laptop', 230, 'laptop'], ['laptop', 'laptop', 400, 'laptop'], ['printer', 'printer', 474, 'printer']]
        .forEach(([id, kind, x, nm], i) => cl(id, kind, x, 350, nm, i < 3 ? 'ap1' : 'ap2', { nameAt: [x, 388, 'middle'] }))
      cl('vetPhone', 'phone', 300, 520, 'vet’s phone', 'ap2', { nameAt: [300, 566, 'middle'] })
    }
  } else if (layout === 'guest') {
    if (!P) {
      sw_(480, 140, 'above'); pc(820, 140)
      ap('LAP2', 630, 300, { kind: 'lap', name: 'LAP2', nameAt: [672, 286, 'start'], cell: { rx: 140, ry: 80 } })
      const nm = [860, 342, 'middle']
      add('AuthServer', { type: 'server', x: 860, y: 300, name: 'AuthServer', nameAt: nm, sub: '10.61.10.5', subAt: [860, 366, 'middle'] })
      cl('GuestPhone', 'phone', 680, 370, 'GuestPhone', 'LAP2', { nameAt: [680, 414, 'middle'] })
      cl('phone2', 'phone', 550, 352, '', 'LAP2', { o0: 0 }); cl('phone3', 'phone', 742, 350, '', 'LAP2', { o0: 0 })
    } else {
      sw_(270, 150, 'above'); pc(450, 150)
      ap('LAP2', 390, 330, { kind: 'lap', name: 'LAP2', nameAt: lapRight(390, 330), cell: { rx: 120, ry: 72 } })
      cl('GuestPhone', 'phone', 440, 390, 'GuestPhone', 'LAP2', { nameAt: [440, 430, 'middle'] })
      cl('phone2', 'phone', 320, 390, '', 'LAP2', { o0: 0 }); cl('phone3', 'phone', 500, 390, '', 'LAP2', { o0: 0 })
    }
  } else if (layout === 'summary') {
    if (!P) {
      sw_(240, 150, 'left'); pc(420, 150)
      ap('LAP2', 240, 300, { kind: 'lap', name: 'LAP2', nameAt: [240 - 42, 307, 'end'], cell: { rx: 110, ry: 70 } })
      cl('GuestPhone', 'phone', 316, 350, 'GuestPhone', 'LAP2', { nameAt: [316, 396, 'middle'] })
    } else {
      sw_(270, 120, 'above'); pc(450, 120)
      ap('LAP2', 330, 236, { kind: 'lap', name: 'LAP2', nameAt: [360, 243, 'start'] })
      cl('GuestPhone', 'phone', 150, 270, 'GuestPhone', 'LAP2', { nameAt: [150, 314, 'middle'] })
    }
  } else if (layout === 'join' || layout === 'local') {
    const loc = layout === 'local'
    if (!P) {
      if (loc) { wlc(150, 140); sw_(480, 140, 'above'); pc(820, 140) } else { wlc(110, 140); sw_(340, 140, 'above') }
      const [x1, x2] = loc ? [330, 630] : [210, 460]
      ap('LAP1', x1, 300, { kind: 'lap', name: 'LAP1', nameAt: lapRight(x1, 300), cell: { rx: 110, ry: 80 } })
      ap('LAP2', x2, 300, { kind: 'lap', name: 'LAP2', nameAt: lapRight(x2, 300), cell: { rx: 110, ry: 80 } })
      if (loc) {
        cl('StaffLaptop', 'laptop', 290, 350, 'StaffLaptop', 'LAP1', { nameAt: [290, 386, 'middle'] })
        cl('GuestPhone', 'phone', 680, 350, 'GuestPhone', 'LAP2', { nameAt: [680, 396, 'middle'] })
      } else cl('StaffLaptop', 'laptop', 150, 350, 'StaffLaptop', 'LAP1', { nameAt: [150, 386, 'middle'], o0: 0 })
    } else {
      wlc(90, 150); sw_(270, 150, 'above')
      ap('LAP1', 150, 330, { kind: 'lap', name: 'LAP1', nameAt: [180, 337, 'start'], cell: { rx: 110, ry: 70 } })
      ap('LAP2', 390, 330, { kind: 'lap', name: 'LAP2', nameAt: [420, 337, 'start'], cell: { rx: 110, ry: 70 } })
      if (loc) {
        pc(450, 150)
        cl('StaffLaptop', 'laptop', 110, 382, 'StaffLaptop', 'LAP1', { nameAt: [110, 420, 'middle'] })
        cl('GuestPhone', 'phone', 452, 388, 'GuestPhone', 'LAP2', { nameAt: [452, 430, 'middle'] })
      } else cl('StaffLaptop', 'laptop', 110, 382, 'StaffLaptop', 'LAP1', { nameAt: [110, 420, 'middle'], o0: 0 })
    }
  } else if (layout === 'branch') {
    if (!P) {
      wlc(110, 220); sw_(280, 220)
      ap('bAP', 630, 300, { kind: 'lap', name: 'access point', nameAt: [630, 346, 'middle'] })
      add('bSW', { type: 'switch', x: 760, y: 300, name: 'switch', nameAt: devName(760, 300, 'switch', sw) })
      cl('bPrinter', 'printer', 870, 300, 'printer', null, { nameAt: [870, 346, 'middle'] })
    } else {
      wlc(130, 170); sw_(390, 170)
      N.WLC1.nameAt = [130, 212, 'middle']; N.WLC1.subAt = [130, 236, 'middle']; N.CoreSW.nameAt = [390, 212, 'middle']
      ap('bAP', 110, 450, { kind: 'lap', name: 'access point', nameAt: [110, 492, 'middle'] })
      add('bSW', { type: 'switch', x: 270, y: 450, name: 'switch', nameAt: [270, 492, 'middle'] })
      cl('bPrinter', 'printer', 430, 450, 'printer', null, { nameAt: [430, 492, 'middle'] })
    }
  }
  return N
}
function layoutExtras(P, layout, N) {
  const X = {}
  const L = (a, b, port, pts) => ({ a, b, port, pts: pts || [[N[a].x, N[a].y], [N[b].x, N[b].y]] })
  const links = {}
  const tubes = {}
  if (layout === 'lot') {
    const c = N.CoreSW
    if (!P) {
      links['CoreSW-ap1'] = L('CoreSW', 'ap1', null, [[c.x, c.y], [N.ap1.x, c.y], [N.ap1.x, N.ap1.y]])
      links['CoreSW-ap2'] = L('CoreSW', 'ap2', null, [[c.x, c.y], [N.ap2.x, c.y], [N.ap2.x, N.ap2.y]])
      X.outline = { rect: [40, 90, 600, 440], label: [56, 112] }
      X.lot = { bay: [840, 400], area: [630, 90, 920, 440], label: [840, 456] }
      X.ssid = [320, 340]
    } else {
      links['CoreSW-ap1'] = L('CoreSW', 'ap1', null, [[c.x - 20, c.y + 14], [N.ap1.x, N.ap1.y]])
      links['CoreSW-ap2'] = L('CoreSW', 'ap2', null, [[c.x + 20, c.y + 14], [N.ap2.x, N.ap2.y]])
      X.outline = { rect: [24, 80, 516, 420], label: [40, 102] }
      X.lot = { bay: [440, 530], area: [24, 440, 516, 560], label: [440, 590] }
      X.ssid = [270, 300]
    }
  } else if (layout === 'guest') {
    links['CoreSW-StaffPC2'] = L('CoreSW', 'StaffPC2', 'Fa0/1')
    links['CoreSW-LAP2'] = L('CoreSW', 'LAP2', 'Fa0/6')
    if (N.AuthServer) links['CoreSW-AuthServer'] = L('CoreSW', 'AuthServer', 'Fa0/7')
    if (!P) {
      X.hulls = { v30: { pts: [[500, 188], [560, 176], [790, 212], [790, 414], [476, 414], [476, 236]], labelAt: [488, 440, 'start'] } }
      X.gates = { guestIn: { at: [510, 172], side: 'left' } }
      X.fence = { rect: [770, 100, 934, 384] }
      X.cloud = { at: [650, 78], label: [716, 86, 'start'], path: [[520, 126], [594, 88]] }
      X.l3 = [424, 122]
    } else {
      X.hulls = { v30: { pts: [[252, 182], [326, 182], [514, 252], [514, 446], [262, 446]], labelAt: [24, 400, 'start'] } }
      X.gates = { guestIn: { at: [318, 226], side: 'left' } }
      X.fence = { rect: [384, 104, 516, 224], tagAt: [512, 248, 'end'] }
      X.cloud = { at: [90, 290], label: [24, 334, 'start'], path: [[226, 150], [90, 150], [90, 264]] }
      X.l3 = [216, 134]
    }
  } else if (layout === 'summary') {
    links['CoreSW-StaffPC2'] = L('CoreSW', 'StaffPC2', 'Fa0/1')
    links['CoreSW-LAP2'] = L('CoreSW', 'LAP2', 'Fa0/6')
    X.gates = { guestIn: P ? { at: [300, 172], side: 'left' } : { at: [240, 214], side: 'left' } }
    X.l3 = P ? [216, 104] : [296, 128]
  } else if (layout === 'join' || layout === 'local') {
    links.gi01 = L('WLC1', 'CoreSW', 'Gi0/1')
    links['CoreSW-LAP1'] = L('CoreSW', 'LAP1', 'Fa0/5')
    links['CoreSW-LAP2'] = L('CoreSW', 'LAP2', 'Fa0/6')
    if (N.StaffPC2) links['CoreSW-StaffPC2'] = L('CoreSW', 'StaffPC2', 'Fa0/1')
    const tube = id => [[N[id].x, N[id].y], [N.CoreSW.x, N.CoreSW.y], [N.WLC1.x, N.WLC1.y]]
    tubes.lap1 = tube('LAP1'); tubes.lap2 = tube('LAP2')
    const mx = (N.WLC1.x + N.CoreSW.x) / 2
    X.tubeLabels = P ? { above: [mx, N.CoreSW.y - 18, 'middle'], below: [mx, N.CoreSW.y + 32, 'middle'] } : { above: [N.CoreSW.x - 56, N.CoreSW.y - 26, 'end'], below: [N.WLC1.x + 50, N.CoreSW.y + 32, 'start'] }
    const v60 = P
      ? { pts: [[40, 118], [312, 118], [316, 182], [508, 268], [508, 440], [40, 440]], labelAt: [40, 466, 'start'] }
      : layout === 'local'
        ? { pts: [[100, 106], [530, 106], [752, 228], [752, 384], [208, 384], [100, 176]], labelAt: [104, 414, 'start'] }
        : { pts: [[40, 98], [400, 98], [584, 224], [584, 392], [40, 392]], labelAt: [52, 418, 'start'] }
    X.hulls = { v60 }
    if (layout === 'local') {
      X.hulls.v10 = P ? { pts: [[56, 120], [516, 120], [516, 230], [56, 230]], labelAt: [512, 250, 'end'] } : { pts: [[96, 104], [900, 104], [900, 236], [96, 236]], labelAt: [896, 260, 'end'] }
      X.gates = { guestIn: P ? { at: [330, 242], side: 'right' } : { at: [555, 220], side: 'right' } }
    }
    X.l3 = P ? [N.CoreSW.x + 58, N.CoreSW.y - 22] : [N.CoreSW.x + 66, N.CoreSW.y - 22]
  } else if (layout === 'branch') {
    links.gi01 = L('WLC1', 'CoreSW', 'Gi0/1')
    links['bAP-bSW'] = L('bAP', 'bSW', null)
    links['bSW-bPrinter'] = L('bSW', 'bPrinter', null)
    if (!P) {
      X.boxes = { hq: { rect: [40, 120, 360, 420], title: [56, 146], text: 'Headquarters' }, branch: { rect: [560, 120, 920, 420], title: [576, 146], text: 'branch office' } }
      X.wan = { pts: [[280, 220], [372, 220], [372, 248], [760, 248], [760, 300]], label: [466, 236, 'middle'], sub: [466, 276, 'middle'] }
      X.cloud = { at: [740, 84], label: [672, 92, 'end'] }
    } else {
      X.boxes = { hq: { rect: [24, 80, 516, 250], title: [40, 104], text: 'Headquarters' }, branch: { rect: [24, 360, 516, 600], title: [40, 384], text: 'branch office' } }
      X.wan = { pts: [[390, 170], [390, 232], [270, 232], [270, 450]], label: [282, 300, 'start'], sub: [282, 326, 'start'] }
      X.cloud = { at: [440, 296], label: [390, 300, 'end'] }
    }
    X.l3 = null
  }
  return { ...X, links, tubes }
}
export function hqGeo(P, layout = 'lot', morph) {
  const N = nodeDefs(P, layout)
  const E = layoutExtras(P, layout, N)
  if (!morph || !morph.from || morph.from === layout || !(clamp(dflt(morph.k)) < 0.999)) return { P, layout, nodes: N, ...E }
  const k = clamp(dflt(morph.k))
  const F = nodeDefs(P, morph.from)
  const M = {}
  const lp = (a, b) => (a && b ? [mix(a[0], b[0], k), mix(a[1], b[1], k), b[2]] : b)
  for (const id of new Set([...Object.keys(F), ...Object.keys(N)])) {
    const a = F[id], b = N[id]
    if (a && b) {
      const nx = { ...b, x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), nameAt: lp(a.nameAt, b.nameAt), subAt: lp(a.subAt, b.subAt) }
      if (a.cell && b.cell) nx.cell = { rx: mix(a.cell.rx, b.cell.rx, k), ry: mix(a.cell.ry, b.cell.ry, k) }
      M[id] = nx
    } else if (b) M[id] = { ...b, fadeIn: k }
    else M[id] = { ...a, fadeOut: 1 - k }
  }
  return { P, layout, morphK: k, nodes: M, ...layoutExtras(P, layout, M) }
}
// a node's centre (or a point) in a geometry
export function hqPoint(G, id) { if (Array.isArray(id)) return id; const n = G.nodes[id]; return n ? [n.x, n.y] : null }
export function hqPath(G, ids) { return ids.map(id => hqPoint(G, id)).filter(Boolean) }

function AirLink({ a, b, P, t, reduced, o = 1, p = 1, style = 'dotted', hi = 0, x = 0, xAt = 0.5, fault = 0, q = 0, ok = 0, padA = 22, padB = 30 }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const A0 = [a[0] + ux * padA, a[1] + uy * padA], B0 = [b[0] - ux * padB, b[1] - uy * padB]
  const E = lerpP(A0, B0, clamp(p))
  const c = style === 'warn' ? WARN : PRI
  const dash = style === 'solid' ? undefined : style === 'warn' ? '8 6' : '3 6'
  const mid = lerpP(A0, E, xAt)
  return (
    <g opacity={o}>
      {hi > 0.001 && <line x1={A0[0]} y1={A0[1]} x2={E[0]} y2={E[1]} stroke={style === 'warn' ? WARN : OK} strokeWidth="9" strokeLinecap="round" opacity={0.3 * clamp(hi)} />}
      <line x1={A0[0]} y1={A0[1]} x2={E[0]} y2={E[1]} stroke={c} strokeWidth={style === 'solid' ? 2.8 : 2.4} strokeDasharray={dash} strokeLinecap="round" opacity={style === 'dotted' ? 0.8 : 1} />
      {x > 0.001 && <XBadge x={mid[0]} y={mid[1]} s={0.62} o={x} tone="neutral" />}
      {fault > 0.001 && <XBadge x={mid[0]} y={mid[1]} s={0.62} o={fault} />}
      {ok > 0.001 && <OkDot x={mid[0]} y={mid[1]} o={ok} r={10} />}
      {q > 0.001 && (
        <g opacity={q} transform={`translate(${mid[0]} ${mid[1]})`}>
          <rect x="-15" y="-15" width="30" height="30" rx="15" fill={SURF} stroke={WARN} strokeWidth="2.2" />
          <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
        </g>
      )}
    </g>
  )
}
function Tube({ pts, p = 1, o = 1, hi = 0, flow = 0, t = 0, reduced }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const part = partPts(pts, p)
  if (part.length < 2) return null
  const A = offsetPts(part, -5), B = offsetPts(part, 5)
  const off = reduced ? 0 : -((t * 40) % 16)
  return (
    <g opacity={o} data-obj="tube">
      {hi > 0.001 && <path d={dOf(part)} fill="none" stroke={WARN} strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" opacity={0.25 * clamp(hi)} />}
      <path d={dOf(part)} fill="none" stroke={PURPLE} strokeWidth="10" strokeLinejoin="round" opacity="0.12" />
      <path d={dOf(A)} fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={dOf(B)} fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinejoin="round" />
      {flow > 0.001 && <path d={dOf(part)} fill="none" stroke={PURPLE} strokeWidth="3" strokeDasharray="6 10" strokeDashoffset={off} opacity={flow} />}
    </g>
  )
}
function GateMark({ x, y, o = 1, hi = 0, horiz = true }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="gate">
      {hi > 0.001 && <circle cx={x} cy={y} r="22" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x={x - (horiz ? 7 : 16)} y={y - (horiz ? 16 : 7)} width={horiz ? 14 : 32} height={horiz ? 32 : 14} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {[-6, 0, 6].map(d => (horiz
        ? <line key={d} x1={x - 7} y1={y + d} x2={x + 7} y2={y + d} stroke={PRI} strokeWidth="1.8" />
        : <line key={d} x1={x + d} y1={y - 7} x2={x + d} y2={y + 7} stroke={PRI} strokeWidth="1.8" />))}
    </g>
  )
}
function CloudShape({ x, y, o = 1, dashed = true, hi = 0, glyph }) {
  if (!(o > 0.001)) return null
  const d = `M ${x - 46} ${y + 18} Q ${x - 62} ${y + 18} ${x - 60} ${y + 2} Q ${x - 58} ${y - 14} ${x - 40} ${y - 12} Q ${x - 34} ${y - 30} ${x - 12} ${y - 26} Q ${x + 4} ${y - 38} ${x + 22} ${y - 24} Q ${x + 44} ${y - 28} ${x + 46} ${y - 8} Q ${x + 62} ${y - 4} ${x + 58} ${y + 10} Q ${x + 56} ${y + 20} ${x + 44} ${y + 18} Z`
  return (
    <g opacity={o} data-obj="cloud">
      {hi > 0.001 && <ellipse cx={x} cy={y} rx="72" ry="40" fill={WARN} opacity={0.25 * clamp(hi)} />}
      <path d={d} fill={SURF} stroke={dashed ? SEC : PRI} strokeWidth="2.4" strokeDasharray={dashed ? '7 6' : undefined} strokeLinejoin="round" />
      {glyph === 'dashboard' && <StoryGlyph kind="dashboard" x={x} y={y - 2} s={0.9} />}
    </g>
  )
}
// HqWire({ pts, o, p, hi, dash, flow, dir, stop, warn, t, reduced }) — one wired link in HqAir's style (3-unit
// --text-secondary line; dash = dashed; warn = amber; hi = amber glow; flow = moving dashes; stop = neutral ✕ at the middle)
export function HqWire({ pts, o = 1, p = 1, hi = 0, dash, flow = 0, dir = 1, stop = 0, warn, t = 0, reduced }) {
  if (!(o > 0.001) || !(p > 0.001) || !pts || pts.length < 2) return null
  const part = partPts(pts, p)
  const c = warn ? WARN : SEC
  const off = reduced ? 0 : -((t * 40) % 16) * dir
  return (
    <g opacity={o}>
      {hi > 0.001 && <path d={dOf(part)} fill="none" stroke={WARN} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" opacity={0.3 * hi} />}
      <path d={dOf(part)} fill="none" stroke={c} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dash ? '8 6' : undefined} />
      {flow > 0.001 && <path d={dOf(part)} fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={flow} />}
      {stop > 0.001 && (() => { const m = pointAlong(pts, 0.5); return <XBadge x={m[0]} y={m[1]} s={0.7} o={stop} tone="neutral" /> })()}
    </g>
  )
}
// HqNode({ P, G, id, ov, o, t, reduced }) — one headquarters device exactly as HqAir draws it (G = hqGeo(...); ov = the
// node's overrides as HqAir's `nodes[id]`; o = its final opacity). APs draw only their body (no cell; use ApCell
// layer 'cell' or HqAir for the cell).
export function HqNode({ P, G, id, ov = {}, o = 1, t = 0, reduced }) {
  const n = G.nodes[id]
  if (!n || !(o > 0.001)) return null
  const ns = P ? 19 : 20
  const [x, y] = ov.at || [n.x, n.y]
  const dx = x - n.x, dy = y - n.y
  const shift = a => (a ? [a[0] + dx, a[1] + dy, a[2]] : a)
  const nameAt = ov.nameAt || shift(n.nameAt)
  const name = ov.name ?? n.name
  if (n.type === 'ap') {
    const { cell: _c, at: _a, o: _o, name: _n, nameAt: _na, ...rest } = ov
    return <ApCell P={P} t={t} reduced={reduced} x={x} y={y} s={n.s} kind={n.kind} name={name} nameAt={nameAt} {...rest} o={o} layer="body" />
  }
  if (n.type === 'client') {
    const { air: _a, at: _b, o: _o, name: _n, nameAt: _na, ...rest } = ov
    return <Client P={P} t={t} reduced={reduced} kind={n.kind} x={x} y={y} s={n.s} name={name || undefined} nameAt={nameAt} {...rest} o={o} layer="body" />
  }
  const body = n.type === 'wlc'
    ? <WlcBox x={x} y={y} s={n.s} hi={dflt(ov.hi, 0)} ghost={dflt(ov.ghost, 0)} t={t} reduced={reduced} />
    : <Dev type={n.type} x={x} y={y} s={n.s} t={t} reduced={reduced} hi={dflt(ov.hi, 0)} dark={dflt(ov.dark, 0)} ghost={dflt(ov.ghost, 0)} q={dflt(ov.q, 0)} dead={dflt(ov.dead, 0)} />
  const sub = ov.sub ?? n.sub
  const subAt = ov.subAt || shift(n.subAt)
  return (
    <g opacity={o} data-obj={id}>
      {body}
      {name && nameAt && <TLine x={nameAt[0]} y={nameAt[1]} text={name} o={dflt(ov.nameO)} s={ns} w={800} anchor={nameAt[2] || 'middle'} p={dflt(ov.nameP)} hi={dflt(ov.nameHi, 0)} />}
      {sub && subAt && <TLine x={subAt[0]} y={subAt[1]} text={sub} o={dflt(ov.subO, 0)} p={dflt(ov.subP)} s={19} w={600} anchor={subAt[2] || 'middle'} fill={SEC} hi={dflt(ov.subHi, 0)} />}
    </g>
  )
}
export function HqAir({ P, t = 0, reduced, layout = 'lot', morph, geo, o = 1, nodes = {}, links = {}, ports = {}, hulls = {}, tubes = {}, tubeLabels = {}, gates = {}, chips = [], fence, cloud, l3 = 0, outline, lot, car, ssidTag, boxes = {}, wan, under, children }) {
  if (o <= 0.001) return null
  const G = geo || hqGeo(P, layout, morph)
  const N = G.nodes
  const ns = P ? 19 : 20
  const nodeO = id => {
    const n = N[id]
    const ov = nodes[id] || {}
    let v = dflt(ov.o, dflt(n.o0, 1))
    if (n.fadeIn != null) v *= n.fadeIn
    if (n.fadeOut != null) v *= n.fadeOut
    return v
  }
  const at = id => { const ov = nodes[id] || {}; return ov.at || [N[id].x, N[id].y] }
  const els = []
  // ---- frames: the lot outline, the branch boxes
  if (G.outline && outline !== false) {
    const ol = outline || {}
    const oo = dflt(ol.o) * mix(1, 0.4, clamp(dflt(ol.dim, 0)))
    const [x0, y0, x1, y1] = G.outline.rect
    if (oo > 0.001) els.push(<g key="outline" opacity={oo}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="10 8" />
      <TLine x={G.outline.label[0]} y={G.outline.label[1]} text={ol.label ?? 'Headquarters'} p={dflt(ol.labelP)} o={dflt(ol.labelO)} s={ns} w={800} fill={SEC} />
    </g>)
  }
  if (G.lot && lot !== false) {
    const lo = lot || {}
    const [bx, by] = G.lot.bay
    if (dflt(lo.o) > 0.001) els.push(<g key="lot" opacity={dflt(lo.o)}>
      <path d={`M ${bx - 44} ${by - 30} L ${bx - 44} ${by + 26} L ${bx + 44} ${by + 26} L ${bx + 44} ${by - 30}`} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="8 6" />
      <TLine x={G.lot.label[0]} y={G.lot.label[1]} text="parking lot" o={dflt(lo.labelO)} s={19} w={600} fill={SEC} anchor="middle" />
    </g>)
  }
  if (G.boxes) for (const [id, b] of Object.entries(G.boxes)) {
    const bo = boxes[id] || {}
    const v = dflt(bo.o)
    if (v <= 0.001) continue
    const [x0, y0, x1, y1] = b.rect
    els.push(<g key={`box-${id}`} opacity={v}>
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={dflt(bo.hi, 0)} rx={16} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="10 8" />
      <TLine x={b.title[0]} y={b.title[1]} text={bo.text ?? b.text} o={dflt(bo.titleO)} s={ns} w={800} fill={SEC} />
    </g>)
  }
  // ---- hulls
  for (const [id, hv] of Object.entries(hulls)) {
    const base = (G.hulls || {})[id] || {}
    const h = { ...base, ...hv }
    if (!(dflt(h.o) > 0.001) || (!h.pts && !h.rect)) continue
    els.push(<g key={`hull-${id}`}>
      <Hull pts={h.pts} rect={h.rect} o={dflt(h.o)} p={dflt(h.p)} glow={dflt(h.glow, 0)} c={SEC} />
      {h.label && h.labelAt && <TLine x={h.labelAt[0]} y={h.labelAt[1]} text={h.label} p={dflt(h.labelP)} o={dflt(h.o) * dflt(h.labelO)} s={ns} w={800} anchor={h.labelAt[2] || 'start'} hi={dflt(h.labelHi, 0)} />}
    </g>)
  }
  // ---- cells
  for (const id of Object.keys(N)) {
    const n = N[id]
    if (n.type !== 'ap' || !(nodes[id] || {}).cell) continue
    const v = nodeO(id)
    if (v <= 0.001) continue
    const [x, y] = at(id)
    const cell = { ...(n.cell || {}), ...(nodes[id].cell || {}) }
    els.push(<ApCell key={`cell-${id}`} P={P} x={x} y={y} s={n.s} o={v} cell={cell} layer="cell" />)
  }
  if (under) els.push(<g key="under">{under}</g>)
  // ---- wired links (+ the WAN link), the cloud path
  for (const [id, L] of Object.entries(G.links || {})) {
    const lv = links[id] || {}
    const v = dflt(lv.o) * Math.min(nodeO(L.a), nodeO(L.b))
    if (v <= 0.001) continue
    const pts = L.pts.map((pt, i) => (i === 0 && nodes[L.a]?.at ? nodes[L.a].at : i === L.pts.length - 1 && nodes[L.b]?.at ? nodes[L.b].at : pt))
    els.push(<HqWire key={`link-${id}`} pts={pts} t={t} reduced={reduced} {...lv} o={v} />)
  }
  if (G.wan && wan) {
    const v = dflt(wan.o)
    if (v > 0.001) {
      const part = partPts(G.wan.pts, dflt(wan.p))
      els.push(<g key="wan" opacity={v}>
        {dflt(wan.hi, 0) > 0.001 && <path d={dOf(part)} fill="none" stroke={WARN} strokeWidth="12" strokeLinejoin="round" opacity={0.3 * wan.hi} />}
        <path d={dOf(part)} fill="none" stroke={wan.warn ? WARN : SEC} strokeWidth={wan.warn ? 4 : 3} strokeLinejoin="round" strokeDasharray={wan.dash ? '9 7' : undefined} />
        {wan.label && <TLine x={(wan.labelAt || G.wan.label)[0]} y={(wan.labelAt || G.wan.label)[1]} text={wan.label} p={dflt(wan.labelP)} o={dflt(wan.labelO)} s={ns} w={800} anchor={(wan.labelAt || G.wan.label)[2]} />}
        {wan.sub && <TLine x={G.wan.sub[0]} y={G.wan.sub[1]} text={wan.sub} p={dflt(wan.subP)} o={dflt(wan.subO)} s={19} w={800} anchor={G.wan.sub[2]} fill={wan.warn ? PRI : SEC} warnBox={wan.warn ? 1 : 0} />}
      </g>)
    }
  }
  if (cloud && G.cloud && dflt(cloud.path, 0) > 0.001 && G.cloud.path) {
    els.push(<path key="cloudpath" d={dOf(partPts(G.cloud.path, cloud.path))} fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="7 6" strokeLinejoin="round" opacity={dflt(cloud.o)} />)
  }
  // ---- CAPWAP tubes
  for (const id of ['lap1', 'lap2']) {
    const tv = tubes[id]
    if (!tv || !G.tubes[id]) continue
    els.push(<Tube key={`tube-${id}`} pts={G.tubes[id]} p={dflt(tv.p)} o={dflt(tv.o)} hi={dflt(tv.hi, 0)} flow={dflt(tv.flow, 0)} t={t} reduced={reduced} />)
  }
  // ---- air links (clients → their AP)
  for (const id of Object.keys(N)) {
    const n = N[id]
    if (n.type !== 'client') continue
    const ov = nodes[id] || {}
    const air = ov.air || {}
    const apId = air.to || n.ap
    if (!apId || !N[apId]) continue
    const v = nodeO(id) * dflt(air.o) * Math.min(1, nodeO(apId) + 0.001)
    if (v <= 0.001) continue
    els.push(<AirLink key={`air-${id}`} P={P} t={t} reduced={reduced} a={at(id)} b={at(apId)} {...air} o={v} padA={Math.max(...clientHalf(n.kind, n.s)) * 0.9} padB={P ? 26 : 32} />)
  }
  // ---- the fence (StaffPC2 + servers)
  if (fence && G.fence && dflt(fence.o) > 0.001) {
    const [x0, y0, x1, y1] = G.fence.rect
    els.push(<g key="fence" opacity={dflt(fence.o)}>
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={dflt(fence.hi, 0)} rx={14} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="4 6" />
      {fence.tag && G.fence.tagAt && <TLine x={G.fence.tagAt[0]} y={G.fence.tagAt[1]} text={fence.tag} o={dflt(fence.tagO)} s={19} w={800} anchor={G.fence.tagAt[2]} hi={dflt(fence.tagHi, 0)} />}
    </g>)
  }
  // ---- port tags (on surface pills)
  for (const [id, pv] of Object.entries(ports)) {
    const L = (G.links || {})[id]
    if (!L || !(dflt(pv.o, 0) > 0.001)) continue
    const pt = pointAlong(L.pts, dflt(pv.at, id === 'gi01' ? (P ? 0.55 : 0.3) : 0.5))
    els.push(<Pill key={`port-${id}`} x={pt[0]} y={pt[1]} text={pv.text ?? L.port} o={pv.o * Math.min(nodeO(L.a), nodeO(L.b))} hi={dflt(pv.hi, 0)} />)
  }
  // ---- the cloud
  if (cloud && G.cloud) {
    const v = dflt(cloud.o)
    if (v > 0.001) els.push(<g key="cloud" opacity={v}>
      <CloudShape x={G.cloud.at[0]} y={G.cloud.at[1]} dashed={cloud.dashed !== false} hi={dflt(cloud.hi, 0)} glyph={cloud.glyph} />
      {cloud.label && <TLine x={(cloud.labelAt || G.cloud.label)[0]} y={(cloud.labelAt || G.cloud.label)[1]} text={cloud.label} p={dflt(cloud.labelP)} o={dflt(cloud.labelO)} s={19} w={700} anchor={(cloud.labelAt || G.cloud.label)[2]} fill={SEC} />}
    </g>)
  }
  // ---- nodes
  for (const id of Object.keys(N)) {
    const v = nodeO(id)
    if (v > 0.001) els.push(<HqNode key={id} P={P} G={G} id={id} ov={nodes[id] || {}} o={v} t={t} reduced={reduced} />)
  }
  // ---- CoreSW's L3 badge
  const l3o = typeof l3 === 'object' && l3 ? dflt(l3.o) : l3
  if (G.l3 && l3o > 0.001 && N.CoreSW) {
    const hi = typeof l3 === 'object' && l3 ? dflt(l3.hi, 0) : 0
    els.push(<g key="l3" opacity={nodeO('CoreSW')}>
      {hi > 0.001 && <circle cx={G.l3[0]} cy={G.l3[1]} r="24" fill={WARN} opacity={0.3 * hi} />}
      <L3Badge x={G.l3[0]} y={G.l3[1]} o={l3o} />
    </g>)
  }
  // ---- the SSID tag under the cells (lot)
  if (ssidTag && G.ssid && dflt(ssidTag.o) > 0.001) {
    const [sx, sy] = ssidTag.at || G.ssid
    els.push(<Pill key="ssid" x={sx} y={sy} text={ssidTag.text} p={dflt(ssidTag.p)} o={ssidTag.o ?? 1} hi={dflt(ssidTag.hi, 0)} w={ssidTag.w} />)
  }
  // ---- tube labels
  for (const k of ['above', 'below']) {
    const tl = tubeLabels[k]
    if (!tl || !(dflt(tl.o) > 0.001) || !G.tubeLabels) continue
    const [lx, ly, la] = tl.at || G.tubeLabels[k]
    els.push(<TLine key={`tl-${k}`} x={lx} y={ly} text={tl.text} p={dflt(tl.p)} o={dflt(tl.o)} s={19} w={800} anchor={la || 'middle'} hi={dflt(tl.hi, 0)} />)
  }
  // ---- the GUEST-IN gate
  for (const [id, gv] of Object.entries(gates)) {
    const base = (G.gates || {})[id]
    if (!base || !(dflt(gv.o) > 0.001)) continue
    const [gx, gy] = gv.at || base.at
    const side = gv.side || base.side
    const tx = (side === 'left' ? gx - 24 : gx + 24) + dflt(gv.textDx, 0)
    const an = side === 'left' ? 'end' : 'start'
    els.push(<g key={`gate-${id}`} opacity={dflt(gv.o)}>
      <GateMark x={gx} y={gy} hi={dflt(gv.hi, 0)} horiz={false} />
      {gv.text && <TLine x={tx} y={gy + 7} text={gv.text} p={dflt(gv.textP)} s={19} w={800} anchor={an} hi={dflt(gv.textHi, 0)} />}
      {gv.sub && <TLine x={tx} y={gy + 31} text={gv.sub} p={dflt(gv.subP)} o={dflt(gv.subO)} s={19} w={600} anchor={an} fill={SEC} />}
    </g>)
  }
  // ---- the car (lot)
  if (G.lot && car && dflt(car.o) > 0.001) {
    const [bx, by] = G.lot.bay
    const k = clamp(dflt(car.p))
    els.push(<g key="car" opacity={dflt(car.o)}><StoryGlyph kind="car" x={bx + (1 - k) * (P ? 120 : 140)} y={by} s={1.7} /></g>)
  }
  // ---- chips riding paths
  chips.forEach((c, i) => {
    const v = dflt(c.o)
    if (v <= 0.001) return
    const pts = hqPath(G, c.path || []).map((pt, j) => (typeof c.path[j] === 'string' && nodes[c.path[j]]?.at ? nodes[c.path[j]].at : pt))
    if (pts.length < 2) return
    const pt = pointAlong(pts, clamp(dflt(c.p)))
    els.push(<g key={`chip-${i}`}>
      <RideChip x={pt[0]} y={pt[1] + dflt(c.dy, 0)} text={c.text} o={v} tone={c.tone} dash={c.dash} hi={dflt(c.hi, 0)} />
      {dflt(c.stop, 0) > 0.001 && <XBadge x={pt[0] + (c.text ? bw(c.text, 19, 800) / 2 + 18 : 14)} y={pt[1] + dflt(c.dy, 0)} s={0.62} o={c.stop * v} tone="neutral" />}
      {dflt(c.ok, 0) > 0.001 && <OkDot x={pt[0] + (c.text ? bw(c.text, 19, 800) / 2 + 18 : 14)} y={pt[1] + dflt(c.dy, 0)} o={c.ok * v} />}
    </g>)
  })
  return <g opacity={o} data-obj="headquarters">{els}{children}</g>
}
void ID

// ====================================================================================================================
// Rail — ONE chip-rail component (A9): login's four step chips, design's nine chips, portal's numbered step badges.
// ====================================================================================================================
// Rail({ P, form, chips, slide, current, tags, o })
// - chips [{ text, o, p (typing), solid (0..1: dashed slot → solid chip), hi (glow), pulse (0..1 scale pop), done, y }]
// - form 'login': desktop chips start-anchored in a row from (40, 46) in the top lane (12 apart); phone: ONLY chip
//   `current` (end-anchored at (516, 46), np-2-1a TopChip's look). slide 0..1 moves them to the centre form at s 24 / 800
//   (desktop one row centred at y 280; phone a column x 270, y 220 … 460).
// - form 'design': nine chips, desktop row 1 (six) at y 100 from x 60, row 2 (three) at y 146 from x 60; phone three rows
//   of three at y 96 / 134 / 172 from x 24. tags [{ text, o, row (0 | 1; phone row index 0..2) }] end-anchored right of
//   their row (desktop after the row's last chip + 16; phone at x 504).
// - form 'badges': numbered discs ("1"…"5") at desktop x 120 / phone x 24, each at its chip's `y`.
// railGeo(P, form, chips, slide) → [{ x, y, w, h, s, anchor }] per chip (left x).
export function railGeo(P, form, chips = [], slide = 0) {
  const out = []
  if (form === 'badges') return chips.map(c => ({ x: (P ? 42 : 120) - 16, y: c.y, w: 32, h: 32, s: 19, badge: true }))
  if (form === 'design') {
    const rows = P ? [[0, 1, 2], [3, 4, 5], [6, 7, 8]] : [[0, 1, 2, 3, 4, 5], [6, 7, 8]]
    const ys = P ? [96, 134, 172] : [100, 146]
    rows.forEach((r, ri) => {
      let x = P ? 24 : 60
      r.forEach(i => { if (i >= chips.length) return; const s = 19; const w = Math.max(P ? 100 : 88, bw(chips[i].text || '', s, 800) + 22); out[i] = { x, y: ys[ri], w, h: 30, s, row: ri }; x += w + (P ? 10 : 12) })
    })
    return out
  }
  // login
  const top = []
  let x = 40
  chips.forEach((c, i) => { const w = bw(c.text || '', 19, 800) + 24; top.push({ x, y: 46, w, h: 32, s: 19 }); x += w + 12; void i })
  const cen = []
  if (!P) {
    const ws = chips.map(c => bw(c.text || '', 24, 800) + 32)
    const tot = ws.reduce((a, b) => a + b, 0) + 20 * (chips.length - 1)
    let cx = 480 - tot / 2
    ws.forEach(w => { cen.push({ x: cx, y: 280, w, h: 44, s: 24 }); cx += w + 20 })
  } else chips.forEach((c, i) => { const w = bw(c.text || '', 24, 800) + 32; cen.push({ x: 270 - w / 2, y: 220 + i * 80, w, h: 44, s: 24 }) })
  const k = clamp(slide)
  return chips.map((c, i) => {
    const a = P ? { x: 516 - top[i].w, y: 46, w: top[i].w, h: 32, s: 19 } : top[i]
    const b = cen[i]
    return k <= 0.001 ? a : { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k), s: k > 0.5 ? b.s : a.s }
  })
}
export function Rail({ P, form = 'login', chips = [], slide = 0, current = 0, tags = [], o = 1 }) {
  if (o <= 0.001) return null
  const R = railGeo(P, form, chips, slide)
  const els = []
  chips.forEach((c, i) => {
    const g = R[i]
    if (!g) return
    let v = dflt(c.o)
    if (form === 'login' && P && slide < 0.5) v *= i === current ? 1 : 0
    if (form === 'login' && P && slide >= 0.5) v *= clamp((slide - 0.5) * 2)
    if (v <= 0.001) return
    const sol = clamp(dflt(c.solid, 0))
    const sc = 1 + 0.06 * dflt(c.pulse, 0)
    const cx = g.x + g.w / 2, cy = g.y
    if (g.badge) {
      els.push(<g key={i} opacity={v} transform={`translate(${cx} ${cy}) scale(${sc})`} data-obj="badge">
        {dflt(c.hi, 0) > 0.001 && <circle r="22" fill={WARN} opacity={0.3 * c.hi} />}
        <circle r="16" fill={PURPLE} />
        <Txt x={0} y={7} s={19} w={900} fill="var(--on-accent)">{c.text}</Txt>
      </g>)
      return
    }
    els.push(<g key={i} opacity={v} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`} data-obj="rail chip">
      <Glow x={g.x} y={g.y - g.h / 2} w={g.w} h={g.h} k={dflt(c.hi, 0)} rx={g.h / 2} />
      <rect x={g.x} y={g.y - g.h / 2} width={g.w} height={g.h} rx={g.h / 2} fill={SURF} stroke={sol > 0.5 ? PRI : SEC} strokeWidth="2.2" strokeDasharray={sol > 0.5 ? undefined : '6 5'} opacity={mix(0.6, 1, sol)} />
      {c.done && <OkDot x={g.x + g.w} y={g.y - g.h / 2 + 2} r={9} />}
      <Txt x={cx} y={g.y + g.s * 0.36} s={g.s} w={800} o={mix(0.45, 1, sol)}>{typ(c.text, dflt(c.p))}</Txt>
    </g>)
  })
  tags.forEach((tg, i) => {
    if (!(dflt(tg.o) > 0.001)) return
    const rowChips = R.map((g, j) => (g && g.row === tg.row ? { g, j } : null)).filter(Boolean)
    if (!rowChips.length) return
    const last = rowChips[rowChips.length - 1].g
    const y = last.y + 7
    els.push(P
      ? <TLine key={`tag${i}`} x={504} y={y + 22} text={tg.text} o={dflt(tg.o)} s={19} w={700} anchor="end" fill={SEC} />
      : <TLine key={`tag${i}`} x={last.x + last.w + 16} y={y} text={tg.text} o={dflt(tg.o)} s={19} w={700} fill={SEC} />)
  })
  return <g opacity={o} data-obj="rail">{els}</g>
}

// ====================================================================================================================
// VsRows — the two-column comparison (leaver, ap-compare, design `need`).
// ====================================================================================================================
// VsRows({ P, mode 'vs' | 'need', heads [a, b], short [a, b] (phone prefixes, e.g. 'PSK', 'Ent.'), headO, headHi, rows,
//   y0, pitch, pY0, pPitch, fold (0..1 phone: cards fold to their titles), o })
// - desktop: row labels start-anchored at x 60 (20 / 800), columns centred at x 430 / 760 (19 / 700; a two-line cell is
//   [l1, l2] at a 24 pitch), heads 44 above the first row (20 / 800), a thin divider under each row; rows from y0 (default
//   170) at `pitch` (56).
// - phone: one card per row (x 24–516) from pY0 (96): title (19 / 800) at +26, "short[0]: a" at +50, "short[1]: b" at
//   +74 (a two-line cell on phones: `pa` / `pb` = [l1, l2] adds 24 per extra line; the card grows). Card i + 1 starts
//   max(pPitch, card i's height + 8) below card i: a standard card is 86 tall, so the step is 94 for any pPitch ≤ 94
//   (pPitch only spreads cards further apart); folded cards (fold 1) are 38 tall and step 46.
// - rows [{ label, labelO, labelP, hi, a: { text, p, o, hi, check, x (neutral ✕), strike }, b: {…}, pa, pb, ph (phone title) }]
export function vsGeo(P, { y0, pitch, pY0, pPitch } = {}) {
  return P ? { y0: pY0 ?? 96, pitch: pPitch ?? 86 } : { y0: y0 ?? 170, pitch: pitch ?? 56, cols: [430, 760], lx: 60 }
}
export function VsRows({ P, mode = 'vs', heads = [], short = [], headO = 1, headHi = 0, rows = [], y0, pitch, pY0, pPitch, fold = 0, o = 1 }) {
  if (o <= 0.001) return null
  const G = vsGeo(P, { y0, pitch, pY0, pPitch })
  const els = []
  const cellText = (c, k) => {
    if (!c) return null
    const v = dflt(c.o) * (dflt(c.p) > 0.001 ? 1 : 0)
    if (v <= 0.001) return null
    return { ...c, v, k }
  }
  if (!P) {
    const hy = G.y0 - 44
    if (headO > 0.001) heads.forEach((h, i) => {
      const W = bw(h, 20, 800)
      els.push(<g key={`h${i}`} opacity={headO}>
        <Glow x={G.cols[i] - W / 2 - 6} y={hy - 22} w={W + 12} h={30} k={Array.isArray(headHi) ? dflt(headHi[i], 0) : headHi} rx={10} />
        <Txt x={G.cols[i]} y={hy} s={20} w={800}>{h}</Txt>
        <line x1={G.cols[i] - 140} y1={hy + 12} x2={G.cols[i] + 140} y2={hy + 12} stroke={SEC} strokeWidth="2" />
      </g>)
    })
    rows.forEach((r, i) => {
      const y = G.y0 + i * G.pitch
      const lo = dflt(r.labelO, 0)
      if (lo > 0.001) els.push(<g key={`l${i}`}>
        <Glow x={44} y={y - 24} w={872} h={G.pitch - 14} k={dflt(r.hi, 0)} rx={10} />
        <TLine x={G.lx} y={y} text={r.label} p={dflt(r.labelP)} o={lo} s={20} w={800} halo={false} />
        <line x1={G.lx} y1={y + G.pitch - 36} x2={900} y2={y + G.pitch - 36} stroke="var(--border)" strokeWidth="1.5" opacity={lo} />
      </g>)
      ;['a', 'b'].forEach((k, ci) => {
        const c = cellText(r[k], k)
        if (!c) return
        const lines = Array.isArray(c.text) ? c.text : [c.text]
        const total = lines.join('').length
        let left = Math.round(total * clamp(dflt(c.p)))
        const cx = G.cols[ci]
        const yy = lines.length > 1 ? y - 12 : y
        const W = Math.max(...lines.map(l => bw(l, 19, 700)))
        els.push(<g key={`c${i}${k}`} opacity={c.v}>
          <Glow x={cx - W / 2 - 6} y={yy - 20} w={W + 12} h={lines.length * 24 + 4} k={dflt(c.hi, 0)} rx={8} />
          {lines.map((l, j) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length; return sh && <Txt key={j} x={cx} y={yy + j * 24} s={19} w={700}>{sh}</Txt> })}
          {dflt(c.check, 0) > 0.001 && <OkDot x={cx + W / 2 + 18} y={yy - 7} o={c.check} r={10} />}
          {dflt(c.x, 0) > 0.001 && <XBadge x={cx + W / 2 + 18} y={yy - 7} s={0.56} o={c.x} tone="neutral" />}
          {dflt(c.strike, 0) > 0.001 && <line x1={cx - W / 2 - 4} y1={yy - 6} x2={mix(cx - W / 2 - 4, cx + W / 2 + 4, clamp(c.strike))} y2={yy - 6} stroke={SEC} strokeWidth="2.6" />}
        </g>)
      })
    })
    return <g opacity={o} data-obj="vs rows">{els}</g>
  }
  // phone: stacked cards
  let y = G.y0
  const fk = clamp(fold)
  rows.forEach((r, i) => {
    const lo = dflt(r.labelO, 0)
    const ca = cellText(r.a, 'a'), cb = cellText(r.b, 'b')
    const la = r.pa ? (Array.isArray(r.pa) ? r.pa : [r.pa]) : ca ? [`${short[0]}: ${Array.isArray(ca.text) ? ca.text.join(' ') : ca.text}`] : []
    const lb = r.pb ? (Array.isArray(r.pb) ? r.pb : [r.pb]) : cb ? [`${short[1]}: ${Array.isArray(cb.text) ? cb.text.join(' ') : cb.text}`] : []
    const nA = Math.max(1, r.pa ? la.length : 1), nB = Math.max(1, r.pb ? lb.length : 1)
    const full = 30 + (nA + nB) * 24 + 8
    const h = mix(full, 38, fk)
    const lines = []
    if (fk < 0.5) {
      let ly = y + 50
      const push = (arr, c) => {
        if (!c) { ly += arr.length ? arr.length * 24 : 24; return }
        const total = arr.join('').length
        let left = Math.round(total * clamp(dflt(c.p)))
        arr.forEach((l, j) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length; if (sh) lines.push(<Txt key={`${c.k}${j}`} x={40} y={ly} s={19} w={700} anchor="start" o={c.v * (1 - fk * 2)}>{sh}</Txt>); ly += 24 })
        if (dflt(c.check, 0) > 0.001) lines.push(<OkDot key={`${c.k}ok`} x={500} y={ly - 31} o={c.check} r={10} />)
        if (dflt(c.x, 0) > 0.001) lines.push(<XBadge key={`${c.k}x`} x={500} y={ly - 31} s={0.56} o={c.x} tone="neutral" />)
        if (dflt(c.hi, 0) > 0.001) lines.unshift(<Glow key={`${c.k}g`} x={32} y={ly - 24 * arr.length - 20} w={476} h={24 * arr.length + 2} k={c.hi} rx={6} pad={2} />)
      }
      push(la, ca); push(lb, cb)
    }
    if (lo > 0.001 || ca || cb) els.push(<g key={`pc${i}`}>
      <Glow x={24} y={y} w={492} h={h} k={dflt(r.hi, 0)} rx={12} />
      <rect x={24} y={y} width={492} height={h} rx="12" fill={SURF} stroke={SEC} strokeWidth="1.8" opacity={Math.max(lo, ca ? 1 : 0, cb ? 1 : 0)} />
      <TLine x={40} y={y + 26} text={r.ph || r.label} p={dflt(r.labelP)} o={lo} s={19} w={800} halo={false} />
      {lines}
    </g>)
    else els.push(<rect key={`pc${i}`} x={24} y={y} width={492} height={h} rx="12" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={0.6} />)
    y += Math.max(mix(G.pitch, 46, fk), h + 8)
  })
  return <g opacity={o} data-obj="vs rows">{els}</g>
}

// @@SCENES@@
// a few lines typed one after another (p 0..1 over all of them); `indent` shifts lines after the first
export function TypedLines({ x, y, lines = [], p = 1, o = 1, pitch = 26, s = 19, w = 700, anchor = 'start', fill = PRI, indent = 24, hi = 0 }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const total = lines.join('').length
  const n = Math.round(total * clamp(p))
  const before = lines.map((_, j) => lines.slice(0, j).join('').length)
  return (
    <g opacity={o}>
      {lines.map((l, j) => { const sh = l.slice(0, Math.max(0, n - before[j])); return sh ? <TLine key={j} x={x + (j && anchor === 'start' ? indent : 0)} y={y + j * pitch} text={sh} s={s} w={w} anchor={anchor} fill={fill} hi={hi} /> : null })}
    </g>
  )
}
// ====================================================================================================================
// scene helpers
// ====================================================================================================================
const STAFF = ['t1', 't2', 'StaffLaptop', 'laptop', 'printer']
const LOGIN_NAMES = { t1: 'tablet 1', t2: 'tablet 2', StaffLaptop: 'StaffLaptop', laptop: 'laptop' }
// the open's lot as it stood at its b1 (A8: a callback is literally the same picture)
function lotNodes(P, over = {}) {
  const n = { ap1: { cell: {}, arcs: 1 }, ap2: { cell: {}, arcs: 1 } }
  STAFF.forEach(id => { n[id] = { keyChip: { text: '' } } })
  n.vetPhone = { keyChip: { text: '' }, air: { style: 'solid' } }
  for (const [k, v] of Object.entries(over)) n[k] = { ...(n[k] || {}), ...v, air: { ...((n[k] || {}).air || {}), ...(v.air || {}) } }
  return n
}
const keyAt = (G, id) => { const n = G.nodes[id]; const [, hh] = clientHalf(n.kind, n.s); return [n.x, n.y - hh - 18] }
const badgeAt = (G, id) => { const n = G.nodes[id]; const [hw, hh] = clientHalf(n.kind, n.s); return [n.x + hw, n.y - hh] }
// the dock chip (top lane): "N · title" while open, "✓ N · answer" (swapped at once) when the narration says "done"
function Dock({ P, A, text, doneText, doneKey, o = 1, hiKey }) {
  const done = on(A, doneKey)
  const tx = done ? doneText : text
  return <DockChip P={P} text={tx} mark={done ? 'done' : 'open'} hi={Math.max(bmp(A, hiKey, 1.2), bmp(A, doneKey, 1.4))} o={o} />
}

// ====================================================================================================================
// 10 · psk — One passphrase for everyone (`psk-problems`)
// ====================================================================================================================
function PskProblems({ A, P }) {
  const t = A.t
  const G = hqGeo(P, 'lot')
  const els = []
  // the vet's phone slides to the right (desktop b2 «problems»; phones at b0's first chip, so its link stays clear of the chips)
  const mv = pp(A, P ? 'encryption0' : 'problems2', 0.8)
  const vp0 = [G.nodes.vetPhone.x, G.nodes.vetPhone.y], vp1 = P ? [488, 520] : [880, 440]
  const vAt = lerpP(vp0, vp1, mv)
  const dimP = P ? 1 - 0.6 * pp(A, 'psk0', 0.4) : 1
  const every = since(A, 'every2')
  const qO = id => { const i = STAFF.indexOf(id); return Number.isFinite(every) ? clamp((every - 0.1 * (i < 0 ? 5 : i)) / 0.25) : 0 }
  const qHi = bmp(A, 'passphrase2', 1.4)
  const upd = since(A, 'every3')
  const nodes = lotNodes(P, {
    vetPhone: {
      at: vAt,
      nameAt: P ? [mix(vp0[0], 460, mv), vAt[1] + 46, 'middle'] : undefined,
      air: { o: 1 - pp(A, 'problems2', 0.3) },
      keyChip: { text: '' },
      badge: { mark: '✓', tone: 'fault', o: pp(A, 'problems2', 0.4, 0.6) },
    },
  })
  STAFF.forEach((id, i) => {
    const fl = Number.isFinite(upd) && !A.reduced ? clamp(Math.min((upd - 0.1 * i) / 0.2, (1.1 - (upd - 0.1 * i)) / 0.3)) : (Number.isFinite(upd) && A.reduced ? 0 : 0)
    const kp = keyAt(G, id)
    nodes[id] = { ...nodes[id], badge: { mark: '?', tone: 'neutral', o: qO(id) }, keyChip: { text: '', o: 1 - fl }, tag: { text: 'update', warn: 1, o: P ? 0 : fl, at: [kp[0], kp[1] + 7] }, hi: P ? fl : 0 }
  })
  els.push(<HqAir key="map" P={P} t={t} reduced={A.reduced} layout="lot" o={dimP} nodes={nodes}
    outline={{}} lot={{ o: 1 - pp(A, P ? 'encryption0' : 'problems2', 0.4), labelO: P ? 0 : 1 }}
    car={{ o: 1 - pp(A, P ? 'encryption0' : 'problems2', 0.4) }}
    ssidTag={{ text: P ? 'Brightwater-Staff' : 'Brightwater-Staff · Lab 33', o: P ? 0 : 1 - pp(A, 'problems2', 0.4), at: P ? undefined : [320, 312] }} />)
  // the centre key chip ("one passphrase"; phones: in the SSID's spot)
  // desktop: the open's numbers (np-2-3d OPEN.d keyChip / ssid); phones: in the SSID's spot (the open's band spot holds b0's chips here)
  const kc = P ? [270, 300] : [320, 268]
  els.push(<KeyChip key="kc" x={kc[0]} y={kc[1]} text="one passphrase" o={dimP} hi={bmp(A, 'same1', 1.4)} />)
  els.push(<Pill key="chg" x={P ? kc[0] : kc[0] + keyChipW('one passphrase') / 2 + 8} y={P ? kc[1] - 38 : kc[1] + 22} text="change it" tone="warn" anchor={P ? 'middle' : 'start'} o={pp(A, 'change3', 0.35)} />)
  // the "?" glows on all six (b2 «passphrase»)
  if (qHi > 0.001) [...STAFF].forEach(id => { const [bx, by] = badgeAt(G, id); els.push(<circle key={`qg${id}`} cx={bx} cy={by} r="20" fill={WARN} opacity={0.3 * qHi * dimP} />) })
  // the vet's "?" (its badge slot carries the red ✓), and its "joined" text
  {
    const [hw, hh] = clientHalf('phone', G.nodes.vetPhone.s)
    const qv = Number.isFinite(every) ? clamp((every - 0.5) / 0.25) : 0
    if (qv > 0.001) els.push(<g key="vq" opacity={qv}>
      {qHi > 0.001 && <circle cx={vAt[0] - hw} cy={vAt[1] - hh} r="20" fill={WARN} opacity={0.3 * qHi} />}
      <circle cx={vAt[0] - hw} cy={vAt[1] - hh} r="12.5" fill="var(--background)" stroke={PRI} strokeWidth="2.6" />
      <Txt x={vAt[0] - hw} y={vAt[1] - hh + 7} s={19} w={900}>?</Txt>
    </g>)
    els.push(<TLine key="joined" x={vAt[0] - hw - 10} y={vAt[1] + 7} text="joined" anchor="end" fill={FAULT_TEXT} w={800} o={pp(A, 'problems2', 0.4, 0.6) * (1 - pp(A, 'vets3', 0.3))} />)
    // the vet's key glyph glows (b3 «phones»)
    const pk = bmp(A, 'phones3', 1.4)
    if (pk > 0.001) els.push(<circle key="vkg" cx={vAt[0]} cy={vAt[1] - hh - 18} r="18" fill={WARN} opacity={0.35 * pk} />)
    // "still joins" returns (b3 «vet's»)
    els.push(<Pill key="still" x={P ? 514 : vAt[0] - hw - 8} y={P ? 594 : vAt[1]} text="still joins" tone="fault" anchor="end" o={pp(A, 'vets3', 0.3)} />)
  }
  // b0: two chips, two heads
  const chipO = k => pp(A, k, 0.4) * (1 - pp(A, 'problems2', 0.4))
  const chips = [['encryption0', 'encryption: the frames', 'lock'], ['authentication0', 'authentication: who joins', 'door']]
  chips.forEach(([k, text, g], i) => {
    const icon = <g transform="scale(0.55)"><Glyph kind={g} c={PRI} /></g>
    els.push(<Pill key={`ch${i}`} x={P ? 24 : 620} y={P ? 452 + 36 * i : 112 + 40 * i} text={text} anchor="start" p={tpc(A, k, text)} o={chipO(k)} icon={P ? null : icon} iconW={P ? 0 : 24} />)
  })
  const headO = P ? 1 : 1 - pp(A, 'problems2', 0.4)
  // phones: left-aligned; Enterprise steps out once PSK's own lines start (leaver b0 brings it back, side by side)
  const hp = P ? [[24, 580], [120, 580]] : [[700, 196], [850, 196]]
  const entDim = 1 - (P ? 1 : 0.6) * pp(A, 'preshared1', 0.4)
  const hglow = bmp(A, 'scenario0', 1.6)
  ;[['psk0', 'PSK'], ['enterprise0', 'Enterprise']].forEach(([k, text], i) => {
    const v = pp(A, k, 0.4) * headO * (i === 1 ? entDim : 1)
    els.push(<TLine key={`hd${i}`} x={hp[i][0]} y={hp[i][1]} text={text} anchor={P ? 'start' : 'middle'} s={P ? 20 : 22} w={900} o={v} hi={Math.max(hglow, i === 0 ? bmp(A, 'preshared1', 1.6) : 0)} />)
  })
  // b1: the PSK column (desktop start x 640; phones two lines under the heads)
  const pskLine = [['personal1', '= Personal'], ['same1', ' · = the passphrase']]
  const okLines = [['simple1', '✓ simple'], ['nothing1', P ? ' · ✓ needs just the AP' : '✓ needs: just the AP']]
  if (!P) {
    const l1 = (on(A, 'personal1') ? '= Personal' : '') + (on(A, 'same1') ? ' · = the passphrase' : '')
    const l1p = on(A, 'same1') ? mix(10 / 29, 1, tpc(A, 'same1', pskLine[1][1])) : tpc(A, 'personal1', '= Personal')
    els.push(<TLine key="l1" x={640} y={226} text={on(A, 'same1') ? '= Personal · = the passphrase' : l1} p={on(A, 'same1') ? l1p : 1} o={headO} />)
    okLines.forEach(([k, text], i) => els.push(<TLine key={`ok${i}`} x={640} y={254 + 28 * i} text={text} p={tpc(A, k, text)} o={pp(A, k, 0.2) * headO} />))
  } else {
    const full1 = '= Personal · = the passphrase'
    const p1 = on(A, 'same1') ? mix(10 / 29, 1, tpc(A, 'same1', pskLine[1][1])) : tpc(A, 'personal1', '= Personal') * (10 / 29)
    els.push(<TLine key="l1" x={24} y={608} text={full1} p={p1} o={pp(A, 'personal1', 0.2)} />)
    const full2 = '✓ simple · ✓ needs just the AP'
    const p2 = on(A, 'nothing1') ? mix(8 / 30, 1, tpc(A, 'nothing1', okLines[1][1])) : tpc(A, 'simple1', '✓ simple') * (8 / 30)
    els.push(<TLine key="l2" x={24} y={634} text={full2} p={p2} o={pp(A, 'simple1', 0.2)} />)
  }
  // b2: more people (ghosts), the problems list
  if (!P) {
    const gO = pp(A, 'people2', 0.4) * (1 - pp(A, 'morning2', 0.4))
    if (gO > 0.001) {
      ;[160, 260, 360, 460].forEach((x, i) => els.push(<Client key={`gh${i}`} P={P} kind={i % 2 ? 'laptop' : 'tablet'} x={x} y={490} ghost={1} o={gO * clamp((since(A, 'people2') - 0.12 * i) / 0.3)} />))
      els.push(<Pill key="more" x={530} y={490} text="more people" tone="warn" dash anchor="start" o={gO} />)
    }
  }
  const lx = P ? 24 : 640
  const titleY = P ? 456 : 240
  els.push(<TLine key="ptitle" x={lx} y={titleY} text="Problems" s={P ? 19 : 20} w={900} o={pp(A, 'problems2', 0.4, 0.3)} />)
  els.push(<TLine key="morn" x={lx + (P ? 104 : 112)} y={titleY} text="the vet story" w={600} fill={SEC} o={pp(A, 'morning2', 0.4)} />)
  const probs = P
    ? [['one2', ['1 · can’t tell who is who'], 484], ['two3', ['2 · leaver → change everywhere'], 511], ['three3', ['3 · it spreads: written down, shared'], 538]]
    : [['one2', ['1 · can’t tell who is who'], 276], ['two3', ['2 · someone leaves →', 'change it everywhere'], 320], ['three3', ['3 · it spreads'], 392]]
  // phones have no room for the note / share pictures: the third line types the words instead
  const spread = () => { const N = 36; return on(A, 'shared3') ? mix(29 / N, 1, tpc(A, 'shared3', ' shared')) : on(A, 'written3') ? mix(14 / N, 29 / N, tpc(A, 'written3', ': written down')) : tpc(A, 'three3', '3 · it spreads') * 14 / N }
  probs.forEach(([k, lines, y], i) => els.push(<TypedLines key={`pr${i}`} x={lx} y={y} lines={lines} p={P && i === 2 ? spread() : tpc(A, k, lines.join(''))} o={pp(A, k, 0.2)} />))
  // b3: the ghost leaver, the note, the share arrow
  const lv = since(A, 'leaves3')
  if (Number.isFinite(lv) && lv >= 0) {
    const k = clamp(lv / 1.6)
    els.push(<PersonGlyph key="leaver" x={P ? mix(300, 420, k) : mix(110, 40, k)} y={P ? 440 : 400} s={P ? 0.9 : 1} c={WARN} dashed o={1 - clamp((lv - 1.4) / 0.6)} />)
  }
  if (!P) els.push(<g key="note" opacity={pp(A, 'written3', 0.4)}><StoryGlyph kind="paper" x={78} y={300} s={0.5} /><KeyGlyph x={74} y={300} s={0.8} /></g>)
  if (!P) {
    const sp = pp(A, 'shared3', 0.5)
    if (sp > 0.001) els.push(<g key="share" opacity={1}>
      <line x1={78} y1={290} x2={mix(78, 96, sp)} y2={mix(290, 268, sp)} stroke={PRI} strokeWidth="2.4" />
      <PersonGlyph x={104} y={250} s={0.8} o={sp} />
    </g>)
  }
  els.push(<Dock key="dock" P={P} A={A} text="1 · Vet who left" hiKey="job0" />)
  return <g>{els}</g>
}

registerAnims({
  'psk-problems': PskProblems,
  'dot1x-leaver': DotLeaver,
  'guest-layers': GuestLayers,
  'captive-portal': CaptivePortal,
  'dot1x-roles': DotRoles,
  'dot1x-steps': DotSteps,
})

// ====================================================================================================================
// 13 · leaver — The vet, locked out (`dot1x-leaver`)
// ====================================================================================================================
// the directory panel: a card with a title and rows ({ text, o, p, strike (0..1), note ('disabled'), check, glow })
function DirPanel({ P, x0, y0, x1, title, titleP = 1, rows = [], o = 1, pitch = 28 }) {
  if (!(o > 0.001)) return null
  const H = 44 + rows.length * pitch
  return (
    <g opacity={o} data-obj="directory">
      <rect x={x0} y={y0} width={x1 - x0} height={H} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
      <TLine x={x0 + 16} y={y0 + 28} text={title} p={titleP} s={19} w={800} fill={SEC} halo={false} />
      {rows.map((r, i) => {
        const v = dflt(r.o)
        if (v <= 0.001) return null
        const y = y0 + 56 + i * pitch
        const W = bw(r.text, 19, 700)
        return <g key={i} opacity={v}>
          <Glow x={x0 + 10} y={y - 20} w={x1 - x0 - 20} h={26} k={dflt(r.glow, 0)} rx={6} pad={1} />
          <TLine x={x0 + 16} y={y} text={r.text} p={dflt(r.p)} halo={false} strike={dflt(r.strike, 0)} fill={dflt(r.strike, 0) > 0.5 ? SEC : PRI} />
          {r.note && <TLine x={x0 + 16 + W + 14} y={y} text={r.note} o={dflt(r.noteO)} w={700} fill={SEC} halo={false} />}
          {dflt(r.check, 0) > 0.001 && <OkDot x={x0 + 16 + W + 16} y={y - 7} o={r.check} r={10} />}
        </g>
      })}
    </g>
  )
}
function DotLeaver({ A, P }) {
  const t = A.t, b = A.b
  const els = []
  const heads = ['PSK (Personal)', 'Enterprise (802.1X)']
  const vsO = b >= 2 ? 1 - pp(A, 'vet2', 0.4) : 1
  // ---- VsRows (b0–b1)
  if (vsO > 0.001) {
    const cell = (k, text, extra = {}) => ({ text, p: tpc(A, k, Array.isArray(text) ? text.join('') : text), o: pp(A, k, 0.2), ...extra })
    const when = on(A, 'when1')
    const rows = [
      { label: 'Credentials', labelO: pp(A, 'credentials0', 0.3), labelP: tpc(A, 'credentials0', 'Credentials'), a: cell('shared0', 'one shared passphrase'), b: cell('user0', 'one per user or device') },
      { label: 'Needs', labelO: pp(A, 'needs0', 0.3), labelP: tpc(A, 'needs0', 'Needs'), a: cell('access0', 'just the AP'), b: cell('radius0', 'RADIUS server (+ directory)', { hi: bmp(A, 'directory0', 1.4) }) },
      { label: 'Removing one person', labelO: pp(A, 'removing1', 0.3), labelP: tpc(A, 'removing1', 'Removing one person'), hi: pp(A, 'remember1', 0.4), a: cell('everywhere1', 'change it everywhere'), b: cell('account1', 'disable one account', { check: pp(A, 'account1', 0.3, 0.6) }) },
      { label: 'Logs show', ph: 'Logs show · (the log from the start of class)', labelO: pp(A, 'logs1', 0.3), labelP: tpc(A, 'logs1', 'Logs show'), a: cell('only1', 'device MACs only'), b: cell('when1', 'who connected, and when'), pb: when && P ? ['Ent.: who, when · vet1 · 08:15 ✓'] : undefined },
      { label: 'Best for', labelO: pp(A, 'best1', 0.3), labelP: tpc(A, 'best1', 'Best for'), a: cell('singlepurpose1', ['homes, tiny offices,', 'single-purpose devices']), b: cell('hospitals1', 'businesses, schools, hospitals'), pa: ['PSK: homes, tiny offices,', 'single-purpose devices'] },
    ]
    els.push(<VsRows key="vs" P={P} heads={heads} short={['PSK', 'Ent.']} headHi={bmp(A, 'side0', 1.6)} rows={rows} o={vsO} />)
    // the open's ClientList returns small in the free band (desktop only), then answers "which one?"; it holds until the
    // best-for row's first cell types, so the names can be read
    if (!P) {
      const lo = pp(A, 'logs1', 0.4) * (1 - pp(A, 'singlepurpose1', 0.4)) * vsO
      const rt = k => ({ text: k, p: tpc(A, 'when1', k, 0.3) })
      const macs = ['…a1:4c', '…3f:90', '…77:0b']
      const names = ['dana · 08:02', 'tablet-1 · 08:05', 'vet1 · 08:15']
      els.push(<ClientList key="log" P={P} x0={540} y0={384} x1={920} pitch={26} tag={{ text: 'example', o: 1 }}
        entries={macs.map((m, i) => ({ mac: m, verdict: 'knows the passphrase ✓', vp: 1, retype: when ? rt(names[i]) : undefined, glow: i === 2 ? bmp(A, 'when1', 1.6, 0.8) : 0 }))} o={lo} />)
      els.push(<OkDot key="logok" x={716} y={479} o={pp(A, 'when1', 0.3, 0.9) * lo} />)
    }
  }
  // ---- the lot callback (b2–b5)
  const mapO = pp(A, 'vet2', 0.5)
  if (b >= 2 && mapO > 0.001) {
    const G = hqGeo(P, 'lot')
    const ent = pp(A, 'enterprise2', 0.5)
    const upd = since(A, 'costs2')
    const flash = Number.isFinite(upd) && upd >= 0 && !A.reduced ? clamp(Math.min(upd / 0.15, (0.55 - upd) / 0.15)) : 0
    const nob = pp(A, 'nobody3', 0.4)
    const nodes = lotNodes(P)
    STAFF.forEach(id => {
      const kp = keyAt(G, id)
      const person = id !== 'printer' ? ent : 0
      const glowOk = nob * (1 - pp(A, 'thirtyfour4', 0.4))
      nodes[id] = {
        ...nodes[id],
        keyChip: { text: '', o: (1 - person) * (1 - (P ? 0 : flash)) },
        tag: { text: 'update', warn: 1, o: P ? 0 : flash, at: [kp[0], kp[1] + 7] },
        hi: P ? flash : 0,
        air: { style: nob > 0.5 ? 'solid' : 'dotted', hi: glowOk, ok: glowOk },
        name: !P && LOGIN_NAMES[id] && on(A, 'enterprise2') ? LOGIN_NAMES[id] : undefined,
      }
    })
    // the printer (b5): glows, then (desktop) slides into the band
    const prS = P ? 0 : pp(A, 'printers5', 0.7)
    const prAt = lerpP([G.nodes.printer.x, G.nodes.printer.y], [380, 486], prS)
    nodes.printer = { ...nodes.printer, keyChip: { text: '', o: 1 - pp(A, 'unique5', 0.3) }, at: prAt, hi: Math.max(nodes.printer.hi || 0, glowOn(A, 'user5', 1.2)), nameO: P ? 1 : 1 - prS, air: { ...nodes.printer.air, o: 1 - prS } }
    // StaffLaptop's login chip (b4)
    const chipText = on(A, 'works4') ? 'dana' : 'vet1'
    const lapK = keyAt(G, 'StaffLaptop')
    // the vet's phone: joined (solid) → the live session is cut («drop») → a new attempt stops at a neutral ✕
    const vetFade = P ? 1 - pp(A, 'one3', 0.4) : 1
    const att = pp(A, 'attempt2', 0.6)
    const cutAt = P ? 0.28 : 0.5, stopAt = P ? 0.28 : 0.62
    nodes.vetPhone = {
      ...nodes.vetPhone,
      o: vetFade,
      air: on(A, 'attempt2') ? { style: 'dotted', p: mix(0, stopAt, att), x: pp(A, 'rejected2', 0.3), xAt: 1 }
        : on(A, 'drop2') ? { style: since(A, 'drop2') > 0.5 ? 'dotted' : 'solid', x: pp(A, 'drop2', 0.3), xAt: cutAt, o: mix(1, 0.6, pp(A, 'drop2', 0.4, 0.3)) } : { style: 'solid' },
    }
    els.push(<HqAir key="map" P={P} t={t} reduced={A.reduced} layout="lot" o={mapO} nodes={nodes}
      lot={{ o: (1 - pp(A, 'disables2', 0.4)) * vetFade, labelO: P ? 0 : 1 }} car={{ o: 1 - pp(A, 'disables2', 0.4) }} />)
    // person glyphs (one login each) where the keys were
    STAFF.filter(id => id !== 'printer').forEach(id => { const [x, y] = keyAt(G, id); els.push(<PersonGlyph key={`pg${id}`} x={x} y={y + 2} s={0.62} o={ent * mapO} />) })
    // the reject mark's label
    const v0 = [G.nodes.vetPhone.x, G.nodes.vetPhone.y], a2 = [G.nodes.ap2.x, G.nodes.ap2.y]
    const vL = Math.hypot(a2[0] - v0[0], a2[1] - v0[1])
    const vPad = Math.max(...clientHalf('phone', G.nodes.vetPhone.s)) * 0.9
    const onLink = q => lerpP(v0, a2, (vPad + (vL - vPad - (P ? 26 : 32)) * q) / vL)
    const dropO = pp(A, 'drop2', 0.3) * (1 - pp(A, 'attempt2', 0.3))
    if (dropO > 0.001) {
      const xp = onLink(cutAt)
      els.push(<TLine key="drop" x={xp[0] + 18} y={xp[1] + (P ? 7 : -20)} text="session dropped" w={800} p={tpc(A, 'drop2', 'session dropped')} o={dropO} />)
    }
    if (on(A, 'rejected2')) {
      const xp = onLink(stopAt)
      els.push(<TLine key="rej" x={xp[0] + 18} y={xp[1] + 7} text="reject" w={800} o={pp(A, 'rejected2', 0.3) * vetFade} />)
    }
    // the directory panel: b2 (disables) and again b4 (AuthServer)
    const d2 = pp(A, 'disables2', 0.4) * (1 - pp(A, 'nobody3', 0.4))
    const d4 = pp(A, 'authserver4', 0.4) * (1 - pp(A, 'thing5', 0.4))
    const dO = b >= 4 ? d4 : d2
    if (dO > 0.001) {
      const b4 = b >= 4
      const vetStrike = b4 ? pp(A, 'delete4', 0.5) : pp(A, 'directory2', 0.5)
      const rows = [
        { text: 'dana', check: b4 ? pp(A, 'dana4', 0.3) : 0 },
        { text: 'vet1', strike: vetStrike, note: vetStrike > 0.5 ? 'disabled' : null, noteO: b4 ? 0 : pp(A, 'directory2', 0.3, 0.4), glow: b4 && P ? glowOn(A, 'laptop4', 1.6) : 0 },
      ]
      if (!P) rows.push({ text: '…' })
      els.push(<DirPanel key="dir" P={P} x0={P ? 24 : 640} y0={P ? 440 : 90} x1={P ? 250 : 920} title={b4 ? 'AuthServer · users' : 'directory'} titleP={b4 ? tpc(A, 'authserver4', 'AuthServer · users') : 1} rows={rows} o={dO * mapO} pitch={P ? 28 : 30} />)
    }
    // StaffLaptop's login chip (b4, desktop only; phones glow the vet1 row)
    if (!P) {
      const cO = pp(A, 'laptop4', 0.35) * (1 - pp(A, 'thing5', 0.4))
      if (cO > 0.001) {
        const xk = pp(A, 'fails4', 0.3) * (1 - pp(A, 'works4', 0.2))
        els.push(<Pill key="lchip" x={lapK[0]} y={lapK[1] - 22} text={chipText} p={on(A, 'works4') ? tpc(A, 'works4', 'dana') : 1} o={cO} check={on(A, 'works4') ? pp(A, 'works4', 0.3, 0.3) : (1 - xk) * pp(A, 'laptop4', 0.3, 0.4)} xMark={xk} />)
      }
    }
    // b3: the counter returns, "passphrase changes: 0", PromiseRow
    const cn = pp(A, 'nobody3', 0.4, 0.4) * (1 - pp(A, 'thirtyfour4', 0.4))
    const l1 = P ? 'on Wi-Fi: 5' : 'on Brightwater-Staff: 5', l2 = P ? 'staff: 5 ✓' : 'staff devices: 5 ✓'
    els.push(<TLine key="cnt1" x={P ? 510 : 640} y={P ? 104 : 196} text={l1} anchor={P ? 'end' : 'start'} w={800} p={tpc(A, 'nobody3', l1, 0.4)} o={cn} />)
    els.push(<TLine key="cnt2" x={P ? 510 : 640} y={P ? 128 : 222} text={l2} anchor={P ? 'end' : 'start'} w={800} p={tpc(A, 'nobody3', l2, 0.9)} o={cn} />)
    if (!P) els.push(<TLine key="pc0" x={640} y={252} text="passphrase changes: 0" w={700} fill={SEC} p={tpc(A, 'passphrase3', 'passphrase changes: 0')} o={cn * pp(A, 'passphrase3', 0.2)} />)
    const prO = pp(A, 'one3', 0.4) * (1 - pp(A, 'thirtyfour4', 0.4))
    if (prO > 0.001) {
      const pr = since(A, 'promise3')
      const tick = i => (Number.isFinite(pr) ? clamp((pr - 0.3 * i) / 0.3) : 0)
      els.push(<PromiseRow key="promise" P={P} o={prO} pills={[0, 1, 2].map(i => ({ o: 1, tick: tick(i), p: 1 }))} />)
    }
    // b4: the lab strip
    els.push(<LabStrip key="lab" P={P} y={P ? 576 : 452} lab="34" text="delete vet1: only vet1 is locked out" p={tpc(A, 'thirtyfour4', 'Lab 34 · delete vet1: only vet1 is locked out')} o={pp(A, 'thirtyfour4', 0.4, 0.3) * (1 - pp(A, 'thing5', 0.4))} />)
    // b5: the devices that can't log in
    const rd = P ? [474, 470] : [480, 486], sn = P ? [400, 470] : [580, 486]
    els.push(<Client key="reader" P={P} kind="reader" x={rd[0]} y={rd[1]} name={P ? 'reader' : undefined} nameAt={P ? [rd[0], 520, 'middle'] : undefined} o={pp(A, 'readers5', 0.4)} />)
    els.push(<SensorGlyph key="sensor" x={sn[0]} y={sn[1]} s={P ? 0.9 : 1} o={pp(A, 'sensors5', 0.4)} />)
    if (P) els.push(<TLine key="snN" x={sn[0]} y={520} text="sensor" anchor="middle" w={800} o={pp(A, 'sensors5', 0.4)} />)
    const hO = pp(A, 'separate5', 0.5)
    if (hO > 0.001) {
      els.push(<Hull key="hull5" pts={P ? [[436, 296], [516, 296], [516, 534], [350, 534], [350, 424], [436, 424]] : undefined} rect={P ? undefined : [324, 446, 636, 530]} p={hO} glow={glowOn(A, 'them5', 1.4)} c={SEC} />)
      els.push(<TLine key="hullL" x={P ? 516 : 650} y={P ? 560 : 494} text="PSK · restricted VLAN" anchor={P ? 'end' : 'start'} w={800} p={tpc(A, 'separate5', 'PSK · restricted VLAN', 0.3)} o={hO} />)
    }
    const uq = since(A, 'unique5')
    const keyPts = P ? [[474, 309], [434, 430], [360, 442]] : [[380, 446], [480, 446], [580, 446]]
    keyPts.forEach((kp, i) => els.push(<KeyChip key={`uk${i}`} x={kp[0]} y={kp[1]} text={String(i + 1)} o={Number.isFinite(uq) ? clamp((uq - 0.2 * i) / 0.3) : 0} />))
    els.push(<Pill key="stays" x={P ? 24 : 320} y={P ? 448 : 314} text="802.1X stays ✓" anchor={P ? 'start' : 'middle'} o={pp(A, 'weaken5', 0.35)} />)
  }
  els.push(<Dock key="dock" P={P} A={A} text="1 · Vet who left" doneText="✓ 1 · 802.1X" doneKey="done3" hiKey="side0" />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 14 · guest — A network for visitors (`guest-layers`)
// ====================================================================================================================
const LAYERS = [
  ['one2', 'separate SSID'],
  ['two2', 'own VLAN + subnet'],
  ['three4', 'ACL: internet yes, internal no', ['ACL: internet yes,', 'internal no']],
  ['four6', 'client isolation'],
  ['five7', 'limits (optional)'],
]
const RANGES = ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16']
const GUEST_ACL = [
  ['dhcp5', 'permit udp any any eq bootps'],
  ['gw5k2', 'permit icmp any host 10.61.30.1'],
  ['dns5', '(+ DNS if you run one)'],
  ['denies5', 'deny ip any 10.0.0.0 0.255.255.255'],
  ['denies5', 'deny ip any 172.16.0.0 0.15.255.255'],
  ['denies5', 'deny ip any 192.168.0.0 0.0.255.255'],
  ['permits5', 'permit ip any any'],
  ['everything5', '(implicit deny ip any any)'],
]
// what each line is for, in plain words, beside it (phones: only where it fits at 19 units)
const ACL_NOTES = [['DHCP', 'DHCP'], ['ping their own gateway', 'ping'], ['DNS, if you run a server', null], ['block private ranges', null], ['block private ranges', null], ['block private ranges', null], ['everything else: internet', 'everything else'], ['never reached here', null]]
function GuestLayers({ A, P }) {
  const t = A.t, b = A.b
  const G = hqGeo(P, 'guest')
  const els = []
  // the guest VLAN's outline: a flat top just above LAP2's cell, so the staff fence, its label and addresses stay outside
  const v30pts = P ? [[262, 256], [518, 256], [518, 446], [262, 446]] : [[476, 212], [760, 212], [760, 414], [476, 414]]
  // the map (phones: fades for b5's ACL, returns at b6 «Four»)
  // (desktop: it steps out while the ACL is read; both return once the panel has been held into b6)
  const back6 = pp(A, 'refuses6', 0.5)
  const mapO = 1 - pp(A, P ? 'twist5' : 'first5', 0.4) * (1 - back6)
  const ssidAt = P ? [390, 290, 'middle'] : [630, 258, 'middle']
  const reach = since(A, 'reach3')
  // the forbidden ping (b3): GuestPhone → LAP2 → CoreSW → StaffPC2, then the reply back (1.6 s each way)
  const chips = []
  if (Number.isFinite(reach) && reach >= 0 && b === 3) {
    const out = clamp(reach / 1.6), back = clamp((reach - 1.7) / 1.6)
    if (back <= 0.001) chips.push({ path: ['GuestPhone', 'LAP2', 'CoreSW', 'StaffPC2'], p: out, text: 'ping' })
    else chips.push({ path: ['StaffPC2', 'CoreSW', 'LAP2', 'GuestPhone'], p: back, text: 'reply', o: 1 - clamp((reach - 3.6) / 0.4) })
  }
  // b4: out to the internet passes the gate ✓; a second ping to StaffPC2 stops at the gate
  const gateAt = G.gates.guestIn.at
  const cloudPt = P ? [90, 150] : [594, 88]
  if (b === 4) {
    const inet = since(A, 'internet4')
    if (Number.isFinite(inet) && inet >= 0) chips.push({ path: ['GuestPhone', 'LAP2', gateAt, 'CoreSW', cloudPt], p: clamp(inet / 1.2), text: P ? '' : 'web', ok: pp(A, 'internet4', 0.3, 1.2), o: 1 - pp(A, 'blocks4', 0.3) })
    const blk = since(A, 'blocks4')
    if (Number.isFinite(blk) && blk >= 0) chips.push({ path: ['GuestPhone', 'LAP2', gateAt], p: clamp(blk / 1.0), text: 'ping', stop: pp(A, 'blocks4', 0.3, 1.0), o: 1 - pp(A, 'private4', 0.4, 0.8) })
  }
  // b6: one guest phone toward another stops at LAP2's isolation gate
  if (b === 6) {
    const r6 = since(A, 'refuses6')
    if (Number.isFinite(r6) && r6 >= 0) {
      const lap = [G.nodes.LAP2.x, G.nodes.LAP2.y + (P ? 32 : 40)]
      chips.push({ path: ['phone2', lap], p: clamp(r6 / Math.max(0.5, since(A, 'refuses6') - since(A, 'straight6') > 0 ? 1 : 2.6)), text: '', stop: pp(A, 'straight6', 0.3), o: 1 - pp(A, 'phones6', 0.3) })
    }
  }
  // the SSID label sits on the AP's wire: it steps back while a chip rides past it
  const riding = b === 3 && Number.isFinite(reach) && reach >= 0 ? clamp(Math.min(reach / 0.25, (4.0 - reach) / 0.3))
    : b === 4 ? pp(A, 'internet4', 0.25) * (1 - pp(A, 'private4', 0.4, 0.8)) : 0
  const phonesHi = bmp(A, 'phones6', 1.4)
  const iso = pp(A, 'either6', 0.3)
  const nodes = {
    LAP2: {
      cell: { hi: 0.45 * glowOn(A, 'separate0', 1.8), ...(P ? { ry: 66 } : { rx: 124, ry: 78 }) }, arcs: 1,
      ssid: { text: 'Brightwater-Guest', at: ssidAt, p: tpc(A, 'guestssid', 'Brightwater-Guest'), o: pp(A, 'guestssid', 0.2) * (1 - riding) },
      gate: { o: pp(A, 'refuses6', 0.3), side: 'down', hi: glowOn(A, 'straight6', 1.2) },
    },
    GuestPhone: { o: pp(A, 'separate0', 0.4), hi: phonesHi, air: { x: iso } },
    phone2: { o: pp(A, 'phones1', 0.4), hi: phonesHi, air: { x: iso } },
    phone3: { at: P ? undefined : [732, 350], o: pp(A, 'phones1', 0.4, 0.2), hi: phonesHi, air: { x: iso } },
    StaffPC2: { subO: 1, hi: glowOn(A, 'computer1', 1.4) },
    AuthServer: { hi: glowOn(A, 'servers1', 1.4) },
  }
  const v30lab = on(A, 'twentyfour2') ? 'VLAN 30 · 10.61.30.0/24' : 'VLAN 30'
  els.push(<HqAir key="map" P={P} t={t} reduced={A.reduced} layout="guest" o={mapO} nodes={nodes}
    links={{ 'CoreSW-LAP2': { hi: Math.max(glowOn(A, 'wired2', 1.6), glowOn(A, 'fornow3', 2.2), glowOn(A, 'real3', 1.6)) } }}
    hulls={{ v30: { pts: v30pts, o: pp(A, 'thirty2', 0.5), p: pp(A, 'thirty2', 0.8), glow: bmp(A, 'separate3', 1.6), label: P ? '' : v30lab, labelP: on(A, 'twentyfour2') ? mix(7 / 23, 1, tpc(A, 'twentyfour2', ' · 10.61.30.0/24')) : tpc(A, 'thirty2', 'VLAN 30') } }}
    gates={{ guestIn: { o: pp(A, 'acl4', 0.4), text: 'GUEST-IN', textDx: P ? -50 : -26, textP: tpc(A, 'acl4', 'GUEST-IN'), sub: P ? 'permit / deny' : 'permit / deny rules', subP: tpc(A, 'rules4', 'permit / deny rules'), subO: pp(A, 'rules4', 0.2) * (1 - pp(A, 'twist5', 0.3)), hi: Math.max(glowOn(A, 'blocks4', 1.6), bmp(A, 'rules4', 1.2)) } }}
    fence={{ o: pp(A, 'else0', 0.5), tag: P ? 'staff PCs + servers' : null, tagO: 1 - riding, hi: P ? glowOn(A, 'servers1', 1.4) : 0 }}
    cloud={{ o: pp(A, 'internet0', 0.4), path: pp(A, 'internet0', 0.8, 0.3), label: 'internet (planned)', labelP: tpc(A, 'internet0', 'internet (planned)', 0.3) }}
    l3={{ o: 1, hi: glowOn(A, 'routes3', 1.8) }}
    chips={chips} />)
  // labels around the map (desktop) / in its spots (phone)
  if (!P) els.push(<TLine key="ne" x={80} y={202} text="≠ Brightwater-Staff" w={700} fill={SEC} p={tpc(A, 'staff2', '≠ Brightwater-Staff')} o={pp(A, 'staff2', 0.2) * (1 - pp(A, 'twist5', 0.3)) * (1 - pp(A, 'three4', 0.3))} />)
  // the "headquarters" tag above CoreSW's name, replaced by the 2.2 callback (A6)
  {
    const hq = pp(A, 'hq2', 0.3) * (1 - pp(A, 'two3', 0.3))
    const cb = pp(A, 'two3', 0.3) * (1 - pp(A, 'three4', 0.3))
    const at = P ? [24, 86, 'start'] : [480, 78, 'middle']
    els.push(<Pill key="hqtag" x={at[0]} y={at[1] - 6} text="headquarters" anchor={at[2]} o={hq * mapO} />)
    els.push(<Pill key="cb22" x={at[0]} y={at[1] - 6} text="2.2: a layer 3 switch" anchor={at[2]} o={cb * mapO} p={tpc(A, 'two3', '2.2: a layer 3 switch')} />)
  }
  // phone: the VLAN 30 label outside the hull with a leader
  if (P) {
    const vo = pp(A, 'thirty2', 0.4) * mapO
    if (vo > 0.001) els.push(<g key="v30p" opacity={vo}>
      <line x1={118} y1={392} x2={262} y2={392} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />
      <TLine x={24} y={398} text="VLAN 30" w={800} hi={bmp(A, 'separate3', 1.6)} />
      <TLine x={24} y={424} text="10.61.30.0/24" w={700} p={tpc(A, 'twentyfour2', '10.61.30.0/24')} o={pp(A, 'twentyfour2', 0.2)} />
    </g>)
  }
  // "not ours" (b1)
  els.push(<Pill key="notours" x={P ? 330 : 540} y={P ? 440 : 424} text="not ours" o={pp(A, 'control1', 0.3) * (1 - pp(A, 'one2', 0.3)) * mapO} />)
  // the catch (b3) and the red fault tag
  const catchO = pp(A, 'catch3', 0.3) * (1 - pp(A, 'three4', 0.3))
  els.push(<Pill key="catch" x={P ? 24 : 360} y={P ? 600 : 486} text={P ? 'Lab 34 step 5 · the catch' : 'the catch · Lab 34 step 5'} tone="warn" anchor="start" o={catchO} />)
  {
    const red = Number.isFinite(reach) ? pp(A, 'reach3', 0.3, 1.6) * (1 - pp(A, 'three4', 0.3)) : 0
    els.push(<Pill key="reached" x={P ? 512 : 934} y={P ? 96 : 236} text={P ? 'guest reached staff' : 'reached staff'} tone="fault" anchor="end" o={red} />)
  }
  // b3's tail: this drawing is the short version (the real path comes with the controller, later in class)
  {
    const sO = pp(A, 'fornow3', 0.35) * mapO
    els.push(<Pill key="simple" x={P ? 512 : 744} y={P ? 470 : 433} text="simplified path" dash anchor={P ? 'end' : 'start'} o={sO} p={tpc(A, 'fornow3', 'simplified path')} hi={glowOn(A, 'real3', 1.8)} />)
  }
  // the layer list (left column) and, in b4, the private ranges (phones: slots 4 and 5 step out while the catch pill sits there)
  const listO = 1 - pp(A, 'twist5', 0.4) * (1 - back6)
  const fold = P ? pp(A, 'private4', 0.3) * (1 - back6) : 0
  const lay = since(A, 'layers1')
  const pulse = Number.isFinite(lay) && lay >= 0 ? clamp((lay - 0.4) / 0.3) * (1 - clamp((lay - 1.2) / 0.4)) : 0
  els.push(<TLine key="ltitle" x={P ? 24 : 40} y={P ? 462 : 130} text="Guest isolation" s={20} w={900} p={tpc(A, 'layers1', 'Guest isolation')} o={pp(A, 'layers1', 0.2) * listO} />)
  const lines = P ? [490, 520, 550, 606, 636] : LAYERS.map((_, i) => 176 + 52 * i)
  const steps = LAYERS.map(([k, text, ph], i) => ({ n: i + 1, text, ph: ph || text, p: tpc(A, k, text), pn: on(A, k) ? 1 : (0.35 * pp(A, 'layers1', 0.3) + 0.4 * pulse) * (P && i > 2 ? 1 - clamp(catchO * 2) : 1) }))
  els.push(<StepList key="list" P={P} x={P ? 24 : 40} lines={lines} steps={steps} numStyle={P ? 'dot' : 'badge'} o={listO * (1 - fold)} />)
  const rgO = pp(A, 'private4', 0.3) * (1 - pp(A, 'four6', 0.4)) * (P ? 1 - pp(A, 'twist5', 0.3) : 1 - pp(A, 'first5', 0.3))
  const rg = since(A, 'private4')
  const tenGlow = Math.max(glowOn(A, 'twist5', 1.6), glowOn(A, 'zero5k3', 1.6))
  if (!P) {
    const full = RANGES.join(' · ')
    let x = 600 - bw(full, 20, 800) / 2
    RANGES.forEach((r, i) => {
      const o = Number.isFinite(rg) ? clamp((rg - 0.2 * i) / 0.2) : 0
      els.push(<TLine key={`rg${i}`} x={x} y={484} text={r} s={20} w={800} o={o * rgO} hi={i === 0 ? tenGlow : 0} halo={false} />)
      x += bw(r, 20, 800)
      if (i < 2) els.push(<TLine key={`rs${i}`} x={x} y={484} text=" · " s={20} w={800} o={rgO * (o > 0.5 ? 1 : 0)} halo={false} />)
      x += bw(' · ', 20, 800)
    })
  } else RANGES.forEach((r, i) => els.push(<TLine key={`rg${i}`} x={270} y={500 + 28 * i} text={r} anchor="middle" w={800} o={(Number.isFinite(rg) ? clamp((rg - 0.2 * i) / 0.2) : 0) * rgO} />))
  // b5: the twist — the gateway is private too; then the ACL, line by line (held into b6 until «refuses»)
  if (b >= 5) {
    const tw5 = 1 - pp(A, 'refuses6', 0.35)
    if (!P) {
      const gO = pp(A, 'gateway5', 0.3) * (1 - pp(A, 'first5', 0.3))
      const bx = 276, by = 214
      const W = bw('gateway 10.61.30.1', 19, 800) + 24
      els.push(<Pill key="gw" x={bx} y={by} text="gateway 10.61.30.1" anchor="start" o={gO} p={tpc(A, 'gateway5', 'gateway 10.61.30.1')} />)
      const br = pp(A, 'private5', 0.4) * (1 - pp(A, 'first5', 0.3))
      if (br > 0.001) els.push(<g key="brk" opacity={br}>
        <Glow x={bx - 8} y={by - 26} w={W + 16} h={52} k={glowOn(A, 'inside5', 1.6)} rx={12} />
        <rect x={bx - 8} y={by - 26} width={W + 16} height={52} rx="12" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="7 5" />
        <TLine x={bx + W / 2} y={by + 56} text="inside 10.0.0.0/8" anchor="middle" w={800} />
      </g>)
    } else {
      const bo = pp(A, 'gateway5', 0.4) * tw5
      if (bo > 0.001) els.push(<g key="box10" opacity={bo}>
        <rect x={130} y={84} width={280} height={108} rx="14" fill={SURF} stroke={SEC} strokeWidth="2.2" />
        <TLine x={270} y={120} text="10.0.0.0/8" anchor="middle" s={20} w={900} hi={tenGlow} halo={false} />
        <TLine x={270} y={166} text="10.61.30.1" anchor="middle" w={800} halo={false} warnBox={pp(A, 'inside5', 0.3)} p={tpc(A, 'gateway5', '10.61.30.1')} />
      </g>)
      els.push(<TLine key="gwpriv" x={270} y={226} text="the guest gateway is private too" anchor="middle" w={800} o={pp(A, 'private5', 0.3) * tw5} p={tpc(A, 'private5', 'the guest gateway is private too')} hi={glowOn(A, 'inside5', 1.4)} />)
    }
    // the CmdCard: numbered line slots first, a packet reading them top → down, then each line types in with its purpose
    const cO = pp(A, 'first5', 0.4) * tw5
    if (cO > 0.001) {
      const den = since(A, 'denies5')
      const C = P ? { x: 24, y: 250, w: 492, h: 312, y0: 312, pitch: 33, tx: 40, nx: 504 } : { x: 40, y: 96, w: 880, h: 362, y0: 168, pitch: 38, tx: 56, nx: 516 }
      const ly = i => C.y0 + i * C.pitch
      const rows = GUEST_ACL.map(([k, text], i) => {
        let o = pp(A, k, 0.2), typed = tpc(A, k, text, k === 'everything5' ? 0.5 : 0, 34)
        if (k === 'denies5') { const j = i - 3; o = Number.isFinite(den) ? clamp((den - 0.3 * j) / 0.2) : 0; typed = 1 }
        return { text, o, typed, y: ly(i), fill: text[0] === '(' ? SEC : PRI }
      })
      els.push(<CmdCard key="acl" P={P} x={C.x} y={C.y} w={C.w} h={C.h} prompt="ip access-list extended GUEST-IN" o={cO} lines={rows} />)
      const f = since(A, 'first5'), slotW = P ? 230 : 400
      const slot = (f - 0.5) / 0.55 // which slot the packet is reading
      rows.slice(0, 7).forEach((l, i) => {
        const so = cO * (1 - l.o) * (Number.isFinite(f) ? clamp((f - 0.1 - 0.06 * i) / 0.2) : 0)
        if (so <= 0.001) return
        const hit = i === 2 && slot >= 2 ? clamp((slot - 2) * 2) : 0
        els.push(<g key={`slot${i}`} opacity={so}>
          <Glow x={C.tx} y={ly(i) - 20} w={slotW} h={26} k={hit * (1 - pp(A, 'dhcp5', 0.3))} rx={6} pad={2} />
          <rect x={C.tx} y={ly(i) - 20} width={slotW} height="26" rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="5 5" opacity="0.6" />
          <Txt x={C.tx + 14} y={ly(i)} s={19} w={700} anchor="start" fill={SEC}>{`line ${i + 1}`}</Txt>
        </g>)
      })
      // the packet reads line 1, 2, then stops at the first match
      const pkO = cO * (Number.isFinite(f) ? clamp((f - 0.3) / 0.25) : 0) * (1 - pp(A, 'dhcp5', 0.3))
      if (pkO > 0.001) {
        const q = A.reduced ? 2 : clamp(slot, 0, 2)
        const step = Math.min(2, Math.floor(q) + clamp((q % 1 - 0.55) / 0.45))
        const px = P ? 342 : 530, py = ly(0) - 7 + step * C.pitch
        els.push(<RideChip key="pk" x={px} y={py} text="packet" o={pkO} />)
        if (slot >= 2.2) els.push(<TLine key="hit" x={px + (P ? 36 : 56)} y={P ? py + 40 : py + 7} text="match: stop here" anchor={P ? 'middle' : 'start'} w={800} o={pkO} p={clamp((slot - 2.2) / 1)} />)
        else [0, 1].forEach(i => { if (step >= i + 0.5) els.push(<TLine key={`no${i}`} x={px + (P ? 46 : 56)} y={ly(i)} text="no" w={700} fill={SEC} o={pkO} />) })
      }
      // what each line is for
      ACL_NOTES.forEach(([d, ph], i) => {
        const text = P ? ph : d
        if (!text) return
        const [k] = GUEST_ACL[i]
        const j = i - 3
        const p = k === 'denies5' ? (Number.isFinite(den) ? clamp((den - 0.4 - 0.3 * j) / 0.5) : 0) : tpc(A, k, text, k === 'everything5' ? 1 : P ? 0.3 : 0.5, 34)
        els.push(<TLine key={`nt${i}`} x={C.nx} y={ly(i)} text={P ? text : `← ${text}`} anchor={P ? 'end' : 'start'} w={600} fill={SEC} halo={false} p={p} o={cO} />)
      })
      // the optional DNS line's dashed frame (it isn't one of the lab's lines)
      const dO = pp(A, 'dns5', 0.3) * cO
      if (dO > 0.001) els.push(<rect key="dnsg" x={C.tx - 6} y={ly(2) - 21} width={monoW(GUEST_ACL[2][1], 19) + 12} height={28} rx="6" fill="none" stroke={WARN} strokeWidth="2" strokeDasharray="5 4" opacity={dO} />)
      els.push(<TLine key="fm" x={P ? 24 : 40} y={P ? 592 : 492} text="↓ top → down, first match wins" w={800} p={tpc(A, 'first5', 'top → down, first match wins', 0.3)} o={cO} />)
      // b6's own step appears on its word while the panel is still up
      if (b >= 6) els.push(<TLine key="four" x={P ? 24 : 920} y={P ? 630 : 492} text="4 · client isolation" anchor={P ? 'start' : 'end'} w={800} p={tpc(A, 'four6', '4 · client isolation')} o={cO} />)
    }
  }
  // b7: limits
  const lim = [['bandwidth7', 'speed / device'], ['time7', 'time'], ['categories7', 'blocked categories']]
  if (!P) {
    let x = 420
    lim.forEach(([k, text], i) => {
      const icon = i === 1 ? <StoryGlyph kind="stopwatch" s={0.6} /> : null
      els.push(<Pill key={`lim${i}`} x={x} y={484} text={text} anchor="start" o={pp(A, k, 0.3)} p={tpc(A, k, text)} icon={icon} iconW={icon ? 22 : 0} />)
      x += bw(text, 19, 800) + 24 + (icon ? 22 : 0) + 14
    })
  } else {
    const cur = stage(A, lim)
    if (cur.k) els.push(<Pill key="limp" x={24} y={192} text={cur.text} anchor="start" p={cur.p} o={pp(A, 'bandwidth7', 0.3)} />)
  }
  // the top lane: halfway → the dock chip; the Part 1 callback steps in at «promised»
  const half = pp(A, 'halfway0', 0.3) * (1 - pp(A, 'job0', 0.3))
  els.push(<TopChip key="half" P={P} text="halfway ✓ pages 8–9" o={half} glow={bmp(A, 'hardest0', 1.2)} />)
  const pr = since(A, 'promised2')
  // the dock chip steps aside first, the callback chip comes in after it (and leaves before the dock returns): never both
  const cbO = Number.isFinite(pr) && pr >= 0 ? clamp(Math.min((pr - 0.3) / 0.3, (2.8 - pr) / 0.3)) : 0
  const dkHide = Number.isFinite(pr) && pr >= 0 ? clamp(Math.min(pr / 0.25, (3.1 - pr) / 0.25)) : 0
  els.push(<TopChip key="p1cb" P={P} text={P ? 'Part 1: SSID → own VLAN' : 'Part 1: each SSID → its own VLAN'} o={cbO} />)
  els.push(<Dock key="dock" P={P} A={A} text="3 · Waiting room" o={pp(A, 'job0', 0.3, 0.2) * (1 - dkHide)} hiKey="job0" />)
  return <g>{els}</g>
}
// the latest of a list of [cue, text] steps whose cue has fired: { text, p (typing), k }
function stage(A, steps) {
  let cur = { text: '', p: 0, k: null }
  for (const [k, text] of steps) if (on(A, k)) cur = { text, p: tpc(A, k, text), k }
  return cur
}

// ====================================================================================================================
// PhoneScreen — a phone outline whose screen shows two-line texts (≤ 17 characters each)
// ====================================================================================================================
// PhoneScreen({ P, o, lines [l1, l2], p (typing), gear 0..1, warn 0..1 (a warning triangle above the text), code 0..1 (a
//   second option "code: ____"), q { mark '?' | '✓', o }, hi, frames }) — desktop x 690–910, y 110–420; phone x 150–390,
//   y 462–650. psGeo(P) gives the screen box.
export function psGeo(P) {
  return P ? { x0: 150, y0: 462, x1: 390, y1: 650, cx: 270, l1: 552, l2: 578, gear: [270, 500], code: 618, warn: [270, 512] } : { x0: 690, y0: 110, x1: 910, y1: 420, cx: 800, l1: 244, l2: 272, gear: [800, 170], code: 340, warn: [800, 200] }
}
export function PhoneScreen({ P, o = 1, lines = [], p = 1, gear = 0, warn = 0, code = 0, q, hi = 0 }) {
  if (!(o > 0.001)) return null
  const g = psGeo(P)
  const W = g.x1 - g.x0, H = g.y1 - g.y0
  return (
    <g opacity={o} data-obj="phone screen">
      <Glow x={g.x0} y={g.y0} w={W} h={H} k={hi} rx={30} />
      <rect x={g.x0} y={g.y0} width={W} height={H} rx="30" fill={SURF} stroke={PRI} strokeWidth="3" />
      <rect x={g.x0 + 12} y={g.y0 + 26} width={W - 24} height={H - 52} rx="12" fill="var(--background)" stroke={SEC} strokeWidth="1.6" />
      <rect x={g.cx - 24} y={g.y0 + 10} width="48" height="6" rx="3" fill={SEC} />
      {gear > 0.001 && <g opacity={gear}><StoryGlyph kind="gear" x={g.gear[0]} y={g.gear[1]} s={1} /></g>}
      {warn > 0.001 && <g opacity={warn} transform={`translate(${g.warn[0]} ${g.warn[1]})`}>
        <path d="M 0 -18 L 18 14 L -18 14 Z" fill={tint(WARN, 18)} stroke={WARN} strokeWidth="2.6" strokeLinejoin="round" />
        <Txt x={0} y={10} s={19} w={900}>!</Txt>
      </g>}
      {lines[0] && <Txt x={g.cx} y={g.l1} s={P ? 19 : 20} w={800}>{typ(lines[0], clamp(p * 2))}</Txt>}
      {lines[1] && <Txt x={g.cx} y={g.l2} s={19} w={600} fill={SEC}>{typ(lines[1], clamp(p * 2 - 1))}</Txt>}
      {code > 0.001 && <g opacity={code}>
        <rect x={g.cx - 80} y={g.code - 22} width="160" height="32" rx="8" fill={SURF} stroke={SEC} strokeWidth="1.8" />
        <Txt x={g.cx} y={g.code} s={19} w={700}>code: ____</Txt>
      </g>}
      {q && dflt(q.o) > 0.001 && <g opacity={dflt(q.o)} transform={`translate(${g.x1 - 6} ${g.y0 + 6})`}>
        {q.mark === '✓' ? <OkDot x={0} y={0} r={16} /> : <><circle r="16" fill={SURF} stroke={WARN} strokeWidth="2.4" /><Txt x={0} y={7} s={20} w={900}>?</Txt></>}
      </g>}
    </g>
  )
}

// ====================================================================================================================
// CertCard — "digital ID card, signed by a trusted authority" (+ a 40-unit seal form, a mini form, a neutral ✕)
// ====================================================================================================================
export function Seal({ x, y, o = 1, r = 20, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="seal">
      {hi > 0.001 && <circle r={r + 10} fill={WARN} opacity={0.3 * clamp(hi)} />}
      <path d={`M ${-r * 0.5} ${r * 0.6} L ${-r * 0.7} ${r * 1.3} L ${-r * 0.2} ${r * 1.05} L 0 ${r * 1.4} L ${r * 0.2} ${r * 1.05} L ${r * 0.7} ${r * 1.3} L ${r * 0.5} ${r * 0.6}`} fill={PURPLE} opacity="0.8" />
      <circle r={r} fill={SURF} stroke={PURPLE} strokeWidth="2.6" />
      <circle r={r * 0.62} fill="none" stroke={PURPLE} strokeWidth="1.8" />
      <path d={`M ${-r * 0.28} 0 L ${-r * 0.05} ${r * 0.25} L ${r * 0.32} ${-r * 0.22}`} fill="none" stroke={PURPLE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// CertCard({ P, x0, y0, w, o, idP (line 1 typing), authP (line 2), sealHi, xMark, mini }) — desktop default x 470–760,
// y 448–512 (seal left, two lines); phone x 150–390, y 515–605 (three lines); mini = a 156 × 40 chip ("digital ID").
export function CertCard({ P, x0, y0, w, o = 1, idP = 1, authP = 1, authO = 1, sealHi = 0, xMark = 0, mini }) {
  if (!(o > 0.001)) return null
  if (mini) {
    const W = 156
    return (
      <g opacity={o} data-obj="cert card">
        <rect x={x0} y={y0} width={W} height="40" rx="10" fill={SURF} stroke={PURPLE} strokeWidth="2.2" />
        <Seal x={x0 + 22} y={y0 + 18} r={11} />
        <Txt x={x0 + 42} y={y0 + 27} s={19} w={700} anchor="start">digital ID</Txt>
        {xMark > 0.001 && <XBadge x={x0 + W + 4} y={y0 + 4} s={0.6} o={xMark} tone="neutral" />}
      </g>
    )
  }
  const X0 = x0 ?? (P ? 150 : 470), Y0 = y0 ?? (P ? 515 : 448), W = w ?? (P ? 240 : 290), H = P ? 96 : 64
  const lines = P ? ['digital ID card', 'signed by a trusted', 'authority'] : ['digital ID card', 'signed by a trusted authority']
  const tx = X0 + (P ? 54 : 52)
  return (
    <g opacity={o} data-obj="cert card">
      <rect x={X0} y={Y0} width={W} height={H} rx="12" fill={SURF} stroke={PURPLE} strokeWidth="2.4" />
      <Seal x={X0 + 28} y={Y0 + (P ? 34 : 26)} r={P ? 15 : 15} hi={sealHi} />
      <Txt x={tx} y={Y0 + (P ? 30 : 26)} s={P ? 19 : 20} w={800} anchor="start">{typ(lines[0], idP)}</Txt>
      <g opacity={authO}>
        <Txt x={tx} y={Y0 + (P ? 56 : 52)} s={19} w={600} anchor="start" fill={SEC}>{typ(lines[1], P ? clamp(authP * 2) : authP)}</Txt>
        {P && <Txt x={tx} y={Y0 + 82} s={19} w={600} anchor="start" fill={SEC}>{typ(lines[2], clamp(authP * 2 - 1))}</Txt>}
      </g>
      {xMark > 0.001 && <XBadge x={X0 + W} y={Y0} s={0.7} o={xMark} tone="neutral" />}
    </g>
  )
}
// a small browser window glyph with an "https" padlock tag
function BrowserGlyph({ x, y, o = 1, https = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="browser">
      <rect x={x - 28} y={y - 22} width="56" height="44" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <line x1={x - 28} y1={y - 10} x2={x + 28} y2={y - 10} stroke={PRI} strokeWidth="2" />
      {[-20, -13, -6].map(dx => <circle key={dx} cx={x + dx} cy={y - 16} r="2" fill={PRI} />)}
      {https > 0.001 && <g opacity={https}><Pill x={x + 40} y={y + 4} text="https" anchor="start" icon={<g transform="scale(0.5)"><StoryGlyph kind="padlock" /></g>} iconW={16} /></g>}
    </g>
  )
}

// ====================================================================================================================
// 15 · portal — The captive portal (`captive-portal`)
// ====================================================================================================================
const SCRAM = '#%&*@$?!+=~^'
const scramble = (text, k, t, reduced) => String(text).split('').map((ch, i) => (ch === ' ' || ((i * 7 + 3) % 10) / 10 >= k ? ch : SCRAM[(i * 5 + (reduced ? 3 : Math.floor(t * 8)) * 3 + ch.charCodeAt(0)) % SCRAM.length])).join('')
function CaptivePortal({ A, P }) {
  const t = A.t, b = A.b
  const els = []
  const xs = P ? [100, 430] : [170, 600]
  const top = P ? 180 : 170, pitch = P ? 54 : 48
  const rowY = i => top + i * pitch
  const ladO = (1 - pp(A, 'headquarters8', 0.4)) * (1 - pp(A, 'question4', 0.4) * (1 - pp(A, 'limit7', 0.4)))
  const gx = xs[1] - (P ? 30 : 36)
  const caught = (xs[1] - 8 - (P ? 30 : 36) - (xs[0] + 8)) / (xs[1] - 8 - (xs[0] + 8))
  // rows
  const rowsDef = [
    ['one1', P ? 'join guest SSID' : 'join Brightwater-Guest', 1],
    ['dhcp1', P ? '10.61.30.21' : 'address 10.61.30.21', -1],
    ['test2', P ? 'test address' : 'test web address (http)', 1, caught],
    ['redirects2', P ? 'go to portal' : 'go to the portal', -1],
    ['four3', 'accept', 1],
  ]
  const httpHi = Math.max(glowOn(A, 'http7', 1.6), glowOn(A, 'rely7', 1.6))
  const rows = rowsDef.map(([k, label, dir, end], i) => ({
    label, dir, p: pp(A, k, 0.5, 0, lin) * (end || 1), o: pp(A, k, 0.15) * (P && i === 4 ? 1 - pp(A, 'https7', 0.3) : 1), labelO: 1,
    ok: i === 2 ? pp(A, 'http7', 0.3) * (1 - pp(A, 'headquarters8', 0.3)) : 0,
  }))
  if (ladO > 0.001) {
    els.push(<MsgLadder key="lad" P={P} t={t} reduced={A.reduced} xs={xs} top={top} pitch={pitch} lifeTo={P ? 410 : 420}
      actors={[{ name: 'GuestPhone' }, { name: 'guest network' }]} rows={rows} lifeO={pp(A, 'sequence0', 0.6)} o={ladO} />)
    // row 2's glow (http)
    if (httpHi > 0.001) els.push(<Glow key="httpg" x={P ? 180 : 270} y={rowY(2) - 30} w={P ? 170 : 230} h={26} k={httpHi * ladO} rx={8} />)
    // the gate on the network's lifeline
    const gO = pp(A, 'two1', 0.4) * ladO
    if (gO > 0.001) els.push(<g key="gate" opacity={gO}>
      <rect x={gx - 6} y={rowY(1) + 14} width="12" height={rowY(4) - rowY(1) + 10} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={gx - 6} y1={rowY(1) + 30 + i * (rowY(4) - rowY(1) - 22) / 5} x2={gx + 6} y2={rowY(1) + 30 + i * (rowY(4) - rowY(1) - 22) / 5} stroke={PRI} strokeWidth="1.6" />)}
    </g>)
    // «intercepts»: the gate lights up where the test request stopped (it leaves nothing behind)
    els.push(<Glow key="hook" x={gx - 6} y={rowY(2) - 16} w={12} h={32} k={glowOn(A, 'intercepts2', 1.6) * ladO} rx={4} pad={4} />)
    // the "news site" chip bounces off the gate (b1 «everything»)
    const ev = since(A, 'everything1')
    if (b === 1 && Number.isFinite(ev) && ev >= 0) {
      const y = rowY(1) + pitch / 2 + 2
      const go = clamp(ev / 0.7), back = clamp((ev - 0.8) / 0.5)
      const x = mix(xs[0] + 20, gx - (P ? 50 : 70), go) - back * 30
      els.push(<g key="news" opacity={1 - clamp((ev - 1.6) / 0.4)}>
        <RideChip x={x} y={y} text={P ? 'news' : 'news site'} />
        <XBadge x={gx - 14} y={y - 18} s={0.6} o={pp(A, 'everything1', 0.3, 0.7)} tone="neutral" />
      </g>)
    }
    // the ghost https row (b7), caught at the gate
    const hs = pp(A, 'https7', 0.6, 0, lin)
    if (hs > 0.001) {
      const y = P ? rowY(4) : rowY(4) + pitch
      els.push(<g key="https" opacity={1 - pp(A, 'headquarters8', 0.3)}>
        <line x1={xs[0] + 8} y1={y} x2={mix(xs[0] + 8, gx - 8, hs)} y2={y} stroke={WARN} strokeWidth="2.6" strokeDasharray="7 5" />
        <TLine x={(xs[0] + gx) / 2} y={y - 10} text="https://bank.example" anchor="middle" w={800} p={tpc(A, 'https7', 'https://bank.example', 0.2)} />
        <XBadge x={gx - 14} y={y} s={0.6} o={pp(A, 'https7', 0.3, 0.6)} tone="neutral" />
      </g>)
    }
  }
  // the step badges (the shared Rail's badges form)
  const bY = P ? [rowY(0), rowY(1) + 24, rowY(2) + pitch / 2, rowY(4), 430] : [rowY(0), rowY(1) + 26, rowY(2) + pitch / 2, rowY(4), 404]
  const bk = ['one1', 'two1', 'three2', 'four3', 'five3']
  els.push(<Rail key="badges" P={P} form="badges" o={ladO} chips={bk.map((k, i) => ({ text: String(i + 1), y: bY[i], o: pp(A, k, 0.3) * (i >= (P ? 3 : 4) ? 1 - pp(A, 'https7', 0.3) : 1), pulse: bmp(A, k, 0.8) }))} />)
  // badge 3 brackets rows 2–3
  if (!P) {
    const b3 = pp(A, 'three2', 0.4) * ladO
    if (b3 > 0.001) els.push(<path key="br3" d={`M 148 ${rowY(2) - 12} L 140 ${rowY(2) - 12} L 140 ${rowY(3) + 8} L 148 ${rowY(3) + 8}`} fill="none" stroke={PURPLE} strokeWidth="2.4" opacity={b3} />)
    els.push(<TLine key="often" x={190} y={140} text="often open" w={700} fill={SEC} o={pp(A, 'open1', 0.3) * ladO} />)
    const n5 = pp(A, 'five3', 0.3) * ladO * (1 - pp(A, 'limit7', 0.3))
    els.push(<Pill key="note5" x={xs[1]} y={404} text="allow this MAC" anchor="middle" o={n5} />)
  } else els.push(<TLine key="often" x={512} y={150} text="often open" anchor="end" w={700} fill={SEC} o={pp(A, 'open1', 0.3) * ladO} />)
  // the gate's ONE status line
  {
    const sO = pp(A, 'two1', 0.3) * (1 - pp(A, 'question4', 0.3)) + pp(A, 'https7', 0.3) * (1 - pp(A, 'pretend7', 0.3))
    let l1, l2, p1 = 1, p2 = 1
    if (on(A, 'https7')) { l1 = 'https: caught'; p1 = tpc(A, 'https7', l1, 0.4) }
    else if (on(A, 'mac3')) {
      l1 = P ? 'allowed: this MAC' : `allowed: GuestPhone’s MAC${on(A, 'time3') ? ' · set time' : ''}`
      p1 = on(A, 'time3') && !P ? mix(25 / 36, 1, tpc(A, 'time3', ' · set time')) : tpc(A, 'mac3', l1)
      if (P && on(A, 'time3')) { l2 = '⏱ set time'; p2 = tpc(A, 'time3', l2) }
    } else {
      l1 = 'until approved:'; p1 = tpc(A, 'two1', l1)
      if (on(A, 'portal1')) { if (P) { l2 = 'only DNS · DHCP · portal'; p2 = tpc(A, 'portal1', l2) } else { l1 = 'until approved: only DNS · DHCP · portal'; p1 = mix(15 / 40, 1, tpc(A, 'portal1', ' only DNS · DHCP · portal')) } }
    }
    const sy = P ? 430 : 446
    els.push(<TLine key="st1" x={P ? 270 : 385} y={sy} text={l1} p={p1} anchor="middle" w={800} o={clamp(sO)} />)
    if (l2) els.push(<TLine key="st2" x={270} y={452} text={l2} p={p2} anchor="middle" w={800} o={clamp(sO)} />)
    if (!P && on(A, 'time3') && !on(A, 'https7')) els.push(<g key="timer" opacity={pp(A, 'time3', 0.3) * clamp(sO)}><StoryGlyph kind="stopwatch" x={385 + bw(l1, 19, 800) / 2 + 22} y={440} s={0.8} /></g>)
  }
  // title
  els.push(<TLine key="title" x={P ? 270 : 385} y={P ? 110 : 76} text="Captive portal" anchor="middle" s={P ? 20 : 22} w={900} p={tpc(A, 'captive0', 'Captive portal')} o={pp(A, 'captive0', 0.2) * (1 - pp(A, 'headquarters8', 0.4))} />)
  // PhoneScreen
  {
    const psO = (0.35 + 0.65 * pp(A, 'hotels0', 0.4)) * (1 - pp(A, 'headquarters8', 0.4))
    let lines = ['Welcome', 'accept the terms'], p = 1
    const typed = l => tpc(A, on(A, 'warning7') ? 'warning7' : 'https7', l)
    if (on(A, 'warning7')) { lines = ['certificate', 'warning']; p = typed('certificatewarning') }
    else if (on(A, 'https7')) { lines = ['bank.example', 'loading…']; p = typed('bank.example') }
    else if (on(A, 'window2')) { lines = ['Brightwater-Guest', 'Accept the terms']; p = tpc(A, 'window2', 'Brightwater-GuestAccept the terms') }
    const qO = pp(A, 'question4', 0.3) * (1 - pp(A, 'limit7', 0.3))
    els.push(<PhoneScreen key="ps" P={P} o={psO} lines={lines} p={p} gear={pp(A, 'automatically2', 0.3) * (1 - pp(A, 'window2', 0.3))} warn={pp(A, 'warning7', 0.3)} code={pp(A, 'code3', 0.3) * (1 - pp(A, 'https7', 0.3))} q={{ o: qO, mark: on(A, 'admission5') ? '✓' : '?' }} hi={bmp(A, 'window2', 1.4)} />)
    if (on(A, 'admission5')) els.push(burstAt(A, 'admission5', P ? 384 : 904, P ? 468 : 116))
  }
  // b4–b6: the question's own picture, in the cleared ladder's place: an AP, someone nearby, frames arcing to the phone.
  // At most two tags at a time: the network's own (open → Enhanced Open) and one card / one alternative.
  const wf = pp(A, 'question4', 0.4) * (1 - pp(A, 'limit7', 0.3))
  if (wf > 0.001) {
    const ap = P ? [92, 214] : [150, 270]
    const lap = P ? [408, 262] : [410, 286]
    const ps = psGeo(P)
    const tgt = P ? [196, ps.y0 - 4] : [ps.x0 - 4, 250]
    const ctrl = P ? [84, 400] : [420, 90]
    const arc = q => [0, 1].map(j => (1 - q) * (1 - q) * ap[j] + 2 * (1 - q) * q * ctrl[j] + q * q * tgt[j])
    const enh = pp(A, 'enhanced6', 0.3)
    els.push(<g key="wf" opacity={wf}>
      <Dev type="ap" x={ap[0]} y={ap[1]} s={P ? 0.8 : 1} />
      <Client P={P} kind="laptop" x={lap[0]} y={lap[1]} s={P ? 1 : 1.25} ghost={1} o={pp(A, 'nearby4', 0.4)} name="someone nearby" nameAt={[lap[0], lap[1] + (P ? 40 : 48), 'middle']} />
    </g>)
    // the phone's own (dotted) air link to the AP
    const jn = pp(A, 'open4', 0.9, 0.2) * wf
    if (jn > 0.001) els.push(<path key="join" d={dOf(Array.from({ length: 25 }, (_, i) => arc(mix(P ? 0.12 : 0.1, 1, (i / 24) * jn))))} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" opacity="0.6" />)
    // the listener reaches the arc (dashed: overhears, not a link)
    const near = arc(P ? 0.34 : 0.45), nk = pp(A, 'traffic4', 0.5) * wf
    if (nk > 0.001) els.push(<line key="ear" x1={lap[0] - (P ? 34 : 0)} y1={lap[1] - (P ? 0 : 30)} x2={mix(lap[0], near[0] + (P ? 40 : 0), 0.96)} y2={mix(lap[1], near[1] + (P ? 0 : 18), 0.96)} stroke={WARN} strokeWidth="2.4" strokeDasharray="4 6" opacity={nk} />)
    // frames along an arc from the AP to the phone
    const fo = pp(A, 'traffic4', 0.4) * wf
    if (fo > 0.001) {
      const plain = pp(A, 'unencrypted5', 0.3) * (1 - enh)
      const words = ['email', 'photo', 'login']
      for (let i = 0; i < 3; i++) {
        const q = A.reduced ? (i + 0.5) / 3 : ((t * 0.2 + i / 3) % 1)
        const [x, y] = arc(q)
        els.push(<RideChip key={`fr${i}`} x={x} y={y} text={plain > 0.5 ? words[i] : on(A, 'enhanced6') ? scramble(words[i], 1, t, A.reduced) : 'frame'} mono={plain <= 0.5 && on(A, 'enhanced6')} o={fo * clamp(Math.min(q * 5, (1 - q) * 8))} />)
      }
    }
    const rd = pp(A, 'yes5', 0.3) * (1 - enh) * wf
    els.push(<TLine key="readable" x={lap[0]} y={lap[1] + (P ? 66 : 76)} text="can read them" anchor="middle" w={800} fill={FAULT_TEXT} o={rd} p={tpc(A, 'yes5', 'can read them')} />)
    els.push(<TLine key="cant" x={lap[0]} y={lap[1] + (P ? 66 : 76)} text="can’t read them" anchor="middle" w={800} fill={SEC} o={pp(A, 'enhanced6', 0.3, 0.4) * wf} />)
    // tag 1: the guest SSID's own state (the AP's spot): open → Enhanced Open (A6)
    const os = on(A, 'enhanced6') ? 'Enhanced Open (OWE)' : 'open SSID · no password'
    els.push(<Pill key="openssid" x={P ? 24 : 40} y={P ? 156 : 340} text={os} anchor="start" p={on(A, 'enhanced6') ? tpc(A, 'enhanced6', os) : tpc(A, 'open4', os)} o={pp(A, 'open4', 0.3) * wf} />)
    // tag 2: one card (admission vs encryption), leaving when Enhanced Open lands
    const cO = pp(A, 'gets5', 0.3) * (1 - enh) * wf
    if (cO > 0.001) {
      const X = P ? 236 : 40, Y = P ? 346 : 400, l1 = 'portal = who gets in', l2 = '≠ who can read', tp = pp(A, 'trap5', 0.3)
      els.push(<g key="card56" opacity={cO}>
        <Glow x={X} y={Y} w={P ? 278 : 420} h={P ? 104 : 78} k={bmp(A, 'admission5', 1.4)} rx={12} />
        <rect x={X} y={Y} width={P ? 278 : 420} height={P ? 104 : 78} rx="12" fill={SURF} stroke={PRI} strokeWidth="2" />
        <TLine x={X + 16} y={Y + 30} text={l1} w={800} halo={false} p={tpc(A, 'gets5', l1)} />
        <TLine x={X + 16} y={Y + 60} text={l2} w={800} halo={false} p={tpc(A, 'read5', l2)} o={pp(A, 'read5', 0.2)} />
        <TLine x={P ? X + 16 : X + 404} y={P ? Y + 91 : Y + 60} text="exam trap" anchor={P ? 'start' : 'end'} w={800} halo={false} o={tp} warnBox={P ? 0 : tp} hi={P ? tp : 0} />
      </g>)
    }
    // b6: the other way, a passphrase on the wall
    els.push(<Pill key="wall" x={P ? 236 : 40} y={P ? 380 : 420} text={P ? 'or: a wall passphrase' : 'or: a passphrase on the wall'} anchor="start" o={pp(A, 'passphrase6', 0.3) * wf} p={tpc(A, 'passphrase6', 'or: a passphrase on the wall')} />)
    const sg = pp(A, 'room6', 0.3) * wf
    if (sg > 0.001) {
      const [sx, sy] = P ? [330, 422] : [440, 422]
      els.push(<g key="sign" opacity={sg}>
        <rect x={sx - 48} y={sy - 18} width="96" height="34" rx="5" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={sx} y={sy + 6} s={19} w={800}>Wi-Fi: …</Txt>
      </g>)
    }
  }
  // b7: to redirect https the network would have to wear the site's name, but it has no certificate to show for it
  {
    const out = 1 - pp(A, 'headquarters8', 0.3)
    const prO = pp(A, 'pretend7', 0.35) * out
    const nm = '“I’m bank.example”'
    els.push(<Pill key="pose" x={P ? 516 : 612} y={P ? 434 : 442} text={nm} tone="warn" anchor="end" o={prO} p={tpc(A, 'pretend7', nm)} hi={glowOn(A, 'pretend7', 1.8)} />)
    const cO = pp(A, 'cert7', 0.35) * out
    if (cO > 0.001) {
      const [X, Y, W] = P ? [394, 474, 122] : [334, 464, 278]
      els.push(<g key="nocert" opacity={cO} data-obj="cert card">
        <Glow x={X} y={Y} w={W} h={P ? 66 : 44} k={glowOn(A, 'id7', 1.6)} rx={10} />
        <rect x={X} y={Y} width={W} height={P ? 66 : 44} rx="10" fill={SURF} stroke={PURPLE} strokeWidth="2.2" strokeDasharray="6 5" />
        <Txt x={X + (P ? 8 : 12)} y={Y + 28} s={19} w={800} anchor="start">{typ(P ? 'certificate' : 'no certificate', tpc(A, 'cert7', 'no certificate'))}</Txt>
        <Txt x={P ? X + 8 : X + 148} y={P ? Y + 53 : Y + 28} s={19} w={600} anchor="start" fill={SEC} o={pp(A, 'id7', 0.2)}>{typ(P ? 'digital ID' : '(digital ID)', tpc(A, 'id7', 'digital ID'))}</Txt>
        <XBadge x={X + W - 12} y={Y + 2} s={0.6} o={pp(A, 'cert7', 0.3, 0.6)} tone="neutral" />
      </g>)
    }
  }
  // b8–b9: the summary map + card
  const smO = pp(A, 'headquarters8', 0.5, 0.3)
  if (smO > 0.001) {
    const G = hqGeo(P, 'summary')
    const w9 = since(A, 'staffpc29')
    const chips = []
    if (Number.isFinite(w9) && w9 >= 0) chips.push({ path: ['GuestPhone', 'LAP2', G.gates.guestIn.at], p: clamp(w9 / 1.0), text: 'ping', stop: pp(A, 'staffpc29', 0.3, 1.0) })
    els.push(<HqAir key="sum" P={P} t={t} reduced={A.reduced} layout="summary" o={smO}
      nodes={{ LAP2: P ? { arcs: 1 } : { cell: {}, arcs: 1 }, StaffPC2: { subO: 1 }, GuestPhone: { hi: glowOn(A, 'watch9', 1.6) } }}
      gates={{ guestIn: { o: 1, text: 'GUEST-IN', textDx: -22, hi: glowOn(A, 'vlan9', 1.6) } }} l3={1} chips={chips} />)
    const card = P ? { x0: 24, y0: 336, x1: 516, ty: 362, ly: 392, pt: 26 } : { x0: 520, y0: 110, x1: 920, ty: 142, ly: 180, pt: 34 }
    const items = [['thirty8', 'VLAN 30 · 10.61.30.0/24'], ['isolation8', 'client isolation: on'], ['acl8', 'ACL: internal ranges blocked'], ['terms8', 'portal: terms of use'], ['hours8', '4 hours per device'], ['megabits8', '5 Mbps per device'], ['enhanced8', 'Enhanced Open where supported']]
    const H = card.ly - card.y0 + (items.length) * card.pt + 8
    els.push(<g key="card" opacity={smO}>
      <rect x={card.x0} y={card.y0} width={card.x1 - card.x0} height={H} rx="14" fill={SURF} stroke={SEC} strokeWidth="2" />
      <TLine x={card.x0 + 18} y={card.ty} text="Brightwater-Guest" s={20} w={900} halo={false} />
      {items.map(([k, text], i) => <TLine key={i} x={card.x0 + 18} y={card.ly + i * card.pt} text={text} p={tpc(A, k, text)} o={pp(A, k, 0.2)} halo={false} hi={(i === 0 || i === 2) ? glowOn(A, 'vlan9', 1.6) : i === 3 ? pp(A, 'down9', 0.3) : 0} />)}
      <TLine x={card.x0 + 18} y={card.ly + items.length * card.pt} text="(lab: passphrase)" w={700} fill={SEC} halo={false} p={tpc(A, 'passphrase9', '(lab: passphrase)')} o={pp(A, 'passphrase9', 0.2)} />
    </g>)
    els.push(<LabStrip key="lab" P={P} y={P ? 590 : 448} lab="34" text={P ? 'guest SSID, VLAN 30, GUEST-IN' : 'Brightwater-Guest, VLAN 30, GUEST-IN'} p={tpc(A, 'thirtyfour9', 'Lab 34 · Brightwater-Guest, VLAN 30, GUEST-IN')} sub={on(A, 'portals9') ? 'portal: a written plan' : undefined} subP={tpc(A, 'portals9', 'portal: a written plan')} o={pp(A, 'thirtyfour9', 0.4)} />)
  }
  els.push(<Dock key="dock" P={P} A={A} text="3 · Waiting room" doneText="✓ 3 · guest network" doneKey="done8" hiKey="hotels0" />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 11 · roles — Three roles (`dot1x-roles`): RoleRow drawn in place (three slots, an air link and a wired link)
// ====================================================================================================================
function roleGeo(P) {
  return P
    ? { xs: [90, 262, 440], y: 270, lapS: 1.15, apS: 0.95, srvS: 1.05, roleY: 362, devY: 336, subY: 388, nameAnchor: ['middle', 'middle', 'end'], nameX: [90, 262, 514] }
    : { xs: [160, 480, 800], y: 264, lapS: 1.45, apS: 1.25, srvS: 1.25, roleY: 362, devY: 336, subY: 390, nameAnchor: ['middle', 'middle', 'middle'], nameX: [160, 480, 800] }
}
function DotRoles({ A, P }) {
  const t = A.t, b = A.b
  const R = roleGeo(P)
  const [x1, x2, x3] = R.xs, y = R.y
  const els = []
  const lapO = pp(A, 'person0', 0.4), apO = pp(A, 'checks0', 0.4), srvO = pp(A, 'server0', 0.4)
  const hq = pp(A, 'headquarters6', 0.4)
  // b6 «WLC1»: the controller takes the authenticator's place (desktop: the AP slides left and WLC1 lands on the wire;
  // phones: WLC1 lands under the AP) and the role's label slides under it
  const wk = pp(A, 'wlc16', 0.7)
  const wAt = P ? [262, 456] : [600, y], wS = P ? 1.2 : 1.45
  const apX = P ? x2 : mix(x2, 370, wk)
  const [lapHw] = clientHalf('laptop', R.lapS), [apHw] = halfOf('ap', R.apS), [srvHw, srvHh] = halfOf('server', R.srvS)
  const lapR = x1 + lapHw + 6, srvL = x3 - srvHw - 6
  // empty slots
  ;[[x1, lapO, lapHw], [x2, apO, apHw], [x3, srvO, srvHw]].forEach(([x, o, hw], i) => { if (o < 0.999) els.push(<rect key={`slot${i}`} x={x - hw - 6} y={y - 40} width={2 * hw + 12} height="80" rx="10" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={0.7 * (1 - o)} />) })
  // links: air (dots) slot 1 → 2, wired slot 2 → 3 (b6 on phones: AP → WLC1 → server)
  els.push(<line key="air" x1={lapR} y1={y} x2={apX - apHw - 4} y2={y} stroke={PRI} strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" opacity="0.8" />)
  els.push(<line key="wire" x1={apX + apHw + 4} y1={y} x2={srvL} y2={y} stroke={SEC} strokeWidth="3" opacity={P ? 1 - wk : 1} />)
  if (P && wk > 0.001) {
    const wt = wAt[1] - WLC_HALF[1] * wS
    els.push(<HqWire key="w1" pts={[[x2, 398], [x2, wt]]} p={wk} />)
    els.push(<HqWire key="w2" pts={[[wAt[0] + WLC_HALF[0] * wS, wAt[1]], [x3, wAt[1]], [x3, 424]]} p={wk} />)
  }
  // title
  els.push(<TLine key="title" x={P ? 24 : 480} y={P ? 104 : 110} text="Enterprise = 802.1X" anchor={P ? 'start' : 'middle'} s={P ? 20 : 22} w={900} p={tpc(A, 'dot1x0', 'Enterprise = 802.1X')} o={pp(A, 'dot1x0', 0.2)} hi={glowOn(A, 'eight1', 1.4)} />)
  // devices
  const sl = [glowOn(A, 'supplies5', 1.4), glowOn(A, 'door5', 1.4), glowOn(A, 'decides5', 1.4)]
  const stranger = pp(A, 'stranger3', 0.3) * (1 - pp(A, 'authentication4', 0.3))
  els.push(<Client key="lap" P={P} kind="laptop" x={x1} y={y} s={R.lapS} o={lapO} hi={sl[0]} badge={{ mark: '?', tone: 'warn', o: stranger }} />)
  if (!P) els.push(<TLine key="notyet" x={x1 + lapHw + 16} y={y - 18} text="not checked yet" w={700} o={stranger} />)
  els.push(<g key="ph" opacity={pp(A, 'phone1', 0.3)} transform={`translate(${x1 - lapHw - (P ? 16 : 26)} ${y + 2}) scale(${P ? 1.1 : 1.4})`}><Glyph kind="phone" c={SEC} /></g>)
  const gateO = pp(A, 'nothing2', 0.4), gateHi = glowOn(A, 'why3', 1.6)
  els.push(<ApCell key="ap" P={P} t={t} reduced={A.reduced} x={apX} y={y} s={R.apS} o={apO} hi={sl[1]} arcs={1} gate={{ o: gateO * (1 - wk), side: 'right', text: !P && on(A, 'yes2') ? typ('until: yes', tpc(A, 'yes2', 'until: yes')) : '', hi: gateHi }} />)
  if (P) els.push(<TLine key="untilp" x={352} y={244} text="until: yes" anchor="middle" w={700} p={tpc(A, 'yes2', 'until: yes')} o={pp(A, 'yes2', 0.2) * (1 - wk)} />)
  els.push(<Dev key="srv" type="server" x={x3} y={y} s={R.srvS} o={srvO} hi={sl[2]} />)
  // the credentials chip (b0–b5)
  {
    const cO = lapO * (1 - hq)
    const cert = on(A, 'certificate1')
    const l1 = cert ? 'user + password,' : on(A, 'credentials0') ? 'user: dana + password' : 'user: dana'
    const l2 = cert ? 'or a certificate' : ''
    const p1 = cert ? tpc(A, 'certificate1', l1 + l2) : on(A, 'credentials0') ? mix(10 / 21, 1, tpc(A, 'credentials0', ' + password')) : tpc(A, 'person0', 'user: dana')
    const X = P ? 24 : 60, Y = P ? 150 : 158
    if (cO > 0.001) {
      const W = Math.max(...(P && !cert && on(A, 'credentials0') ? ['user: dana', '+ password'] : [l1, l2]).map(l => (l ? bw(l, 19, 700) : 0))) + 24
      els.push(<g key="cred" opacity={cO}>
        <rect x={X} y={Y - 22} width={W} height={l2 || (P && on(A, 'credentials0')) ? 54 : 30} rx="8" fill={SURF} stroke={SEC} strokeWidth="1.8" />
        {P && !cert && on(A, 'credentials0')
          ? <><Txt x={X + 12} y={Y} s={19} w={700} anchor="start">user: dana</Txt><Txt x={X + 12} y={Y + 22} s={19} w={700} anchor="start">{typ('+ password', tpc(A, 'credentials0', '+ password'))}</Txt></>
          : <TypedLines x={X + 12} y={Y} lines={l2 ? [l1, l2] : [l1]} p={cert ? p1 : clamp(p1)} pitch={22} indent={0} />}
      </g>)
      if (!P) els.push(<Pill key="soon" x={X + W + 12} y={Y - 6} text="cert: soon" anchor="start" o={pp(A, 'minute1', 0.3) * cO} />)
    }
  }
  // the directory (desktop card top-right; phone in the band under the server)
  {
    const dO = pp(A, 'directory0', 0.4)
    const dHi = glowOn(A, 'directory4', 1.6)
    if (!P) {
      if (dO > 0.001) els.push(<g key="dir" opacity={dO}>
        <Glow x={700} y={92} w={220} h={58} k={dHi} rx={10} />
        <line x1={x3} y1={150} x2={x3} y2={y - srvHh - 4} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />
        <rect x={700} y={92} width={220} height={58} rx="10" fill={SURF} stroke={SEC} strokeWidth="1.8" />
        <TLine x={716} y={116} text="directory" w={800} halo={false} />
        <TLine x={716} y={141} text="e.g. Active Directory" w={600} fill={SEC} halo={false} p={tpc(A, 'active0', 'e.g. Active Directory')} o={pp(A, 'active0', 0.2)} />
      </g>)
    } else {
      const bandO = dO * (1 - hq)
      if (bandO > 0.001) els.push(<g key="dir" opacity={bandO}>
        <Glow x={36} y={560} w={470} h={62} k={dHi} rx={10} />
        {/* from the server down, with a gap where the role's name (or its empty slot) sits */}
        <g stroke={SEC} strokeWidth="2" strokeDasharray="4 4" opacity={1 - pp(A, 'aid5', 0.4)}>
          <line x1={x3} y1={y + srvHh + 6} x2={x3} y2={338} />
          <line x1={x3} y1={mix(mix(338, 374, pp(A, 'three1', 0.4)), 398, pp(A, 'authentication4', 0.4))} x2={x3} y2={554} />
        </g>
        <g transform="translate(60 590) scale(0.9)"><StoryGlyph kind="person2" /></g>
        <TLine x={96} y={584} text="directory: the list of accounts" w={700} p={tpc(A, 'directory0', 'directory: the list of accounts')} />
        <TLine x={96} y={610} text="e.g. Active Directory" w={600} fill={SEC} p={tpc(A, 'active0', 'e.g. Active Directory')} o={pp(A, 'active0', 0.2)} />
      </g>)
    }
  }
  // role names, subs (the authenticator's slides under WLC1 in b6)
  const auX = mix(R.nameX[1], wAt[0], wk), auY = mix(R.roleY, P ? 528 : R.roleY, wk)
  const role = [['supplicant1', ['Supplicant'], R.nameX[0], R.roleY], ['authenticator2', ['Authenticator'], auX, auY], ['authentication4', ['Authentication', 'server'], R.nameX[2], R.roleY]]
  const slotsO = pp(A, 'three1', 0.4)
  role.forEach(([k, lines, nx, ny], i) => {
    const an = R.nameAnchor[i]
    const W = Math.max(...lines.map(l => bw(l, P ? 19 : 20, 800)))
    if (!on(A, k) && slotsO > 0.001) els.push(<rect key={`ns${i}`} x={x0Of(nx, W, an)} y={ny - 20} width={W} height={26} rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="5 4" opacity={slotsO * 0.8} />)
    els.push(<Glow key={`rg${i}`} x={x0Of(nx, W, an)} y={ny - 20} w={W} h={lines.length * 24 + 2} k={sl[i]} rx={6} pad={3} />)
    els.push(<TypedLines key={`rn${i}`} x={nx} y={ny} lines={lines} anchor={an} indent={0} pitch={24} s={P ? 19 : 20} w={800} p={tpc(A, k, lines.join(''))} o={pp(A, k, 0.2)} />)
  })
  els.push(<TypedLines key="sub1" x={R.nameX[0]} y={R.subY} lines={P ? ['supplies', 'the login'] : ['supplies the login']} anchor="middle" indent={0} pitch={24} w={600} fill={SEC} p={tpc(A, 'supplies1', 'supplies the login')} o={pp(A, 'supplies1', 0.2)} />)
  els.push(<TLine key="sub2" x={R.nameX[1]} y={R.subY} text="(or the controller)" anchor="middle" w={600} fill={SEC} p={tpc(A, 'controller2', '(or the controller)')} o={pp(A, 'controller2', 0.2) * (1 - pp(A, 'wlc16', 0.3))} />)
  els.push(<Pill key="later" x={R.nameX[1]} y={P ? 424 : 424} text="later today" o={pp(A, 'meet2', 0.3) * (1 - pp(A, P ? 'why3' : 'aid5', 0.3))} />)
  // b1: the wrong guess, struck
  els.push(<Pill key="mix" x={P ? 270 : 480} y={P ? 440 : 430} text="names get mixed up" tone="warn" o={pp(A, 'mix1', 0.3) * (1 - pp(A, 'isnt1', 0.4, 0.5))} />)
  {
    const g = pp(A, 'guess1', 0.4) * (1 - pp(A, 'isnt1', 0.4, 0.8))
    if (g > 0.001) els.push(<g key="ghost" opacity={g}>
      <Pill x={P ? 498 : 800} y={R.roleY + (P ? 24 : -7)} text="authenticator?" anchor={P ? 'end' : 'middle'} tone="warn" dash xMark={pp(A, 'isnt1', 0.3)} />
    </g>)
  }
  // b2: data stops at the gate; login passes (both ride the link itself, clear of every label)
  const gateX = x2 + apHw + 16
  if (b === 2) {
    const nd = since(A, 'nothing2')
    if (Number.isFinite(nd) && nd >= 0) {
      const go = clamp(nd / 0.9), back = clamp((nd - 1.0) / 0.4)
      const x = mix(lapR + 26, gateX - 40, go) - back * 24
      els.push(<RideChip key="data" x={x} y={y} text="data" o={1 - clamp((nd - 1.25) / 0.2)} />)
      els.push(<XBadge key="datax" x={gateX} y={y - 26} s={0.6} o={pp(A, 'nothing2', 0.3, 0.9) * (1 - clamp((nd - 1.25) / 0.2))} tone="neutral" />)
    }
    const lg = since(A, 'login2')
    if (Number.isFinite(lg) && lg >= 0) els.push(<RideChip key="login" x={mix(lapR + 26, srvL - 30, clamp(lg / 1.6))} y={y} text="login" o={1 - clamp((lg - 2.0) / 0.4)} />)
  }
  // b3: the what-if DHCP chip slips past the gate to the server
  if (b === 3) {
    const ad = since(A, 'address3')
    if (Number.isFinite(ad) && ad >= 0) {
      const toSrv = on(A, 'server3') ? clamp(since(A, 'server3') / 0.8) : 0
      const x = mix(mix(lapR + 26, gateX + (P ? 44 : 60), clamp(ad / 1.0)), srvL - 24, toSrv)
      const gO = 1 - pp(A, 'network3', 0.4, 1.0)
      els.push(<RideChip key="dhcp" x={x} y={y + 34} text="DHCP" tone="warn" dash hi={glowOn(A, 'stranger3k2', 1.4)} o={gO} />)
      els.push(<Pill key="inside" x={P ? 270 : 690} y={P ? 440 : 424} text="a stranger inside" tone="warn" dash o={pp(A, 'network3', 0.3) * gO} />)
      els.push(<TLine key="wif" x={P ? 270 : 690} y={P ? 480 : 464} text="if the port were open" anchor="middle" w={700} fill={SEC} o={pp(A, 'address3', 0.3) * gO} />)
    }
  }
  // b4: RADIUS, UDP 1812, accept / reject
  els.push(<TLine key="radius" x={P ? 514 : x3 + srvHw + 12} y={P ? 218 : y + 7} text="RADIUS" anchor={P ? 'end' : 'start'} w={800} o={pp(A, 'radius4', 0.3)} p={tpc(A, 'radius4', 'RADIUS')} />)
  els.push(<Pill key="udp" x={P ? 352 : 680} y={P ? 204 : y + 36} text="UDP 1812" o={pp(A, 'eighteen4', 0.3) * (1 - pp(A, 'aid5', 0.3))} />)
  if (b === 4) {
    const ac = since(A, 'accept4'), rj = since(A, 'reject4')
    const x0 = srvL - (P ? 40 : 56), xe = gateX + (P ? 52 : 70)
    if (Number.isFinite(ac) && ac >= 0) els.push(<RideChip key="acc" x={mix(x0, xe, clamp(ac / 0.7))} y={P ? y + 32 : y - 34} text="accept ✓" tone="ok" o={P ? 1 - pp(A, 'reject4', 0.3) : 1} />)
    if (Number.isFinite(rj) && rj >= 0) els.push(<RideChip key="rej" x={mix(x0, xe, clamp(rj / 0.7))} y={P ? y + 32 : y - 68} text="reject" />)
  }
  // b5: the memory aid
  {
    const aO = pp(A, 'aid5', 0.4) * (1 - hq)
    if (aO > 0.001) {
      const retype = on(A, 'eighteen5')
      const parts = [['supplies5', 'supplicant: supplies'], ['door5', 'authenticator: the door'], ['decides5', 'server: decides']]
      if (!P) {
        els.push(<rect key="aid" x={120} y={452} width={720} height={56} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" opacity={aO} />)
        if (!retype) {
          const xs = [144, 384, 652]
          parts.forEach(([k, text], i) => els.push(<TLine key={`ap${i}`} x={xs[i]} y={487} text={text} w={800} halo={false} p={tpc(A, k, text)} o={pp(A, k, 0.2) * aO} />))
        } else {
          const full = '1812 = log in · 1813 = accounting'
          const p = on(A, 'thirteen5') ? mix(13 / 33, 1, tpc(A, 'thirteen5', ' · 1813 = accounting')) : tpc(A, 'eighteen5', '1812 = log in') * 13 / 33
          els.push(<TLine key="aidr" x={480} y={487} text={full} anchor="middle" s={20} w={800} halo={false} p={p} o={aO} hi={glowOn(A, 'accounting5', 1.4)} />)
        }
      } else {
        const y0 = 446
        els.push(<rect key="aid" x={24} y={y0} width={492} height={88} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" opacity={aO} />)
        if (!retype) parts.forEach(([k, text], i) => els.push(<TLine key={`ap${i}`} x={40} y={y0 + 27 + 24 * i} text={text} w={800} halo={false} p={tpc(A, k, text)} o={pp(A, k, 0.2) * aO} />))
        else {
          els.push(<TLine key="aidr1" x={40} y={y0 + 36} text="1812 = log in" w={800} halo={false} p={tpc(A, 'eighteen5', '1812 = log in')} o={aO} />)
          els.push(<TLine key="aidr2" x={40} y={y0 + 66} text="1813 = accounting" w={800} halo={false} p={tpc(A, 'thirteen5', '1813 = accounting')} o={pp(A, 'thirteen5', 0.2) * aO} hi={glowOn(A, 'accounting5', 1.4)} />)
        }
      }
    }
  }
  // b6: the headquarters names
  if (b >= 6) {
    els.push(<Pill key="hq" x={P ? 24 : 480} y={P ? 146 : 150} text="Headquarters" anchor={P ? 'start' : 'middle'} o={hq} />)
    const dn = (k, text, x, yy, an = 'middle', dl = 0) => els.push(<TLine key={`dn-${k}`} x={x} y={yy} text={text} anchor={an} s={P ? 19 : 20} w={800} p={tpc(A, k, text, dl)} o={pp(A, k, 0.2, dl)} fill={PURPLE} />)
    dn('stafflaptop6', 'StaffLaptop', R.nameX[0], R.devY)
    dn('authserver6', 'AuthServer', R.nameX[2], R.devY, R.nameAnchor[2])
    if (wk > 0.001) {
      els.push(<g key="wlc" opacity={pp(A, 'wlc16', 0.35, P ? 0.4 : 0.2)}><WlcBox x={wAt[0]} y={wAt[1]} s={wS} hi={glowOn(A, 'wlc16', 2)} t={t} reduced={A.reduced} /></g>)
      dn('wlc16', 'WLC1', wAt[0], P ? 504 : R.devY, 'middle', P ? 0.7 : 0.2)
      els.push(<TLine key="wsub" x={wAt[0]} y={auY + 26} text="controller" anchor="middle" w={600} fill={SEC} p={tpc(A, 'wlc16', 'controller', 0.8)} o={pp(A, 'wlc16', 0.2, 0.8)} />)
      // the gate moves with the role
      els.push(<g key="wgate" opacity={gateO * wk}><GateMark x={wAt[0] + WLC_HALF[0] * wS + 14} y={wAt[1]} /></g>)
    }
    dn('lap16', 'LAP1 · relays', P ? x2 : 370, R.devY)
    els.push(<TypedLines key="lapsub" x={P ? x2 : 370} y={R.roleY} lines={['lightweight', 'access point']} anchor="middle" indent={0} pitch={24} w={600} fill={SEC} p={tpc(A, 'lap16', 'lightweightaccess point', 0.6)} o={pp(A, 'lap16', 0.2, 0.6)} />)
    els.push(<TLine key="addr" x={P ? R.nameX[2] : x3} y={R.roleY + 52} text="10.61.10.5" anchor={P ? 'end' : 'middle'} w={700} p={tpc(A, 'five6', '10.61.10.5')} o={pp(A, 'five6', 0.2)} />)
    // on the spoken "Lab" (just before the number), typed fast: the scene ends a second later
    els.push(<LabStrip key="lab" P={P} y={P ? 590 : 452} lab="34" text="RADIUS logins for staff" p={tpc(A, 'thirtyfour6', 'Lab 34 · RADIUS logins for staff', -0.23, 72)} o={pp(A, 'thirtyfour6', 0.2, -0.23)} />)
  }
  els.push(<Dock key="dock" P={P} A={A} text="1 · Vet who left" hiKey="dot1x0" />)
  return <g>{els}</g>
}

// ====================================================================================================================
// Ladder3 — a three-actor message ladder (MsgLadder's look)
// ====================================================================================================================
// ladder3Geo(P) → { xs, headY, roleY, spanY, rows [4 row ys], block [y0, y1], lifeTo }
// Ladder3({ P, o, lifeO, heads [{ name (string | [l1, l2]), sub, glow, o }], spans [{ text, o, p, glow }] (left = laptop–AP,
//   right = AP–server, labels in the span lane), rows [{ y, from, to (actor index), label, p, o, relay (0..1 a dot on the
//   AP's lifeline), ok (✓ at the head end), dash, labelO }] })
export function ladder3Geo(P) {
  return P
    ? { xs: [90, 270, 450], nameY: [88, 110], roleY: 132, spanY: 166, rows: [200, 246, 292, 338], block: [352, 400], lifeFrom: 142, lifeTo: 410, spanX: [180, 360] }
    : { xs: [140, 480, 820], nameY: [100], roleY: 122, spanY: 160, rows: [220, 270, 320, 370], block: [398, 448], lifeFrom: 134, lifeTo: 460, spanX: [310, 650] }
}
function Arw({ x1, y1, x2, y2, p = 1, o = 1, c = PRI, w = 3, dash }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const ex = mix(x1, x2, clamp(p)), ey = mix(y1, y2, clamp(p))
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex - ux * 6} y2={ey - uy * 6} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M ${ex} ${ey} L ${ex - ux * 12 - uy * 6} ${ey - uy * 12 + ux * 6} L ${ex - ux * 12 + uy * 6} ${ey - uy * 12 - ux * 6} Z`} fill={c} />
    </g>
  )
}
export function Ladder3({ P, o = 1, lifeO = 1, heads = [], spans = [], rows = [] }) {
  if (!(o > 0.001)) return null
  const G = ladder3Geo(P)
  const els = []
  heads.forEach((h, k) => {
    const x = G.xs[k]
    const an = P ? (k === 0 ? 'start' : k === 2 ? 'end' : 'middle') : 'middle'
    const ax = P ? (k === 0 ? 26 : k === 2 ? 512 : x) : x
    const lines = Array.isArray(h.name) ? h.name : [h.name]
    const ny = P ? (lines.length > 1 ? G.nameY : [G.nameY[1]]) : G.nameY
    const W = Math.max(...lines.map(l => bw(l, 20, 800)), bw(h.sub || '', 19, 600))
    els.push(<g key={`h${k}`} opacity={dflt(h.o)}>
      <Glow x={x0Of(ax, W, an) - 4} y={ny[0] - 22} w={W + 8} h={G.roleY - ny[0] + 30} k={dflt(h.glow, 0)} rx={8} />
      {lines.map((l, j) => <Txt key={j} x={ax} y={ny[j]} s={P ? 19 : 20} w={800} anchor={an}>{l}</Txt>)}
      {h.sub && <Txt x={ax} y={G.roleY} s={19} w={600} anchor={an} fill={SEC}>{h.sub}</Txt>}
      <line x1={x} y1={G.lifeFrom} x2={x} y2={mix(G.lifeFrom, G.lifeTo, clamp(lifeO))} stroke={SEC} strokeWidth="3" strokeOpacity="0.6" />
    </g>)
  })
  spans.forEach((sp, k) => {
    if (!sp || !(dflt(sp.o) > 0.001)) return
    const [a, b] = k === 0 ? [G.xs[0], G.xs[1]] : [G.xs[1], G.xs[2]]
    els.push(<g key={`sp${k}`} opacity={dflt(sp.o)}>
      {dflt(sp.glow, 0) > 0.001 && <rect x={a + 6} y={G.spanY + 8} width={b - a - 12} height="10" rx="5" fill={WARN} opacity={0.4 * sp.glow} />}
      {sp.text && <TLine x={G.spanX[k]} y={G.spanY} text={sp.text} anchor="middle" w={800} p={dflt(sp.p)} hi={dflt(sp.textHi, 0)} />}
    </g>)
  })
  rows.forEach((r, i) => {
    const ro = dflt(r.o), p = dflt(r.p)
    if (ro <= 0.001 || p <= 0.001) return
    const xa = G.xs[r.from], xb = G.xs[r.to], sgn = xb > xa ? 1 : -1
    const x1 = xa + 8 * sgn, x2 = xb - 8 * sgn
    const relay = dflt(r.relay, 0)
    const mid = (xa + xb) / 2
    els.push(<g key={`r${i}`} opacity={ro}>
      <Glow x={Math.min(x1, x2)} y={r.y - 30} w={Math.abs(x2 - x1)} h={36} k={dflt(r.hi, 0)} rx={8} pad={2} />
      <Arw x1={x1} y1={r.y} x2={x2} y2={r.y} p={p} c={r.c || PRI} dash={r.dash} />
      {r.label && <TLine x={r.labelX ?? (Math.abs(r.to - r.from) === 2 ? (r.from === 0 ? (G.xs[0] + G.xs[1]) / 2 : (G.xs[1] + G.xs[2]) / 2) : mid)} y={r.y - 10} text={r.label} anchor="middle" s={19} w={800} o={dflt(r.labelO) * clamp(p * 2 - 0.3)} p={dflt(r.labelP)} />}
      {relay > 0.001 && Math.abs(r.to - r.from) === 2 && <circle cx={G.xs[1]} cy={r.y} r={7 + 3 * dflt(r.relayHi, 0)} fill={SURF} stroke={PURPLE} strokeWidth="2.6" opacity={relay} />}
      {dflt(r.ok, 0) > 0.001 && <OkDot x={x2 + (P ? 0 : 18 * sgn)} y={r.y - (P ? 18 : 0)} o={r.ok} r={10} />}
    </g>)
  })
  return <g opacity={o} data-obj="ladder3">{els}</g>
}

// ====================================================================================================================
// 12 · login — One login, step by step (`dot1x-steps`)
// ====================================================================================================================
const METHODS = [['peap4', 'PEAP'], ['eaptls5', 'EAP-TLS']]
const METHOD_X = P => (P ? [262, 366] : [40, 136])
const STEPS4 = ['1 join', '2 EAP', '3 accept', '4 handshake']
function DotSteps({ A, P }) {
  const t = A.t, b = A.b
  const L = ladder3Geo(P)
  const [xL, xA, xS] = L.xs
  const els = []
  const dimK = pp(A, 'normal9', 0.4)
  const ladO = 1 - dimK * (P ? 0.85 : 0.6)
  // heads glow left to right (b0 «densest»)
  const dn = since(A, 'densest0')
  const hg = i => (Number.isFinite(dn) && dn >= 0 && !A.reduced ? clamp(Math.min((dn - 0.3 * i) / 0.25, (0.9 - (dn - 0.3 * i)) / 0.3)) : 0)
  const heads = [
    { name: P ? ['Laptop'] : 'Laptop', sub: 'supplicant', glow: hg(0) },
    { name: P ? ['Access', 'point'] : 'Access point', sub: 'authenticator', glow: hg(1) },
    { name: P ? ['RADIUS', 'server'] : 'RADIUS server', sub: 'auth server', glow: hg(2) },
  ]
  const spanL = { text: 'EAPoL', o: pp(A, 'lan2', 0.3), p: tpc(A, 'lan2', 'EAPoL'), glow: glowOn(A, 'laptop2', 2.4), textHi: glowOn(A, 'eapol2', 1.4) }
  const spanR = { text: P ? 'inside RADIUS' : 'EAP inside RADIUS', o: pp(A, 'radius2', 0.3), p: tpc(A, 'radius2', 'EAP inside RADIUS'), glow: glowOn(A, 'radius2', 2.2) }
  // rows
  const conv = since(A, 'conversation3')
  const rowsOut = 1 - pp(A, 'three6', 0.4)
  const rows = [
    // (phones: the laptop's key lands here in b7, so step one's row steps out)
    { y: L.rows[0], from: 0, to: 1, label: 'connect', p: pp(A, 'connects0', 0.5, 0, lin), o: P ? 1 - pp(A, 'four7', 0.4) : 1 },
  ]
  if (b <= 6) {
    const c1 = Number.isFinite(conv) ? clamp(conv / 0.8) : 0, c2 = Number.isFinite(conv) ? clamp((conv - 0.9) / 0.8) : 0
    const rl = bmp(A, 'relays3', 1.2)
    rows.push({ y: L.rows[1], from: 0, to: 2, label: 'EAP', p: c1, o: rowsOut, relay: c1 > 0.5 ? 1 : 0, relayHi: rl })
    rows.push({ y: L.rows[2], from: 2, to: 0, label: 'EAP', p: c2, o: rowsOut, relay: c2 > 0.5 ? 1 : 0, relayHi: rl })
    rows.push({ y: L.rows[3], from: 2, to: 0, label: 'check the certificate', p: pp(A, 'checks4', 0.6, 0, lin), o: rowsOut, dash: '6 5', ok: pp(A, 'checks4', 0.3, 0.6) })
  }
  if (b >= 7) {
    const acc = on(A, 'along7') ? 'accept + key' : 'accept'
    rows.push({ y: L.rows[2], from: 2, to: 1, label: acc, p: pp(A, 'sends7', 0.7, 0, lin), labelP: on(A, 'along7') ? mix(6 / 12, 1, tpc(A, 'along7', ' + key')) : 1, labelX: (xA + xS) / 2 })
  }
  const rowsSlide = P ? 1 : 1 - pp(A, 'order9', 0.4)
  els.push(<Ladder3 key="lad" P={P} o={ladO} heads={heads} spans={[spanL, spanR]} rows={rows.map(r => ({ ...r, o: dflt(r.o) * rowsSlide }))} />)
  // the gate on the AP's lifeline (b0) — opens in b8
  const gO = pp(A, 'only0', 0.3) * ladO
  const gOpen = pp(A, 'network8', 0.4)
  const gy = L.rows[1]
  if (gO > 0.001) els.push(<g key="gate" opacity={gO}>
    <rect x={xA - 18} y={gy - 24 - gOpen * 26} width="12" height="48" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" />
    {[-12, 0, 12].map(d => <line key={d} x1={xA - 18} y1={gy + d - gOpen * 26} x2={xA - 6} y2={gy + d - gOpen * 26} stroke={PRI} strokeWidth="1.6" />)}
  </g>)
  // b0: data bounces, login passes; b8: data passes ✓
  {
    const on0 = since(A, 'only0')
    const lane = gy
    if (b === 0 && Number.isFinite(on0) && on0 >= 0) {
      const d = clamp(on0 / 0.6), back = clamp((on0 - 0.7) / 0.3)
      els.push(<RideChip key="data0" x={mix(xL + 30, xA - 56, d) - back * 20} y={lane} text="data" o={1 - clamp((on0 - 1.2) / 0.3)} />)
      els.push(<XBadge key="datax0" x={xA - 30} y={lane - 22} s={0.55} o={pp(A, 'only0', 0.3, 0.6) * (1 - clamp((on0 - 1.2) / 0.3))} tone="neutral" />)
    }
    // the login chip: passes the gate (b0, after the data chip), relabels EAP (b1), fades (b2 «laptop»)
    const lg = b === 0 ? since(A, 'only0') - 1.0 : (b >= 1 ? 9 : -1)
    if (Number.isFinite(lg) && lg >= 0) {
      const lo = 1 - pp(A, 'laptop2', 0.4)
      const txt = on(A, 'eap1') ? 'EAP' : 'login'
      els.push(<RideChip key="login0" x={mix(xL + 30, xA + (P ? 52 : 70), clamp(lg / 0.8))} y={lane} text={txt} o={lo} hi={glowOn(A, 'eap1', 1.2)} />)
    }
    const nw = since(A, 'network8')
    if (b === 8 && Number.isFinite(nw) && nw >= 0) {
      els.push(<RideChip key="data8" x={mix(xL + 30, xA + (P ? 52 : 70), clamp(nw / 0.8))} y={lane} text="data" ok={0} o={1} />)
      els.push(<OkDot key="data8ok" x={xA + (P ? 52 : 70) + 36} y={lane} o={pp(A, 'network8', 0.3, 0.8)} />)
    }
  }
  // b0: "not on the network yet"
  els.push(<TLine key="yet" x={P ? 24 : 150} y={P ? 500 : 240} text="not on the network yet" w={700} fill={SEC} p={tpc(A, 'yet0', 'not on the network yet')} o={pp(A, 'yet0', 0.2) * (1 - pp(A, P ? 'eap1' : 'two3', 0.3))} />)
  // b1: the EAP tag, cards, method chips (band)
  {
    const bO = pp(A, 'extensible1', 0.3) * (1 - pp(A, 'laptop2', 0.4))
    if (!P) {
      els.push(<Pill key="eaptag" x={560} y={487} text="EAP = Extensible Authentication Protocol" p={tpc(A, 'extensible1', 'EAP = Extensible Authentication Protocol')} o={bO} hi={glowOn(A, 'formats1', 1.2)} />)
      const fo = pp(A, 'formats1', 0.4) * (1 - pp(A, 'laptop2', 0.4))
      ;[0, 1, 2].map(i => els.push(<rect key={`card${i}`} x={796 + 8 * i} y={466 + 6 * i} width="52" height="34" rx="5" fill={SURF} stroke={SEC} strokeWidth="1.8" opacity={fo * clamp((since(A, 'formats1') - 0.15 * i) / 0.2)} />))
    } else {
      els.push(<TLine key="eapt1" x={270} y={598} text="EAP = Extensible" anchor="middle" w={800} p={tpc(A, 'extensible1', 'EAP = Extensible')} o={bO} hi={glowOn(A, 'formats1', 1.2)} />)
      els.push(<TLine key="eapt2" x={270} y={622} text="Authentication Protocol" anchor="middle" w={800} p={tpc(A, 'extensible1', 'Authentication Protocol', 0.6)} o={bO} hi={glowOn(A, 'formats1', 1.2)} />)
    }
    // two "?" method slots wait in one place until each method is named (b4 PEAP, b5 EAP-TLS), then step out at step three
    const mO = pp(A, 'methods1', 0.3) * (1 - pp(A, 'three6', 0.4))
    METHODS.forEach(([k, name], i) => {
      const w = bw(name, 19, 800) + 24, x = METHOD_X(P)[i], my = P ? 486 : 487
      const named = on(A, k)
      const v = mO * clamp((since(A, 'methods1') - 0.25 * i) / 0.25)
      if (!(v > 0.001)) return
      const cur = named && !(i === 0 && on(A, 'eaptls5'))
      els.push(<g key={`m${i}`} opacity={v * (named && !cur ? 0.55 : 1)} data-obj="method">
        <Glow x={x} y={my - 16} w={w} h={32} k={Math.max(glowOn(A, k, 1.4), glowOn(A, 'certificates3', 1.2))} rx={16} />
        <rect x={x} y={my - 16} width={w} height="32" rx="16" fill={SURF} stroke={named ? PRI : SEC} strokeWidth="2" strokeDasharray={named ? undefined : '6 5'} />
        <Txt x={x + w / 2} y={my + 7} s={19} w={named ? 800 : 900} fill={named ? PRI : SEC}>{named ? typ(name, tpc(A, k, name)) : '?'}</Txt>
      </g>)
    })
  }
  // b2: the EAP chip in its RADIUS envelope runs AP → server
  if (b === 2) {
    const ins = since(A, 'inside2')
    if (Number.isFinite(ins) && ins >= 0) {
      const x = mix(xA + 40, xS - 50, clamp(ins / 0.7))
      els.push(<g key="env">
        <rect x={x - (P ? 44 : 52)} y={L.rows[0] - 22} width={P ? 88 : 104} height="40" rx="8" fill={tint(PURPLE, 12)} stroke={PURPLE} strokeWidth="2" />
        <RideChip x={x} y={L.rows[0] - 2} text="EAP" />
      </g>)
    }
  }
  // b3: CertCard + browser
  {
    const ccO = pp(A, 'certificates3', 0.4) * (1 - pp(A, 'server4', 0.4))
    els.push(<CertCard key="cert" P={P} x0={P ? 138 : 290} y0={P ? undefined : 452} w={P ? 258 : 350} o={ccO} idP={tpc(A, 'id3', 'digital ID card')} authP={tpc(A, 'authority3', 'signed by a trusted authority')} authO={pp(A, 'authority3', 0.2)} sealHi={glowOn(A, 'authority3', 1.6)} />)
    const brO = pp(A, 'browser3', 0.3) * (1 - pp(A, 'server4', 0.4))
    if (!P) els.push(<BrowserGlyph key="br" x={700} y={484} o={brO} https={pp(A, 'https3', 0.3)} />)
    else els.push(<g key="br"><BrowserGlyph x={450} y={548} o={brO} /><Pill x={450} y={606} text="https" o={brO * pp(A, 'https3', 0.3)} /></g>)
    // b4: the card shrinks into a seal on the server's head; b5: a second seal on the laptop's
    const sv = pp(A, 'server4', 0.7)
    const sAt = P ? [404, 98] : [912, 108], lAt = P ? [130, 98] : [64, 108]
    const from = P ? [270, 560] : [318, 480]
    if (sv > 0.001 && b <= 8) {
      const k = sv, pos = lerpP(from, sAt, k)
      els.push(<Seal key="sealS" x={pos[0]} y={pos[1]} r={mix(28, 17, k)} o={(1 - pp(A, 'three6', 0.4) * 0) * clamp(k * 3)} />)
    }
    if (b >= 4 && b <= 8) els.push(<Seal key="sealL" x={lAt[0]} y={lAt[1]} r={17} o={pp(A, 'both5', 0.4)} />)
  }
  // b4: the TLS tube, the password chip, the what-if eavesdropper
  {
    const tO = pp(A, 'tls4', 0.3) * (1 - pp(A, 'three6', 0.4))
    const ty = P ? 368 : 402
    if (tO > 0.001) {
      const tp = pp(A, 'tls4', 0.8, 0, lin)
      const xe = mix(xL, xS, tp)
      els.push(<g key="tube" opacity={tO}>
        <rect x={xL} y={ty - 9} width={xe - xL} height="18" rx="9" fill={tint(PURPLE, 14)} stroke={PURPLE} strokeWidth="2" />
        <TLine x={P ? 98 : xL + 14} y={ty + (P ? 30 : 32)} text="TLS channel" w={800} fill={PURPLE} p={tpc(A, 'tls4', 'TLS channel')} />
      </g>)
      const ins = since(A, 'inside4')
      if (Number.isFinite(ins) && ins >= 0 && b <= 5) {
        const pw = clamp(ins / 1.4)
        const fade = 1 - pp(A, 'password5', 0.4, 0.6)
        els.push(<RideChip key="pw" x={mix(xL + 70, xS - 80, pw)} y={ty} text={P ? 'password' : 'user + password'} o={fade} />)
        els.push(<XBadge key="pwx" x={mix(xL + 70, xS - 80, pw) + (P ? 56 : 84)} y={ty - 12} s={0.55} o={pp(A, 'password5', 0.3) * fade} tone="neutral" />)
      }
    }
    const rO = pp(A, 'read4', 0.4) * (1 - pp(A, 'three6', 0.4))
    if (rO > 0.001) {
      const [ax, ay] = P ? [70, 470] : [330, 456]
      els.push(<g key="atk" opacity={rO}>
        <Client P={P} kind="laptop" x={ax} y={ay} ghost={1} />
        <TLine x={ax + 40} y={ay + 7} text={scramble(P ? 'pass' : 'user + pass', 1, t, A.reduced)} w={800} mono />
        <XBadge x={ax + (P ? 108 : 200)} y={ay} s={0.55} tone="neutral" />
        <TLine x={ax} y={ay + (P ? 46 : 44)} text="attacker" anchor="middle" w={700} fill={SEC} />
      </g>)
    }
  }
  // b6: accept + VLAN, directory, the doctor / reception example
  {
    const dO = pp(A, 'directory6', 0.3) * (1 - pp(A, 'four7', 0.4))
    els.push(<g key="dir6" opacity={dO}>
      <g transform={`translate(${P ? 474 : 866} ${L.rows[0]}) scale(0.8)`}><StoryGlyph kind="person2" /></g>
      <TLine x={P ? 474 : 866} y={L.rows[0] + 34} text="dana ✓" anchor="middle" w={800} p={tpc(A, 'directory6', 'dana ✓', 0.3)} />
    </g>)
    const aO = pp(A, 'accept6', 0.3) * (1 - pp(A, 'four7', 0.4))
    const at = on(A, 'vlan6') ? 'accept + VLAN 10' : 'accept'
    els.push(<Pill key="acc6" x={P ? 512 : xS} y={L.rows[2]} text={at} anchor={P ? 'end' : 'middle'} p={on(A, 'vlan6') ? mix(6 / 16, 1, tpc(A, 'vlan6', ' + VLAN 10')) : 1} o={aO} />)
    const bO = 1 - pp(A, 'four7', 0.4)
    const dg = glowOn(A, 'different6', 1.6)
    if (!P) {
      els.push(<Pill key="doc" x={280} y={486} text="doctor → VLAN 10" anchor="start" o={pp(A, 'doctors6', 0.3) * bO} hi={dg} />)
      els.push(<Pill key="rec" x={500} y={486} text="reception → another VLAN" anchor="start" o={pp(A, 'reception6', 0.3) * bO} hi={dg} />)
    } else {
      els.push(<g key="doc" opacity={pp(A, 'doctors6', 0.3) * bO}><PersonGlyph x={44} y={588} s={0.7} /><TLine x={72} y={594} text="doctor → VLAN 10" w={800} hi={dg} /></g>)
      els.push(<g key="rec" opacity={pp(A, 'reception6', 0.3) * bO}><PersonGlyph x={44} y={626} s={0.7} /><TLine x={72} y={632} text="reception → another VLAN" w={800} hi={dg} /></g>)
    }
  }
  // b7: the session keys, the protected link, "key not sent here"
  {
    const kO = pp(A, 'conversation7', 0.4) * (1 - dimK)
    const kY = P ? 186 : 186
    const kL = P ? [90, kY] : [140, kY], kS = P ? [450, kY] : [820, kY]
    const al = pp(A, 'along7', 0.6)
    const lg = glowOn(A, 'login8', 1.8)
    if (b >= 7) {
      els.push(<KeyChip key="kL" x={kL[0] + (P ? 8 : 0)} y={kL[1]} text="key" o={kO} hi={lg} />)
      const sPos = lerpP(kS, [(xA + xS) / 2 + 70, L.rows[2] - 22], al)
      els.push(<KeyChip key="kS" x={sPos[0] - (P ? 8 : 0)} y={sPos[1]} text="key" o={kO * (1 - clamp((al - 0.85) / 0.15))} />)
      els.push(<TLine key="uniq" x={P ? 270 : 480} y={P ? 438 : 192} text="this user · this session" anchor="middle" w={700} fill={SEC} p={tpc(A, 'unique7', 'this user · this session')} o={pp(A, 'unique7', 0.2) * (1 - pp(A, 'fourway8', 0.3))} />)
      if (!P) els.push(<TLine key="ftl" x={140} y={246} text="from this login" anchor="middle" w={700} o={pp(A, 'login8', 0.3) * (1 - dimK)} hi={lg} />)
      else els.push(<TLine key="ftl" x={90} y={232} text="from this login" anchor="start" w={700} o={pp(A, 'login8', 0.3) * (1 - dimK)} hi={lg} />)
      const lk = pp(A, 'link7', 0.3) * (1 - dimK)
      els.push(<g key="lock" opacity={lk}><StoryGlyph kind="padlock" x={(xA + xS) / 2} y={L.rows[3] - 4} s={0.9} /><TLine x={(xA + xS) / 2} y={L.rows[3] + 24} text="protected link" anchor="middle" w={800} /></g>)
      const ax = pp(A, 'air7', 0.3) * (1 - dimK)
      els.push(<g key="air" opacity={ax}><XBadge x={(xL + xA) / 2} y={L.rows[2]} s={0.7} tone="neutral" /><TLine x={(xL + xA) / 2} y={L.rows[2] + 30} text="key not sent here" anchor="middle" w={800} /></g>)
    }
  }
  // b8: the four-way handshake block, the callback
  if (b >= 8) {
    const [y0, y1] = L.block
    const fw = since(A, 'fourway8')
    const bo = (1 - dimK * 0.6) * pp(A, 'fourway8', 0.2)
    if (bo > 0.001) {
      const ys = [0, 1, 2, 3].map(i => y0 + 4 + i * 14)
      els.push(<g key="block" opacity={bo}>
        <path d={`M ${xL + 12} ${y0 - 4} L ${xL + 4} ${y0 - 4} L ${xL + 4} ${y1 + 4} L ${xL + 12} ${y1 + 4}`} fill="none" stroke={SEC} strokeWidth="2" />
        {ys.map((yy, i) => <Arw key={i} x1={i % 2 ? xL + 10 : xA - 10} y1={yy} x2={i % 2 ? xA - 10 : xL + 10} y2={yy} w={2.4} p={Number.isFinite(fw) ? clamp((fw - 0.15 * i) / 0.15) : 0} />)}
        <TLine x={P ? 270 : 500} y={P ? 420 : 432} text="4-way handshake" anchor={P ? 'middle' : 'start'} w={800} p={tpc(A, 'fourway8', '4-way handshake', 0.4)} />
      </g>)
    }
    const cb = pp(A, 'colleague8', 0.3) * (1 - dimK)
const cbT = P ? ['a colleague who recorded it:', 'can’t work them out'] : ['a colleague who recorded it: can’t work them out']
    if (cb > 0.001) {
      const W = Math.max(...cbT.map(l => bw(l, 19, 800))) + 28, X = P ? 24 : 40, Y = P ? 470 : 468, H = cbT.length * 26 + 14
      els.push(<g key="colleague" opacity={cb}>
        <Glow x={X} y={Y} w={W} h={H} k={glowOn(A, 'out8', 1.4)} rx={12} />
        <rect x={X} y={Y} width={W} height={H} rx="12" fill={SURF} stroke={PRI} strokeWidth="2" />
        {cbT.map((l, j) => <Txt key={l} x={X + 14} y={Y + 26 + 26 * j} s={19} w={800} anchor="start">{P ? typ(l, tpc(A, 'colleague8', l, 0.9 * j)) : typ(l, tpc(A, 'colleague8', l))}</Txt>)}
        <XBadge x={X + W} y={Y + 2} s={0.6} o={pp(A, 'out8', 0.3)} tone="neutral" />
      </g>)
    }
  }
  // the rail (top lane; b9 slides to the centre)
  {
    const cur = on(A, 'four7') ? 3 : on(A, 'three6') ? 2 : on(A, 'two3') ? 1 : 0
    const solidK = [pp(A, 'one0k2', 0.3), pp(A, 'two3', 0.3), pp(A, 'three6', 0.3), pp(A, 'four7', 0.3)]
    const tm = since(A, 'time0')
    const od = since(A, 'order0')
    const ord = [pp(A, 'join9', 0.2) * glowOn(A, 'join9', 1.0), glowOn(A, 'conversation9', 1.0), glowOn(A, 'key9', 0.9), glowOn(A, 'fourway9', 1.4)]
    const chips = STEPS4.map((text, i) => ({
      text,
      o: P ? (i === cur ? 1 : 0) || (dimK > 0 ? 1 : 0) : (Number.isFinite(tm) ? 0.35 + 0.65 * solidK[i] : 0),
      p: P ? (i === 0 ? tpc(A, 'time0', text) : 1) : (Number.isFinite(tm) ? clamp((tm - 0.2 * i) / 0.3) : 0),
      solid: solidK[i] > 0.5 || dimK > 0.5 ? 1 : 0,
      pulse: Number.isFinite(od) && !A.reduced ? clamp(Math.min((od - 0.2 * i) / 0.15, (0.45 - (od - 0.2 * i)) / 0.15)) : 0,
      hi: dimK > 0.5 ? ord[i] : glowOn(A, ['one0k2', 'two3', 'three6', 'four7'][i], 1.2),
    }))
    if (P) chips.forEach((c, i) => { if (dimK <= 0.001) c.o = i === cur ? pp(A, 'time0', 0.3) : 0 })
    els.push(<Rail key="rail" P={P} form="login" chips={chips} slide={pp(A, 'order9', 0.7)} current={cur} />)
  }
  return <g>{els}</g>
}
