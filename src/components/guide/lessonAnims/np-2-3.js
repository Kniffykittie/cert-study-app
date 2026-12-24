'use client'
// Chapter 2.3 (wireless devices and technologies) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-2-3.md (APPROVED v2.1), "Shared drawings — np-2-3.js" (one props spec each, with Part 2's
// [P2] extension points) and its "Notes for Part 2" (v2 shared-prop changes), plus docs/video-plans/network-plus-2-3b.md
// (APPROVED), "Shared drawings: what Part 2 uses" (R6 options, R10: an empty key text draws the key glyph alone). Every
// [P2] option is default-off. The scenes live in np-2-3a.js … np-2-3f.js and import these, so a callback is literally
// the same picture. Every drawing is presentational: it takes opacities / progress values (0..1) that the scene computes
// from its cues, and never reads cues itself (`t` is only the scene clock for pulsing arcs, beacons, moving dots and
// looping pings; `reduced` freezes them).
// - ApCell (+ apGeo, apTabXY): one access point with its radio picture (dashed cell, pulsing arcs, ch pill, SSID / BSSID
//   side lines, radio tabs, beacons, ghost, what-if frame; [P2] lightweight badge, sub line, gate, client dots)
// - Client (+ clientHalf): one wireless client (laptop / tablet / phone / reader / [P2] printer) with its bars, air link,
//   moving dot, tag, probe chip; [P2] key chip / key glyph, badge
// - ClinicAir (+ clinicAirGeo): the main clinic's Lab 32 floor in `lab32`, `exam` and `examWide` layouts (v2 geometry)
// - Spectrum (+ specX, specGeo, chMHz): the 2.4 GHz band as a frequency axis with channel arches, spans, overlaps
// - ScanTable (+ scanGeo): a Wi-Fi survey list (desktop columns, phone two-line cards)
// - AirtimeLane (+ airtimeGeo): one channel's airtime as a scrolling lane (blocks spawn at the right edge on their cue
//   and scroll left at 60 units/s). The plan's file table lists it under np-2-3a.js; it is built here (the build brief)
//   because air, interference (np-2-3a) and multi (np-2-3b) all draw it.
// Reused from earlier chapters as they are: np-1-6 Dev / Lt / halfOf / pointAlong / partialPts, np-1-2 Glyph, np-1-8
// textW / OkDot, np-2-1a TagPill, KIT Txt / Check / XBadge.
// Colours (both parts): red only for a fault the narration names (`fault`, a collision block, `breaks`); amber = this
// changes / a trap / a what-if (`warn`, `whatIf`, `ghost` on a client, `dropped`, `off`); neutral ✕ = blocked or
// excluded by design (`linkX`, tone 'neutral'). Bands and channels are told apart by labels, never by hue (no per-AP or
// per-channel colours). Never scale text: `s` scales icons only; labels are ≥ 20 desktop / ≥ 19 phone units, drawn with
// a background halo (np-1-6 Lt) or on an opaque --surface pill (`pills`), so a dashed cell or link behind never cuts a word.
import { useId } from 'react'
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, halfOf, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { TagPill } from '@/components/guide/lessonAnims/np-2-1a'

const { Txt, Check, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const cid = id => id.replace(/[^a-zA-Z0-9_-]/g, '')
// a soft "glow" fill behind a box (≥ 0.4 s soft fill + a 2–4 % halo pop, never a colour change alone)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// a label on an opaque --surface pill (no outline): y = the text baseline; `mono` uses the monospace face
function OnPill({ x, y, text, s = 19, w = 700, anchor = 'middle', o = 1, fill = PRI, mono, p = 1, bg = SURF, pad = 6 }) {
  if (o <= 0.001 || text == null || text === '') return null
  const full = String(text)
  const W = (mono ? monoW(full, s) : boldW(full, s) * (w >= 800 ? 0.95 : 0.88)) + 2 * pad
  const x0 = anchor === 'end' ? x - W + pad : anchor === 'middle' ? x - W / 2 : x - pad
  return (
    <g opacity={o}>
      <rect x={x0} y={y - s * 0.86} width={W} height={s * 1.22} rx={s * 0.5} fill={bg} />
      <Txt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill} mono={mono}>{typ(full, p)}</Txt>
    </g>
  )
}
// a small outlined pill: y = the text baseline (the ch pill, the "radio off" tag, a tag under a client)
function SmallPill({ x, y, text, s = 19, anchor = 'middle', o = 1, warn = 0, hi = 0, dashed, fill, p = 1, stroke }) {
  if (o <= 0.001 || text == null || text === '') return null
  const full = String(text)
  const W = Math.round(boldW(full, s)) + 18, H = s + 9
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const cy = y - s * 0.35
  const w = clamp(warn)
  return (
    <g opacity={o} data-obj="tag">
      {glowR(x0, cy - H / 2, W, H, hi, H / 2)}
      <rect x={x0} y={cy - H / 2} width={W} height={H} rx={H / 2} fill={fill || (w > 0.5 ? tint(WARN, 18) : SURF)} stroke={stroke || (w > 0.5 ? WARN : PRI)} strokeWidth="2" strokeDasharray={dashed ? '5 4' : undefined} />
      <Txt x={x0 + W / 2} y={y} s={s} w={800}>{typ(full, p)}</Txt>
    </g>
  )
}
// a soft one-cycle wave from the scene clock (0..1), constant when reduced
const wave = (t, period, phase = 0, reduced) => (reduced ? 1 : 0.5 + 0.5 * Math.cos(2 * Math.PI * (t / period - phase)))

// ====================================================================================================================
// ApCell
// ====================================================================================================================
// ApCell({ P, x, y, s, t, reduced, o, hi, name, nameAt [x, y, anchor], nameO, pills, ch, ssid, bssid, cell, arcs, off,
//   radios, radiosDx, radioTabs, radioLabels, beacon, beaconText, beaconDir, ghost, whatIf, whatIfText, whatIfFrame,
//   whatIfTag, kind, sub, subO, gate, clients, layer })
// - x, y = the icon's centre (np-1-6 Dev `ap` = np-1-2 Appl with the `wifi` glyph, 76 × 52 at s 1); s defaults 0.85
//   desktop / 0.7 phone (icons only; text never scales).
// - name: 20 / 800 desktop, 19 / 800 phone, default 42 under the icon centre (phone 38); nameAt [x, y, anchor] moves it.
//   `pills` = every label sits on an opaque --surface pill (inside ClinicAir); otherwise labels carry a halo.
// - ch { text, o, hi, warn, at [x, y, anchor] }: a pill whose text baseline is 26 under the name (+ 24 more with `sub`):
//   "ch 1"; warn = amber outline (a channel flip). off 0..1 replaces it with an amber "radio off" tag.
// - ssid { text, o, p, at } / bssid { text, o, p, hi, warn, at }: start-anchored side lines at (x + 44, y − 8) and
//   (x + 44, y + 16), 19 / 700 and mono 19 (free-standing APs only; ClinicAir uses its room `cards`). Part 2's SSID tag
//   above the icon is `ssid.at = [x, y − 40, 'middle']`.
// - cell { rx, ry, o, p, hi, warn }: a dashed ellipse centred on the AP (never filled; hi = a soft tint inside and a
//   wider stroke), p grows it out from the AP. No `data-obj`, so the frame may clip it.
// - arcs 0..1: three short arcs above the icon that pulse 1.2 s per cycle from `t` (arcsDx shifts them sideways: ClinicAir
//   puts them 16 right of centre so the cable entering the icon's top doesn't run through them). off 0..1: arcs stop, the cell dims to
//   20%, the ch pill becomes the "radio off" tag.
// - radios 2: two small tabs BESIDE the icon, "2.4" end-anchored at (x − radiosDx, y + 6) and "5" start-anchored at
//   (x + radiosDx, y + 6), 19 / 700 (radiosDx default 40; steering's phone AP passes 34). radioTabs { a, b: { o, hi, dim,
//   warn, ring } } (a = the 2.4 tab, b = the 5 tab): hi = glow, dim = 35% + dashed (the "2.4 radio off" what-if), warn =
//   amber outline, ring 0..1 = a ring that expands once. radioLabels default ['2.4', '5']. apTabXY() gives the tab centres.
// - beacon 0..1: a "beacon" chip (beaconText) leaves the AP along +x (beaconDir −1: −x) and fades over 0.8 s, repeating
//   every 1.6 s while > 0.
// - ghost 0..1: the dashed outline only (a planned AP). whatIf 0..1: an amber dashed frame round the icon (and the tabs and
//   the name when drawn) + its tag (whatIfText, default 'what if'; whatIfTag false hides it, or [x, y] moves it);
//   whatIfFrame [x0, y0, x1, y1] overrides the frame.
// - [P2] kind 'lap' = a small "L" corner badge (a lightweight AP); sub = one 19 / 600 line under the name; gate { o, text,
//   side 'right' | 'left' | 'up' | 'down', hi } = a small gate on the icon's uplink side (the 802.1X door, client isolation)
//   with an optional 19 / 700 label beside it (outside the gate, away from the icon); clients { n, o, dim, breaks, at } = n
//   small client dots on a lower arc inside the cell (at [[x, y] per dot] places them; dim 0..1 = they
//   fade to 30%; breaks 0..1 = small red break marks between them and the AP: a real fault).
// - layer: 'all' (default) | 'cell' (only the cell: ClinicAir draws it inside its clip) | 'body' (everything but the cell).
export const AP_S = P => (P ? 0.7 : 0.85)
export function apGeo({ P, x, y, s, nameAt, sub, radiosDx = 40, arcsDx = 0 }) {
  const S = s ?? AP_S(P)
  const [hw, hh] = halfOf('ap', S)
  const name = nameAt ? [nameAt[0], nameAt[1], nameAt[2] || 'middle'] : [x, y + (P ? 38 : 42), 'middle']
  const subAt = [name[0], name[1] + 24]
  const ch = [name[0], name[1] + 26 + (sub ? 24 : 0), 'middle']
  return { s: S, hw, hh, name, sub: subAt, ch, tabs: apTabXY(x, y, radiosDx), arcs: [x + arcsDx, y - hh - 3], ssid: [x + 44, y - 8, 'start'], bssid: [x + 44, y + 16, 'start'] }
}
// the radio tabs' text anchors: a = the "2.4" tab (end-anchored), b = the "5" tab (start-anchored)
export const apTabXY = (x, y, dx = 40) => ({ a: [x - dx, y + 6], b: [x + dx, y + 6] })

function Arcs({ x, y, s, k, t, reduced }) {
  if (!(k > 0.001)) return null
  const sc = s / 0.85
  return (
    <g fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      {[7, 13, 19].map((r0, i) => {
        const r = r0 * sc
        const a0 = (-140 * Math.PI) / 180, a1 = (-40 * Math.PI) / 180
        const d = `M ${(x + r * Math.cos(a0)).toFixed(1)} ${(y + r * Math.sin(a0)).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x + r * Math.cos(a1)).toFixed(1)} ${(y + r * Math.sin(a1)).toFixed(1)}`
        return <path key={i} d={d} opacity={clamp(k) * (0.3 + 0.7 * wave(t, 1.2, i / 3, reduced))} />
      })}
    </g>
  )
}

function Gate({ x, y, side = 'right', hw, hh, o = 1, text, hi = 0 }) {
  if (o <= 0.001) return null
  const horiz = side === 'right' || side === 'left'
  const gx = side === 'right' ? x + hw + 16 : side === 'left' ? x - hw - 16 : x
  const gy = side === 'up' ? y - hh - 16 : side === 'down' ? y + hh + 16 : y
  const posts = horiz ? [[gx, gy - 13, gx, gy + 13]] : [[gx - 13, gy, gx + 13, gy]]
  return (
    <g opacity={o} data-obj="gate">
      {hi > 0.001 && <circle cx={gx} cy={gy} r="20" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x={gx - (horiz ? 7 : 15)} y={gy - (horiz ? 15 : 7)} width={horiz ? 14 : 30} height={horiz ? 30 : 14} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      {posts.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={PRI} strokeWidth="2.2" />)}
      {[-6, 0, 6].map(d => (horiz
        ? <line key={d} x1={gx - 7} y1={gy + d} x2={gx + 7} y2={gy + d} stroke={PRI} strokeWidth="1.8" />
        : <line key={d} x1={gx + d} y1={gy - 7} x2={gx + d} y2={gy + 7} stroke={PRI} strokeWidth="1.8" />))}
      {text && <Lt x={side === 'left' ? gx - 14 : side === 'right' ? gx + 14 : gx + 22} y={horiz ? gy + 7 : gy + 7} s={19} w={700} anchor={side === 'left' ? 'end' : 'start'}>{text}</Lt>}
    </g>
  )
}

export function ApCell(props) {
  const { P, x, y, t = 0, reduced, o = 1, hi = 0, name, nameO = 1, pills, ch, ssid, bssid, cell, arcs = 0, off = 0, radios = 1, radiosDx = 40, radioTabs = {}, radioLabels = ['2.4', '5'], beacon = 0, beaconText = 'beacon', beaconDir = 1, ghost = 0, whatIf = 0, whatIfText = 'what if', whatIfFrame, whatIfTag, kind = 'ap', sub, subO = 1, gate, clients, arcsDx = 0, layer = 'all' } = props
  if (o <= 0.001) return null
  const G = apGeo({ P, x, y, s: props.s, nameAt: props.nameAt, sub, radiosDx, arcsDx })
  const { s, hw, hh } = G
  const fs = P ? 19 : 20
  const offK = clamp(off)
  // ---- the cell
  const cellEl = (() => {
    if (!cell || layer === 'body') return null
    const co = dflt(cell.o) * mix(1, 0.2, offK)
    const cp = clamp(dflt(cell.p))
    if (co <= 0.001 || cp <= 0.001) return null
    const rx = (cell.rx ?? 160) * cp, ry = (cell.ry ?? 100) * cp
    const ch_ = clamp(dflt(cell.hi, 0)), w_ = clamp(dflt(cell.warn, 0))
    return (
      <g opacity={co}>
        {ch_ > 0.001 && <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={tint(PRI, 10)} opacity={ch_} />}
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={w_ > 0.5 ? WARN : PRI} strokeWidth={2 + 1.4 * ch_} strokeDasharray="10 8" opacity={0.75} />
      </g>
    )
  })()
  if (layer === 'cell') return cellEl
  // ---- labels
  const label = (x_, y_, text, opts = {}) => (pills
    ? <OnPill x={x_} y={y_} text={text} s={opts.s || fs} w={opts.w || 800} anchor={opts.anchor || 'middle'} fill={opts.fill || PRI} o={opts.o ?? 1} mono={opts.mono} p={opts.p} />
    : <Lt x={x_} y={y_} s={opts.s || fs} w={opts.w || 800} anchor={opts.anchor || 'middle'} fill={opts.fill || PRI} o={opts.o ?? 1} mono={opts.mono}>{typ(text, dflt(opts.p))}</Lt>)
  const chO = ch ? dflt(ch.o) * (1 - offK) : 0
  const chAt = ch?.at || G.ch
  const two = radios === 2
  const tabEl = which => {
    const st = radioTabs[which] || {}
    const tO = dflt(st.o)
    if (tO <= 0.001) return null
    const [tx, ty] = G.tabs[which]
    const text = radioLabels[which === 'a' ? 0 : 1]
    const tw = boldW(text, 19) * 0.92
    const x0 = which === 'a' ? tx - tw - 7 : x + hw - 2
    const x1 = which === 'a' ? x - hw + 2 : tx + tw + 7
    const dim = clamp(dflt(st.dim, 0)), wn = clamp(dflt(st.warn, 0))
    const ring = dflt(st.ring, 0)
    return (
      <g key={which} opacity={tO * (1 - 0.65 * dim)}>
        {glowR(x0, ty - 21, x1 - x0, 26, dflt(st.hi, 0), 7)}
        <rect x={x0} y={ty - 20} width={x1 - x0} height="25" rx="6" fill={SURF} stroke={wn > 0.5 ? WARN : SEC} strokeWidth="2" strokeDasharray={dim > 0.5 ? '5 4' : undefined} />
        <Txt x={tx} y={ty} s={19} w={700} anchor={which === 'a' ? 'end' : 'start'}>{text}</Txt>
        {ring > 0.001 && ring < 1 && <circle cx={(x0 + x1) / 2} cy={ty - 7} r={16 + 18 * ring} fill="none" stroke={PRI} strokeWidth={3 * (1 - ring) + 0.5} opacity={1 - ring} />}
      </g>
    )
  }
  // what-if frame: the icon, its tabs and (when drawn) its name
  const wf = (() => {
    if (!(whatIf > 0.001)) return null
    const halfW = Math.max(hw, two ? radiosDx + boldW(radioLabels[0], 19) * 0.92 + 4 : 0) + 10
    const bottom = name && nameO > 0.001 ? G.name[1] + 10 : y + hh + 10
    const [x0, y0, x1, y1] = whatIfFrame || [x - halfW, y - hh - 12, x + halfW, bottom]
    const tagAt = whatIfTag === false ? null : whatIfTag || [(x0 + x1) / 2, y0 - 10]
    return (
      <g opacity={clamp(whatIf)} data-obj="what-if">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="8 6" />
        {tagAt && <Lt x={tagAt[0]} y={tagAt[1]} s={19} w={800}>{whatIfText}</Lt>}
      </g>
    )
  })()
  // beacon chip
  const bc = (() => {
    if (!(beacon > 0.001)) return null
    const ph = reduced ? 0.5 : ((t % 1.6) + 1.6) % 1.6 / 0.8
    if (ph > 1) return null
    const bw = boldW(beaconText, 19) + 18
    const x0 = beaconDir > 0 ? x + hw + 8 + 70 * ph : x - hw - 8 - bw - 70 * ph
    return (
      <g opacity={clamp(beacon) * (1 - ph * 0.85)} aria-hidden="true">
        <rect x={x0} y={y - 22} width={bw} height="26" rx="13" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={x0 + bw / 2} y={y - 2} s={19} w={700}>{beaconText}</Txt>
      </g>
    )
  })()
  // client dots inside the cell
  const cl = (() => {
    if (!clients || dflt(clients.o) <= 0.001 || !(clients.n > 0)) return null
    const rx = cell?.rx ?? 120, ry = cell?.ry ?? 90
    const n = clients.n
    const dim = clamp(dflt(clients.dim, 0)), br = clamp(dflt(clients.breaks, 0))
    return (
      <g opacity={dflt(clients.o)}>
        {Array.from({ length: n }, (_, i) => {
          const a = ((n === 1 ? 90 : 25 + (130 * i) / (n - 1)) * Math.PI) / 180
          const [cx, cy] = clients.at?.[i] || [x + 0.74 * rx * Math.cos(a), y + 0.8 * ry * Math.sin(a)]
          const mx = mix(x, cx, 0.62), my = mix(y, cy, 0.62)
          const ang = Math.atan2(cy - y, cx - x) + Math.PI / 2
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="8" fill={SURF} stroke={PRI} strokeWidth="2.4" opacity={1 - 0.7 * dim} />
              <circle cx={cx} cy={cy} r="3.4" fill={PRI} opacity={1 - 0.7 * dim} />
              {br > 0.001 && <line x1={mx - 8 * Math.cos(ang)} y1={my - 8 * Math.sin(ang)} x2={mx + 8 * Math.cos(ang)} y2={my + 8 * Math.sin(ang)} stroke={FAULT} strokeWidth="3" strokeLinecap="round" opacity={br} />}
            </g>
          )
        })}
      </g>
    )
  })()
  const gk = clamp(ghost)
  return (
    <g opacity={o}>
      {cellEl}
      {cl}
      {wf}
      {two && <>{tabEl('a')}{tabEl('b')}</>}
      {gk < 0.999 && <g opacity={1 - gk}><Dev type="ap" x={x} y={y} s={s} hi={hi} /></g>}
      {gk > 0.001 && <g opacity={gk}><rect x={x - hw} y={y - hh} width={hw * 2} height={hh * 2} rx={8 * s} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" /></g>}
      {kind === 'lap' && (
        <g data-obj="lap badge">
          <circle cx={x - hw - 1} cy={y - hh - 1} r="12.5" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <Txt x={x - hw - 1} y={y - hh + 6} s={19} w={900}>L</Txt>
        </g>
      )}
      <Arcs x={G.arcs[0]} y={G.arcs[1]} s={s} k={arcs * (1 - offK) * (1 - gk)} t={t} reduced={reduced} />
      {name && nameO > 0.001 && label(G.name[0], G.name[1], name, { o: nameO, anchor: G.name[2] })}
      {sub && subO > 0.001 && label(G.sub[0], G.sub[1], sub, { s: 19, w: 600, fill: SEC, o: subO, anchor: G.name[2] })}
      {chO > 0.001 && <SmallPill x={chAt[0]} y={chAt[1]} text={ch.text} anchor={chAt[2] || 'middle'} o={chO} warn={ch.warn} hi={dflt(ch.hi, 0)} />}
      {offK > 0.001 && <SmallPill x={chAt[0]} y={chAt[1]} text="radio off" anchor={chAt[2] || 'middle'} o={offK} warn={1} />}
      {ssid && dflt(ssid.o) > 0.001 && (() => {
        const at = ssid.at || G.ssid
        return label(at[0], at[1], ssid.text, { s: 19, w: 700, anchor: at[2] || 'start', o: dflt(ssid.o), p: dflt(ssid.p) })
      })()}
      {bssid && dflt(bssid.o) > 0.001 && (() => {
        const at = bssid.at || G.bssid
        const an = at[2] || 'start'
        const bw = monoW(typ(bssid.text, dflt(bssid.p)), 19)
        const bx0 = an === 'start' ? at[0] : an === 'end' ? at[0] - bw : at[0] - bw / 2
        return (
          <g>
            {glowR(bx0 - 4, at[1] - 17, bw + 8, 23, dflt(bssid.hi, 0), 5)}
            {dflt(bssid.warn, 0) > 0.001 && <rect x={bx0 - 5} y={at[1] - 18} width={bw + 10} height="25" rx="6" fill="none" stroke={WARN} strokeWidth="2.2" opacity={clamp(bssid.warn)} />}
            {label(at[0], at[1], bssid.text, { s: 19, w: 700, anchor: an, o: dflt(bssid.o), p: dflt(bssid.p), mono: true })}
          </g>
        )
      })()}
      {gate && <Gate x={x} y={y} hw={hw} hh={hh} side={gate.side} o={dflt(gate.o)} text={gate.text} hi={dflt(gate.hi, 0)} />}
      {bc}
    </g>
  )
}

// ====================================================================================================================
// Client
// ====================================================================================================================
// Client({ P, kind, x, y, s, t, reduced, o, hi, glowColor, ghost, name, nameAt, nameO, pill, bars, dropped, to, linkO,
//   linkP, flow, dir, fromPad, toPad, linkX, tag, probe, probeTo, keyChip, badge })
// - kind: 'laptop' (np-1-8 Laptop's drawing) | 'tablet' | 'phone' | 'reader' (np-1-2 Glyph `tablet` / `phone` /
//   `cardreader` at 1.6 × s) | [P2] 'printer' (Glyph `printer`). s defaults 1 desktop / 0.85 phone (icons only).
//   Every glyph sits on an opaque --surface backing, so an air link passes behind it.
// - name (19 / 700), nameAt [x, y, anchor] (default centred, max(34, half-height + 20) under the centre), nameO;
//   pill = the name on an opaque --surface pill (inside ClinicAir) instead of a halo.
// - hi = a soft glow (glowColor, default amber); ghost 0..1 = the amber dashed what-if form of the glyph.
// - bars 0..1 (omit = no meter): a 3-bar Wi-Fi meter at the glyph's top-right; 0 = bars empty. dropped 0..1 = bars empty
//   + an amber "no Wi-Fi" tag above the glyph (never red).
// - to [x, y]: an air link (a dotted line, 2.4 wide, dash 3 6) from the client's edge (fromPad) to that point (minus
//   toPad, default 30); linkO (default 1), linkP (draws from the client), flow 0..1 (a dot runs along it, 0.7 s a trip,
//   dir 1 = client → to, −1 = back); linkX { o, tone = 'neutral' | 'fault', at = 0.5 } = a ✕ on the link.
// - tag { text, o, warn, hi, at [x, y, anchor] }: a pill 26 under the name ("2.4 only", "802.11g only").
// - probe 0..1: a small "?" chip leaves the client toward `probeTo` (default `to`) over 0.7 s, repeating every 1.4 s.
// - [P2] keyChip { text, o, grey, at } (the plan's `key`: React reserves the prop name `key`, so it is passed as keyChip):
//   a key chip above the glyph; text '' = the key glyph alone, no chip outline (R10);
//   grey = the key in --text-secondary at 55%. badge { mark '✓' | '✕' | '?', tone 'ok' | 'fault' | 'warn' | 'neutral',
//   o, text }: a small disc at the glyph's top-right (text = an optional 19 / 700 label right of it).
// - layer: 'all' (default) | 'link' (only the air link: draw it under labels) | 'body' (everything but the air link).
const CLIENT_HALF = { laptop: [28, 17], tablet: [19.2, 27.2], phone: [14.4, 27.2], reader: [19.2, 31], printer: [27.2, 25.6] }
export const CLIENT_S = P => (P ? 0.85 : 1)
export const clientHalf = (kind, s = 1) => (CLIENT_HALF[kind] || [20, 27]).map(v => v * s)
export function clientNameAt(kind, x, y, s, nameAt) {
  if (nameAt) return [nameAt[0], nameAt[1], nameAt[2] || 'middle']
  const [, hh] = clientHalf(kind, s)
  return [x, y + Math.max(34, hh + 20), 'middle']
}
function LaptopShape({ c = SEC, dash }) {
  return (
    <g strokeDasharray={dash}>
      <rect x="-22" y="-17" width="44" height="28" rx="3" fill={SURF} stroke={c} strokeWidth="2.6" />
      {!dash && <rect x="-17" y="-12" width="34" height="18" rx="1.5" fill="var(--accent-blue)" fillOpacity="0.2" />}
      <path d="M -24 11 L 24 11 L 28 17 L -28 17 Z" fill={SURF} stroke={c} strokeWidth="2.4" strokeLinejoin="round" />
    </g>
  )
}
function ClientGlyph({ kind, x, y, s, c = SEC, dash }) {
  if (kind === 'laptop') return <g transform={`translate(${x} ${y}) scale(${s})`}><LaptopShape c={c} dash={dash} /></g>
  const gk = kind === 'reader' ? 'cardreader' : kind
  const [hw, hh] = clientHalf(kind, s)
  return (
    <g>
      <rect x={x - hw * 0.62} y={y - hh * 0.62} width={hw * 1.24} height={hh * 1.24} rx="4" fill={SURF} />
      <g transform={`translate(${x} ${y + (kind === 'reader' ? 4 * s : 0)}) scale(${1.6 * s})`} strokeDasharray={dash}><Glyph kind={gk} c={c} /></g>
    </g>
  )
}
function KeyGlyph({ x, y, c = PRI, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-7" cy="0" r="5.5" />
      <path d="M -1.5 0 L 12 0 M 8 0 L 8 5 M 12 0 L 12 4" />
    </g>
  )
}
const TONE = { ok: OK, fault: FAULT, warn: WARN, neutral: PRI }
export function Client(props) {
  const { P, kind = 'laptop', x, y, t = 0, reduced, o = 1, hi = 0, glowColor = WARN, ghost = 0, name, nameO = 1, pill, bars, dropped = 0, to, linkO = 1, linkP = 1, flow = 0, dir = 1, toPad = 30, linkX, tag, probe = 0, probeTo, keyChip, badge, layer = 'all' } = props
  if (o <= 0.001) return null
  const s = props.s ?? CLIENT_S(P)
  const [hw, hh] = clientHalf(kind, s)
  const fromPad = props.fromPad ?? Math.max(hw, hh) * 0.85
  const nm = clientNameAt(kind, x, y, s, props.nameAt)
  const gk = clamp(ghost), dk = clamp(dropped)
  // the air link
  const link = (() => {
    if (!to || linkO <= 0.001 || linkP <= 0.001) return null
    const L = Math.hypot(to[0] - x, to[1] - y) || 1
    const ux = (to[0] - x) / L, uy = (to[1] - y) / L
    const a = [x + ux * fromPad, y + uy * fromPad], b = [to[0] - ux * toPad, to[1] - uy * toPad]
    const e = [mix(a[0], b[0], clamp(linkP)), mix(a[1], b[1], clamp(linkP))]
    const ph = reduced ? 0.5 : (t / 0.7) % 1
    const q = dir < 0 ? 1 - ph : ph
    const dot = [mix(a[0], b[0], q), mix(a[1], b[1], q)]
    const xo = linkX ? dflt(linkX.o) : 0
    const xq = linkX ? dflt(linkX.at, 0.5) : 0.5
    return (
      <g opacity={linkO}>
        <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={PRI} strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" opacity="0.8" />
        {flow > 0.001 && linkP >= 0.999 && <circle cx={dot[0]} cy={dot[1]} r="4.5" fill={PRI} opacity={clamp(flow)} />}
        {xo > 0.001 && <XBadge x={mix(a[0], b[0], xq)} y={mix(a[1], b[1], xq)} s={0.62} o={xo} tone={linkX.tone === 'fault' ? undefined : 'neutral'} />}
      </g>
    )
  })()
  // the "?" probe chip
  const pr = (() => {
    const tgt = probeTo || to
    if (!(probe > 0.001) || !tgt) return null
    const ph = reduced ? 0.6 : (t % 1.4) / 0.7
    if (ph > 1) return null
    const px = mix(x, tgt[0], ph), py = mix(y - hh * 0.3, tgt[1], ph)
    return (
      <g opacity={clamp(probe) * (ph > 0.85 ? (1 - ph) / 0.15 : 1)} aria-hidden="true">
        <circle cx={px} cy={py} r="13" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <Txt x={px} y={py + 7} s={19} w={900}>?</Txt>
      </g>
    )
  })()
  // the bar meter (top-right)
  const meter = (() => {
    if (bars == null) return null
    const k = clamp(bars) * (1 - dk)
    const bx = x + hw + 3, by = y - hh + 15
    return (
      <g aria-hidden="true">
        {[0, 1, 2].map(i => {
          const f = clamp(k * 3 - i)
          const hgt = 6 + 4 * i
          return <rect key={i} x={bx + i * 6} y={by - hgt} width="4.2" height={hgt} rx="1" fill={f > 0.5 ? PRI : 'none'} stroke={SEC} strokeWidth="1.2" opacity={f > 0.5 ? 0.45 + 0.55 * f : 0.7} />
        })}
      </g>
    )
  })()
  const tagAt = tag?.at || [nm[0], nm[1] + 26, nm[2] === 'start' ? 'start' : nm[2] === 'end' ? 'end' : 'middle']
  if (layer === 'link') return link ? <g opacity={o}>{link}</g> : null
  return (
    <g opacity={o}>
      {layer === 'all' && link}
      {hi > 0.001 && <rect x={x - hw - 7} y={y - hh - 7} width={(hw + 7) * 2} height={(hh + 7) * 2} rx="10" fill={glowColor} opacity={0.3 * clamp(hi)} />}
      <g data-obj={kind}>
        {gk < 0.999 && <g opacity={1 - gk}><ClientGlyph kind={kind} x={x} y={y} s={s} /></g>}
        {gk > 0.001 && <g opacity={gk}><ClientGlyph kind={kind} x={x} y={y} s={s} c={WARN} dash="5 4" /></g>}
      </g>
      {meter}
      {dk > 0.001 && <SmallPill x={x} y={y - hh - 14} text="no Wi-Fi" o={dk} warn={1} />}
      {keyChip && dflt(keyChip.o) > 0.001 && (() => {
        const [kx, ky] = keyChip.at || [x, y - hh - 18]
        const c = keyChip.grey ? SEC : PRI
        const kt = String(keyChip.text ?? '')
        if (!kt) return <g opacity={dflt(keyChip.o) * (keyChip.grey ? 0.55 : 1)}><KeyGlyph x={kx} y={ky} c={c} /></g>
        const W = boldW(kt, 19) + 48
        return (
          <g opacity={dflt(keyChip.o) * (keyChip.grey ? 0.55 : 1)} data-obj="key">
            <rect x={kx - W / 2} y={ky - 14} width={W} height="28" rx="14" fill={SURF} stroke={c} strokeWidth="2" />
            <KeyGlyph x={kx - W / 2 + 20} y={ky} c={c} s={0.85} />
            <Txt x={kx - W / 2 + 36} y={ky + 7} s={19} w={700} anchor="start" fill={c}>{kt}</Txt>
          </g>
        )
      })()}
      {badge && dflt(badge.o) > 0.001 && (() => {
        const bx = x + hw - 2, by = y - hh + 2
        const tone = TONE[badge.tone] || PRI
        return (
          <g opacity={dflt(badge.o)} data-obj="badge">
            <circle cx={bx} cy={by} r="12.5" fill={badge.tone === 'ok' ? OK : 'var(--background)'} stroke={tone} strokeWidth="2.6" />
            <Txt x={bx} y={by + 7} s={19} w={900} fill={badge.tone === 'ok' ? 'var(--background)' : badge.tone === 'fault' ? 'var(--error-text)' : PRI}>{badge.mark || '?'}</Txt>
            {badge.text && <Lt x={bx + 18} y={by + 7} s={19} w={700} anchor="start" fill={badge.tone === 'fault' ? 'var(--error-text)' : PRI}>{badge.text}</Lt>}
          </g>
        )
      })()}
      {name && nameO > 0.001 && (pill
        ? <OnPill x={nm[0]} y={nm[1]} text={name} s={19} w={700} anchor={nm[2]} o={nameO} />
        : <Lt x={nm[0]} y={nm[1]} s={19} w={700} anchor={nm[2]} o={nameO}>{name}</Lt>)}
      {tag && dflt(tag.o) > 0.001 && <SmallPill x={tagAt[0]} y={tagAt[1]} text={tag.text} anchor={tagAt[2] || 'middle'} o={dflt(tag.o)} warn={tag.warn} hi={dflt(tag.hi, 0)} />}
      {pr}
    </g>
  )
}

// ====================================================================================================================
// ClinicAir + clinicAirGeo
// ====================================================================================================================
// clinicAirGeo(P, layout = 'lab32' | 'exam' | 'examWide', overrides) — every fixed position (v2 geometry). Desktop:
// SW1 (480, 100) s 0.85, name end-anchored (440, 107); Records (760, 100) s 0.75, name (760, 146); `rec` y 100, x 506–734;
// rooms exam x 60–470 / waiting x 490–900, y 200–446, labels (76, 226) / (506, 226); name cards (76, 252 / 276) /
// (506, 252 / 276); ExamAP (360, 280) name 322 ch 348, cell rx 210 ry 130; WaitingAP (790, 280) name 322 ch 348, cell rx 300
// ry 130; ExamAP5 (170, 300) name 342 ch 368, no cell; fa4 (480, 120) → (480, 176) → (360, 176) → (360, 256), tag (420, 166);
// fa7 (480, 176) → (790, 176) → (790, 256), tag (640, 166); fa8 (470, 117) → (470, 190) → (170, 190) → (170, 276) (its own
// lane, parallel to fa4's drop; the plan's (480, 120) → (470, 190) diagonal straightened), tag
// (260, 184); VetLaptop exam spot (240, 396), waiting spot (700, 396), name 430; t1 tablet (330, 400), t2 phone (420, 396).
// `exam` / `examWide` (desktop identical): the same coordinates with the waiting room, WaitingAP and ExamAP5 at 0.
// Phone: SW1 (300, 116) s 0.7, name end-anchored (248, 122); Records (460, 116) s 0.65, name (460, 158); `rec` x 324–436.
// `lab32`: rooms x 24–262 / 278–516, y 196–500, labels (36, 222) / (290, 222); AP stacks on x 150 / 400: icon y 262, name
// 298, ch 324, SSID line 352, BSSID line 378; cells rx 140 ry 90 at 40%; fa4 (300, 134) → (300, 176) → (150, 176) → (150,
// 240), tag (222, 168); fa7 (300, 176) → (400, 176) → (400, 240), tag (350, 168); VetLaptop (175, 432) / (430, 432), name
// 470; ExamAP5 slot (70, 330) s 0.55, name (70, 366), no ch pill, no cell, no cable. `exam` = lab32's left room (ExamAP
// (150, 262), t1 (110, 436), t2 (240, 432)). `examWide` = ONE room x 24–516, y 196–486, ExamAP (270, 262) / 298 / 324, cell
// rx 230 ry 100, fa4 (300, 134) → (300, 176) → (270, 176) → (270, 240), tag (232, 168), VetLaptop (175, 432), t1 (300,
// 436), t2 (420, 432).
// Returns { layout, P, sw, swS, swName, rec, recS, recName, rooms { exam, waiting | null }, roomLabel, cards { exam, waiting:
// { ssid, bssid: [x, y, anchor] } }, aps { ExamAP, WaitingAP, ExamAP5: { x, y, s, nameAt, chAt, cell } }, links { rec, fa4,
// fa7, fa8: pts | null }, portTags { fa4, fa7, fa8: [x, y] }, laptop { exam, waiting, nameDy }, t1, t2, clip [rects], cellO,
// waitingO }. `overrides` is merged over the result (a shallow merge per key; `aps` per AP).
export function clinicAirGeo(P, layout = 'lab32', overrides = {}) {
  let G
  if (!P) {
    G = {
      sw: [480, 100], swS: 0.85, swName: [440, 107, 'end'],
      rec: [760, 100], recS: 0.75, recName: [760, 146, 'middle'],
      rooms: { exam: [60, 200, 470, 446], waiting: [490, 200, 900, 446] },
      roomLabel: { exam: [76, 226], waiting: [506, 226] },
      cards: { exam: { ssid: [76, 252, 'start'], bssid: [76, 276, 'start'] }, waiting: { ssid: [506, 252, 'start'], bssid: [506, 276, 'start'] } },
      aps: {
        ExamAP: { x: 360, y: 280, s: 0.85, nameAt: [360, 322], chAt: [360, 348], cell: { rx: 210, ry: 130 } },
        WaitingAP: { x: 790, y: 280, s: 0.85, nameAt: [790, 322], chAt: [790, 348], cell: { rx: 300, ry: 130 } },
        ExamAP5: { x: 170, y: 300, s: 0.85, nameAt: [170, 342], chAt: [170, 368], cell: null },
      },
      links: {
        rec: [[506, 100], [734, 100]],
        fa4: [[480, 120], [480, 176], [360, 176], [360, 256]],
        fa7: [[480, 176], [790, 176], [790, 256]],
        fa8: [[470, 117], [470, 190], [170, 190], [170, 276]],
      },
      portTags: { fa4: [420, 166], fa7: [640, 166], fa8: [260, 184] },
      laptop: { exam: [240, 396], waiting: [700, 396], nameDy: 34 },
      t1: [330, 400], t2: [420, 396],
      cellO: 1,
    }
    G.clip = layout === 'lab32' ? [[60, 200, 900, 446]] : [G.rooms.exam]
  } else {
    G = {
      sw: [300, 116], swS: 0.7, swName: [248, 122, 'end'],
      rec: [460, 116], recS: 0.65, recName: [460, 158, 'middle'],
      rooms: { exam: [24, 196, 262, 500], waiting: [278, 196, 516, 500] },
      roomLabel: { exam: [36, 222], waiting: [290, 222] },
      cards: { exam: { ssid: [150, 352, 'middle'], bssid: [150, 378, 'middle'] }, waiting: { ssid: [400, 352, 'middle'], bssid: [400, 378, 'middle'] } },
      aps: {
        ExamAP: { x: 150, y: 262, s: 0.7, nameAt: [150, 298], chAt: [150, 324], cell: { rx: 140, ry: 90 } },
        WaitingAP: { x: 400, y: 262, s: 0.7, nameAt: [400, 298], chAt: [400, 324], cell: { rx: 140, ry: 90 } },
        ExamAP5: { x: 70, y: 330, s: 0.55, nameAt: [70, 366], chAt: null, cell: null },
      },
      links: {
        rec: [[324, 116], [436, 116]],
        fa4: [[300, 134], [300, 176], [150, 176], [150, 240]],
        fa7: [[300, 176], [400, 176], [400, 240]],
        fa8: null,
      },
      portTags: { fa4: [222, 168], fa7: [350, 168], fa8: null },
      laptop: { exam: [175, 432], waiting: [430, 432], nameDy: 38 },
      t1: [110, 436], t2: [240, 432],
      cellO: 0.4,
    }
    if (layout === 'examWide') {
      G.rooms = { exam: [24, 196, 516, 486], waiting: null }
      G.cards = { exam: { ssid: [270, 352, 'middle'], bssid: [270, 378, 'middle'] }, waiting: null }
      G.aps.ExamAP = { x: 270, y: 262, s: 0.7, nameAt: [270, 298], chAt: [270, 324], cell: { rx: 230, ry: 100 } }
      G.links.fa4 = [[300, 134], [300, 176], [270, 176], [270, 240]]
      G.portTags.fa4 = [232, 168]
      G.t1 = [300, 436]; G.t2 = [420, 432]
    }
    G.clip = layout === 'lab32' ? [[24, 196, 516, 500]] : [G.rooms.exam]
  }
  G.layout = layout
  G.P = P
  G.waitingO = layout === 'lab32' ? 1 : 0
  for (const [k, v] of Object.entries(overrides || {})) {
    if (k === 'aps' && v) G.aps = Object.fromEntries(Object.keys({ ...G.aps, ...v }).map(id => [id, { ...(G.aps[id] || {}), ...(v[id] || {}) }]))
    else if (v && typeof v === 'object' && !Array.isArray(v) && G[k] && typeof G[k] === 'object' && !Array.isArray(G[k])) G[k] = { ...G[k], ...v }
    else G[k] = v
  }
  return G
}

// one cable as a polyline (p draws it from its first point; hi = amber glow; flow = moving dashes, dir 1 = first → last)
function Cable({ pts, t = 0, reduced, o = 1, p = 1, hi = 0, flow = 0, dir = 1 }) {
  if (!pts || o <= 0.001 || p <= 0.001) return null
  const d = dOf(partialPts(pts, clamp(p)))
  const off = reduced ? 0 : -((t * 40) % 16) * dir
  return (
    <g opacity={o}>
      {hi > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" opacity={0.35 * clamp(hi)} />}
      <path d={d} fill="none" stroke={SEC} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {flow > 0.001 && <path d={d} fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={clamp(flow)} />}
    </g>
  )
}

// ClinicAir({ P, t, reduced, layout, overrides, o, nodes, aps, links, portTags, rooms, cards, laptop, pings, pingFail,
//   under, children })
// - nodes { SW1 | Records | VetLaptop | t1 | t2: { o, hi, ghost, nameO, name, bars, dropped, tag, keyChip, badge, link: { o, p,
//   flow, dir }, kind } } (t1 = a tablet, t2 = a phone: the exam room's unnamed extras; their air links go to ExamAP). Defaults: SW1 /
//   Records / VetLaptop 1, t1 / t2 0.
// - aps { ExamAP | WaitingAP | ExamAP5: ApCell props } merged over the geometry (x, y, s, nameAt, ch.at, cell rx / ry). A
//   cell shows only when the scene passes `cell` (e.g. `cell: {}` for the default size, × the layout's cellO: 40% on
//   phones). Defaults: o 1 (WaitingAP × the layout: 0 in exam / examWide; ExamAP5 0), name = the id.
// - links { rec | fa4 | fa7 | fa8: { o, p, hi, flow, dir } } (defaults rec / fa4 1, fa7 × the layout, fa8 0).
// - portTags { fa4 | fa7 | fa8: { text, o, hi } } (default o 0, text 'Fa0/4' …).
// - rooms { exam | waiting: { o, label, labelO, hi } } (labels "Exam room" / "Waiting room").
// - cards { exam | waiting: { o, ssid { text, p, hi }, bssid { text, p, hi, warn } } }: each room's opaque name card for the
//   SSID / BSSID lines (desktop start-anchored lines at (76 | 506, 252 / 276), the BSSID in mono 19; phones two centred
//   lines on --surface pills under the AP's ch pill, the BSSID in the proportional 19 / 700 face).
// - laptop { k (0 = the exam spot … 1 = the waiting spot), to: apId, linkO, linkP, flow, dir, bars, dropped, hi, o }: where
//   VetLaptop is and which AP its air link goes to (default ExamAP).
// - pings 0..1: ping chips loop VetLaptop → its AP → SW1 → Records and back, 1.6 s per round trip; pingFail 0..1 turns
//   them amber: each ping leaves the laptop toward its AP, stops at pingStop of the way (default 0.35 desktop / 0.15 phone,
//   clear of the AP's name, ch pill and the phone name-card lines) and becomes "timed out".
// - Cells are clipped to the rooms drawn (both rooms in lab32, the exam room only in exam / examWide); every in-room label
//   (room names, AP names, ch pills, the name cards, VetLaptop's name) sits on an opaque --surface pill. `under` is drawn
//   just above the cells, behind every label (BSS / ESS hulls); `children` is drawn last.
const AP_IDS = ['ExamAP', 'WaitingAP', 'ExamAP5']
export function ClinicAir({ P, t = 0, reduced, layout = 'lab32', overrides, o = 1, nodes = {}, aps = {}, links = {}, portTags = {}, rooms = {}, cards = {}, laptop = {}, pings = 0, pingFail = 0, pingStop, under, children }) {
  const clipId = cid(useId())
  if (o <= 0.001) return null
  const G = clinicAirGeo(P, layout, overrides)
  const wO = G.waitingO
  const nodeO = (id, d = 1) => dflt(nodes[id]?.o, d)
  // the APs as ApCell props
  const apProps = id => {
    const g = G.aps[id]
    const u = aps[id] || {}
    const baseO = id === 'ExamAP5' ? 0 : id === 'WaitingAP' ? wO : 1
    const cell = u.cell && g.cell ? { ...g.cell, ...u.cell, o: dflt(u.cell.o) * G.cellO } : null
    const ch = u.ch ? { ...u.ch, at: u.ch.at || (g.chAt ? [g.chAt[0], g.chAt[1], 'middle'] : undefined) } : null
    return { P, t, reduced, x: g.x, y: g.y, s: g.s, nameAt: g.nameAt, name: id, pills: true, arcsDx: 16 * (g.s / 0.85), ...u, o: dflt(u.o, baseO), cell, ch: g.chAt ? ch : null }
  }
  // VetLaptop's spot and its AP
  const lk = clamp(dflt(laptop.k, 0))
  const lap = [mix(G.laptop.exam[0], G.laptop.waiting[0], lk), mix(G.laptop.exam[1], G.laptop.waiting[1], lk)]
  const lapTo = laptop.to || 'ExamAP'
  const lapAp = G.aps[lapTo] || G.aps.ExamAP
  // the ping path: laptop → AP (air) → its cable up to SW1 → rec → Records
  const cableOf = id => (id === 'WaitingAP' ? G.links.fa7 : id === 'ExamAP5' ? G.links.fa8 : G.links.fa4)
  const pingEl = (() => {
    const k = clamp(pings)
    if (k <= 0.001) return null
    const fail = clamp(pingFail)
    const cab = (cableOf(lapTo) || []).slice().reverse()
    const toAp = [lap, [lapAp.x, lapAp.y]]
    const full = [...toAp, ...cab, G.sw, ...G.links.rec, G.rec]
    const u = reduced ? 0.25 : (t % 1.6) / 1.6
    if (fail > 0.5) {
      const stop = pingStop ?? (P ? 0.15 : 0.35)
      const q = clamp(u / 0.4)
      const [px, py] = pointAlong(toAp, stop * q)
      const stopped = u >= 0.4
      return (
        <g opacity={k} aria-hidden="true">
          <SmallPill x={px} y={py + 7} text={stopped ? 'timed out' : 'ping'} warn={1} o={stopped ? 1 - clamp((u - 0.85) / 0.15) : 1} />
        </g>
      )
    }
    const out = u < 0.5
    const [px, py] = pointAlong(full, out ? u * 2 : 2 - u * 2)
    return <g opacity={k} aria-hidden="true"><SmallPill x={px} y={py + 7} text={out ? 'ping' : 'reply'} /></g>
  })()
  const cardEl = (rid) => {
    const c = cards[rid]
    const at = G.cards[rid]
    if (!c || !at || dflt(c.o) <= 0.001) return null
    const roomO = rid === 'waiting' ? wO : 1
    const lines = [['ssid', c.ssid], ['bssid', c.bssid]].filter(([, v]) => v && v.text)
    return (
      <g key={`card-${rid}`} opacity={dflt(c.o) * roomO} data-obj="name card">
        {lines.map(([k, v]) => {
          const [x, y, an] = at[k]
          // desktop BSSID lines are mono 19; if that would reach the room's AP icon, the line falls back to the 19 / 700 face
          const apG = G.aps[rid === 'waiting' ? 'WaitingAP' : 'ExamAP']
          const room = apG.x - halfOf('ap', apG.s)[0] - 8 - x
          const mono = k === 'bssid' && !P && monoW(v.text, 19) + 6 <= room
          const shown = typ(v.text, dflt(v.p))
          const w = mono ? monoW(shown, 19) : boldW(shown, 19) * 0.88
          const x0 = an === 'middle' ? x - w / 2 : x
          return (
            <g key={k}>
              {glowR(x0 - 6, y - 18, w + 12, 25, dflt(v.hi, 0), 6)}
              <OnPill x={x} y={y} text={v.text} p={dflt(v.p)} s={19} w={700} anchor={an} mono={mono} />
              {dflt(v.warn, 0) > 0.001 && <rect x={x0 - 6} y={y - 19} width={w + 12} height="26" rx="6" fill="none" stroke={WARN} strokeWidth="2.2" opacity={clamp(v.warn)} />}
            </g>
          )
        })}
      </g>
    )
  }
  const roomEl = rid => {
    const r = G.rooms[rid]
    if (!r) return null
    const u = rooms[rid] || {}
    const ro = dflt(u.o) * (rid === 'waiting' ? wO : 1)
    if (ro <= 0.001) return null
    return (
      <g key={`room-${rid}`} opacity={ro} data-obj="room">
        {glowR(r[0], r[1], r[2] - r[0], r[3] - r[1], dflt(u.hi, 0), 12)}
        <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="12" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
      </g>
    )
  }
  const roomLabelEl = rid => {
    const r = G.rooms[rid]
    if (!r) return null
    const u = rooms[rid] || {}
    const ro = dflt(u.o) * (rid === 'waiting' ? wO : 1) * dflt(u.labelO)
    if (ro <= 0.001) return null
    const [lx, ly] = G.roomLabel[rid]
    return <OnPill key={`label-${rid}`} x={lx} y={ly} text={u.label || (rid === 'exam' ? 'Exam room' : 'Waiting room')} s={19} w={700} anchor="start" o={ro} />
  }
  const linkO = id => dflt(links[id]?.o, id === 'fa8' ? 0 : id === 'fa7' ? wO : 1)
  const tagEl = id => {
    const at = G.portTags[id]
    const u = portTags[id]
    if (!at || !u || dflt(u.o, 0) <= 0.001) return null
    return <SmallPill key={`tag-${id}`} x={at[0]} y={at[1]} text={u.text || { fa4: 'Fa0/4', fa7: 'Fa0/7', fa8: 'Fa0/8' }[id]} o={dflt(u.o, 0)} hi={dflt(u.hi, 0)} p={dflt(u.p)} />
  }
  const extra = (id, kind, at, layer) => {
    const u = nodes[id] || {}
    const eo = dflt(u.o, 0)
    if (eo <= 0.001) return null
    const ap = G.aps.ExamAP
    const lk_ = u.link || {}
    return <Client key={`${layer}-${id}`} layer={layer} P={P} t={t} reduced={reduced} kind={u.kind || kind} x={at[0]} y={at[1]} o={eo} hi={u.hi} ghost={u.ghost} name={u.name} nameO={dflt(u.nameO, 0)} pill bars={u.bars} dropped={u.dropped} tag={u.tag} keyChip={u.keyChip} badge={u.badge} to={[ap.x, ap.y]} linkO={dflt(lk_.o, 1)} linkP={dflt(lk_.p)} flow={dflt(lk_.flow, 0)} dir={lk_.dir || 1} />
  }
  const lapO = nodeO('VetLaptop') * dflt(laptop.o)
  return (
    <g opacity={o} data-obj="clinic air">
      {roomEl('exam')}{roomEl('waiting')}
      <defs><clipPath id={`ca${clipId}`}>{G.clip.map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="12" />)}</clipPath></defs>
      <g clipPath={`url(#ca${clipId})`}>{AP_IDS.map(id => <ApCell key={id} {...apProps(id)} layer="cell" />)}</g>
      {under}
      {['rec', 'fa4', 'fa7', 'fa8'].map(id => <Cable key={id} pts={G.links[id]} t={t} reduced={reduced} o={linkO(id)} p={dflt(links[id]?.p)} hi={dflt(links[id]?.hi, 0)} flow={dflt(links[id]?.flow, 0)} dir={links[id]?.dir || 1} />)}
      {/* air links pass behind every label */}
      {extra('t1', 'tablet', G.t1, 'link')}{extra('t2', 'phone', G.t2, 'link')}
      {lapO > 0.001 && <Client layer="link" P={P} t={t} reduced={reduced} kind="laptop" x={lap[0]} y={lap[1]} o={lapO} to={[lapAp.x, lapAp.y]} linkO={dflt(laptop.linkO, 0)} linkP={dflt(laptop.linkP)} flow={dflt(laptop.flow, 0)} dir={laptop.dir || 1} />}
      {roomLabelEl('exam')}{roomLabelEl('waiting')}
      {cardEl('exam')}{cardEl('waiting')}
      {['fa4', 'fa7', 'fa8'].map(tagEl)}
      <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={G.swS} t={t} reduced={reduced} o={nodeO('SW1')} hi={dflt(nodes.SW1?.hi, 0)} ghost={dflt(nodes.SW1?.ghost, 0)} />
      <Lt x={G.swName[0]} y={G.swName[1]} s={P ? 19 : 20} w={800} anchor={G.swName[2]} o={nodeO('SW1') * dflt(nodes.SW1?.nameO)}>SW1</Lt>
      <Dev type="server" x={G.rec[0]} y={G.rec[1]} s={G.recS} t={t} reduced={reduced} o={nodeO('Records')} hi={dflt(nodes.Records?.hi, 0)} ghost={dflt(nodes.Records?.ghost, 0)} />
      <Lt x={G.recName[0]} y={G.recName[1]} s={P ? 19 : 20} w={800} anchor={G.recName[2]} o={nodeO('Records') * dflt(nodes.Records?.nameO)}>Records</Lt>
      {AP_IDS.map(id => <ApCell key={id} {...apProps(id)} layer="body" />)}
      {extra('t1', 'tablet', G.t1, 'body')}{extra('t2', 'phone', G.t2, 'body')}
      {lapO > 0.001 && <Client layer="body" P={P} t={t} reduced={reduced} kind="laptop" x={lap[0]} y={lap[1]} o={lapO} hi={dflt(laptop.hi, nodes.VetLaptop?.hi || 0)} ghost={nodes.VetLaptop?.ghost} name={nodes.VetLaptop?.name || 'VetLaptop'} nameO={dflt(nodes.VetLaptop?.nameO)} nameAt={[lap[0], lap[1] + G.laptop.nameDy]} pill bars={laptop.bars} dropped={laptop.dropped} tag={nodes.VetLaptop?.tag} keyChip={nodes.VetLaptop?.keyChip} badge={nodes.VetLaptop?.badge} to={[lapAp.x, lapAp.y]} linkO={dflt(laptop.linkO, 0)} linkP={dflt(laptop.linkP)} flow={dflt(laptop.flow, 0)} dir={laptop.dir || 1} />}
      {pingEl}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Spectrum + specX
// ====================================================================================================================
// specX(P, mhz): desktop 60 + (MHz − 2400) × 9 (2400 → 60, 2490 → 870; ch 1 → 168, ch 6 → 393, ch 11 → 618, ch 13 → 708,
// ch 14 (2484) → 816); phone 30 + (MHz − 2400) × 5.4 (ch 1 → 95, ch 6 → 230, ch 11 → 365, ch 13 → 419, ch 14 → 484).
// chMHz(ch) = 2407 + 5 n (ch 14 = 2484). specGeo(P, y, h) = { y (axis), h (arch height), numY, mhzY, stepY, spanY [2],
//   half (10 MHz in units), labelDy }.
export const chMHz = ch => (ch === 14 ? 2484 : 2407 + 5 * ch)
export const specX = (P, mhz) => (P ? 30 + (mhz - 2400) * 5.4 : 60 + (mhz - 2400) * 9)
export const chX = (P, ch) => specX(P, chMHz(ch))
export function specGeo(P, y, h) {
  const Y = y ?? (P ? 300 : 330)
  return {
    y: Y, h: h ?? (P ? 120 : 150), numY: Y + (P ? 26 : 28), mhzY: Y + 54,
    stepY: Y + (P ? 72 : 94), spanY: P ? [Y + 72, Y + 98] : [Y + 84, Y + 110],
    half: P ? 54 : 90, k: P ? 5.4 : 9, x0: specX(P, 2400), x1: P ? 516 : specX(P, 2490),
  }
}
// the arch shape: a smooth dome over u ∈ [−1, 1]
const dome = u => (Math.abs(u) >= 1 ? 0 : Math.pow(1 - u * u, 0.75))
const archOf = (P, a) => {
  if (a.chs) { const c = (chMHz(a.chs[0]) + chMHz(a.chs[1])) / 2; return { c, w: (a.chs[1] - a.chs[0]) * 5 + 20 } }
  return { c: chMHz(a.ch), w: a.w ?? 20 }
}
const archPts = (P, G, c, w, h, p, N = 36) => {
  const pts = []
  for (let i = 0; i <= N; i++) {
    const u = -1 + (2 * i) / N
    pts.push([specX(P, c + (u * w) / 2), G.y - h * p * dome(u)])
  }
  return pts
}
// Spectrum({ P, o, axisO, y, h, ticks, mhz, steps, arches, spans, overlaps, touch, gaps, bonded, cursor, children })
// - ticks { o, to = 11, extra [12, 13, 14], extraO (number or { ch: o }), extraStyle ('dashed' for every extra, or
//   { 14: 'dashed' }), hi { ch: 0..1 } (a ring
//   behind the number), labelO, mark { ch: 'x' | 'ok' | { kind, o } } (a neutral ✕ or ✓ above the tick), markO }. Numbers
//   20 / 800 desktop (y + 28), 19 / 800 phone (y + 26, pitch 27).
// - mhz { o, chs [ch | { ch, o, p }], p }: desktop the centre frequency typed under each tick ("2.412", mono 19, y + 54;
//   a label whose channel − 1 is shown too drops to y + 76, so 2.412 and 2.417 never touch);
//   phone lines in the lower band ("ch 1 = 2.412 GHz" at (40, 420 + 28 i), or pAt [x, y0, pitch]) in chs order.
// - steps [{ a, b, text, o, y }]: a dimension bracket between two channel centres (y + 94; phone y + 72), text under it.
// - arches [{ id, ch, w (MHz, default 20), o, p (grows up from the axis), h, label, labelO, hi, warn, dashed, ghost }]
//   (dashed = "a neighbour's signal"; ghost = the amber dashed what-if; label above the peak, 19 / 700).
// - bonded [{ id, chs: [first, last], o, p, label, warn, dashed, hi }]: one wide arch over those channels' signals (40 MHz
//   on chs [1, 5] is centred on channel 3, 2.402–2.442 GHz). Bonded arches can be named in overlaps / touch / gaps by id.
// - spans [{ from, to (MHz), text, o, p, y, warn, ok, tx, tanchor }]: a dimension line with end ticks, its text centred
//   above (tx / tanchor move it, e.g. start-anchored at x 40 on phones); default y = spanY[0].
// - overlaps [{ a, b, o, tone 'warn' | 'fault' }]: the intersection of two arches (by id) shaded amber or red.
// - touch [{ a, b, o, warn }]: a small ring where two arch edges meet on the axis. gaps [{ a, b, o, text, y }]: a ✓ in
//   the gap between two arches and its text on the MHz row (phone: end-anchored at x 500 on the first span row's text line,
//   since phone span texts are start-anchored at x 40).
// - cursor { ch, o }: a short dashed vertical line on a tick. No colours per AP or per channel.
export function Spectrum({ P, o = 1, axisO = 1, y, h, ticks = {}, mhz, steps = [], arches = [], spans = [], overlaps = [], touch = [], gaps = [], bonded = [], cursor, children }) {
  if (o <= 0.001) return null
  const G = specGeo(P, y, h)
  const all = [...arches, ...bonded.map(b => ({ ...b, bonded: true }))]
  const byId = Object.fromEntries(all.filter(a => a.id != null).map(a => [a.id, a]))
  const ext = a => { const { c, w } = archOf(P, a); return { c, w, L: c - w / 2, R: c + w / 2, h: a.h ?? G.h, p: clamp(dflt(a.p)) } }
  const fs = P ? 19 : 20
  const tickO = dflt(ticks.o)
  const chList = []
  for (let c = 1; c <= dflt(ticks.to, 11); c++) chList.push({ ch: c, extra: false })
  for (const c of ticks.extra || []) chList.push({ ch: c, extra: true })
  const exO = c => (typeof ticks.extraO === 'object' && ticks.extraO ? dflt(ticks.extraO[c], 0) : dflt(ticks.extraO, 0))
  const archEl = (a, i) => {
    const ao = dflt(a.o)
    if (ao <= 0.001) return null
    const E = ext(a)
    if (E.p <= 0.001) return null
    const pts = archPts(P, G, E.c, E.w, E.h, E.p)
    const d = dOf(pts) + ' Z'
    const ghost = clamp(dflt(a.ghost, 0)), warn = clamp(dflt(a.warn, 0)), hi = clamp(dflt(a.hi, 0))
    const stroke = ghost > 0.5 || warn > 0.5 ? WARN : PRI
    const dash = a.dashed || ghost > 0.5 ? '8 6' : undefined
    const peak = G.y - E.h * E.p
    return (
      <g key={a.id ?? i} opacity={ao * (ghost > 0.5 ? 0.85 : 1)} data-obj="arch">
        {hi > 0.001 && <path d={d} fill={WARN} opacity={0.28 * hi} transform={`translate(${specX(P, E.c)} ${G.y}) scale(${1 + 0.03 * hi}) translate(${-specX(P, E.c)} ${-G.y})`} />}
        <path d={d} fill={ghost > 0.5 ? 'none' : tint(PRI, a.dashed ? 3 : 7)} stroke={stroke} strokeWidth={ghost > 0.5 ? 2 : 2.6} strokeDasharray={dash} strokeLinejoin="round" />
        {a.label && dflt(a.labelO) > 0.001 && <Lt x={specX(P, E.c)} y={peak - 12} s={19} w={700} o={dflt(a.labelO)}>{a.label}</Lt>}
      </g>
    )
  }
  const overlapEl = (ov, i) => {
    const A = byId[ov.a], B = byId[ov.b]
    const oo = dflt(ov.o)
    if (!A || !B || oo <= 0.001) return null
    const ea = ext(A), eb = ext(B)
    const L = Math.max(ea.L, eb.L), R = Math.min(ea.R, eb.R)
    if (R <= L) return null
    const N = 30, top = []
    for (let k = 0; k <= N; k++) {
      const m = L + ((R - L) * k) / N
      const ya = ea.h * ea.p * dome((m - ea.c) / (ea.w / 2)), yb = eb.h * eb.p * dome((m - eb.c) / (eb.w / 2))
      top.push([specX(P, m), G.y - Math.min(ya, yb)])
    }
    const d = dOf([[specX(P, L), G.y], ...top, [specX(P, R), G.y]]) + ' Z'
    return <path key={`ov${i}`} d={d} fill={ov.tone === 'fault' ? FAULT : WARN} opacity={0.5 * oo} />
  }
  const meetX = (a, b) => { const ea = ext(a), eb = ext(b); return ea.c <= eb.c ? (ea.R + eb.L) / 2 : (eb.R + ea.L) / 2 }
  const mhzList = mhz ? (mhz.chs || []).map(c => (typeof c === 'number' ? { ch: c } : c)) : []
  const mhzO = mhz ? dflt(mhz.o) : 0
  const fmt = c => (chMHz(c) / 1000).toFixed(3)
  const pAt = mhz?.pAt || [40, 420, 28]
  return (
    <g opacity={o} data-obj="spectrum">
      {/* arches first (behind the axis and the numbers) */}
      {all.map(archEl)}
      {overlaps.map(overlapEl)}
      <line x1={G.x0} y1={G.y} x2={G.x1} y2={G.y} stroke={PRI} strokeWidth="2.6" opacity={axisO} strokeLinecap="round" />
      {tickO > 0.001 && chList.map(({ ch, extra }) => {
        const x = chX(P, ch)
        const eo = extra ? exO(ch) : 1
        if (eo <= 0.001) return null
        const dash = extra && (ticks.extraStyle === 'dashed' || (typeof ticks.extraStyle === 'object' && ticks.extraStyle?.[ch] === 'dashed'))
        const hk = clamp(dflt(ticks.hi?.[ch], 0))
        const mk = ticks.mark?.[ch]
        const mKind = typeof mk === 'object' && mk ? mk.kind : mk
        const mO = (typeof mk === 'object' && mk ? dflt(mk.o) : 1) * dflt(ticks.markO)
        return (
          <g key={ch} opacity={tickO * eo}>
            <line x1={x} y1={G.y - 7} x2={x} y2={G.y + 7} stroke={PRI} strokeWidth="2.4" strokeDasharray={dash ? '3 3' : undefined} />
            {hk > 0.001 && <circle cx={x} cy={G.numY - 7} r={P ? 14 : 16} fill={tint(PRI, 14)} stroke={PRI} strokeWidth={1.5 + hk} opacity={hk} transform={`translate(${x} ${G.numY - 7}) scale(${1 + 0.04 * hk}) translate(${-x} ${-(G.numY - 7)})`} />}
            <Txt x={x} y={G.numY} s={fs} w={800} o={dflt(ticks.labelO) * (dash ? 0.8 : 1)}>{String(ch)}</Txt>
            {mKind === 'x' && <XBadge x={x} y={G.y - 18} s={0.55} o={mO} tone="neutral" />}
            {mKind === 'ok' && <Check x={x} y={G.y - 18} s={0.55} o={mO} />}
          </g>
        )
      })}
      {cursor && dflt(cursor.o) > 0.001 && <line x1={chX(P, cursor.ch)} y1={G.y} x2={chX(P, cursor.ch)} y2={G.y - G.h * 0.9} stroke={PRI} strokeWidth="2" strokeDasharray="4 4" opacity={dflt(cursor.o)} />}
      {touch.map((tc, i) => {
        const A = byId[tc.a], B = byId[tc.b]
        if (!A || !B || dflt(tc.o) <= 0.001) return null
        const x = specX(P, meetX(A, B))
        return <circle key={`t${i}`} cx={x} cy={G.y} r="10" fill="none" stroke={tc.warn ? WARN : PRI} strokeWidth="2.8" opacity={dflt(tc.o)} />
      })}
      {gaps.map((gp, i) => {
        const A = byId[gp.a], B = byId[gp.b]
        if (!A || !B || dflt(gp.o) <= 0.001) return null
        const x = specX(P, meetX(A, B))
        return (
          <g key={`g${i}`} opacity={dflt(gp.o)}>
            <Check x={x} y={G.y - 16} s={0.55} />
            {gp.text && <Lt x={gp.tx ?? (P ? 500 : x)} y={gp.y ?? (P ? G.spanY[0] - 8 : G.mhzY)} s={19} w={700} anchor={gp.tanchor || (P ? 'end' : 'middle')}>{gp.text}</Lt>}
          </g>
        )
      })}
      {mhzO > 0.001 && mhzList.map((m, i) => {
        const mo = dflt(m.o) * mhzO
        if (mo <= 0.001) return null
        const pp = dflt(m.p, dflt(mhz.p))
        // desktop: two labels 45 apart can't sit side by side (each ≈ 57 wide), so a label whose lower neighbour is shown too
        // drops one row (y + 76)
        const low = mhzList.some(n => n.ch === m.ch - 1 && dflt(n.o) * mhzO > 0.001)
        if (!P) return <Lt key={`m${m.ch}`} x={chX(P, m.ch)} y={G.mhzY + (low ? 22 : 0)} s={19} w={700} mono o={mo}>{typ(fmt(m.ch), pp)}</Lt>
        return <Lt key={`m${m.ch}`} x={pAt[0]} y={pAt[1] + pAt[2] * i} s={19} w={700} anchor="start" o={mo}>{typ(`ch ${m.ch} = ${fmt(m.ch)} GHz`, pp)}</Lt>
      })}
      {steps.map((st, i) => {
        if (dflt(st.o) <= 0.001) return null
        const xa = chX(P, st.a), xb = chX(P, st.b), yy = st.y ?? G.stepY
        return (
          <g key={`s${i}`} opacity={dflt(st.o)} data-obj="step">
            <path d={`M ${xa} ${yy - 7} L ${xa} ${yy} L ${xb} ${yy} L ${xb} ${yy - 7}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            {st.text && <Lt x={(xa + xb) / 2} y={yy + 22} s={19} w={700}>{st.text}</Lt>}
          </g>
        )
      })}
      {spans.map((sp, i) => {
        if (dflt(sp.o) <= 0.001) return null
        const xa = specX(P, sp.from), xb = specX(P, sp.to), yy = sp.y ?? G.spanY[0]
        const pp = clamp(dflt(sp.p))
        const c = sp.warn ? WARN : PRI
        return (
          <g key={`sp${i}`} opacity={dflt(sp.o)} data-obj="span">
            <line x1={xa} y1={yy} x2={mix(xa, xb, pp)} y2={yy} stroke={c} strokeWidth="2.2" />
            <line x1={xa} y1={yy - 7} x2={xa} y2={yy + 7} stroke={c} strokeWidth="2.2" />
            {pp >= 0.999 && <line x1={xb} y1={yy - 7} x2={xb} y2={yy + 7} stroke={c} strokeWidth="2.2" />}
            {sp.text && pp > 0.5 && <Lt x={sp.tx ?? (xa + xb) / 2} y={yy - 8} s={19} w={700} anchor={sp.tanchor || 'middle'}>{(sp.ok ? '✓ ' : '') + sp.text}</Lt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// ScanTable
// ====================================================================================================================
// scanGeo(P) — desktop: x 120–900; header y 132 (19 / 800); rows at y 184 + 52 n; columns SSID x 140 (20 / 800), BSSID x 390
// (mono 20), Channel x 640 (20 / 800), derived Band x 730, AP x 820; brackets at x 108, their texts end-anchored x 98 (y
// mid-bracket); the ghost row at y 392; the frame from y 108; title above it, start-anchored (136, 96). Phone: two-line cards x 24–516: a
// header line "SSID · channel" (y 112) and "BSSID" (y 136) at 19 / 800; card n line 1 at y 186 + 100 n (the SSID bold 19 +
// " · ch 1"), line 2 at y 212 + 100 n (the BSSID in mono 19 from x 40); derived values end-anchored at x 500 on line 2
// ("2.4 · AP 1", ≤ 12 characters); bracket texts end-anchored x 500 on line 1; the ghost row a dashed card y 568–624.
// ScanTable({ P, o, frameO, title, titleO, cols, rows, colHi, cellHi, prefix, suffix, brackets, derived, ghostRow,
//   children })
// - cols [{ k, head, mono, headO, x, pLine (1 | 2), pPrefix }]: the default x per key (ssid / bssid / ch); phone line 1 =
//   the pLine-1 columns joined by " · " (pPrefix e.g. 'ch '), line 2 = the pLine-2 columns. Defaults: ssid → line 1, ch →
//   line 1 with 'ch ', bssid → line 2.
// - rows [{ cells: { k: text }, o, p (typing 0..1), hi, dim }] (dim 0..1 = the row at 30%).
// - colHi { k: 0..1 }: a soft band behind that column's header and every cell; cellHi [[row, k, 0..1]].
// - prefix { k, n, o, rows } / suffix { k, n, o, rows }: a soft band behind the first / last n characters of that mono
//   cell (rows = the row indexes, default all); solid 0..1 makes the band stronger ("one base").
// - brackets [{ rows: [i, j], text, o, p }]: a bracket at the table's left with its text end-anchored left of it.
// - derived [{ k, head, o, vals [text per row], valO [0..1 per row], hi [0..1 per row], x }]: extra columns typed in as they
//   are reasoned (desktop columns; phone values joined end-anchored at x 500 on line 2).
// - ghostRow { text, o }: a dashed row ("Guest · 5 GHz: not broadcast"; phone "Guest on 5 GHz: not broadcast").
const SCAN_X = { ssid: 140, bssid: 390, ch: 640, band: 730, ap: 820 }
export function scanGeo(P) {
  return P
    ? { x0: 24, x1: 516, headY: [112, 136], line1: n => 186 + 100 * n, line2: n => 212 + 100 * n, tx: 40, valX: 500, ghost: [568, 624, 602], title: [40, 84] }
    : { x0: 120, x1: 900, headY: 132, rowY: n => 184 + 52 * n, bracketX: 108, bracketTx: 98, ghostY: 392, title: [136, 96], frameTop: 108 }
}
export function ScanTable({ P, o = 1, frameO = 1, title, titleO = 1, cols = [], rows = [], colHi = {}, cellHi = [], prefix, suffix, brackets = [], derived = [], ghostRow, children }) {
  if (o <= 0.001) return null
  const G = scanGeo(P)
  const colOf = k => cols.find(c => c.k === k) || {}
  const cellHiOf = (r, k) => cellHi.reduce((a, [ri, kk, v]) => (ri === r && kk === k ? Math.max(a, v) : a), 0)
  const rowsIn = (spec, r) => !spec.rows || spec.rows.includes(r)
  const nRows = rows.length
  if (!P) {
    const fs = 20
    const rowBottom = G.rowY(Math.max(0, nRows - 1)) + 18
    const frameBottom = ghostRow && dflt(ghostRow.o) > 0.001 ? G.ghostY + 22 : rowBottom
    const allCols = [...cols.map(c => ({ ...c, x: c.x ?? SCAN_X[c.k] ?? 140 })), ...derived.map(d => ({ ...d, derived: true, x: d.x ?? SCAN_X[d.k] ?? 820 }))]
    const colW = c => {
      const vals = c.derived ? (c.vals || []) : rows.map(r => r.cells?.[c.k] || '')
      return Math.max(c.mono ? monoW(c.head || '', 19) : boldW(c.head || '', 19) * 0.93, ...vals.map(v => (c.mono ? monoW(v, fs) : boldW(v, fs) * 0.93)))
    }
    return (
      <g opacity={o} data-obj="scan table">
        {frameO > 0.001 && <rect x={G.x0} y={G.frameTop} width={G.x1 - G.x0} height={frameBottom - G.frameTop} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" opacity={frameO} />}
        {title && <Lt x={G.title[0]} y={G.title[1]} s={19} w={800} anchor="start" o={titleO * frameO} fill={SEC}>{title}</Lt>}
        <line x1={G.x0 + 12} y1={G.headY + 14} x2={G.x1 - 12} y2={G.headY + 14} stroke={SEC} strokeWidth="1.5" opacity={0.6 * frameO} />
        {/* column bands */}
        {allCols.map(c => {
          const k = clamp(dflt(colHi[c.k], 0))
          if (k <= 0.001) return null
          return <rect key={`ch${c.k}`} x={c.x - 10} y={G.headY - 24} width={colW(c) + 20} height={rowBottom - G.headY + 30} rx="8" fill={WARN} opacity={0.22 * k} />
        })}
        {allCols.map(c => <Txt key={`h${c.k}`} x={c.x} y={G.headY} s={19} w={800} anchor="start" o={dflt(c.headO, 1) * (c.derived ? dflt(c.o) : 1)}>{c.head}</Txt>)}
        {rows.map((r, ri) => {
          const ro = dflt(r.o) * (1 - 0.7 * clamp(dflt(r.dim, 0)))
          if (ro <= 0.001) return null
          const y = G.rowY(ri)
          const rp = clamp(dflt(r.p))
          return (
            <g key={ri} opacity={ro}>
              {glowR(G.x0 + 8, y - 24, G.x1 - G.x0 - 16, 34, dflt(r.hi, 0), 8)}
              {cols.map(c => {
                const x = c.x ?? SCAN_X[c.k] ?? 140
                const text = r.cells?.[c.k] ?? ''
                const ch_ = cellHiOf(ri, c.k)
                const W = c.mono ? monoW(text, fs) : boldW(text, fs)
                const bands = []
                for (const [spec, side] of [[prefix, 'pre'], [suffix, 'suf']]) {
                  if (!spec || spec.k !== c.k || !rowsIn(spec, ri) || dflt(spec.o) <= 0.001) continue
                  const n = spec.n, cw = fs * 0.6
                  const bx = side === 'pre' ? x : x + (text.length - n) * cw
                  bands.push(<rect key={side} x={bx - 2} y={y - 19} width={n * cw + 4} height="25" rx="5" fill={side === 'suf' && spec.warn ? WARN : tint(PRI, 22)} stroke={dflt(spec.solid, 0) > 0.5 ? PRI : 'none'} strokeWidth="1.5" opacity={dflt(spec.o)} />)
                }
                return (
                  <g key={c.k}>
                    {glowR(x - 5, y - 21, W + 10, 28, ch_, 6)}
                    {bands}
                    <Txt x={x} y={y} s={fs} w={c.mono ? 700 : 800} anchor="start" mono={c.mono}>{typ(text, rp)}</Txt>
                  </g>
                )
              })}
              {derived.map(d => {
                const vo = dflt(d.o) * dflt(d.valO?.[ri], 0)
                if (vo <= 0.001) return null
                const x = d.x ?? SCAN_X[d.k] ?? 820
                const v = d.vals?.[ri] ?? ''
                return <g key={`d${d.k}`} opacity={vo}>{glowR(x - 5, y - 21, boldW(v, fs) + 10, 28, dflt(d.hi?.[ri], 0), 6)}<Txt x={x} y={y} s={fs} w={800} anchor="start">{v}</Txt></g>
              })}
            </g>
          )
        })}
        {brackets.map((b, i) => {
          if (dflt(b.o) <= 0.001) return null
          const ya = G.rowY(b.rows[0]) - 20, yb = G.rowY(b.rows[1]) + 8
          const bp = clamp(dflt(b.p))
          const x = G.bracketX
          return (
            <g key={`b${i}`} opacity={dflt(b.o)} data-obj="bracket">
              <path d={`M ${x + 8} ${ya} L ${x} ${ya} L ${x} ${mix(ya, yb, bp)}${bp >= 0.999 ? ` L ${x + 8} ${yb}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.4" />
              {b.text && <Lt x={G.bracketTx} y={(ya + yb) / 2 + 7} s={19} w={800} anchor="end" o={clamp(bp * 2 - 1)}>{b.text}</Lt>}
            </g>
          )
        })}
        {ghostRow && dflt(ghostRow.o) > 0.001 && (
          <g opacity={dflt(ghostRow.o)} data-obj="ghost row">
            <rect x={G.x0 + 8} y={G.ghostY - 24} width={G.x1 - G.x0 - 16} height="34" rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
            <Txt x={140} y={G.ghostY} s={19} w={700} anchor="start" fill={SEC}>{ghostRow.text}</Txt>
          </g>
        )}
        {children}
      </g>
    )
  }
  // ---- phone: two-line cards
  const lineCols = n => cols.filter(c => (c.pLine ?? (c.k === 'bssid' ? 2 : 1)) === n)
  const pre = c => c.pPrefix ?? (c.k === 'ch' ? 'ch ' : '')
  const headLine = n => lineCols(n).map(c => c.head).join(' · ')
  const anyColHi = k => clamp(dflt(colHi[k], 0))
  return (
    <g opacity={o} data-obj="scan cards">
      {title && <Lt x={G.title[0]} y={G.title[1]} s={19} w={800} anchor="start" o={titleO * frameO} fill={SEC}>{title}</Lt>}
      {[1, 2].map(n => <Txt key={n} x={G.tx} y={G.headY[n - 1]} s={19} w={800} anchor="start" o={frameO}>{headLine(n)}</Txt>)}
      {rows.map((r, ri) => {
        const ro = dflt(r.o) * (1 - 0.7 * clamp(dflt(r.dim, 0)))
        if (ro <= 0.001) return null
        const y1 = G.line1(ri), y2 = G.line2(ri)
        const rp = clamp(dflt(r.p))
        // line segments with their x ranges, for column bands and cell glows
        const segs = n => {
          let x = G.tx
          return lineCols(n).map((c, j) => {
            const raw = `${j ? ' · ' : ''}${pre(c)}${r.cells?.[c.k] ?? ''}`
            const mono = n === 2 && c.mono
            const lead = j ? boldW(' · ', 19) * 0.7 : 0
            const w = mono ? monoW(raw, 19) : boldW(raw, 19) * 0.9
            const seg = { c, raw, x, w, x0: x + lead * (mono ? 0 : 1), mono }
            x += w
            return seg
          })
        }
        const s1 = segs(1), s2 = segs(2)
        const dv = derived.map(d => ({ d, v: d.vals?.[ri] ?? '', o: dflt(d.o) * dflt(d.valO?.[ri], 0), hi: dflt(d.hi?.[ri], 0) })).filter(x => x.o > 0.001 && x.v)
        const dText = dv.map(x => x.v).join(' · ')
        const dO = dv.length ? Math.max(...dv.map(x => x.o)) : 0
        const dHi = dv.length ? Math.max(...dv.map(x => x.hi)) : 0
        return (
          <g key={ri} opacity={ro}>
            <rect x={G.x0} y={y1 - 26} width={G.x1 - G.x0} height={y2 - y1 + 42} rx="10" fill={SURF} stroke={SEC} strokeWidth="1.8" opacity={frameO} />
            {glowR(G.x0 + 4, y1 - 23, G.x1 - G.x0 - 8, y2 - y1 + 36, dflt(r.hi, 0), 8)}
            {[[s1, y1], [s2, y2]].map(([ss, yy]) => ss.map(sg => {
              const band = Math.max(anyColHi(sg.c.k), cellHiOf(ri, sg.c.k))
              const bands = []
              for (const [spec, side] of [[prefix, 'pre'], [suffix, 'suf']]) {
                if (!spec || spec.k !== sg.c.k || !rowsIn(spec, ri) || dflt(spec.o) <= 0.001) continue
                const cw = 19 * 0.6, text = r.cells?.[sg.c.k] ?? ''
                const bx = side === 'pre' ? sg.x : sg.x + (text.length - spec.n) * cw
                bands.push(<rect key={side} x={bx - 2} y={yy - 18} width={spec.n * cw + 4} height="24" rx="5" fill={side === 'suf' && spec.warn ? WARN : tint(PRI, 22)} stroke={dflt(spec.solid, 0) > 0.5 ? PRI : 'none'} strokeWidth="1.5" opacity={dflt(spec.o)} />)
              }
              return <g key={`${yy}${sg.c.k}`}>{band > 0.001 && <rect x={sg.x0 - 4} y={yy - 19} width={sg.x + sg.w - sg.x0 + 8} height="26" rx="6" fill={WARN} opacity={0.25 * band} />}{bands}</g>
            }))}
            <Txt x={G.tx} y={y1} s={19} w={800} anchor="start">{typ(s1.map(sg => sg.raw).join(''), rp)}</Txt>
            {s2.map(sg => <Txt key={sg.c.k} x={sg.x} y={y2} s={19} w={700} anchor="start" mono={sg.mono}>{typ(sg.raw, rp)}</Txt>)}
            {dO > 0.001 && <g opacity={dO}>{glowR(G.valX - boldW(dText, 19) - 6, y2 - 19, boldW(dText, 19) + 12, 26, dHi, 6)}<Txt x={G.valX} y={y2} s={19} w={800} anchor="end">{dText}</Txt></g>}
          </g>
        )
      })}
      {brackets.map((b, i) => {
        if (dflt(b.o) <= 0.001 || !b.text) return null
        return b.rows && Array.from({ length: b.rows[1] - b.rows[0] + 1 }, (_, j) => <Txt key={`${i}-${j}`} x={G.valX} y={G.line1(b.rows[0] + j)} s={19} w={800} anchor="end" o={dflt(b.o)}>{b.text}</Txt>)
      })}
      {ghostRow && dflt(ghostRow.o) > 0.001 && (
        <g opacity={dflt(ghostRow.o)} data-obj="ghost row">
          <rect x={G.x0} y={G.ghost[0]} width={G.x1 - G.x0} height={G.ghost[1] - G.ghost[0]} rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
          <Txt x={G.tx} y={G.ghost[2]} s={19} w={700} anchor="start" fill={SEC}>{ghostRow.pText || ghostRow.text}</Txt>
        </g>
      )}
      {children}
    </g>
  )
}

// ====================================================================================================================
// AirtimeLane + airtimeGeo
// ====================================================================================================================
// airtimeGeo(P, layout) — layout 'air' (default; the air scene's three-line card): desktop card x 500–920, y 320–460,
// title (516, 346), expansion line (516, 372), lane x 516–904, y 386–426, wait ticks y 432–444; phone card x 24–516, y
// 490–630, title (40, 516), expansion (40, 542), lane x 40–500, y 556–596, wait ticks inside the lane's bottom edge (y
// 588–596), a fourth line at (40, 622). 'two' (interference: two lanes titled "AP 1" / "AP 2"): desktop card x 200–760, y
// 424–512, lane labels at x 216, lanes x 276–744 at y 432–464 / 472–504; phone card x 24–516, y 430–530, title (40, 452),
// lanes x 110–500 at y 462–490 / 498–526, labels x 40. 'strip' (multi: no card): desktop lane x 120–840, y 440–490; phone
// x 40–500, y 470–510. Returns { card | null, title, lines [[x, y]], lanes [{ id, x0, x1, y0, y1, labelAt }], ticks
// [y0, y1], bracketY, splitY, rate: 60 }.
export function airtimeGeo(P, layout = 'air') {
  if (layout === 'two') {
    return P
      ? { card: [24, 430, 516, 530], title: [40, 452], lines: [], lanes: [{ id: 0, x0: 110, x1: 500, y0: 462, y1: 490, labelAt: [40, 483] }, { id: 1, x0: 110, x1: 500, y0: 498, y1: 526, labelAt: [40, 519] }], ticks: null, bracketY: null, rate: 60 }
      : { card: [200, 424, 760, 512], title: null, lines: [], lanes: [{ id: 0, x0: 276, x1: 744, y0: 432, y1: 464, labelAt: [216, 455] }, { id: 1, x0: 276, x1: 744, y0: 472, y1: 504, labelAt: [216, 495] }], ticks: null, bracketY: 416, rate: 60 }
  }
  if (layout === 'strip') {
    return P
      ? { card: null, title: null, lines: [], lanes: [{ id: 0, x0: 40, x1: 500, y0: 470, y1: 510 }], ticks: null, bracketY: 462, rate: 60 }
      : { card: null, title: null, lines: [], lanes: [{ id: 0, x0: 120, x1: 840, y0: 440, y1: 490 }], ticks: null, bracketY: 432, rate: 60 }
  }
  return P
    ? { card: [24, 490, 516, 630], title: [40, 516], lines: [[40, 542], [40, 622]], lanes: [{ id: 0, x0: 40, x1: 500, y0: 556, y1: 596 }], ticks: [588, 596], bracketY: null, rate: 60 }
    : { card: [500, 320, 920, 460], title: [516, 346], lines: [[516, 372]], lanes: [{ id: 0, x0: 516, x1: 904, y0: 386, y1: 426 }], ticks: [432, 444], bracketY: 380, rate: 60 }
}
// AirtimeLane({ P, layout, geo, o, cardO, title { text, p, o, hi }, lines [{ text, p, o }], laneLabels [text per lane],
//   laneO, blocks, ticks, split, bracket, freeze, note, children })
// - blocks [{ lane = 0, text, age (seconds since it spawned: the scene's A.since(cue), capped by the scene to freeze it),
//   dur (seconds of airtime; width = dur × 60, at least the label + 10), o, warn, fault, dashed, hi, x (instead of age: a
//   fixed left edge) }]: a block spawns at the lane's right edge and scrolls left at 60 units/s, so it never appears before
//   its word; the lane clips it. fault = red with a red ✕ (a collision); warn = amber; dashed = a gap ("random wait").
//   A block with no text is a sliver (≥ 4 wide: beacons). Blocks with age < 0 aren't drawn.
// - ticks [{ lane = 0, age, o, w }]: dashed "listen" / "wait" ticks under the lane (desktop y 432–444; phone inside
//   the lane's bottom edge), scrolling with the blocks; w = a wait's width (a dashed line instead of a tick).
// - split { n, o, text, at }: the lane split into n equal slices with a label centred 26 under the lane ("1/10 each";
//   desktop air y 452 over the wait-tick row, phone air y 622 = the fourth line's row); at [x, y, anchor] moves it.
// - bracket { o, text, from, to (x) }: a bracket over the lane(s) with its text (desktop air: the text sits on the expansion
//   line's row, which the scene fades).
// - note { text, o, at [x, y, anchor] }: one more line (e.g. "≈ ½ each").
export function AirtimeLane({ P, layout = 'air', geo, o = 1, cardO = 1, title, lines = [], laneLabels = [], laneO = 1, blocks = [], ticks = [], split, bracket, note, children }) {
  const clipBase = cid(useId())
  if (o <= 0.001) return null
  const G = geo || airtimeGeo(P, layout)
  const rate = G.rate || 60
  return (
    <g opacity={o} data-obj="airtime lane">
      {G.card && cardO > 0.001 && <rect x={G.card[0]} y={G.card[1]} width={G.card[2] - G.card[0]} height={G.card[3] - G.card[1]} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" opacity={cardO} />}
      {title && G.title && dflt(title.o) > 0.001 && <g>{glowR(G.title[0] - 6, G.title[1] - 20, boldW(title.text, 19) + 12, 27, dflt(title.hi, 0), 6)}<Txt x={G.title[0]} y={G.title[1]} s={19} w={800} anchor="start" o={dflt(title.o)}>{typ(title.text, dflt(title.p))}</Txt></g>}
      {lines.map((l, i) => (l && G.lines[i] && dflt(l.o) > 0.001 ? <Txt key={`l${i}`} x={G.lines[i][0]} y={G.lines[i][1]} s={19} w={l.w || 600} anchor="start" fill={l.fill || SEC} o={dflt(l.o)}>{typ(l.text, dflt(l.p))}</Txt> : null))}
      {G.lanes.map((ln, li) => {
        const id = `al${clipBase}${li}`
        const H = ln.y1 - ln.y0
        const lb = laneLabels[li]
        return (
          <g key={li} opacity={laneO}>
            {lb && ln.labelAt && <Txt x={ln.labelAt[0]} y={ln.labelAt[1]} s={19} w={800} anchor="start">{lb}</Txt>}
            <rect x={ln.x0} y={ln.y0} width={ln.x1 - ln.x0} height={H} rx="6" fill="var(--background)" stroke={SEC} strokeWidth="1.8" />
            <defs><clipPath id={id}><rect x={ln.x0 + 1} y={ln.y0 - 40} width={ln.x1 - ln.x0 - 2} height={H + 80} /></clipPath></defs>
            {split && dflt(split.o) > 0.001 && split.n > 1 && (
              <g opacity={dflt(split.o)}>{Array.from({ length: split.n - 1 }, (_, j) => { const x = mix(ln.x0, ln.x1, (j + 1) / split.n); return <line key={j} x1={x} y1={ln.y0 + 3} x2={x} y2={ln.y1 - 3} stroke={PRI} strokeWidth="1.8" /> })}</g>
            )}
            <g clipPath={`url(#${id})`}>
              {blocks.filter(b => (b.lane || 0) === li).map((b, i) => {
                const bo = dflt(b.o)
                if (bo <= 0.001 || (b.x == null && !(b.age >= 0))) return null
                const text = b.text || ''
                const minW = text ? boldW(text, 19) + 12 : 4
                const w = Math.max(minW, (b.dur ?? 1) * rate)
                const x0 = b.x ?? ln.x1 - b.age * rate
                if (x0 > ln.x1 || x0 + w < ln.x0) return null
                const f = clamp(dflt(b.fault, 0)), wn = clamp(dflt(b.warn, 0))
                const stroke = f > 0.5 ? FAULT : wn > 0.5 ? WARN : PRI
                const fill = b.dashed ? 'none' : f > 0.5 ? tint(FAULT, 28) : wn > 0.5 ? tint(WARN, 26) : tint(PRI, 16)
                const pad = text ? 3 : 6
                // drawn only a few units past the lane's clip on each side: the clip hides the rest anyway, and a block
                // drawn far outside the frame makes its bounding box cross the frame edge (capture lint objCut)
                const d0 = Math.max(x0, ln.x0 - 8), d1 = Math.min(x0 + w, ln.x1 + 8)
                return (
                  <g key={i} opacity={bo}>
                    {glowR(d0, ln.y0 + pad, d1 - d0, H - 2 * pad, dflt(b.hi, 0), 5)}
                    <rect x={d0} y={ln.y0 + pad} width={d1 - d0} height={H - 2 * pad} rx="5" fill={fill} stroke={stroke} strokeWidth={text ? 2 : 1.4} strokeDasharray={b.dashed ? '5 4' : undefined} />
                    {text && (() => {
                      // the label sits on the block's visible part, and only once that part is wide enough for it
                      const v0 = Math.max(x0, ln.x0), v1 = Math.min(x0 + w, ln.x1)
                      if (v1 - v0 < minW - 4) return null
                      return <Txt x={(v0 + v1) / 2} y={ln.y0 + H / 2 + 7} s={19} w={700} fill={f > 0.5 ? 'var(--error-text)' : PRI}>{text}</Txt>
                    })()}
                    {f > 0.001 && x0 + w <= ln.x1 + 8 && <XBadge x={x0 + w - 2} y={ln.y0 + 2} s={0.5} o={f} />}
                  </g>
                )
              })}
              {ticks.filter(k => (k.lane || 0) === li).map((k, i) => {
                const ko = dflt(k.o)
                if (ko <= 0.001 || !(k.age >= 0)) return null
                const x = ln.x1 - k.age * rate
                if (x > ln.x1 + 8 || x + (k.w || 0) < ln.x0 - 8) return null
                const [ty0, ty1] = G.ticks || [ln.y1 - 8, ln.y1]
                return (
                  <g key={`t${i}`} opacity={ko}>
                    {k.w ? <line x1={x} y1={ty1 - 3} x2={x + k.w} y2={ty1 - 3} stroke={SEC} strokeWidth="2.4" strokeDasharray="4 3" /> : <line x1={x} y1={ty0} x2={x} y2={ty1} stroke={SEC} strokeWidth="2.4" strokeDasharray="3 2" />}
                  </g>
                )
              })}
            </g>
            {split && dflt(split.o) > 0.001 && split.n > 1 && li === 0 && split.text && <OnPill x={split.at?.[0] ?? (ln.x0 + ln.x1) / 2} y={split.at?.[1] ?? ln.y1 + 26} text={split.text} s={19} w={800} anchor={split.at?.[2] || 'middle'} o={dflt(split.o)} />}
          </g>
        )
      })}
      {bracket && dflt(bracket.o) > 0.001 && G.bracketY != null && (() => {
        const xa = bracket.from ?? G.lanes[0].x0, xb = bracket.to ?? G.lanes[0].x1
        const yb = bracket.y ?? G.bracketY
        const ty = bracket.ty ?? (layout === 'air' && !P ? G.lines[0][1] : yb - 8)
        return (
          <g opacity={dflt(bracket.o)} data-obj="bracket">
            <path d={`M ${xa} ${yb + 6} L ${xa} ${yb} L ${xb} ${yb} L ${xb} ${yb + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            {bracket.text && <OnPill x={bracket.tx ?? (xa + xb) / 2} y={ty} text={bracket.text} s={19} w={800} anchor={bracket.tanchor || 'middle'} />}
          </g>
        )
      })()}
      {note && dflt(note.o) > 0.001 && note.at && <Lt x={note.at[0]} y={note.at[1]} s={19} w={800} anchor={note.at[2] || 'start'} o={dflt(note.o)}>{note.text}</Lt>}
      {children}
    </g>
  )
}
