'use client'
// Chapter 2.2 Part 1 scenes, file a: open, switch-job, vlans, vlan-db, tag, trunk-config (6).
// Source of truth: docs/video-plans/network-plus-2-2.md (APPROVED v2.2), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (Conventions, "Shared drawings — np-2-2.js", "Scenes → files"). Cue keys come from
// ch-2-2-lesson.js. Shared drawings: np-2-2.js (CoreMap, FrameBar, SwitchPair; CoreMap draws the WallJack), np-2-1d.js (BldgMap, Tag,
// TagFrame), np-2-1a.js (CmdCard, TopChip, TagPill), np-1-7.js (BitCells), np-1-6.js (Dev, Link, Hull, Lt, L3Badge,
// StoryGlyph), np-1-4.js (LabStrip), np-1-2.js (Glyph), KIT.
// Scene components (registered at the bottom): desk-open, switch-job, vlan-split, vlan-db, dot1q-tag, trunk-config.
// Drawings that live here: the local four-PC star (StarMap), LearnCard, AuditCard (EXPORTED for np-2-2b.js, svi-mgmt b5,
// with AUDIT_ITEMS), VlanLine.
// Colours: red only for a fault the narration names (LabPC's port after VLAN 30 is deleted, its failed ping); amber = this
// changes / a trap / a what-if; neutral ✕ = blocked by design. VLANs are told apart by labels and dashed hulls, never by
// hue. Never scale text: labels ≥ 20 desktop / ≥ 19 phone units, mono ≥ 19.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Link, Hull, Lt, L3Badge, StoryGlyph, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { BitCells, bitGeo } from '@/components/guide/lessonAnims/np-1-7'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CmdCard, TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { BldgMap, bldgGeo, Tag, TagFrame } from '@/components/guide/lessonAnims/np-2-1d'
import { CoreMap, coreGeo, FrameBar, frameBarGeo, SwitchPair, pairGeo, pairPath } from '@/components/guide/lessonAnims/np-2-2'

const { Txt, Check, XBadge, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
const run = (A, key, dur = 0.8, delay = 0) => A.p(key, dur, delay, easeInOut)
const popK = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
// a progress value only while it is moving (a pulse that runs once and then disappears)
const moving = v => (v > 0.001 && v < 0.999 ? v : 0)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

// ---------- small local pieces ----------
// a text line with typing, a glow behind it and an optional halo (Lt); anchor start | middle | end
function Line({ x, y, text, p = 1, o = 1, s = 19, w = 700, anchor = 'start', fill = PRI, hi = 0, mono, halo = true }) {
  if (o <= 0.001 || !text) return null
  const W = mono ? monoW(text, s) : boldW(text, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const shown = typ(text, p)
  return (
    <g opacity={o}>
      {glowR(x0 - 3, y - s * 0.95, W + 6, s * 1.25, hi, 6)}
      {halo
        ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{shown}</Lt>
        : <Txt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{shown}</Txt>}
    </g>
  )
}
// the amber "?" pill
function QPill({ x, y, o = 1, s = 1, tone = WARN }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-15" y="-15" width="30" height="30" rx="15" fill="var(--surface)" stroke={tone} strokeWidth="2.4" />
      <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
    </g>
  )
}
// a rounded slot / card row: dashed while empty, solid once filled
function Slot({ x0, y0, x1, y1, o = 1, fill = 0, hi = 0, warn, dash, children }) {
  if (o <= 0.001) return null
  const solid = clamp(fill)
  return (
    <g opacity={o} data-obj="slot">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 10)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={warn ? WARN : SEC} strokeWidth="2" strokeDasharray={dash || solid < 0.5 ? '6 5' : undefined} />
      {children}
    </g>
  )
}
// a small pill (24 tall) for stacked chips
function SmallPill({ x, y, text, p = 1, o = 1, anchor = 'start', tone = 'neutral', hi = 0 }) {
  if (o <= 0.001 || !text) return null
  const W = boldW(text) + 22, H = 26
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'soft' ? SEC : PRI
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x0, y - H / 2, W, H, hi, H / 2)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={tone === 'warn' ? tint(WARN, 16) : 'var(--surface)'} stroke={c} strokeWidth="2" />
      <Txt x={x0 + 11} y={y + 7} s={19} w={800} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}
// a broadcast ripple: two rings expanding from (x, y); k 0..1
function Ripple({ x, y, k, r = 60 }) {
  if (!(k > 0.001 && k < 0.999)) return null
  return (
    <g pointerEvents="none">
      {[0, 0.3].map(d => {
        const q = clamp((k - d) / (1 - d))
        if (q <= 0.001 || q >= 0.999) return null
        return <circle key={d} cx={x} cy={y} r={mix(10, r, q)} fill="none" stroke={PRI} strokeWidth="2.4" opacity={0.7 * (1 - q)} />
      })}
    </g>
  )
}
// an arrow with a filled head (and a second head for two-way)
function Arw({ a, b, p = 1, o = 1, c = PRI, w = 2.6, dash, two }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const head = (x, y, an) => `M ${x} ${y} L ${x - 11 * Math.cos(an - 0.45)} ${y - 11 * Math.sin(an - 0.45)} L ${x - 11 * Math.cos(an + 0.45)} ${y - 11 * Math.sin(an + 0.45)} Z`
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} strokeLinecap="round" />
      {p > 0.95 && <path d={head(ex, ey, ang)} fill={c} />}
      {two && p > 0.95 && <path d={head(a[0], a[1], ang + Math.PI)} fill={c} />}
    </g>
  )
}
// a polyline arrow (drawn to p) with a head at its end
function PathArw({ pts, p = 1, o = 1, c = PRI, w = 2.6 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const L = pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
  const end = pointAlong(pts, clamp(p))
  const prev = pointAlong(pts, Math.max(0, clamp(p) - 6 / L))
  const an = Math.atan2(end[1] - prev[1], end[0] - prev[0])
  return (
    <g opacity={o}>
      <path d={dOf(pts)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" pathLength="1" strokeDasharray={`${clamp(p)} 1`} />
      {p > 0.95 && <path d={`M ${end[0]} ${end[1]} L ${end[0] - 11 * Math.cos(an - 0.45)} ${end[1] - 11 * Math.sin(an - 0.45)} L ${end[0] - 11 * Math.cos(an + 0.45)} ${end[1] - 11 * Math.sin(an + 0.45)} Z`} fill={c} />}
    </g>
  )
}
// a frame chip whose label is split in parts that can glow one by one: parts [{ text, hi }]
function SplitChip({ x, y, parts = [], o = 1, glow = 0, check = 0, cross = 0, crossTone, anchor = 'middle' }) {
  if (o <= 0.001) return null
  const ws = parts.map(q => boldW(q.text) + 18)
  const W = ws.reduce((a, b) => a + b, 0) + 6, H = 34
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const xs = ws.map((_, i) => x0 + 3 + ws.slice(0, i).reduce((a, b) => a + b, 0))
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x0, y - H / 2, W, H, glow, 10)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      {parts.map((q, i) => {
        const at = xs[i]
        return (
          <g key={i}>
            {glowR(at + 2, y - 13, ws[i] - 4, 26, q.hi || 0, 6)}
            {i > 0 && <line x1={at} y1={y - 11} x2={at} y2={y + 11} stroke={SEC} strokeWidth="1.6" />}
            <Txt x={at + ws[i] / 2} y={y + 7} s={19} w={800} fill={q.fill || PRI}>{typ(q.text, dflt(q.p))}</Txt>
          </g>
        )
      })}
      {check > 0.001 && <Check x={x0 + W} y={y - H / 2} s={0.8} o={check} />}
      {cross > 0.001 && <XBadge x={x0 + W} y={y - H / 2} s={0.7} o={cross} tone={crossTone} />}
    </g>
  )
}
const splitChipW = parts => parts.reduce((a, q) => a + boldW(q.text) + 18, 0) + 6

// ====================================================================================================================
// AuditCard (EXPORTED for np-2-2b.js: svi-mgmt b5)
// ====================================================================================================================
// AuditCard({ P, x0, y0, x1, y1, o = 1, frameO = 1, title = "Dana's audit · BldgSW", titleP = 1, boxesO = 1, rows,
//   footer, hi = 0 }) — Dana's audit of BldgSW (Lab 29's briefing): a title, five numbered rows with an empty box each, a ✓
//   per row and an optional footer. An opaque --surface card.
// - x0 / y0 / x1 / y1: the card box; defaults desktop 560 / 70 / 920 / 330, phone 24 / 304 / 516 / 520. The row pitch
//   adapts to the height (title band 44, footer band 36 when a footer is passed, else 14).
// - frameO: the outline (0..1, drawn alone first in vlan-db's set); titleP types the title; boxesO shows the numbered boxes.
// - rows [{ text (default AUDIT_ITEMS[i]), p (typing, default 1), tick (0..1: a ✓ in the box with a pop), glow (0..1),
//   o (default 1) }] — up to 5; a missing row shows its empty box only.
// - footer { text, p, o, glow } (e.g. "5 of 5 ✓" then "5 of 5 ✓ · that's Lab 29"). hi: an amber glow around the card.
export const AUDIT_ITEMS = ['Where are the VLANs stored?', 'Trunks carry every VLAN', 'Desk ports unchecked', 'Native VLAN still 1', 'No remote management']
export function auditGeo(P, { x0, y0, x1, y1, footer } = {}) {
  const X0 = x0 ?? (P ? 24 : 560), Y0 = y0 ?? (P ? 304 : 70), X1 = x1 ?? (P ? 516 : 920), Y1 = y1 ?? (P ? 520 : 330)
  const top = Y0 + 44, bot = Y1 - (footer ? 36 : 12)
  const pitch = (bot - top) / 5
  return { x0: X0, y0: Y0, x1: X1, y1: Y1, pitch, rowY: i => top + pitch * (i + 0.5), footY: Y1 - 14, titleY: Y0 + 30 }
}
export function AuditCard({ P, x0, y0, x1, y1, o = 1, frameO = 1, title = 'Dana\'s audit · BldgSW', titleP = 1, boxesO = 1, rows = [], footer, hi = 0 }) {
  if (o <= 0.001) return null
  const G = auditGeo(P, { x0, y0, x1, y1, footer })
  const box = 22
  return (
    <g opacity={o} data-obj="audit card">
      {glowR(G.x0, G.y0, G.x1 - G.x0, G.y1 - G.y0, hi, 12)}
      <rect x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={clamp(frameO)} />
      {titleP > 0.001 && <Txt x={G.x0 + 16} y={G.titleY} s={P ? 19 : 20} w={800} anchor="start">{typ(title, titleP)}</Txt>}
      {[0, 1, 2, 3, 4].map(i => {
        const r = rows[i] || {}
        const ro = dflt(r.o)
        if (ro <= 0.001) return null
        const cy = G.rowY(i)
        const bx = G.x0 + 40
        const tick = clamp(r.tick || 0)
        const text = r.text ?? AUDIT_ITEMS[i]
        const tx = bx + box + 12
        return (
          <g key={i} opacity={ro}>
            {glowR(G.x0 + 8, cy - 15, G.x1 - G.x0 - 16, 30, r.glow || 0, 8)}
            <g opacity={clamp(boxesO)}>
              <Txt x={G.x0 + 16} y={cy + 7} s={19} w={800} anchor="start" fill={SEC}>{i + 1}</Txt>
              <rect x={bx} y={cy - box / 2} width={box} height={box} rx="5" fill="var(--surface)" stroke={tick > 0.5 ? OK : SEC} strokeWidth="2" />
              {tick > 0.001 && (
                <g transform={`translate(${bx + box / 2} ${cy}) scale(${mix(0.4, 1, tick)})`} opacity={tick}>
                  <path d="M -6.5 0 L -2 5 L 7 -6" fill="none" stroke={OK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </g>
            {dflt(r.p) > 0.001 && <Txt x={tx} y={cy + 7} s={19} w={700} anchor="start">{typ(text, dflt(r.p))}</Txt>}
          </g>
        )
      })}
      {footer && dflt(footer.o) > 0.001 && (
        <g opacity={dflt(footer.o)}>
          {glowR(G.x0 + 12, G.footY - 20, boldW(footer.text, 20) + 10, 28, footer.glow || 0, 8)}
          <Txt x={G.x0 + 16} y={G.footY} s={20} w={800} anchor="start">{typ(footer.text, dflt(footer.p))}</Txt>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// desk-open (open)
// ====================================================================================================================
function DeskOpen({ A, P }) {
  const b = A.b, t = A.t
  const G = coreGeo(P, 'desk')
  const ph = G.nodes.Phone, lp = G.nodes.LobbyPC, cs = G.nodes.CoreSW
  // addresses and their outlines
  const addrY = G.addrY
  const phAddr = '10.61.50.21', pcAddr = '10.61.10.21'
  const aw = monoW(phAddr)
  const outlineRect = x => [x - aw / 2 - 9, addrY - 19, x + aw / 2 + 9, addrY + 7]
  const fiftyX0 = ph.x - aw / 2 + 5 * 11.4
  // the four-settings slots
  const slotsO = fi(A, 'four3', 0.4)
  const slotTexts = [['1', 'VLANs', 'vlans3'], ['2', '802.1Q tags', 'tags3'], ['3', 'SVIs', 'interfaces3'], ['4', 'Voice VLAN', 'voice3']]
  const slotRect = i => {
    if (P) return [i % 2 ? 280 : 40, i < 2 ? 452 : 512, (i % 2 ? 280 : 40) + 220, (i < 2 ? 452 : 512) + 44]
    const tops = [126, 172, 218, 286]
    return [620, tops[i], 900, tops[i] + (i === 2 ? 58 : 40)]
  }
  const chipsOut = fo(A, 'four3', 0.35)
  const poolO = i => fi(A, 'pools2', 0.35, i * 0.25) * chipsOut
  const poolAt = i => (P ? [40, 456 + i * 40] : [620, 150 + i * 46])
  const tagFa3 = G.portTag.fa3
  const qAt = [tagFa3[0] + boldW('Fa0/3') + 26, tagFa3[1] - 7]
  return (
    <g>
      <CoreMap P={P} t={t} reduced={A.reduced} layout="desk"
        outline={{ o: 1, p: A.p('desk0', 0.6, 0, lin) }}
        jack={{ o: fi(A, 'jack0', 0.3) , hi: pk(A, 'jack0', 1) }}
        nodes={{
          CoreSW: { hi: pk(A, 'itself1', 1.2) },
          Phone: { hi: pk(A, 'phone0', 1.2), addr: phAddr, addrO: fi(A, 'phone1', 0.2), addrP: tp(A, 'phone1', phAddr) },
          LobbyPC: { hi: pk(A, 'pc0', 1.2), addr: pcAddr, addrO: fi(A, 'pc1', 0.2), addrP: tp(A, 'pc1', pcAddr) },
        }}
        links={{
          fa3: { pulse: moving(A.p('cable0', 0.6, 0, lin)) || moving(A.p('cable2', 0.6, 0, lin)) },
          pcport: { pulse: moving(A.p('back0', 0.6, 0, lin)) },
        }}
        portTags={{ fa3: { text: 'Fa0/3', o: fi(A, 'port1', 0.2), p: tp(A, 'port1', 'Fa0/3'), ring: pk(A, 'port1', 1.4) } }}
      />
      {/* the jack's pop */}
      {A.on('jack0') && burst(A, 'jack0', G.jack[0], G.jack[1], 22)}
      {/* the phone's side port glows on «back» */}
      {glowR(ph.x + ph.half[0] - 6, ph.y - 9, 12, 18, pk(A, 'back0', 1.2), 4)}
      {/* ".50" glows */}
      {glowR(fiftyX0 - 2, addrY - 19, 3 * 11.4 + 4, 25, pk(A, 'fifty1', 1.2), 5)}
      {/* the two address outlines */}
      {[ph.x, lp.x].map((x, i) => (
        <Hull key={i} rect={outlineRect(x)} o={1} p={A.p('subnets1', 0.6, i * 0.15, lin)} glow={pk(A, 'separate2', 1, i * 0.3)} r={10} w={2.2} />
      ))}
      {/* top lane: headquarters · renovated, then the dock chip */}
      <TopChip P={P} text="headquarters · renovated" o={fi(A, 'renovation0', 0.3) * fo(A, 'explain3', 0.3)} p={tp(A, 'renovation0', 'headquarters · renovated')} />
      <TopChip P={P} text="One port, two networks: how?" dock o={fi(A, 'explain3', 0.3, 0.3)} p={tp(A, 'explain3', 'One port, two networks: how?', 0.3)} glow={pk(A, 'explain3', 1.2, 1.2)} />
      {/* DHCP chip in the pool-tag slot */}
      <Tag x={P ? 380 : 460} y={P ? 112 : 190} text="DHCP" tone="neutral" o={fi(A, 'dhcp1', 0.3) * fo(A, 'pools2', 0.3)} hi={pk(A, 'itself1', 1.2)} />
      {/* b2: pools, priority, download, "?" */}
      {['pool · 10.61.50.x', 'pool · 10.61.10.x'].map((tx, i) => (
        <Tag key={tx} x={poolAt(i)[0]} y={poolAt(i)[1]} text={tx} tone="neutral" o={poolO(i)} p={tp(A, 'pools2', tx, i * 0.25)} />
      ))}
      <Tag x={P ? ph.x : 340} y={P ? 402 : 282} anchor={P ? 'middle' : 'start'} text="↑ priority" tone="neutral" o={fi(A, 'priority2', 0.3) * chipsOut} hi={pk(A, 'priority2', 1)} />
      <Tag x={P ? lp.x : 540} y={P ? 402 : 276} anchor="middle" text="↓ download" tone="soft" o={fi(A, 'downloads2', 0.3) * chipsOut} />
      <QPill x={qAt[0]} y={qAt[1]} o={fi(A, 'how2', 0.3)} s={1 + 0.18 * pk(A, 'how2', 0.6) + 0.22 * pk(A, 'class3', 0.8)} />
      {/* b3: four settings */}
      {slotsO > 0.001 && slotTexts.map(([n, text, key], i) => {
        const [x0, y0, x1, y1] = slotRect(i)
        const fill = fi(A, key, 0.3)
        return (
          <Slot key={n} x0={x0} y0={y0} x1={x1} y1={y1} o={slotsO} fill={fill} hi={pk(A, key, 1.2)}>
            <Txt x={x0 + 14} y={(i === 2 && !P ? y0 + 26 : (y0 + y1) / 2 + 7)} s={P ? 19 : 20} w={800} anchor="start" fill={SEC}>{n}</Txt>
            <Txt x={x0 + 38} y={(i === 2 && !P ? y0 + 26 : (y0 + y1) / 2 + 7)} s={P ? 19 : 20} w={800} anchor="start" o={fill}>{typ(text, key === 'voice3' ? 1 : tp(A, key, text))}</Txt>
            {i === 2 && !P && <Txt x={x0 + 38} y={y0 + 49} s={19} w={700} anchor="start" o={fi(A, key, 0.3, 0.3)}>switch virtual interfaces</Txt>}
          </Slot>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// switch-job — the local four-PC star (chapter 1.1's switch) + LearnCard
// ====================================================================================================================
function starGeo(P) {
  const sw = P ? { x: 270, y: 230, s: 0.8 } : { x: 260, y: 270, s: 1 }
  const pcs = P
    ? { A: [80, 230], B: [460, 110], C: [460, 230], D: [460, 350] }
    : { A: [80, 270], B: [440, 130], C: [440, 270], D: [440, 410] }
  const ps = P ? 0.8 : 1
  const hw = 54 * sw.s, hh = 20 * sw.s
  const links = {}
  Object.entries(pcs).forEach(([id, [x, y]]) => {
    const pcHalf = [32 * ps, 26 * ps]
    // from the switch's rim (left face for A, right face for B/C/D) to the PC's facing side
    const a = id === 'A' ? [sw.x - hw - 1, sw.y] : [sw.x + hw + 1, sw.y + (y - sw.y) * 0.25 * (hh / 20)]
    const b = id === 'A' ? [x + pcHalf[0] + 2, y] : [x - pcHalf[0] - 2, y]
    links[id] = [a, b]
  })
  const ports = {}
  ;['A', 'B', 'C', 'D'].forEach((id, i) => {
    const q = pointAlong(links[id], 0.3)
    const [a, b] = links[id]
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1
    // label above the link (the side away from the next PC)
    const nx = dy / L, ny = -dx / L
    const flip = id === 'D' ? -1 : 1
    ports[id] = { at: [q[0] + nx * 16 * flip * (id === 'A' ? -1 : 1), q[1] + ny * 16 * flip * (id === 'A' ? -1 : 1) + 7], n: String(i + 1) }
  })
  const names = {}
  Object.entries(pcs).forEach(([id, [x, y]]) => { names[id] = [x, y + (P ? 44 : 46)] })
  return { sw, pcs, ps, links, ports, names, tag: P ? [270, 404] : [260, 500], line: P ? [270, 380] : [260, 470], swName: P ? [270, 272] : [260, 312] }
}
function StarMap({ P, t, reduced, o = 1, swHi = 0, pcHi = {}, portHi = {}, linkHi = {}, tagO = 1 }) {
  if (o <= 0.001) return null
  const S = starGeo(P)
  return (
    <g opacity={o}>
      {Object.entries(S.links).map(([id, [a, b]]) => <Link key={id} a={a} b={b} ra={0} rb={0} o={1} hi={linkHi[id] || 0} t={t} reduced={reduced} />)}
      <Dev type="switch" x={S.sw.x} y={S.sw.y} s={S.sw.s} t={t} reduced={reduced} hi={swHi} />
      <Lt x={S.swName[0]} y={S.swName[1]} s={P ? 19 : 20} w={700}>switch</Lt>
      {Object.entries(S.pcs).map(([id, [x, y]]) => (
        <g key={id}>
          <Dev type="pc" x={x} y={y} s={S.ps} t={t} reduced={reduced} hi={pcHi[id] || 0} />
          <Lt x={S.names[id][0]} y={S.names[id][1]} s={P ? 19 : 20} w={700}>{`PC ${id}`}</Lt>
        </g>
      ))}
      {Object.entries(S.ports).map(([id, q]) => (
        <g key={id}>
          {glowR(q.at[0] - 10, q.at[1] - 19, 20, 25, portHi[id] || 0, 6)}
          <Lt x={q.at[0]} y={q.at[1]} s={19} w={800} fill={SEC}>{q.n}</Lt>
        </g>
      ))}
      <Tag x={S.tag[0]} y={S.tag[1]} anchor="middle" text="from chapter 1.1" tone="soft" o={tagO} />
    </g>
  )
}
// LearnCard({ P, o, frameO, titleP, rows: [{ text, p, o, flash (neutral 0..1 "C?") }], foot: [{ text, p, o, hi, hiSub }] })
// desktop x 560–920, y 70–360 (title 100, heads 132, rows 166 / 198 / 230, footer 286 / 312 / 338); phone x 24–516, y
// 432–640 (title 456, heads 482, rows 508 / 534, footer 566 / 592 / 618).
function LearnCard({ P, o = 1, frameO = 1, titleP = 1, rows = [], foot = [] }) {
  if (o <= 0.001) return null
  const X0 = P ? 24 : 560, X1 = P ? 516 : 920, Y0 = P ? 432 : 70, Y1 = P ? 642 : 360
  const titleY = P ? 456 : 100, headY = P ? 482 : 132
  const rowY = P ? [508, 534] : [166, 198, 230]
  const footY = P ? [568, 594, 620] : [286, 312, 338]
  const colX = X0 + 18, portX = P ? 300 : 790
  return (
    <g opacity={o} data-obj="learn card">
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={clamp(frameO)} />
      <Txt x={colX} y={titleY} s={P ? 19 : 20} w={800} anchor="start">{typ('MAC address table', titleP)}</Txt>
      <g opacity={clamp(titleP * 2 - 1)}>
        <Txt x={colX} y={headY} s={19} w={700} anchor="start" fill={SEC}>MAC</Txt>
        <Txt x={portX} y={headY} s={19} w={700} anchor="start" fill={SEC}>port</Txt>
        <line x1={X0 + 12} y1={headY + 9} x2={X1 - 12} y2={headY + 9} stroke={SEC} strokeWidth="1.4" />
        {rowY.map((y, i) => <rect key={i} x={X0 + 12} y={y - 20} width={X1 - X0 - 24} height={26} rx="6" fill="none" stroke={SEC} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.6" />)}
        <line x1={X0 + 12} y1={footY[0] - 30} x2={X1 - 12} y2={footY[0] - 30} stroke={SEC} strokeWidth="1.4" />
      </g>
      {rows.map((r, i) => {
        if (!r || i >= rowY.length) return null
        const y = rowY[i]
        return (
          <g key={i}>
            {r.flash > 0.001 && <Txt x={colX} y={y} s={19} w={800} anchor="start" o={r.flash} fill={SEC}>C?</Txt>}
            {r.mac && dflt(r.o) > 0.001 && (
              <g opacity={dflt(r.o)}>
                <Txt x={colX} y={y} s={19} w={800} anchor="start">{typ(r.mac, dflt(r.p))}</Txt>
                <Txt x={portX} y={y} s={19} w={800} anchor="start" o={clamp(dflt(r.p) * 2 - 1)}>{r.port}</Txt>
              </g>
            )}
          </g>
        )
      })}
      {foot.map((f, i) => {
        if (!f || dflt(f.o) <= 0.001) return null
        const y = footY[i]
        const sub = f.hiSub ? f.text.indexOf(f.hiSub) : -1
        const sx = sub >= 0 ? colX + boldW(f.text.slice(0, sub)) / 1.12 * 1.02 : 0
        return (
          <g key={i} opacity={dflt(f.o)}>
            {sub >= 0 && glowR(sx - 3, y - 19, boldW(f.hiSub) - 4, 26, f.hi || 0, 6)}
            <Txt x={colX} y={y} s={19} w={700} anchor="start">{typ(f.text, dflt(f.p))}</Txt>
          </g>
        )
      })}
    </g>
  )
}
function SwitchJob({ A, P }) {
  const b = A.b, t = A.t
  const S = starGeo(P)
  const swPt = [S.sw.x, S.sw.y]
  const starO = fo(A, 'scenarios5', 0.4)
  // b0 top-lane chip swap
  const chip0 = A.on('switches0') ? '2.2 · switches: inside a network' : '2.1 · routers: between networks'
  const chip0O = fi(A, 'routers0', 0.3) * fo(A, P ? 'hardware3' : 'vlan3', 0.3)
  const chip0P = A.on('switches0') ? tp(A, 'switches0', chip0) : tp(A, 'routers0', chip0)
  // the frame chip: appears at A (b0 «frames»), labelled on «sends», runs to the switch on «arrives»
  const aIn = S.links.A[1], aSw = S.links.A[0]
  const chipStart = [S.pcs.A[0] + (P ? 14 : 18), S.pcs.A[1] - (P ? 48 : 56)]
  const parked = [S.sw.x - (P ? 30 : 10), S.sw.y - (P ? 40 : 48)]
  const runK = run(A, 'arrives1', 0.8)
  const chipPath = [chipStart, [aIn[0] + 18, aIn[1]], [aSw[0] - 12, aSw[1]], parked]
  const chipAt = runK > 0 ? pointAlong(chipPath, runK) : chipStart
  const labelled = A.on('sends1')
  const parts = labelled
    ? [{ text: 'from A', hi: pk(A, 'source1', 1.4), p: tp(A, 'sends1', 'from A') }, { text: 'to C', hi: pk(A, 'destination2', 1.4), p: tp(A, 'sends1', 'to C', 0.3) }]
    : [{ text: 'frame' }]
  const floodK = run(A, 'floods2', 0.8)
  const bcIn = run(A, 'broadcasts2', 0.4)
  const bcK = run(A, 'broadcasts2', 0.45, 0.4)
  const mainO = fi(A, 'frames0', 0.3) * fo(A, 'floods2', 0.2)
  const copiesO = fo(A, 'learn3', 0.4)
  // a copy's run: from the switch's right face along the PC's link, parked left of the PC (its right edge 8 short)
  const copyPath = (id, w) => {
    const [a] = S.links[id]
    const pc = S.pcs[id]
    const end = [pc[0] - 32 * S.ps - 8 - w / 2, pc[1] + (id === 'D' ? -2 : id === 'B' ? 2 : 0)]
    const startX = S.sw.x + 54 * S.sw.s - w / 2
    return [[Math.min(startX, end[0]), a[1]], end]
  }
  // LearnCard
  const cardO = fo(A, 'three4', 0.4)
  const foot3 = A.on('broadcasts2') ? 'unknown, broadcast: flood' : 'unknown: flood'
  // b4 slots
  const slotO = fi(A, 'three4', 0.4)
  const slotR = i => (P ? [96, 444 + i * 60, 516, 444 + i * 60 + 52] : [560, [110, 180, 250][i], 920, [110, 180, 250][i] + 56])
  const slotTitle = ['Which ports', 'How links behave', 'More than one path: loops']
  const slotKey = ['which4', 'behave4', 'loops4']
  const todayO = fi(A, 'first4', 0.3)
  // b5 symptom chips
  const symO = fi(A, 'scenarios5', 0.3, 0.3)
  const sym = [['phone, no network', 'phone5'], ['slow link', 'slow5'], ['loop', 'loop5']]
  const symAt = i => (P ? [96, [120, 180, 240][i]] : [80, [170, 270, 370][i]])
  const arrowK = i => A.p('match5', 0.6, i * 0.1, lin)
  return (
    <g>
      <StarMap P={P} t={t} reduced={A.reduced} o={starO}
        swHi={pk(A, 'switches0', 1.2)}
        portHi={{ A: pk(A, 'arrives1', 1.4, 0.5) }}
        tagO={fo(A, 'three4', 0.4)}
      />
      <Line x={S.swName[0]} y={S.swName[1] + (P ? 22 : 34)} anchor="middle" text="settings" fill={SEC} o={fi(A, 'settings0', 0.3) * fo(A, 'sends1', 0.3)} />
      <TopChip P={P} text={chip0} p={chip0P} o={chip0O} />
      {/* frame chip */}
      <SplitChip x={chipAt[0]} y={chipAt[1]} parts={parts} o={mainO * starO} anchor="middle" />
      {/* flood copies to B, C, D; then the broadcast does the same */}
      {floodK > 0.001 && ['B', 'C', 'D'].map(id => {
        const w = splitChipW([{ text: 'to C' }])
        const q = pointAlong(copyPath(id, w), floodK)
        return <SplitChip key={id} x={q[0]} y={q[1]} parts={[{ text: 'to C' }]} o={copiesO * starO * fo(A, 'broadcasts2', 0.2)} />
      })}
      {bcIn > 0.001 && bcK < 0.001 && (() => {
        const q = pointAlong([chipStart, parked], bcIn)
        return <SplitChip x={q[0]} y={q[1]} parts={[{ text: 'broadcast' }]} o={starO} />
      })()}
      {bcK > 0.001 && ['B', 'C', 'D'].map(id => {
        const w = splitChipW([{ text: 'broadcast' }])
        // phone: parked left of each PC on its link (C's a little under it, clear of its port number); desktop: above each PC
        const pth = P ? copyPath(id, w).map(([x, y]) => [x, y + (id === 'C' ? 12 : 0)]) : [[S.pcs[id][0], S.pcs[id][1] - 26 * S.ps - 20]]
        const q = pointAlong([parked, ...pth], bcK)
        return <SplitChip key={`bc${id}`} x={q[0]} y={q[1]} parts={[{ text: 'broadcast' }]} o={copiesO * starO} />
      })}
      {/* the three-word line + in hardware */}
      {(
        <g opacity={starO * fo(A, 'three4', 0.4)}>
          {(() => {
            const words = [['learn', 'learn3'], ['· forward', 'forward3'], ['· flood', 'flood3']]
            const full = 'learn · forward · flood'
            const W = boldW(full, 20)
            let x = S.line[0] - W / 2
            return words.map(([w, key], i) => {
              const ww = boldW(w + (i < 2 ? ' ' : ''), 20)
              const el = (
                <g key={key} opacity={fi(A, key, 0.3)}>
                  {glowR(x - 3, S.line[1] - 20, boldW(w, 20) + 6, 27, i === 2 ? pk(A, 'flooding3', 1.4) : pk(A, key, 1), 6)}
                  <Lt x={x} y={S.line[1]} s={20} w={800} anchor="start">{w}</Lt>
                </g>
              )
              x += ww
              return el
            })
          })()}
        </g>
      )}
      {!P && <Tag x={540} y={478} anchor="end" text="in hardware" tone="soft" o={fi(A, 'hardware3', 0.3) * starO * fo(A, 'three4', 0.4)} />}
      {P && <TopChip P={P} text="in hardware" o={fi(A, 'hardware3', 0.3) * fo(A, 'hardware3', 0.3, 2.5)} />}
      <TopChip P={P} text="inside one VLAN" warn={1} o={fi(A, 'vlan3', 0.3, P ? 0 : 0.2) * (P ? fo(A, 'match5', 0.3) : 1)} p={tp(A, 'vlan3', 'inside one VLAN')} glow={pk(A, 'words3', 1.2)} />
      {/* LearnCard */}
      <LearnCard P={P} o={fi(A, 'first0', 0.01) * cardO} frameO={A.p('first0', 0.5)} titleP={A.p('itself0', 0.25)}
        rows={[
          { mac: 'A', port: 'port 1', p: tp(A, 'lives1', 'A port 1'), o: fi(A, 'lives1', 0.2) },
          { flash: pk(A, 'yet2', 0.8) },
        ]}
        foot={[
          { text: 'learn: from the source', p: tp(A, 'learning1', 'learn: from the source'), o: fi(A, 'learning1', 0.2) },
          { text: 'known: that one port', p: tp(A, 'knows2', 'known: that one port'), o: fi(A, 'knows2', 0.2), hiSub: 'one port', hi: pk(A, 'port2', 1.4) },
          { text: foot3, p: A.on('broadcasts2') ? tp(A, 'broadcasts2', foot3) : tp(A, 'floods2', foot3), o: fi(A, 'floods2', 0.2) },
        ]}
      />
      {/* b4: three slots */}
      {slotO > 0.001 && [0, 1, 2].map(i => {
        const [x0, y0, x1, y1] = slotR(i)
        const k = slotKey[i]
        const title = slotTitle[i]
        const twoLine = true
        return (
          <Slot key={i} x0={x0} y0={y0} x1={x1} y1={y1} o={slotO} fill={fi(A, k, 0.3)} hi={i === 0 ? pk(A, 'first4', 1.2) : 0}>
            <Txt x={x0 + 14} y={y0 + (twoLine ? 23 : 34)} s={P ? 19 : 20} w={800} anchor="start">{typ(title, tp(A, k, title))}</Txt>
            {i === 0 && <SmallPill x={x0 + 26 + textW(title, P ? 19 : 20) * 1.1} y={y0 + 17} text="today" o={todayO} />}
            {i > 0 && <Txt x={x0 + 14} y={y0 + 46} s={19} w={700} anchor="start" fill={SEC} o={todayO}>next class</Txt>}
            {i === 0 && <Txt x={x0 + 14} y={y0 + 46} s={19} w={700} anchor="start" o={fi(A, 'interfaces4', 0.3)}>{'+ the switch\'s own interfaces'}</Txt>}
          </Slot>
        )
      })}
      {/* b5: symptoms, arrows, exam tag */}
      {symO > 0.001 && sym.map(([text, key], i) => {
        const [x, y] = symAt(i)
        const W = boldW(text) + 24
        const [sx0, sy0, , sy1] = slotR(i)
        const sm = (sy0 + sy1) / 2
        const gx = 40 + 16 * (2 - i)
        return (
          <g key={key}>
            <Slot x0={x} y0={y - 18} x1={x + (P ? W : 340)} y1={y + 18} o={symO} fill={fi(A, key, 0.3)}>
              <Txt x={x + 12} y={y + 7} s={19} w={800} anchor="start">{typ(text, tp(A, key, text))}</Txt>
            </Slot>
            {!P && <Arw a={[x + 346, y]} b={[sx0 - 6, sm]} p={arrowK(i)} />}
            {P && <PathArw pts={[[x - 4, y], [gx, y], [gx, sm], [sx0 - 4, sm]]} p={arrowK(i)} />}
          </g>
        )
      })}
      {(() => {
        const text = 'exam: symptom → setting'
        const o = fi(A, 'match5', 0.3, 0.6)
        if (P) return <TopChip P={P} text={text} o={o} glow={pk(A, 'setting5', 1.2)} />
        const W = boldW(text) + 24
        const x0 = 250 - W / 2
        const sx = x0 + 12 + boldW('exam: symptom → ') / 1.12 * 1.01
        return (
          <g opacity={o}>
            <Tag x={250} y={460} anchor="middle" text={text} tone="neutral" />
            {glowR(sx - 2, 447, boldW('setting') - 2, 26, pk(A, 'setting5', 1.2), 6)}
          </g>
        )
      })()}
    </g>
  )
}

// ====================================================================================================================
// vlan-split (vlans) — BldgMap `stick`
// ====================================================================================================================
const VSUB = { StaffPC: '172.16.40.0/25', ExamPC: '172.16.40.128/26', LabPC: '172.16.40.192/27' }
const VSUB_P = { StaffPC: '…40.0/25', ExamPC: '…40.128/26', LabPC: '…40.192/27' }
const VLAN_LINES = { StaffPC: ['VLAN 10', 'Staff'], ExamPC: ['VLAN 20', 'Exam'], LabPC: ['VLAN 30', 'Lab'] }
// a dashed two-way arc (a quadratic curve) with heads at both ends
function TwoWayArc({ a, c, b, p = 1, o = 1 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const head = (x, y, an) => `M ${x} ${y} L ${x - 11 * Math.cos(an - 0.45)} ${y - 11 * Math.sin(an - 0.45)} L ${x - 11 * Math.cos(an + 0.45)} ${y - 11 * Math.sin(an + 0.45)} Z`
  const a1 = Math.atan2(a[1] - c[1], a[0] - c[0]), b1 = Math.atan2(b[1] - c[1], b[0] - c[0])
  return (
    <g opacity={o}>
      <path d={`M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 6" pathLength="1" />
      {p > 0.95 && <path d={head(a[0], a[1], a1)} fill={PRI} />}
      {p > 0.95 && <path d={head(b[0], b[1], b1)} fill={PRI} />}
    </g>
  )
}
function VlanSplit({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick')
  const nd = G.nodes
  const pcs = ['StaffPC', 'ExamPC', 'LabPC']
  const pcTop = id => [nd[id].x, nd[id].y - 26 * nd[id].s - 1]
  const mapO = fo(A, 'lines7', 0.4)
  // b0 what-if frame + b1 arrows leave on «VLAN»
  const whatIfO = fi(A, 'picture0', 0.4) * fo(A, 'vlan2', 0.4)
  const frame = P ? [24, 74, 516, 548] : [28, 76, 932, 526]
  // hulls and tags
  const hullP = A.p('vlan2', 0.6, 0, lin)
  const hullGlow = i => pk(A, 'domain2', 1, i * 0.35) + pk(A, 'twenty3', 1.2) * (i === 1 ? 1 : 0)
  const vlanP = tp(A, 'splits2', 'VLAN 10 · Staff')
  const whatIfVlan = fi(A, 'command5', 0.3) * fo(A, 'decide6', 0.3)
  // chips
  const examUp = (k, startY) => {
    const e = nd.ExamPC
    return pointAlong([[e.x, startY], [e.x, nd.BldgSW.y + (P ? 36 : 40)]], k)
  }
  const chipStartY = nd.ExamPC.y - 26 * nd.ExamPC.s - (P ? 30 : 34)
  const b1Up = run(A, 'exampc1', 0.6)
  const b1Down = run(A, 'reach1', 0.6)
  const b1O = fi(A, 'broadcast1', 0.3) * fo(A, 'vlan2', 0.3)
  const swBelow = [nd.BldgSW.x, nd.BldgSW.y + (P ? 36 : 40)]
  const downEnd = id => { const q = pcTop(id); return [q[0] + (id === 'StaffPC' ? (P ? 24 : 40) : (P ? -24 : -40)), q[1] - (P ? 24 : 28)] }
  const b3Up = run(A, 'broadcast3', 0.6)
  const b3Climb = run(A, 'here3', 0.6)
  const b3O = fi(A, 'broadcast3', 0.3) * fo(A, 'routed4', 0.3)
  const trunkUp = [[nd.BldgSW.x - (P ? 30 : 46), nd.BldgSW.y - (P ? 30 : 34)], pointAlong([G.links.trunk[1], G.links.trunk[0]], 0.5)]
  // b4 routed chip
  const rK = run(A, 'routed4', 1.6)
  const st = pcTop('StaffPC'), lb = pcTop('LabPC')
  const nb = pointAlong([G.links.trunk[1], G.links.trunk[0]], 0.75)
  const routedPath = [[st[0], st[1] - 18], [nd.BldgSW.x - 40, nd.BldgSW.y + 10], nb, [nd.BldgSW.x + 40, nd.BldgSW.y + 10], [lb[0] - (P ? 70 : 0), lb[1] - 18]]
  const rO = fi(A, 'routed4', 0.2) * fo(A, 'three5', 0.3)
  const ruleO = fi(A, 'rules4', 0.3) * fo(A, 'port6', 0.3)
  const ghostO = fi(A, 'three4', 0.4) * fo(A, 'three5', 0.4)
  // legends
  const leg5 = ['smaller broadcasts', ' · rules', ' · no recabling']
  const leg5Keys = ['smaller5', 'security5', 'recabling5']
  const legAt = P ? [24, 576] : [420, 80]
  const leg5O = fi(A, 'three5', 0.3) * fo(A, 'port6', 0.3)
  const leg6O = fi(A, 'access6', 0.3)
  const legLine2 = P ? [24, 604] : [420, 106]
  // port tags (b6)
  const portTagAt = id => {
    if (P) return { StaffPC: [176, 352], ExamPC: [278, 352], LabPC: [380, 352] }[id]
    const q = pointAlong(G.links[{ StaffPC: 'staff', ExamPC: 'exam', LabPC: 'lab' }[id]], 0.5)
    return [q[0] + 10, q[1] + 6]
  }
  const portsO = fi(A, 'port6', 0.3)
  // b6 plain frame
  const fK = run(A, 'ordinary6', 0.6)
  const fO = fi(A, 'ordinary6', 0.2) * fo(A, 'lines7', 0.2)
  const fPath = P ? [[nd.BldgSW.x - 40, nd.BldgSW.y + 26], [176, 312]] : [[nd.BldgSW.x - 70, nd.BldgSW.y + 34], [st[0] + 40, st[1] - 26]]
  const fAt = pointAlong(fPath, fK)
  const fParts = A.on('tag6') ? [{ text: 'frame' }, { text: 'no tag', fill: SEC, p: tp(A, 'tag6', 'no tag') }] : [{ text: 'frame' }]
  // b7 cards
  const c1O = fi(A, 'lines7', 0.3, 0.4)
  const c1 = P ? { x: 24, y: 80, w: 492, h: 120 } : { x: 60, y: 90, w: 400, h: 130 }
  const c2 = P ? { x: 24, y: 220, w: 492, h: 250 } : { x: 500, y: 90, w: 400, h: 240 }
  const rows = P
    ? ['1 default · Fa0/4–24', '10 Staff · Fa0/1', '20 Exam · Fa0/2', '30 Lab · Fa0/3', '1002–1005 · act/unsup']
    : ['1 default · Fa0/4 … Fa0/24', '10 Staff · Fa0/1', '20 Exam · Fa0/2', '30 Lab · Fa0/3', '1002–1005 · act/unsup']
  return (
    <g>
      <g opacity={mapO}>
        <BldgMap P={P} t={t} reduced={A.reduced} mode="stick"
          nodes={{
            NewBldg: { hi: pk(A, 'point4', 1.2) + pk(A, 'security5', 1) * 0 },
            BldgR2: { o: 0 },
            BldgSW: { hi: pk(A, 'bldgsw0', 1.2) },
            ...Object.fromEntries(pcs.map((id, i) => [id, {
              hi: pk(A, ['staff0', 'rooms0', 'equipment0'][i], 1.2) + (id === 'StaffPC' ? pk(A, 'desk5', 1.2) + pk(A, 'exist6', 1.2) : 0),
              addr: P ? VSUB_P[id] : VSUB[id], addrO: fi(A, 'subnet2', 0.2, i * 0.2), addrP: 1,
              vlan: VLAN_LINES[id].map(l => typ(l, vlanP)), vlanO: fi(A, 'splits2', 0.2) * (id === 'StaffPC' ? 1 - whatIfVlan : 1),
              vlanHi: id === 'ExamPC' ? pk(A, 'twenty3', 1.2) : 0,
            }])),
          }}
          links={{
            trunk2: { o: 0 },
            trunk: { hi: pk(A, 'here3', 1.2) },
            staff: { hi: pk(A, 'data6', 1, 0) }, exam: { hi: pk(A, 'data6', 1, 0.25) }, lab: { hi: pk(A, 'data6', 1, 0.5) },
          }}
          hulls={P ? {} : { v10: { o: 1, p: hullP, glow: hullGlow(0) }, v20: { o: 1, p: hullP, glow: hullGlow(1) }, v30: { o: 1, p: hullP, glow: hullGlow(2) } }}
        />
        {/* phone: the VLAN boxes inset to a 20-unit margin (BldgMap's phone boxes run to the frame edge) */}
        {P && [[24, 180], [192, 348], [360, 516]].map(([x0, x1], i) => <Hull key={i} rect={[x0, 384, x1, 540]} o={1} p={hullP} glow={hullGlow(i)} r={16} w={2.2} />)}
        {/* b2 ripples */}
        {pcs.map((id, i) => <Ripple key={id} x={nd[id].x} y={nd[id].y} k={A.p('hear2', 0.9, 0, lin) || 0} r={P ? 44 : 60} />)}
        {pcs.map((id, i) => <Ripple key={`s${id}`} x={nd[id].x} y={nd[id].y} k={A.p('smaller5', 0.9, i * 0.15, lin)} r={P ? 44 : 60} />)}
        {/* StaffPC's what-if VLAN tag */}
        {whatIfVlan > 0.001 && (() => {
          const q = nd.StaffPC.vlan
          return <Line x={q[0]} y={q[1]} text="→ VLAN 20?" anchor={q[2]} fill={WARN} o={whatIfVlan} p={tp(A, 'command5', '→ VLAN 20?')} />
        })()}
        {/* b0 */}
        <Tag x={680} y={110} anchor="middle" text="BldgR2: set aside" tone="soft" o={P ? 0 : fi(A, 'aside0', 0.3) * fo(A, 'staff0', 0.3)} />
        {whatIfO > 0.001 && (
          <g opacity={whatIfO}>
            <Hull rect={frame} o={1} r={18} w={2.4} c={WARN} dash="10 8" />
            <Tag x={frame[0] + 14} y={P ? frame[3] - 26 : frame[1] + 26} text="what if: no VLANs" tone="warn" p={tp(A, 'picture0', 'what if: no VLANs')} />
          </g>
        )}
        {/* b1 broadcast, arrows, "no rules" */}
        {b1O > 0.001 && b1Down < 0.001 && (() => { const q = examUp(b1Up, chipStartY); return <SmallPill x={q[0]} y={q[1]} anchor="middle" text="broadcast" o={b1O} /> })()}
        {b1Down > 0.001 && ['StaffPC', 'LabPC'].map(id => {
          const q = pointAlong([swBelow, downEnd(id)], b1Down)
          return <SmallPill key={id} x={q[0]} y={q[1]} anchor="middle" text="broadcast" o={b1O} />
        })}
        {(() => {
          const o = fo(A, 'vlan2', 0.4)
          const k = A.p('directly1', 0.5)
          const r = 32 * nd.StaffPC.s + 6
          const y = nd.StaffPC.y
          return (
            <g opacity={o}>
              <Arw a={[nd.StaffPC.x + r, y]} b={[nd.ExamPC.x - r, y]} p={k} two dash />
              <Arw a={[nd.ExamPC.x + r, y]} b={[nd.LabPC.x - r, y]} p={k} two dash />
              <TwoWayArc a={[nd.StaffPC.x + 8, y + (P ? 46 : 52)]} c={[nd.ExamPC.x, y + (P ? 104 : 112)]} b={[nd.LabPC.x - 8, y + (P ? 46 : 52)]} p={k} o={k > 0.001 ? 1 : 0} />
            </g>
          )
        })()}
        <Tag x={P ? 24 : 560} y={P ? 576 : 226} text="no rules in between" tone="soft" o={fi(A, 'rule1', 0.3) * fo(A, 'vlan2', 0.3)} />
        {/* b2 layer 2 */}
        <Tag x={P ? 316 : 540} y={P ? 250 : 252} text="layer 2" tone="neutral" o={fi(A, 'layer2', 0.3) * fo(A, 'broadcast3', 0.3)} />
        {/* b3 contained broadcast */}
        {b3O > 0.001 && b3Climb < 0.001 && (() => { const q = examUp(b3Up, chipStartY); return <SmallPill x={q[0]} y={q[1]} anchor="middle" text="broadcast" o={b3O} /> })()}
        {b3Climb > 0.001 && (() => { const q = pointAlong(trunkUp, b3Climb); return <SmallPill x={q[0]} y={q[1]} anchor="middle" text="broadcast" o={b3O} /> })()}
        <Tag x={P ? 200 : 350} y={P ? 124 : 116} text="G0/0.20 · gateway" tone="neutral" o={fi(A, 'gateway3', 0.3) * fo(A, 'port6', 0.3)} p={tp(A, 'gateway3', 'G0/0.20 · gateway')} />
        {['staff', 'lab'].map(k => {
          const q = pointAlong(G.links[k], 0.5)
          return <XBadge key={k} x={q[0]} y={q[1]} s={0.75} tone="neutral" o={fi(A, 'hear3', 0.3) * fo(A, 'routed4', 0.3)} />
        })}
        {/* b4 */}
        {rK > 0.001 && (() => { const q = pointAlong(routedPath, rK); return <SmallPill x={q[0]} y={q[1]} anchor="middle" text="StaffPC → LabPC" o={rO} /> })()}
        <Tag x={P ? 200 : 372} y={P ? 160 : 152} text="rules: who talks to whom" tone="neutral" o={ruleO} p={tp(A, 'rules4', 'rules: who talks to whom')} hi={pk(A, 'security5', 1.2)} />
        {!P && ghostO > 0.001 && (
          <g opacity={ghostO}>
            <Dev type="switch" x={680} y={110} s={0.9} ghost={1} />
            <L3Badge x={680} y={110} />
            <Tag x={738} y={110} text="later today" tone="soft" o={fi(A, 'later4', 0.3)} />
          </g>
        )}
        {/* b5 legend */}
        {leg5O > 0.001 && (() => {
          let x = legAt[0]
          return leg5.map((w, i) => {
            const el = <Line key={i} x={x} y={legAt[1]} text={w} o={fi(A, leg5Keys[i], 0.2)} p={tp(A, leg5Keys[i], w)} halo />
            x += boldW(w, 19) / 1.12
            return <g key={i} opacity={leg5O}>{el}</g>
          })
        })()}
        <Tag x={P ? 24 : 600} y={P ? 604 : 196} text="switchport access vlan 20" mono tone="warn" o={fi(A, 'command5', 0.3) * fo(A, 'decide6', 0.3)} p={tp(A, 'command5', 'switchport access vlan 20')} />
        {/* b6 */}
        <QPill x={nd.BldgSW.x} y={nd.BldgSW.y - 20 * nd.BldgSW.s - 20} o={fi(A, 'decide6', 0.3) * fo(A, 'port6', 0.3, 0.6)} />
        {pcs.map((id, i) => { const q = portTagAt(id); return <Line key={id} x={q[0]} y={q[1]} text={`Fa0/${i + 1}`} o={portsO} p={tp(A, 'port6', 'Fa0/1', i * 0.15)} w={800} /> })}
        <g opacity={fi(A, 'printer6', 0.3)}>
          <g transform={`translate(${P ? 40 : 862} ${P ? 570 : 74})`}><Glyph kind="printer" c={PRI} /></g>
          <StoryGlyph kind="camera" x={P ? 80 : 906} y={P ? 570 : 74} c={PRI} />
        </g>
        <Line x={P ? 112 : legAt[0]} y={legAt[1]} text="access port: one data VLAN, no tag" o={leg6O} p={tp(A, 'access6', 'access port: one data VLAN, no tag')} />
        <Line x={legLine2[0]} y={legLine2[1]} text="(+ a phone's voice VLAN: later today)" o={fi(A, 'exception6', 0.3)} p={tp(A, 'exception6', '(+ a phone\'s voice VLAN: later today)')} hi={pk(A, 'class6', 1.2)} />
        {fK > 0.001 && <SplitChip x={fAt[0]} y={fAt[1]} parts={fParts} o={fO} />}
        {fK <= 0.001 && <SplitChip x={fPath[0][0]} y={fPath[0][1]} parts={fParts} o={fO} />}
      </g>
      {/* top lane */}
      <TopChip P={P} text="Lab 28 · chapter 2.1" o={fi(A, 'twentyeight0', 0.3) * fo(A, P ? 'aside0' : 'staff0', 0.3)} p={tp(A, 'twentyeight0', 'Lab 28 · chapter 2.1')} />
      {P && <TopChip P={P} text="BldgR2: set aside" o={fi(A, 'aside0', 0.3, 0.3) * fo(A, 'staff0', 0.3)} />}
      <TopChip P={P} text="inside one VLAN ✓" o={fi(A, 'inside3', 0.3) * fo(A, 'routed4', 0.3)} p={1} />
      {P && <TopChip P={P} text={A.on('later4') ? 'or a layer 3 switch · later today' : 'or a layer 3 switch'} o={ghostO} p={A.on('later4') ? 1 : tp(A, 'three4', 'or a layer 3 switch')} />}
      {/* b7 */}
      <CmdCard P={P} x={c1.x} y={c1.y} w={c1.w} h={c1.h} o={c1O}
        lines={[
          { text: 'interface FastEthernet0/2', glow: pk(A, 'ethernet7', 1.2) },
          { text: 'switchport mode access', typed: tp(A, 'lines7', 'switchport mode access', 0.6) },
          { text: 'switchport access vlan 20', typed: tp(A, 'twenty7', 'switchport access vlan 20'), o: fi(A, 'twenty7', 0.1) },
        ]}
      />
      <CmdCard P={P} x={c2.x} y={c2.y} w={c2.w} h={c2.h} o={fi(A, 'brief7', 0.3)} prompt="BldgSW# show vlan brief" hi={0}
        lines={rows.map((r, i) => ({ text: r, typed: A.p('name7', 0.35, i * 0.2, lin), o: fi(A, 'name7', 0.1, i * 0.2) }))}
      />
      <Tag x={P ? 24 : 500} y={P ? 500 : 360} text="Gi0/1, Gi0/2: not listed" tone="neutral" o={fi(A, 'trunk7', 0.3)} p={tp(A, 'trunk7', 'Gi0/1, Gi0/2: not listed')} hi={pk(A, 'many7', 1.2)} />
    </g>
  )
}

// ====================================================================================================================
// VlanLine — VLAN numbers 0 … 4095 as one line (NOT to scale), vlan-db b3–b6
// ====================================================================================================================
// segments: zero, one, normal, reserved, ext, top. Desktop one row (y 300, x 60–900); phones two rows (0–1005 at y 400,
// 1006–4095 at y 560). v: { o, glow, segHi: { id: k }, lock, lockHi, zeroX, topX, topHi } (ranges' labels are drawn by
// the scene at vlanLineGeo's label points).
function vlanLineGeo(P) {
  if (P) {
    return {
      h: 16,
      segs: { zero: [40, 70, 400], one: [70, 150, 400], normal: [150, 380, 400], reserved: [380, 500, 400], ext: [40, 440, 560], top: [440, 500, 560] },
    }
  }
  return { h: 16, segs: { zero: [60, 100, 300], one: [100, 200, 300], normal: [200, 520, 300], reserved: [520, 660, 300], ext: [660, 860, 300], top: [860, 900, 300] } }
}
function VlanLine({ P, o = 1, glow = 0, segHi = {}, lock = 0, lockHi = 0, zeroX = 0, topX = 0, topHi = 0, nts = 1 }) {
  if (o <= 0.001) return null
  const G = vlanLineGeo(P)
  const fillOf = id => (id === 'normal' ? tint(PRI, 22) : id === 'reserved' || id === 'zero' || id === 'top' ? tint(SEC, 10) : tint(PRI, 10))
  return (
    <g opacity={o} data-obj="vlan line">
      {Object.entries(G.segs).map(([id, [x0, x1, y]]) => (
        <g key={id}>
          {glowR(x0, y - G.h / 2, x1 - x0, G.h, Math.max(glow, segHi[id] || 0), 6)}
          <rect x={x0} y={y - G.h / 2} width={x1 - x0} height={G.h} fill={fillOf(id)} stroke={SEC} strokeWidth="2" />
        </g>
      ))}
      {lock > 0.001 && (() => {
        const [x0, x1, y] = G.segs.one
        return (
          <g opacity={lock}>
            {glowR((x0 + x1) / 2 - 16, y - 46, 32, 32, lockHi, 10)}
            <StoryGlyph kind="padlock" x={(x0 + x1) / 2} y={y - 30} s={0.9} c={PRI} />
          </g>
        )
      })()}
      <XBadge x={(G.segs.zero[0] + G.segs.zero[1]) / 2} y={G.segs.zero[2]} s={0.7} tone="neutral" o={zeroX} />
      <g>
        {glowR(G.segs.top[0] - 4, G.segs.top[2] - 16, G.segs.top[1] - G.segs.top[0] + 8, 32, topHi, 8)}
        <XBadge x={(G.segs.top[0] + G.segs.top[1]) / 2} y={G.segs.top[2]} s={0.7} tone="neutral" o={topX} />
      </g>
      <Tag x={P ? 516 : 900} y={P ? 286 : 170} anchor="end" text="not to scale" tone="soft" o={nts} />
    </g>
  )
}

// a small switch-list glyph (a card with three lines), drawn beside a switch in vtp's "own list" beat
function ListGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <rect x="-12" y="-15" width="24" height="30" rx="3" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      {[-7, 0, 7].map(dy => <line key={dy} x1="-7" y1={dy} x2="7" y2={dy} stroke={PRI} strokeWidth="2" strokeLinecap="round" />)}
    </g>
  )
}
// a circular "reload" arrow that spins once (k 0..1)
function ReloadArrow({ x, y, k, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${360 * k})`}>
      <path d="M 10 -6 A 12 12 0 1 0 11 5" fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" />
      <path d="M 6 -11 L 12 -5 L 4 -2 Z" fill={WARN} />
    </g>
  )
}

// ====================================================================================================================
// vlan-db
// ====================================================================================================================
function VlanDb({ A, P }) {
  const b = A.b, t = A.t
  const stage1 = fo(A, 'ranges3', 0.4) // BldgSW + boxes + AuditCard
  const lineO = fi(A, 'ranges3', 0.4, 0.4) * fo(A, 'story7', 0.4)
  const stage3 = fi(A, 'story7', 0.4, 0.4)
  // ---------- b0–b2 ----------
  const sw1 = P ? [150, 130] : [200, 170]
  const flash = P ? [40, 182, 260, 292] : [90, 230, 310, 340]
  const ram = P ? [280, 182, 516, 292] : [330, 230, 520, 340]
  const slotX = P ? 160 : 232
  const slotY = P ? [234, 268] : [262, 302]
  const datK = run(A, 'flash1', 0.5)
  const datFrom = P ? [400, 130] : [400, 170]
  const datAt = [mix(datFrom[0], slotX, datK), mix(datFrom[1], slotY[0], datK)]
  const iosK = run(A, 'operating1', 0.5)
  const iosAt = [mix(P ? 420 : 400, slotX, iosK), mix(P ? 130 : 170, slotY[1], iosK)]
  const ramO = fi(A, 'separate1', 0.4)
  const unsavedO = fi(A, 'forget2', 0.3) * mix(1, 0.3, A.p('gone2', 0.5))
  const auditDim = P ? 1 - 0.6 * fi(A, 'separate1', 0.3) * fo(A, 'done2', 0.3) : 1
  const audit = (
    <AuditCard P={P} o={stage1 * auditDim} frameO={1} titleP={tp(A, 'audit0', 'Dana\'s audit · BldgSW')} boxesO={fi(A, 'audit0', 0.4, 0.2)}
      rows={[
        { p: tp(A, 'stored0', AUDIT_ITEMS[0]), glow: pk(A, 'tick0', 0.8, 0) + pk(A, 'live0', 1.4), tick: A.p('done2', 0.35, 0, backOut) },
        { p: tp(A, 'carrying0', AUDIT_ITEMS[1]), glow: pk(A, 'tick0', 0.8, 0.15) },
        { p: tp(A, 'desk0', AUDIT_ITEMS[2]), glow: pk(A, 'tick0', 0.8, 0.3) },
        { p: tp(A, 'still0', AUDIT_ITEMS[3]), glow: pk(A, 'tick0', 0.8, 0.45) },
        { p: tp(A, 'management0', AUDIT_ITEMS[4]), glow: pk(A, 'tick0', 0.8, 0.6) },
      ]}
    />
  )
  const fileChip = (at, text, o, check = 0, hi = 0) => (o > 0.001 ? <SplitChip x={at[0]} y={at[1]} parts={[{ text }]} o={o} check={check} glow={hi} /> : null)
  const stage1El = stage1 > 0.001 && (
    <g opacity={stage1}>
      <Dev type="switch" x={sw1[0]} y={sw1[1]} s={P ? 0.8 : 1.1} t={t} reduced={A.reduced} hi={pk(A, 'live0', 1.4)} />
      {P ? <Lt x={206} y={137} s={19} w={700} anchor="start">BldgSW</Lt> : <Lt x={132} y={177} s={20} w={700} anchor="end">BldgSW</Lt>}
      <ReloadArrow x={sw1[0] + (P ? 56 : 74)} y={sw1[1] - (P ? 14 : 18)} k={A.p('reload2', 0.6, 0, easeInOut)} o={fi(A, 'reload2', 0.2) * fo(A, 'reload2', 0.3, 0.9)} />
      {/* flash box */}
      {glowR(flash[0], flash[1], flash[2] - flash[0], flash[3] - flash[1], pk(A, 'matters2', 1.2), 10)}
      <rect x={flash[0]} y={flash[1]} width={flash[2] - flash[0]} height={flash[3] - flash[1]} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" />
      <Txt x={flash[0] + 12} y={flash[1] + 22} s={19} w={700} anchor="start" fill={SEC}>flash:</Txt>
      <Line x={P ? 40 : 90} y={P ? 174 : 222} text="VLAN database" w={800} o={fi(A, 'database1', 0.3)} p={tp(A, 'database1', 'VLAN database')} />
      {fileChip(datAt, 'vlan.dat', fi(A, 'dat1', 0.25), A.p('list2', 0.35, 0, backOut))}
      {fileChip(iosAt, 'IOS image', fi(A, 'operating1', 0.25))}
      {/* running-config box */}
      {ramO > 0.001 && (
        <g opacity={ramO}>
          {!P && <line x1={320} y1={238} x2={320} y2={332} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" />}
          {glowR(ram[0], ram[1], ram[2] - ram[0], ram[3] - ram[1], pk(A, 'matters2', 1.2) + pk(A, 'running2', 1.2), 10)}
          <rect x={ram[0]} y={ram[1]} width={ram[2] - ram[0]} height={ram[3] - ram[1]} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {P
            ? <Txt x={ram[0] + 12} y={ram[1] + 22} s={19} w={700} anchor="start" fill={SEC}>running-config · RAM</Txt>
            : <><Txt x={ram[0] + 12} y={ram[1] + 24} s={19} w={700} anchor="start" fill={SEC}>running-config</Txt><Txt x={ram[0] + 12} y={ram[1] + 48} s={19} w={700} anchor="start" fill={SEC}>RAM</Txt></>}
          <g opacity={unsavedO}>
            {P
              ? <Line x={ram[0] + 12} y={ram[1] + 60} text="unsaved: Fa0/3 → 30" mono p={tp(A, 'forget2', 'unsaved: Fa0/3 → 30')} hi={pk(A, 'portcfg2', 1.4)} halo={false} />
              : <>
                <Line x={ram[0] + 12} y={ram[1] + 76} text="unsaved:" mono p={tp(A, 'forget2', 'unsaved:')} halo={false} />
                <Line x={ram[0] + 12} y={ram[1] + 100} text="Fa0/3 → vlan 30" mono p={tp(A, 'forget2', 'Fa0/3 → vlan 30', 0.3)} hi={pk(A, 'portcfg2', 1.4)} halo={false} />
              </>}
          </g>
          <Tag x={P ? 508 : (ram[0] + ram[2]) / 2} y={P ? 272 : 366} anchor={P ? 'end' : 'middle'} text="→ save!" tone="warn" o={fi(A, 'anyway2', 0.3)} />
        </g>
      )}
    </g>
  )
  // ---------- b3–b6 VlanLine ----------
  const lbl = P ? {
    one: [118, 436, 'middle'], noUser: [118, 462, 'middle'], normal: [265, 344, 'middle'], create: [265, 318, 'middle'],
    reserved: [500, 436, 'end'], resX: [446, 372], ext: [240, 528, 'middle'], run: [40, 502, 'start'], zeroN: [55, 436], topN: [470, 594],
    exam: [24, 170], markers: [44, 214], page: [40, 626, 'start'],
  } : {
    one: [150, 340, 'middle'], noUser: [150, 366, 'middle'], normal: [360, 250, 'middle'], create: [360, 224, 'middle'],
    reserved: [590, 340, 'middle'], resX: [705, 334], ext: [740, 250, 'middle'], run: [575, 224, 'start'], zeroN: [80, 340], topN: [880, 340],
    exam: [60, 170], markers: [74, 214], page: [900, 420, 'end'],
  }
  const runText = A.on('dat4') ? '→ running-config, not vlan.dat' : '→ running-config'
  const chipXs = P ? [174, 224, 274, 324, 381] : [236, 300, 364, 428, 496]
  const chipY = P ? 372 : 274
  const chips = [['10', 'ten5', 0], ['20', 'ten5', 0.2], ['30', 'ten5', 0.4], ['99', 'ninetynine5', 0], ['999', 'n999', 0]]
  const markHi = [pk(A, 'deleted6', 1.4), pk(A, 'yours6', 1.4), pk(A, 'above6', 1.4)]
  const marksO = [fi(A, 'deleted6', 0.3), fi(A, 'yours6', 0.3), fi(A, 'above6', 0.3)]
  const lineEl = lineO > 0.001 && (
    <g opacity={lineO}>
      <VlanLine P={P} glow={pk(A, 'lot6', 1.2)} segHi={{ normal: pk(A, 'real5', 1.4) + pk(A, 'yours6', 1.4), ext: 0 }}
        lock={fi(A, 'deleted3', 0.3)} lockHi={pk(A, 'deleted6', 1.4)} zeroX={fi(A, 'never4', 0.3)} topX={fi(A, 'never4', 0.3)} topHi={pk(A, 'above6', 1.4)} />
      <Tag x={lbl.exam[0]} y={lbl.exam[1]} text="exam" tone="neutral" o={fi(A, 'exam3', 0.3)} />
      {[0, 1, 2].map(i => (
        <g key={i} opacity={fi(A, 'three6', 0.3, i * 0.12)}>
          {glowR(lbl.markers[0] + i * 32 - 14, lbl.markers[1] - 14, 28, 28, markHi[i], 14)}
          <circle cx={lbl.markers[0] + i * 32} cy={lbl.markers[1]} r="13" fill={marksO[i] > 0.5 ? tint(PRI, 25) : 'var(--surface)'} stroke={PRI} strokeWidth="2" />
          <Txt x={lbl.markers[0] + i * 32} y={lbl.markers[1] + 7} s={19} w={800}>{i + 1}</Txt>
        </g>
      ))}
      <Line x={lbl.one[0]} y={lbl.one[1]} anchor="middle" text="1 · default" w={800} o={fi(A, 'one3', 0.3)} />
      <Line x={lbl.noUser[0]} y={lbl.noUser[1]} anchor="middle" text="no user traffic" fill={SEC} o={fi(A, 'off5', 0.3)} />
      <Line x={lbl.normal[0]} y={lbl.normal[1]} anchor="middle" text="2–1001 · normal" w={800} o={fi(A, 'normal3', 0.3)} />
      <Line x={lbl.create[0]} y={lbl.create[1]} anchor="middle" text="you create" fill={SEC} o={fi(A, 'create3', 0.3)} />
      <Line x={lbl.reserved[0]} y={lbl.reserved[1]} anchor={lbl.reserved[2]} text="1002–1005 · reserved" w={800} fill={SEC} o={fi(A, 'reserved4', 0.3)} />
      <XBadge x={lbl.resX[0]} y={lbl.resX[1]} s={0.7} tone="neutral" o={fi(A, 'delete4', 0.3)} />
      <Line x={lbl.ext[0]} y={lbl.ext[1]} anchor="middle" text="1006–4094 · extended" w={800} o={fi(A, 'extended4', 0.3)} />
      <Line x={lbl.run[0]} y={lbl.run[1]} text={runText} o={fi(A, 'running4', 0.3)} p={A.on('dat4') ? 1 : tp(A, 'running4', runText)} />
      <Line x={lbl.zeroN[0]} y={lbl.zeroN[1]} anchor="middle" text="0" w={800} fill={SEC} o={fi(A, 'never4', 0.3)} />
      <Line x={lbl.topN[0]} y={lbl.topN[1]} anchor="middle" text="4095" w={800} fill={SEC} o={fi(A, 'never4', 0.3)} />
      {chips.map(([text, key, d], i) => {
        const k = A.p(key, 0.35, d, backOut)
        return <SmallPill key={text} x={chipXs[i]} y={chipY - 18 * (1 - clamp(k))} anchor="middle" text={text} o={fi(A, key, 0.2, d)} />
      })}
      <Tag x={lbl.page[0]} y={lbl.page[1]} anchor={lbl.page[2]} text="p2 · VLAN numbers" tone="neutral" o={fi(A, 'table6', 0.3)} hi={pk(A, 'tonight6', 1.2)} />
    </g>
  )
  // ---------- b7–b11 ----------
  const sw = P ? [150, 140] : [200, 170]
  const pc = P ? [150, 270] : [200, 330]
  const nb = P ? [330, 140] : [420, 170]
  const swS = P ? 0.8 : 1.1
  const nodesO = stage3 * fo(A, 'vtp11', 0.4)
  const linkTop = [sw[0], sw[1] + 20 * swS + 1], linkBot = [pc[0], pc[1] - 26 * (P ? 0.9 : 1) - 1]
  const portX = [sw[0], sw[1] + 20 * swS + (P ? 14 : 18)]
  const failO = fi(A, 'forwarding8', 0.3) * fo(A, 'comes9', 0.3)
  const waitsO = fi(A, 'own9', 0.3) * fo(A, 'comes9', 0.3)
  const ping1K = run(A, 'gateway8', 0.6)
  const ping1O = fi(A, 'gateway8', 0.2) * fo(A, 'recreate9', 0.3)
  const pingText = P ? 'ping …40.193' : 'ping 172.16.40.193'
  const ping1At = [pc[0] + 16, mix(linkBot[1] - 18, portX[1] + 52, ping1K)]
  const ping2K = run(A, 'comes9', 0.8)
  const ping2Path = [[pc[0] + 40, linkBot[1] - 14], [pc[0] + 40, sw[1] + (P ? 30 : 36)], [sw[0] + (P ? 74 : 96), sw[1]], [nb[0] - (P ? 62 : 68), nb[1]]]
  const ping2At = pointAlong(ping2Path, ping2K)
  const ping2O = fi(A, 'comes9', 0.2) * fo(A, 'twist10', 0.3)
  // card
  const card = P ? { x: 24, y: 330, w: 492, h: 190 } : { x: 60, y: 390, w: 840, h: 120 }
  const pitch = P ? 32 : 27
  const cardO = fi(A, 'purpose7', 0.3) * fo(A, 'twist10', 0.3)
  const inactive = A.on('inactive8')
  const l3 = 'Fa0/3: Access Mode VLAN: 30'
  const cmdLines = [
    { text: 'no vlan 30', fill: WARN, typed: 1, o: fi(A, 'thirty7', 0.2), y: card.y + 30 },
    { text: 'show vlan brief: 30 Lab', typed: tp(A, 'vanishes8', 'show vlan brief: 30 Lab'), o: fi(A, 'vanishes8', 0.1), y: card.y + 30 + pitch, marks: [{ sub: '30 Lab', kind: 'strike', warn: 1, p: A.p('vanishes8', 0.5, 1.0), o: fi(A, 'vanishes8', 0.1, 1.0) }] },
    { text: l3, typed: tp(A, 'ethernet8', l3), o: fi(A, 'ethernet8', 0.1), y: card.y + 30 + 2 * pitch, glow: pk(A, 'miss9', 1.4), marks: [{ sub: 'Access Mode VLAN: 30', kind: 'hl', o: pk(A, 'assignment9', 1.4) }] },
    { text: 'vlan 30 · name Lab', typed: tp(A, 'recreate9', 'vlan 30 · name Lab'), o: fi(A, 'recreate9', 0.1), y: card.y + 30 + 3 * pitch },
  ]
  const l3End = card.x + 16 + monoW(l3)
  // the what-if card (b10)
  const wiO = fi(A, 'twist10', 0.3, 0.2) * fo(A, 'vtp11', 0.4)
  const named = A.on('named10')
  const wl2 = P ? (named ? '40 VLAN0040 active' : '40 … active') : (named ? 'show vlan brief: 40 VLAN0040 active' : 'show vlan brief: 40 … active')
  const slot = P ? [392, 344, 500, 376] : [760, 404, 884, 438]
  // VTP sketch (b11)
  // top lane
  const top = [
    ['Lab 29', 'twentynine0', 'lab1'],
    ['Lab 29 · step 1: show flash:', 'lab1', 'done2'],
    ['✓ 1 of 5 · VLANs live in vlan.dat', 'done2', 'ranges3'],
    ['deleted a \'test\' VLAN', 'deleted7', 'vanishes8', 1],
  ]
  return (
    <g>
      {stage1El}
      {audit}
      {lineEl}
      {stage3 > 0.001 && (
        <g opacity={stage3}>
          {/* switch, LabPC, NewBldg */}
          <g opacity={fo(A, 'vtp11', 0.4)}>
            <Dev type="switch" x={sw[0]} y={sw[1]} s={swS} t={t} reduced={A.reduced} />
            {P ? <Lt x={150} y={98} s={19} w={700}>BldgSW</Lt> : <Lt x={132} y={177} s={20} w={700} anchor="end">BldgSW</Lt>}
          </g>
          <g opacity={nodesO}>
            <Link a={linkTop} b={linkBot} ra={0} rb={0} t={t} reduced={A.reduced} />
            <Link a={[sw[0] + 54 * swS + 1, sw[1]]} b={[nb[0] - 28 * (P ? 0.9 : 1) - 1, nb[1]]} ra={0} rb={0} t={t} reduced={A.reduced} />
            <Dev type="pc" x={pc[0]} y={pc[1]} s={P ? 0.9 : 1} t={t} reduced={A.reduced} />
            <Lt x={pc[0] - 32 * (P ? 0.9 : 1) - 10} y={pc[1] + 7} s={P ? 19 : 20} w={700} anchor="end">LabPC</Lt>
            <Dev type="router" x={nb[0]} y={nb[1]} s={P ? 0.9 : 1} t={t} reduced={A.reduced} />
            <Lt x={nb[0]} y={nb[1] - (P ? 34 : 38)} s={P ? 19 : 20} w={700}>NewBldg</Lt>
            <Lt x={nb[0]} y={nb[1] + (P ? 44 : 52)} s={19} w={700} fill={SEC}>gateway .193</Lt>
            <Line x={sw[0] - 12} y={(linkTop[1] + linkBot[1]) / 2 + 20} anchor="end" text="Fa0/3" w={800} hi={pk(A, 'ports7', 1.4)} />
            <XBadge x={portX[0]} y={portX[1]} s={0.75} o={failO} />
            <Tag x={sw[0] - 16} y={portX[1] + 2} anchor="end" text="waits" tone="soft" o={waitsO} />
            <SplitChip x={ping1At[0]} y={ping1At[1]} anchor="start" parts={[{ text: pingText }]} o={ping1O} cross={fi(A, 'gateway8', 0.2, 0.6)} />
            {ping2K > 0.001 && <SplitChip x={ping2At[0]} y={ping2At[1]} parts={[{ text: 'ping' }]} o={ping2O} check={A.p('ping9', 0.35, 0, backOut)} />}
            <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} o={cardO} lines={cmdLines} />
            {cardO > 0.001 && inactive && (P
              ? <Txt x={card.x + 16 + monoW(l3 + ' ')} y={card.y + 30 + 2 * pitch} s={19} w={700} mono anchor="start" fill={WARN} o={cardO}>{typ('(Inactive)', tp(A, 'inactive8', '(Inactive)'))}</Txt>
              : <Txt x={l3End + 11} y={card.y + 30 + 2 * pitch} s={19} w={700} mono anchor="start" fill={WARN} o={cardO}>{typ('(Inactive)', tp(A, 'inactive8', '(Inactive)'))}</Txt>)}
            {!P && <Tag x={l3End + 150} y={card.y + 30 + 2 * pitch - 7} text="≠ moved to VLAN 1" tone="soft" o={fi(A, 'one9', 0.3) * cardO} />}
            {/* b10 what-if */}
            {wiO > 0.001 && (
              <g opacity={wiO}>
                <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="10" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" strokeDasharray="9 7" />
                <Tag x={card.x + 14} y={card.y} text="what if" tone="warn" />
                <rect x={slot[0]} y={slot[1]} width={slot[2] - slot[0]} height={slot[3] - slot[1]} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={fi(A, 'exist10', 0.3)} />
                <Txt x={(slot[0] + slot[2]) / 2} y={(slot[1] + slot[3]) / 2 + 7} s={19} w={800} o={fi(A, 'exist10', 0.3)}>{A.on('creates10') ? 'VLAN 40' : 'VLAN ?'}</Txt>
                <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} frameO={0}
                  lines={[
                    { text: 'switchport access vlan 40', typed: tp(A, 'forty10', 'switchport access vlan 40'), o: fi(A, 'forty10', 0.1), y: card.y + (P ? 76 : 38) },
                    { text: wl2, typed: named ? 1 : tp(A, 'creates10', wl2), o: fi(A, 'creates10', 0.1), y: card.y + (P ? 108 : 70), marks: [{ sub: 'VLAN0040', kind: 'hl', o: named ? 0.4 + 0.6 * pk(A, 'named10', 1.4) : 0 }] },
                  ]}
                />
              </g>
            )}
          </g>
          {!P && <Tag x={560} y={320} text="delete → ports inactive" tone="warn" o={fi(A, 'hurts10', 0.3) * fo(A, 'assigning10', 0.25) * nodesO} />}
          {!P && <Tag x={560} y={320} text="assign → VLAN created" tone="neutral" o={fi(A, 'assigning10', 0.3, 0.2) * nodesO} />}
        </g>
      )}
      {/* b11 VTP */}
      <VtpBoard A={A} P={P} t={t} />
      {top.map(([text, inK, outK, warn]) => <TopChip key={text} P={P} text={text} warn={warn ? 1 : 0} o={fi(A, inK, 0.3) * fo(A, outK, 0.3)} p={inK === 'done2' ? 1 : tp(A, inK, text)} />)}
      {P && <TopChip P={P} text="≠ moved to VLAN 1" o={fi(A, 'one9', 0.3) * fo(A, 'twist10', 0.3)} />}
      {P && <TopChip P={P} text="delete → ports inactive" warn={1} o={fi(A, 'hurts10', 0.3) * fo(A, 'assigning10', 0.25)} />}
      {P && <TopChip P={P} text="assign → VLAN created" o={fi(A, 'assigning10', 0.3, 0.2) * fo(A, 'vtp11', 0.3)} />}
      <TopChip P={P} text={A.on('enough11') ? 'VTP · can wait' : 'VTP'} o={fi(A, 'vtp11', 0.3, 0.3)} glow={pk(A, 'enough11', 1.2)} />
      {burst(A, 'done2', auditGeo(P).x0 + 51, auditGeo(P).rowY(0), 20, OK)}
    </g>
  )
}

// ====================================================================================================================
// dot1q-tag (tag) — BldgMap `stick-top`, FrameBar, the 32-cell ruler (np-1-7 BitCells), TagFrame, SwitchPair
// ====================================================================================================================
// The ruler: desktop one row of 32 cells (x 120–840, 22.5 a cell, y 250–282); phones two rows of 16 (x 24–516, y 220–250
// = the TPID; y 320–350 = PCP 3 + DEI 1 + VID 12), built from two 16-cell BitCells (BitCells has no two-rows-of-16 form).
const TPID_BITS = '1000000100000000'
function rulerGeos(P) {
  if (P) return [bitGeo(false, { mode: 'row16', x: 24, y: 220, cell: 30.75, cellH: 30, octGap: 0 }), bitGeo(false, { mode: 'row16', x: 24, y: 320, cell: 30.75, cellH: 30, octGap: 0 })]
  return [bitGeo(false, { mode: 'row32', x: 120, y: 250, cell: 22.5, cellH: 32, octGap: 0 })]
}
// a field's cell span → [x0, x1, yTop, yBottom] (desktop indices 0–31; phones row 1 = 0–15, row 2 = 16–31)
function fieldSpan(P, geos, from, to) {
  if (!P) { const c0 = geos[0].cells[from], c1 = geos[0].cells[to - 1]; return [c0.x, c1.x + c1.w, c0.y, c0.y + c0.h] }
  const g = from < 16 ? geos[0] : geos[1]
  const c0 = g.cells[from % 16], c1 = g.cells[(to - 1) % 16]
  return [c0.x, c1.x + c1.w, c0.y, c0.y + c0.h]
}
function FieldBracket({ x0, x1, y, up, o = 1, p = 1, hi = 0, ring = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const tick = up ? 6 : -6
  const xe = mix(x0 + 2, x1 - 2, clamp(p))
  return (
    <g opacity={o}>
      {hi > 0.001 && <path d={`M ${x0 + 2} ${y + tick} L ${x0 + 2} ${y} L ${xe} ${y}${p >= 0.999 ? ` L ${x1 - 2} ${y + tick}` : ''}`} fill="none" stroke={WARN} strokeWidth="9" opacity={0.4 * clamp(hi)} strokeLinecap="round" />}
      <path d={`M ${x0 + 2} ${y + tick} L ${x0 + 2} ${y} L ${xe} ${y}${p >= 0.999 ? ` L ${x1 - 2} ${y + tick}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.2" />
      {ring > 0.001 && <rect x={x0 + 2} y={y - 8} width={x1 - x0 + 4} height={66} rx="12" fill="none" stroke={PRI} strokeWidth="2.4" opacity={clamp(ring)} />}
    </g>
  )
}
function Dot1qTag({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick-top')
  const nd = G.nodes
  // stages
  const map1O = fo(A, 'fields2', 0.4)
  const barStageO = fi(A, 'open1', 0.4) * fo(A, 'now7', 0.4)
  const map2O = fi(A, 'now7', 0.4, 0.4) * fo(A, 'switches9', 0.4)
  const pairO = fi(A, 'switches9', 0.4, 0.4) * fo(A, 'number10', 0.4)
  const bar3O = fi(A, 'number10', 0.4, 0.4)
  const mapO = b <= 2 ? map1O : map2O
  // ---------- b0–b1 on the map ----------
  const trunk = G.links.trunk // [NewBldg rim, BldgSW rim]
  const up = [trunk[1], trunk[0]]
  const qAt = P ? [174, 146] : [324, 144]
  // ---------- the bar ----------
  const riseK = run(A, 'fields2', 0.5, 0.35)
  const barY = mix(P ? 400 : 360, P ? 100 : 130, riseK)
  const titleY = barY - 14
  const rulerO = fi(A, 'fields2', 0.35, 0.85) * fo(A, 'now7', 0.4)
  const geos = rulerGeos(P)
  const bitsOn = A.on('hex2')
  const tpidP = A.p('hex2', 1.0, 0.3, lin)
  // cell glows
  const cellHi = i => {
    let h = 0
    if (i < 16) h += pk(A, 'sixteen2', 1.2) + pk(A, 'follows2', 1.2) + pk(A, 'sixteen6', 0.9)
    else if (i < 19) h += pk(A, 'three3', 1.2) + pk(A, 'three6', 0.9)
    else if (i === 19) h += pk(A, 'one3', 1.2) + pk(A, 'one6', 0.9)
    else h += pk(A, 'twelve4', 1.2) + pk(A, 'think4', 0.5, (i - 20) * 0.09) + pk(A, 'twelve6', 0.9)
    h += pk(A, 'thirtytwo6', 0.5, i * 0.03)
    return Math.min(1, h)
  }
  const stateFor = (from, n) => Object.fromEntries(Array.from({ length: n }, (_, k) => [k, { hi: cellHi(from + k) }]))
  // field labels
  const F = {
    tpid: [0, 16], pcp: [16, 19], dei: [19, 20], vid: [20, 32],
  }
  const span = k => fieldSpan(P, geos, F[k][0], F[k][1])
  const brO = (key, d = 0) => fi(A, key, 0.3, d)
  const brP = key => A.p(key, 0.4, 0, lin)
  const nameText = {
    tpid: A.on('tpid2') ? 'TPID · 16 bits' : '16 bits',
    pcp: A.on('pcp3') ? 'PCP · 3 bits' : '3 bits',
    dei: (A.on('dei3') ? 'DEI · 1 bit' : '1 bit') + (P && A.on('dropped3') ? ' · drop 1st' : ''),
    vid: A.on('vid4') ? 'VID · 12 bits' : '12 bits',
  }
  const ringVid = A.p('job6', 0.4)
  const caption = A.on('vid4') ? 'VID = VLAN ID' : A.on('indicator3') ? 'DEI = drop eligible indicator' : A.on('point3') ? 'PCP = priority code point' : 'TPID = tag protocol identifier'
  const captionKey = A.on('vid4') ? 'vid4' : A.on('indicator3') ? 'indicator3' : A.on('point3') ? 'point3' : 'identifier2'
  const captionO = fi(A, 'identifier2', 0.3) * fo(A, 'straight6', 0.3)
  const pcpVal = A.on('qos3') && !P ? 'CoS 0–7 (QoS)' : 'CoS 0–7'
  // label positions
  const L = P ? (() => {
    const t1 = span('tpid'), pc = span('pcp'), de = span('dei'), vi = span('vid')
    return {
      brY: { tpid: t1[3] + 10, pcp: pc[3] + 10, dei: de[2] - 6, vid: vi[3] + 10 },
      name: { tpid: [24, 278, 'start'], pcp: [24, 378, 'start'], dei: [64, 302, 'start'], vid: [(vi[0] + vi[1]) / 2, 378, 'middle'] },
      val: { tpid: [516, 278, 'end'], pcp: [24, 404, 'start'], dei: [150, 430, 'start'], vid: [(vi[0] + vi[1]) / 2, 404, 'middle'] },
    }
  })() : (() => {
    const de = span('dei')
    return {
      brY: { tpid: 292, pcp: 292, dei: 240, vid: 292 },
      name: { tpid: [300, 314, 'middle'], pcp: [560, 314, 'end'], dei: [(de[0] + de[1]) / 2, 232, 'middle'], vid: [705, 314, 'middle'] },
      val: { tpid: [300, 340, 'middle'], pcp: [560, 340, 'end'], dei: [(de[0] + de[1]) / 2, 364, 'middle'], vid: [705, 340, 'middle'] },
    }
  })()
  const nameO = { tpid: brO('sixteen2'), pcp: brO('three3'), dei: brO('one3'), vid: brO('twelve4') }
  const nameKey = { tpid: A.on('tpid2') ? 'tpid2' : 'sixteen2', pcp: A.on('pcp3') ? 'pcp3' : 'three3', dei: P && A.on('dropped3') ? 'dropped3' : A.on('dei3') ? 'dei3' : 'one3', vid: A.on('vid4') ? 'vid4' : 'twelve4' }
  const nameHi = { tpid: pk(A, 'follows2', 1.2) + pk(A, 'sixteen6', 0.9), pcp: pk(A, 'three6', 0.9), dei: pk(A, 'one6', 0.9), vid: pk(A, 'twelve6', 0.9) + pk(A, 'number6', 1.2) }
  const vals = {
    tpid: { text: '0x8100', key: 'hex2', mono: true },
    pcp: { text: pcpVal, key: A.on('qos3') && !P ? 'qos3' : 'cos3', hi: P ? pk(A, 'qos3', 1.2) : 0 },
    dei: { text: P ? 'drop 1st' : 'drop first', key: 'dropped3' },
    vid: { text: 'VLAN number', key: 'number4' },
  }
  // b4–b5 chips
  const chipX = P ? 24 : 600
  const chipY = P ? [492, 522, 552, 582] : [400, 428, 456, 484]
  const chipsO = fo(A, 'straight6', 0.3)
  const c1 = A.on('twelfth5') ? '2¹² = 4,096' : '2¹² = ?'
  const c2 = A.on('ninetyfive5') ? '0 ✕ · 4,095 ✕' : '0 ✕'
  // ---------- b7–b8 the frame's trip ----------
  const ex = nd.ExamPC
  const exStart = P ? [ex.x, 176] : [ex.x, 158]
  const onTrunk = P ? [168, 192] : [300, 186]
  const atNb = P ? [168, 160] : [300, 154]
  const trip = P ? [exStart, [236, 176], onTrunk] : [exStart, [ex.x, 136], [372, 136], [372, 196], onTrunk]
  const tripK = run(A, 'trunk7', 0.8)
  const climbK = run(A, 'reads8', 0.8)
  const fAt = climbK > 0 ? pointAlong([onTrunk, atNb], climbK) : pointAlong(trip, tripK)
  const frO = fi(A, 'sends7', 0.3) * fo(A, 'switches9', 0.3)
  const tagIn = A.p('tag7', 0.6, 0, easeInOut)
  // ---------- b9 the pair ----------
  const PG = pairGeo(P, 'p1')
  const park = P ? [310, PG.links.t23[0][1]] : [590, PG.links.t23[0][1]]
  const crossPath = (() => { const pts = pairPath(PG, ['LabPC', 'BldgSW', 'BldgSW2']); return [...pts.slice(0, -1), park] })()
  const imgAcc = PG.access.ImagingPC
  const imgEnd = [imgAcc[1][0], imgAcc[1][1] - 22]
  const deliverPath = [park, [imgAcc[0][0], park[1]], [imgAcc[0][0], imgAcc[0][1] + 8], imgEnd]
  const crossK = run(A, 'crosses9', 0.8)
  const delK = run(A, 'imagingpc9', 0.6)
  const pfAt = delK > 0 ? pointAlong(deliverPath, delK) : crossK > 0 ? pointAlong(crossPath, crossK) : pointAlong(crossPath, 0)
  const pfO = fi(A, 'crosses9', 0.3) * pairO
  return (
    <g>
      {/* the map (b0–b1, then again b7–b8) */}
      <g opacity={mapO}>
        <BldgMap P={P} t={t} reduced={A.reduced} mode="stick-top"
          nodes={{
            NewBldg: { hi: pk(A, 'router0', 1.2) },
            ExamPC: { vlanO: 1, vlanHi: P ? 0 : pk(A, 'twenty7', 1.2) },
            StaffPC: { vlanO: 1 }, LabPC: { vlanO: 1 },
          }}
          links={{ trunk: { hi: b <= 1 ? pk(A, 'cross0', 1.2) : 0 } }}
        />
        {b <= 1 && (
          <g>
            {['10', '20', '30'].map((v, i) => {
              const k = A.p('many0', 0.9, i * 0.3, lin)
              if (k <= 0.001 || k >= 0.999) return null
              const q = pointAlong(up, k)
              return <SmallPill key={v} x={q[0]} y={q[1]} anchor="middle" text={v} />
            })}
            {P
              ? <g opacity={fi(A, 'trunk0', 0.3) * fo(A, 'tag1', 0.3)}><Tag x={138} y={156} anchor="end" text="G0/0" tone="neutral" /><Tag x={138} y={226} anchor="end" text="Gi0/1" tone="neutral" /></g>
              : <g opacity={fi(A, 'trunk0', 0.3)}><Tag x={288} y={150} anchor="end" text="trunk · G0/0" tone="neutral" /><Tag x={288} y={200} anchor="end" text="trunk · Gi0/1" tone="neutral" /></g>}
            <QPill x={qAt[0]} y={qAt[1]} o={fi(A, 'know0', 0.3) * fo(A, 'tag1', 0.3)} s={1 + 0.2 * pk(A, 'answer1', 0.7)} />
            {/* the parked tag chip */}
            {P ? (
              <g opacity={fi(A, 'tag1', 0.3, 0.2)}>
                {glowR(24, 160, 114, 52, pk(A, 'trunk1', 1.2), 10)}
                <rect x={24} y={160} width={114} height={52} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
                <Txt x={81} y={182} s={19} w={800}>frame</Txt>
                <Txt x={81} y={205} s={19} w={800}>+ tag</Txt>
              </g>
            ) : (
              <g opacity={fi(A, 'tag1', 0.3, 0.2)}>
                <line x1={440} y1={110} x2={308} y2={150} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />
                <TagFrame x={440 + 52 + 3 + 40} y={96} tag={{ text: 'tag', slide: 1 }} glow={pk(A, 'trunk1', 1.2)} />
              </g>
            )}
          </g>
        )}
        {b >= 7 && (
          <g>
            <Tag x={P ? 360 : 680} y={P ? 334 : 298} anchor="middle" text="Fa0/2 · access" tone="neutral" o={fi(A, 'ethernet7', 0.3)} p={tp(A, 'ethernet7', 'Fa0/2 · access')} />
            <TagFrame x={fAt[0]} y={fAt[1]} o={frO} glow={pk(A, 'ordinary7', 1.2)} tag={{ text: 'VID 20', slide: tagIn, p: A.on('vid7') ? 1 : 0, o: 1, glow: pk(A, 'reads8', 1.4, 0.8) }} />
            {(() => {
              const at = P ? [200, 80] : [340, 70]
              const w = boldW('G0/0.20') + 24
              return (
                <g>
                  <Tag x={at[0]} y={at[1]} text="G0/0.20" tone="neutral" o={fi(A, 'subinterface8', 0.3)} p={tp(A, 'subinterface8', 'G0/0.20')} />
                  <Tag x={at[0] + w + 8} y={at[1]} text="Lab 28" tone="soft" o={fi(A, 'twentyeight8', 0.3)} />
                </g>
              )
            })()}
          </g>
        )}
      </g>
      {/* the bar + ruler (b1–b6) */}
      {barStageO > 0.001 && (
        <g opacity={barStageO}>
          <FrameBar P={P} y={barY} tagSlide={run(A, 'inserts1', 0.6)} zoomLines={rulerO}
            cells={{
              src: { hi: pk(A, 'source1', 1.4) },
              type: { hi: pk(A, 'type2', 1.6, 1.0) },
              tag: { bytes: P ? '4' : '4 bytes', bytesO: fi(A, 'fourbyte1', 0.3) * fo(A, 'fields2', 0.3) },
            }}
            nts={fi(A, 'open1', 0.3)}
          />
          {(() => {
            const x = P ? 24 : 60, sz = P ? 19 : 20
            const qx = x + textW('802.1', sz) * 1.08
            return (
              <g opacity={fi(A, 'standard1', 0.3)}>
                {glowR(qx - 3, titleY - 19, textW('Q', sz) * 1.1 + 6, 25, pk(A, 'q1', 1.2), 5)}
                <Txt x={x} y={titleY} s={sz} w={800} anchor="start">{typ('802.1Q', tp(A, 'standard1', '802.1Q'))}</Txt>
              </g>
            )
          })()}
          {/* the TPID sits where the type field normally starts: a ring on the Tag cell; the type field moves 4 bytes along */}
          {(() => {
            const FG = frameBarGeo(P, { y: barY, tag: run(A, 'inserts1', 0.6) })
            const c = FG.cells.tag, ty = FG.cells.type
            const k = fi(A, 'type2', 0.4) * fo(A, 'three3', 0.4)
            const lk = fi(A, 'type2', 0.3, 1.0) * fo(A, 'three3', 0.4)
            return (
              <g>
                <rect x={c.x - 2} y={FG.y - 5} width={c.w + 4} height={FG.h + 10} rx="8" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="6 5" opacity={k} />
                <Txt x={ty.cx} y={FG.y - 14} s={19} w={700} fill={SEC} o={lk}>type: 4 bytes along →</Txt>
              </g>
            )
          })()}
          {rulerO > 0.001 && (
            <g opacity={rulerO}>
              {P ? (
                <>
                  <BitCells geo={geos[0]} bits={bitsOn ? TPID_BITS : null} typeP={tpidP} state={stateFor(0, 16)} />
                  <BitCells geo={geos[1]} bits={bitsOn ? ' '.repeat(16) : null} state={stateFor(16, 16)} />
                </>
              ) : <BitCells geo={geos[0]} bits={bitsOn ? TPID_BITS + ' '.repeat(16) : null} typeP={A.p('hex2', 2.0, 0.3, lin)} state={stateFor(0, 32)} />}
              {['tpid', 'pcp', 'dei', 'vid'].map(k => {
                const [x0, x1] = span(k)
                const key = { tpid: 'sixteen2', pcp: 'three3', dei: 'one3', vid: 'twelve4' }[k]
                const nm = L.name[k], vl = L.val[k], v = vals[k]
                const upB = k === 'dei'
                return (
                  <g key={k}>
                    <FieldBracket x0={x0} x1={x1} y={L.brY[k]} up={!upB} o={brO(key)} p={brP(key)} hi={nameHi[k]} ring={k === 'vid' ? ringVid : 0} />
                    <Line x={nm[0]} y={nm[1]} anchor={nm[2]} text={nameText[k]} w={800} o={nameO[k]} p={P && k === 'dei' && A.on('dropped3') ? mix(11 / nameText.dei.length, 1, tp(A, 'dropped3', ' · drop 1st')) : tp(A, nameKey[k], nameText[k])} hi={nameHi[k]} />
                    <Line x={vl[0]} y={vl[1]} anchor={vl[2]} text={v.text} mono={v.mono} o={P && k === 'dei' ? 0 : fi(A, v.key === 'qos3' ? 'cos3' : v.key, 0.3)} p={v.key === 'qos3' ? 1 : tp(A, v.key, v.text)} hi={v.hi || 0} />
                  </g>
                )
              })}
              <Line x={P ? 24 : 500} y={P ? 428 : 388} anchor={P ? 'start' : 'end'} text="voice: 5" fill={SEC} o={fi(A, 'five3', 0.3)} />
              <Line x={P ? 24 : 120} y={P ? 456 : 420} text={caption} o={captionO} p={tp(A, captionKey, caption)} />
              {/* b4–b5 chips */}
              <g opacity={chipsO}>
                <SmallPill x={chipX} y={chipY[0]} text={c1} tone={A.on('twelfth5') ? 'neutral' : 'warn'} o={fi(A, 'count4', 0.3)} p={A.on('twelfth5') ? tp(A, 'twelfth5', c1) : 1} />
                <SmallPill x={chipX} y={chipY[1]} text={c2} tone="soft" o={fi(A, 'zero5', 0.3)} />
                <SmallPill x={chipX} y={chipY[2]} text="usable: 1–4,094 ✓" tone="ok" o={fi(A, 'usable5', 0.3)} hi={pk(A, 'reached5', 1.2)} />
                <SmallPill x={chipX} y={chipY[3]} text="powers of two · 1.7 ✓" o={fi(A, 'powers5', 0.3)} hi={pk(A, 'built5', 1.2)} />
              </g>
              <Line x={P ? 270 : 480} y={P ? 610 : 420} anchor="middle" text="16 + 3 + 1 + 12 = 32 bits = 4 bytes" w={800} s={P ? 19 : 22} o={fi(A, 'thirtytwo6', 0.3)} p={tp(A, 'thirtytwo6', '16 + 3 + 1 + 12 = 32 bits = 4 bytes')} />
            </g>
          )}
        </g>
      )}
      {/* top lane */}
      <TopChip P={P} text="slow part: the tag" o={fi(A, 'slow0', 0.3) * fo(A, 'answer1', 0.3)} p={tp(A, 'slow0', 'slow part: the tag')} glow={pk(A, 'field0', 1.2)} />
      {(() => {
        const text = A.on('job6') ? 'read most: the VID' : '16 · 3 · 1 · 12'
        return <TopChip P={P} text={text} o={fi(A, 'straight6', 0.3) * fo(A, 'now7', 0.3)} p={A.on('job6') ? tp(A, 'job6', text) : tp(A, 'straight6', text)} />
      })()}
      {/* the pair (b9) */}
      {pairO > 0.001 && (
        <g opacity={pairO}>
          <SwitchPair P={P} t={t} reduced={A.reduced} addrO={0} labTag={{ text: 'Lab 30 · imaging room', o: fi(A, 'thirty9', 0.3), p: tp(A, 'thirty9', 'Lab 30 · imaging room') }} />
          <TagFrame x={pfAt[0] + (delK > 0 ? 0 : 0)} y={pfAt[1]} o={pfO} check={A.p('imagingpc9', 0.35, 0.6, backOut)}
            tag={{ text: 'VID 30', slide: 1, drop: A.p('removes9', 0.4), warn: 0 }} />
          {(() => {
            const W = boldW('frame') + 24
            const at = P ? [imgEnd[0] - W / 2 - 10, imgEnd[1], 'end'] : [imgEnd[0] + W / 2 + 10, imgEnd[1], 'start']
            return <Tag x={at[0]} y={at[1]} anchor={at[2]} text="no tag" tone="soft" o={fi(A, 'never9', 0.3)} />
          })()}
        </g>
      )}
      {/* sizes (b10) */}
      {bar3O > 0.001 && (() => {
        const tagK = run(A, 'adds10', 0.6)
        const split = tagK > 0.5
        const FG = frameBarGeo(P, { y: 200, tag: tagK })
        const C = FG.cells
        const brY = FG.yb + 7, brL = FG.yb + 27
        const br = (xa, xb) => `M ${xa + 2} ${brY - 6} L ${xa + 2} ${brY} L ${xb - 2} ${brY} L ${xb - 2} ${brY - 6}`
        const total = A.on('adds10') ? 'untagged: 1,518 bytes' : '= 1,518 bytes'
        return (
          <g>
            <FrameBar P={P} y={200} o={bar3O} tagSlide={tagK}
              sizes={{
                o: 1, total: { o: fi(A, 'eighteen10', 0.3), text: total, p: A.on('adds10') ? 1 : tp(A, 'eighteen10', total) }, h14: split ? 0 : fi(A, 'fourteen10', 0.3), d1500: fi(A, 'data10', 0.3),
                f4: fi(A, 'check10', 0.3), tag4: fi(A, 'adds10', 0.3, 0.3), total2: { o: fi(A, 'twentytwo10', 0.3), p: tp(A, 'twentytwo10', 'tagged: 1,522 bytes') }, check: A.p('automatically10', 0.35, 0, backOut),
              }}
            />
            {split && (
              <g opacity={bar3O * fi(A, 'fourteen10', 0.3)}>
                <path d={br(C.dst.x, C.src.x + C.src.w)} fill="none" stroke={PRI} strokeWidth="2.2" />
                <Txt x={(C.dst.x + C.src.x + C.src.w) / 2} y={brL} s={19} w={800}>6 + 6 MACs</Txt>
                <path d={br(C.type.x, C.type.x + C.type.w)} fill="none" stroke={PRI} strokeWidth="2.2" />
                <Txt x={C.type.cx} y={brL} s={19} w={800}>2</Txt>
              </g>
            )}
          </g>
        )
      })()}
    </g>
  )
}

// ====================================================================================================================
// trunk-config — BldgMap `mini`, CmdCard, LabStrip
// ====================================================================================================================
// the attacker's laptop: a laptop outline; ghost = amber dashed (a what-if)
function LaptopGlyph({ x, y, s = 1, o = 1, ghost = 0 }) {
  if (o <= 0.001) return null
  const st = ghost > 0.5 ? { stroke: WARN, strokeDasharray: '5 4' } : { stroke: SEC }
  return (
    <g opacity={o} data-obj="laptop" transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-22" y="-17" width="44" height="28" rx="3" fill="var(--surface)" strokeWidth="2.6" {...st} />
      <path d="M -24 11 L 24 11 L 28 17 L -28 17 Z" fill="var(--surface)" strokeWidth="2.4" strokeLinejoin="round" {...st} />
    </g>
  )
}
function SparePortGlyph({ x, y, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="spare port">
      {glowR(x - 16, y - 13, 32, 26, hi, 6)}
      <rect x={x - 16} y={y - 13} width="32" height="26" rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M -7 -5 L 7 -5 L 7 3 L 3 3 L 3 6 L -3 6 L -3 3 L -7 3 Z" transform={`translate(${x} ${y})`} fill="none" stroke={SEC} strokeWidth="1.6" />
    </g>
  )
}
function TrunkConfig({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'mini')
  const nd = G.nodes
  const card = P ? { x: 24, y: 340, w: 492, h: 200 } : { x: 40, y: 312, w: 880, h: 120 }
  const base = i => card.y + (P ? 32 + i * 30 : 26 + i * 26)
  const up1 = [G.links.trunk[1], G.links.trunk[0]]
  const up2 = [G.links.trunk2[1], G.links.trunk2[0]]
  // ---------- b0 ----------
  const c0O = fi(A, 'configuring0', 0.3) * fo(A, 'lists1', 0.25)
  const noteO = fi(A, 'coresw0', 0.3) * fo(A, 'two1', 0.3)
  // the note: "Some switches, like CoreSW, also speak an old Cisco tag format" / "first, pick the standard:" + the command
  const noteBox = P ? [24, 404, 516, 548] : [52, 352, 908, 426]
  const nA1 = P ? 'Some switches, like CoreSW,' : 'Some switches, like CoreSW,'
  const nA2 = P ? 'also speak an old Cisco tag format' : ' also speak an old Cisco tag format'
  const nB = 'first, pick the standard:'
  const encLines = P ? ['switchport trunk', 'encapsulation dot1q'] : ['switchport trunk encapsulation dot1q']
  const noteY = P ? [430, 456, 482, 508, 534] : [376, 376, 410, 410, 410]
  const nA2x = P ? noteBox[0] + 14 : noteBox[0] + 14 + textW(nA1, 19) * 1.0
  const encX = P ? noteBox[0] + 14 : noteBox[0] + 14 + textW(nB + ' ', 19) * 1.03
  const encY = P ? [noteY[3], noteY[4]] : [noteY[2]]
  const dot1qX = encX + monoW(encLines[encLines.length - 1]) + (P ? 12 : 22)
  // streaming chips (b0) and the b2 callback broadcasts
  const stream = (pts, key, d) => {
    const k = A.p(key, 1.0, d, lin)
    if (k <= 0.001 || k >= 0.999) return null
    const q = pointAlong(pts, k * 0.55)
    return <SmallPill key={`${key}${d}`} x={q[0]} y={q[1]} anchor="middle" text="1 … 1005" o={1 - clamp((k - 0.75) * 4)} />
  }
  const bc1K = A.has('climbed2') && A.on('climbed2') ? Math.max(0.02, run(A, 'climbed2', 0.9)) : A.on('exampcs2') ? 0.02 : run(A, 'exampcs2', 0.8), bc2K = run(A, 'bc2', 0.8)
  const bcO = fi(A, 'exampcs2', 0.2) * fo(A, 'trap4', 0.3)
  const stopAt = A.p('alone3', 0.5, 0, easeInOut)
  // phone: the chips wait and travel in the band under BldgSW's label and the Gi0/2 pill, never over the switch or the pills
  const park1 = P ? [392, 250] : [790, 150], park2 = P ? [446, 286] : [800, 192]
  const stop = P ? [352, 252] : [574, 182]
  const bc1Run = pointAlong(P ? [[300, 252], park1] : [up2[0], up2[1], park1], bc1K)
  const bc1At = [mix(bc1Run[0], stop[0], stopAt), mix(bc1Run[1], stop[1], stopAt)]
  const bc2At = pointAlong(P ? [[330, 288], park2] : [up2[0], up2[1], park2], bc2K)
  const bc2O = fi(A, 'bc2', 0.2) * fo(A, 'alone3', 0.3)
  // ---------- b1 card ----------
  const c1O = fi(A, 'lists1', 0.25, 0.25) * fo(A, 'list3', 0.3)
  const realTxt = '(1-4094 on a real switch)'
  // ---------- b3 card ----------
  const c3O = fi(A, 'allowed3', 0.25) * fo(A, 'trap4', 0.3)
  const swAllowed = P ? 'sw trunk allowed vlan' : 'switchport trunk allowed vlan'
  const g1 = A.on('management3') ? `${swAllowed} 10,20,30,99` : `${swAllowed} 10,20,30`
  const g1Typed = A.on('one3') ? (A.on('management3') ? mix(g1.length > 3 ? (g1.length - 3) / g1.length : 0, 1, tp(A, 'management3', ',99')) : tp(A, 'one3', g1)) : tp(A, 'allowed3', swAllowed) * (swAllowed.length / g1.length)
  // ---------- b4 what-if ----------
  const wiO = fi(A, 'trap4', 0.3, 0.2) * fo(A, 'vendors5', 0.3)
  const gone = A.on('gone4')
  // ---------- b5 vendor card ----------
  const vO = fi(A, 'vendors5', 0.3, 0.2) * fo(A, 'becomes6', 0.3)
  // ---------- b6 DTP ----------
  const spare = P ? [330, 214] : [560, 222]
  const lap = P ? [466, 276] : [760, 244]
  const lapLink = [[spare[0] + 16, spare[1] + 4], [lap[0] - 30, lap[1] + 4]]
  const dtpO = fi(A, 'becomes6', 0.3) * fo(A, 'item7', 0.3)
  const lapO = fi(A, 'laptop6', 0.3) * fo(A, 'off6', 0.4)
  const thick = A.p('talk6', 0.4)
  const c6O = fi(A, 'yourself6', 0.3) * fo(A, 'details7', 0.25)
  const offK = A.on('off6')
  // ---------- b7 ----------
  const c7O = fi(A, 'details7', 0.25, 0.25)
  const item = A.on('step7') ? (P ? 'Item 3 · how Lab 29 ends' : 'Audit item 3: desk ports · how Lab 29 ends') : (P ? 'Item 3: desk ports' : 'Audit item 3: desk ports')
  const itemP = A.on('step7') ? (P ? tp(A, 'step7', item) : mix(24 / item.length, 1, tp(A, 'step7', ' · how Lab 29 ends'))) : tp(A, 'item7', item)
  return (
    <g>
      <BldgMap P={P} t={t} reduced={A.reduced} mode="mini"
        nodes={{ BldgR2: { hi: pk(A, 'bldgr21', 1.2) } , NewBldg: { hi: pk(A, 'newbldg1', 1.2) }, BldgSW: { hi: 0 } }}
        links={{
          trunk: { hi: pk(A, 'both0', 1.2) + pk(A, 'two1', 1, 0) },
          trunk2: { hi: pk(A, 'both0', 1.2) + pk(A, 'two1', 1, 0.3) + pk(A, 'matter2', 1.2) + fi(A, 'extra2', 0.3) * fo(A, 'list3', 0.3) },
          staff: { hi: pk(A, 'ports7', 1.4) },
        }}
      />
      {/* trunk tags */}
      {(() => {
        const a = P ? [185, 175] : [424, 128]
        const c = P ? [352, 202] : [536, 128]
        return (
          <g>
            <Tag x={a[0]} y={a[1]} anchor="middle" text="Gi0/1" tone="neutral" o={fi(A, 'newbldg1', 0.3) * (P ? fo(A, 'becomes6', 0.3) : 1)} />
            <Tag x={c[0]} y={c[1]} anchor="middle" text="Gi0/2" tone="neutral" o={fi(A, 'bldgr21', 0.3) * (P ? fo(A, 'becomes6', 0.3) : 1)} hi={pk(A, 'matter2', 1.2)} />
          </g>
        )
      })()}
      {P
        ? <g opacity={fi(A, 'standby1', 0.3)}>
          {glowR(380, 140, 120, 48, pk(A, 'ten2', 1.4) + pk(A, 'aside2', 1.2), 8)}
          <Lt x={440} y={157} s={19} w={700}>standby</Lt>
          <Lt x={440} y={181} s={19} w={700}>VLAN 10 only</Lt>
        </g>
        : <Tag x={700} y={100} text="standby · VLAN 10" tone="neutral" o={fi(A, 'standby1', 0.3)} p={tp(A, 'standby1', 'standby · VLAN 10')} hi={pk(A, 'ten2', 1.4) + pk(A, 'aside2', 1.2)} />}
      {stream(up1, 'every0', 0)}
      {stream(up2, 'every0', 0.15)}
      {/* b2 callback broadcasts */}
      {bc1K > 0.001 && <SplitChip x={bc1At[0]} y={bc1At[1]} parts={[{ text: A.on('alone3') ? '20, 30' : '20 · broadcast' }]} o={bcO} cross={Math.max(fi(A, 'nothing2', 0.3) * fo(A, 'alone3', 0.2), fi(A, 'alone3', 0.3, 0.5))} crossTone="neutral" />}
      {bc2K > 0.001 && <SplitChip x={bc2At[0]} y={bc2At[1]} parts={[{ text: '30' }]} o={bc2O * bcO} cross={fi(A, 'nothing2', 0.3)} crossTone="neutral" />}
      {(() => { const q = P ? [300, 306] : [556, 196]; return <Tag x={q[0]} y={q[1]} text="extra path" tone="warn" o={fi(A, 'attacker2', 0.3) * fo(A, 'list3', 0.3)} /> })()}
      {/* b6: spare port, laptop */}
      {dtpO > 0.001 && (
        <g opacity={dtpO}>
          <SparePortGlyph x={spare[0]} y={spare[1]} hi={pk(A, 'becomes6', 1.4) + (1 - clamp(lapO * 3)) * 0} />
          <g opacity={lapO}>
            <line x1={lapLink[0][0]} y1={lapLink[0][1]} x2={lapLink[1][0]} y2={lapLink[1][1]} stroke={thick > 0.5 ? WARN : SEC} strokeWidth={mix(2.4, 6, thick)} strokeDasharray={thick > 0.5 ? undefined : '6 5'} strokeLinecap="round" />
            <LaptopGlyph x={lap[0]} y={lap[1]} ghost={1} />
            <Tag x={P ? 516 : lap[0]} y={lap[1] + (P ? 40 : 46)} anchor={P ? 'end' : 'middle'} text="switch spoofing" tone="warn" o={fi(A, 'spoofing6', 0.3)} />
            {['10', '20', '30', '99'].map((v, i) => {
              const st = A.since('every6')
              if (!Number.isFinite(st) || st < 0 || offK) return null
              const per = 1.1, d = i * (P ? 0.27 : 0.22)
              const ph = st - d
              if (ph < 0) return null
              const k = (ph % per) / 0.4
              if (k >= 1) return null
              const q = pointAlong(lapLink, k)
              return <SmallPill key={v} x={q[0]} y={q[1] - 20} anchor="middle" text={v} o={1 - clamp((k - 0.8) * 5)} />
            })}
          </g>
          <Tag x={P ? 196 : 560} y={P ? 312 : 282} text={A.on('dtp6') ? '⇄ DTP' : '⇄ negotiate?'} tone="neutral" o={fi(A, 'negotiate6', 0.3)} />
        </g>
      )}
      {/* b0 card */}
      <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={P ? 52 : card.h} o={c0O}
        lines={[{ text: 'switchport mode trunk', typed: tp(A, 'port0', 'switchport mode trunk'), o: fi(A, 'port0', 0.1), y: base(0) }]}
      />
      {c0O > 0.001 && noteO > 0.001 && (
        <g opacity={c0O * noteO} data-obj="note">
          {glowR(noteBox[0], noteBox[1], noteBox[2] - noteBox[0], noteBox[3] - noteBox[1], pk(A, 'line0b', 1.4), 8)}
          <rect x={noteBox[0]} y={noteBox[1]} width={noteBox[2] - noteBox[0]} height={noteBox[3] - noteBox[1]} rx="8" fill={P ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" />
          {glowR(nA2x + (P ? 0 : 8), noteY[1] - 19, textW(nA2.trim(), 19) * 1.03, 26, pk(A, 'format0', 1.4), 6)}
          {P ? (
            <>
              <Txt x={noteBox[0] + 14} y={noteY[0]} s={19} w={700} anchor="start">{typ(nA1, tp(A, 'coresw0', nA1))}</Txt>
              <Txt x={nA2x} y={noteY[1]} s={19} w={700} anchor="start" o={fi(A, 'isl0', 0.1)}>{typ(nA2, tp(A, 'isl0', nA2))}</Txt>
              <Txt x={noteBox[0] + 14} y={noteY[2]} s={19} w={700} anchor="start" o={fi(A, 'standard0', 0.1)}>{typ(nB, tp(A, 'standard0', nB))}</Txt>
            </>
          ) : (
            <>
              <text x={noteBox[0] + 14} y={noteY[0]} fontSize="19" fontWeight="700" fill={PRI} xmlSpace="preserve">
                <tspan>{typ(nA1, tp(A, 'coresw0', nA1))}</tspan>
                <tspan opacity={fi(A, 'isl0', 0.1)}>{typ(nA2, tp(A, 'isl0', nA2))}</tspan>
              </text>
              <text x={noteBox[0] + 14} y={noteY[2]} fontSize="19" fontWeight="700" fill={PRI} xmlSpace="preserve">
                <tspan opacity={fi(A, 'standard0', 0.1)}>{typ(nB + ' ', tp(A, 'standard0', nB))}</tspan>
                <tspan fontFamily={MONO} opacity={fi(A, 'screen0', 0.1)}>{typ(encLines[0], tp(A, 'screen0', encLines[0]))}</tspan>
              </text>
            </>
          )}
          {P && encLines.map((l, i) => (
            <text key={i} x={encX} y={encY[i]} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} opacity={fi(A, 'screen0', 0.1, i * 0.6)} xmlSpace="preserve">{typ(l, tp(A, 'screen0', l, i * 0.6))}</text>
          ))}
          {glowR(dot1qX - 12 - monoW('dot1q') - 3, encY[encY.length - 1] - 19, monoW('dot1q') + 6, 26, pk(A, 'screen0', 1.4, 1.8), 5)}
          <Tag x={dot1qX} y={encY[encY.length - 1] - 7} text="= 802.1Q" tone="neutral" o={fi(A, 'screen0', 0.3, 1.8)} />
        </g>
      )}
      {/* b1 card */}
      <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} o={c1O} prompt="BldgSW# show interfaces trunk"
        lines={[
          { text: 'Gi0/1  allowed 1-1005', typed: tp(A, 'lists1', 'Gi0/1  allowed 1-1005', 0.4), y: base(1), marks: [{ sub: '1-1005', kind: 'hl', o: pk(A, 'five1', 1.4) }] },
          { text: P ? 'Gi0/2  allowed 1-1005' : `Gi0/2  allowed 1-1005${A.on('real1') ? `   ${realTxt}` : ''}`, typed: A.on('real1') && !P ? mix(21 / 49, 1, tp(A, 'real1', `   ${realTxt}`)) : tp(A, 'lists1', 'Gi0/2  allowed 1-1005', 0.8), y: base(2), marks: [{ sub: '1-1005', kind: 'hl', o: pk(A, 'five1', 1.4, 0.2) }] },
          ...(P ? [{ text: realTxt, typed: tp(A, 'real1', realTxt), o: fi(A, 'real1', 0.1), y: base(3), fill: SEC }] : []),
        ]}
      />
      {/* b3 card */}
      <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} o={c3O}
        lines={[
          { text: 'interface Gi0/1', typed: tp(A, 'one3', 'interface Gi0/1'), o: fi(A, 'one3', 0.1), y: base(0) },
          { text: g1, typed: g1Typed, y: base(1), marks: [{ sub: '99', kind: 'hl', o: A.on('management3') ? pk(A, 'management3', 1.6, 0.3) : 0 }] },
          { text: 'interface Gi0/2', typed: tp(A, 'alone3', 'interface Gi0/2'), o: fi(A, 'alone3', 0.1), y: base(2) },
          { text: `${swAllowed} 10`, typed: tp(A, 'alone3', `${swAllowed} 10`, 0.5), o: fi(A, 'alone3', 0.1, 0.5), y: base(3) },
        ]}
      />
      <LabStrip P={P} y={P ? 576 : 452} lab="29" text="trim both trunks" o={fi(A, 'four3', 0.3) * fo(A, 'trap4', 0.3)} p={tp(A, 'four3', 'Lab 29 · trim both trunks')} />
      {/* b4 what-if */}
      {wiO > 0.001 && (
        <g opacity={wiO}>
          {glowR(card.x, card.y, card.w, card.h, pk(A, 'replaces4', 1.2), 10)}
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="10" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" strokeDasharray="9 7" />
          <Tag x={card.x + card.w - 14} y={card.y} anchor="end" text="what if" tone="warn" />
          <Txt x={card.x + 16} y={base(0) + 4} s={19} w={700} mono anchor="start" fill={SEC} o={pk(A, 'wanted4', 1.2)}>{`${swAllowed} 10,20,30,99`}</Txt>
          <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} frameO={0}
            lines={[
              { text: gone ? 'trunk allowed: 70' : 'trunk allowed: 10,20', typed: gone ? mix(15 / 17, 1, A.p('gone4', 0.3, 0.5)) : tp(A, 'picture4', 'trunk allowed: 10,20'), o: fi(A, 'picture4', 0.1), y: base(0) + 4, fill: gone ? WARN : PRI },
              { text: `${swAllowed} 70`, typed: tp(A, 'seventy4', `${swAllowed} 70`), o: fi(A, 'seventy4', 0.1), y: base(1) + 4 },
              { text: `${swAllowed} add 70`, typed: A.p('keyword4', 2.0, 0.4, lin), o: fi(A, 'keyword4', 0.1, 0.4), y: base(2) + 4, marks: [{ sub: 'add', kind: 'hl', o: pk(A, 'keyword4', 1.4, 2.4) }] },
            ]}
          />
          <Txt x={card.x + 16 + monoW(`${swAllowed} add 70`) + 14} y={base(2) + 4} s={19} w={800} anchor="start" o={fi(A, 'keyword4', 0.25, 2.4)}>{P ? '✓' : '→ 10,20,70 ✓'}</Txt>
          {(() => {
            // the same trap on a small trunk: 10 and 20 ride it, 70 lands, 10 and 20 drop off, then come back with add
            const ty = P ? 498 : 372, tx0 = P ? 60 : 650, tx1 = P ? 480 : 900
            const pos = P ? { 10: 150, 20: 212, 70: 290 } : { 10: 712, 20: 770, 70: 836 }
            const dropK = A.p('gone4', 0.6, 0, easeInOut)
            const back = A.p('keyword4', 0.4, 2.4)
            const trunkO = fi(A, 'picture4', 0.3)
            return (
              <g opacity={trunkO} data-obj="trap trunk">
                <line x1={tx0} y1={ty} x2={tx1} y2={ty} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
                <Txt x={tx0} y={ty + 26} s={19} w={700} anchor="start" fill={SEC}>trunk</Txt>
                {['10', '20'].map(v => {
                  const o = back > 0.001 ? back : 1 - dropK
                  const dy = back > 0.001 ? 0 : 34 * dropK
                  return <SmallPill key={v} x={pos[v]} y={ty - 16 + dy} anchor="middle" text={v} tone={dropK > 0.3 && back < 0.5 ? 'warn' : 'neutral'} o={o} />
                })}
                <SmallPill x={pos[70]} y={ty - 16 - 26 * (1 - A.p('seventy4', 0.4, 0, backOut))} anchor="middle" text="70" o={fi(A, 'seventy4', 0.2)} />
              </g>
            )
          })()}
          {(() => {
            const x0 = card.x + 16 + monoW('trunk allowed: ')
            const k = A.p('gone4', 0.4)
            if (k <= 0.001 || (gone && A.p('gone4', 0.3, 0.5) > 0.001)) return null
            return <line x1={x0} y1={base(0) + 4 - 6} x2={x0 + monoW('10,20') * k} y2={base(0) + 4 - 6} stroke={WARN} strokeWidth="3" strokeLinecap="round" />
          })()}
        </g>
      )}
      {/* b5 vendor card */}
      {vO > 0.001 && (
        <g opacity={vO} data-obj="vendor card">
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {P ? (
            <g>
              <Txt x={card.x + 16} y={card.y + 30} s={19} w={800} anchor="start" fill={SEC}>Cisco → other vendors</Txt>
              <Line x={card.x + 16} y={card.y + 66} text="access port, VLAN 10" o={fi(A, 'access5', 0.2)} p={tp(A, 'access5', 'access port, VLAN 10')} halo={false} />
              <Line x={card.x + 36} y={card.y + 92} text="= untagged member of 10" w={800} o={fi(A, 'untagged5', 0.2)} p={tp(A, 'untagged5', '= untagged member of 10')} halo={false} />
              <Line x={card.x + 16} y={card.y + 132} text="trunk: 10, 20, 30" o={fi(A, 'trunk5', 0.2)} p={tp(A, 'trunk5', 'trunk: 10, 20, 30')} halo={false} />
              <Line x={card.x + 36} y={card.y + 158} text="= tagged member of all three" w={800} o={fi(A, 'tagged5', 0.2)} halo={false} />
            </g>
          ) : (
            <g>
              <Txt x={60} y={card.y + 30} s={19} w={800} anchor="start" fill={SEC}>Cisco</Txt>
              <Txt x={500} y={card.y + 30} s={19} w={800} anchor="start" fill={SEC}>other vendors</Txt>
              <line x1={52} y1={card.y + 40} x2={908} y2={card.y + 40} stroke={SEC} strokeWidth="1.4" />
              <Line x={60} y={card.y + 68} text="access port, VLAN 10" o={fi(A, 'access5', 0.2)} p={tp(A, 'access5', 'access port, VLAN 10')} halo={false} />
              <Line x={500} y={card.y + 68} text="untagged member of 10" w={800} o={fi(A, 'untagged5', 0.2)} p={tp(A, 'untagged5', 'untagged member of 10')} halo={false} />
              <Line x={60} y={card.y + 102} text="trunk: 10, 20, 30" o={fi(A, 'trunk5', 0.2)} p={tp(A, 'trunk5', 'trunk: 10, 20, 30')} halo={false} />
              <Line x={500} y={card.y + 102} text="tagged member of all three" w={800} o={fi(A, 'tagged5', 0.2)} halo={false} />
            </g>
          )}
        </g>
      )}
      {/* b6 card */}
      <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} o={c6O}
        lines={[
          { text: P ? 'switchport mode access' : `switchport mode access${offK ? '   → negotiation off' : ''}`, typed: offK && !P ? mix(22 / 41, 1, tp(A, 'off6', '   → negotiation off')) : tp(A, 'yourself6', 'switchport mode access'), y: base(0) },
          ...(P ? [{ text: '→ negotiation off', typed: tp(A, 'off6', '→ negotiation off'), o: fi(A, 'off6', 0.1), y: base(1), fill: SEC }] : []),
          { text: 'trunks: switchport nonegotiate', typed: 1, o: fi(A, 'nonegotiate6', 0.2), y: base(P ? 2 : 1) },
        ]}
      />
      {/* b7 card */}
      <CmdCard P={P} x={card.x} y={card.y} w={card.w} h={card.h} o={c7O} prompt="show interfaces Fa0/1 switchport"
        lines={[
          { text: 'Administrative Mode: static access', typed: tp(A, 'details7', 'Administrative Mode: static access', 0.4), y: base(1), glow: pk(A, 'access7', 1.4) },
          { text: 'Negotiation of Trunking: Off', typed: tp(A, 'details7', 'Negotiation of Trunking: Off', 0.9), y: base(2), glow: pk(A, 'trunking7', 1.4) },
        ]}
      />
      {/* top lane */}
      <TopChip P={P} text={P ? 'Item 2: trunks carry all' : 'Audit item 2: trunks carry every VLAN'} o={fi(A, 'list0', 0.3) * fo(A, 'done3', 0.3)} p={tp(A, 'list0', P ? 'Item 2: trunks carry all' : 'Audit item 2: trunks carry every VLAN')} />
      <TopChip P={P} text="✓ 2 of 5 · trunks trimmed" o={fi(A, 'done3', 0.25) * fo(A, 'replaces4', 0.3)} glow={pk(A, 'done3', 1.2)} />
      <TopChip P={P} text={item} o={fi(A, 'item7', 0.3) * fo(A, 'done7', 0.3)} p={itemP} />
      <TopChip P={P} text="✓ 3 of 5 · desk ports checked" o={fi(A, 'done7', 0.25)} glow={pk(A, 'done7', 1.2)} />
    </g>
  )
}

// ====================================================================================================================
// VtpBoard — vlan-db b11: three switches, each with its VLAN list. «copying» copies BldgSW's list along dashed arrows;
// «transparent» BldgSW2 refuses (neutral ✕, keeps its list); «overwrite» a new switch with an empty list wipes the
// others; «own» with no VTP each switch keeps its own list; «every» VLAN 30 must exist on each switch it crosses.
// ====================================================================================================================
function VtpBoard({ A, P, t }) {
  const o = fi(A, 'vtp11', 0.4, 0.3)
  if (o <= 0.001) return null
  const ids = ['BldgSW', 'BldgSW2', 'CoreSW']
  const xs = P ? [90, 270, 450] : [170, 480, 790]
  const sy = P ? 220 : 170, ss = P ? 0.6 : 0.9
  const hw = 54 * ss
  const nameY = P ? 252 : 208
  const lw = P ? 62 : 70, ly0 = P ? 264 : 224, rowY = P ? [288, 312, 336] : [252, 280, 308], ly1 = P ? 350 : 324
  const VL = ['10', '20', '30']
  // the copy along the arrows
  const copy1 = A.p('copying11', 0.7, 0.4, easeInOut), copy2 = A.p('copying11', 0.7, 1.2, easeInOut)
  const fill2 = A.p('copying11', 0.3, 1.1), fill3 = A.p('copying11', 0.3, 1.9)
  const arrowO = fi(A, 'copying11', 0.3) * fo(A, 'overwrite11', 0.4)
  const transp = A.on('transparent11')
  const xTr = fi(A, 'transparent11', 0.3) * fo(A, 'overwrite11', 0.4)
  const retry = A.p('lists11', 0.6, 0, easeInOut)
  const retryO = 1 - A.p('lists11', 0.3, 0.45)
  // overwrite: the empty list reaches all three switches and every list cross-fades to empty
  const wrongO = fi(A, 'overwrite11', 0.4) * fo(A, 'own11', 0.4)
  const wipeK = A.p('overwrite11', 0.7, 1.0)
  const ownK = A.p('own11', 0.5, 0.3)
  const own = A.on('own11')
  // every: VLAN 30 along the path
  const evK = A.p('every11', 1.6, 0, easeInOut)
  const add30 = A.p('every11', 0.35, 1.6, backOut)
  // rows per switch: [10, 20, 30] opacity (BldgSW2 keeps only VLAN 30 on «own», drawn in the top row)
  const rows = {
    BldgSW: VL.map(() => (own ? ownK : 1 - wipeK)),
    BldgSW2: VL.map((v, i) => (own ? (i === 2 ? ownK : 0) : fill2 * (1 - wipeK))),
    CoreSW: VL.map((v, i) => (own ? (i === 2 ? clamp(add30) : ownK) : fill3 * (1 - wipeK))),
  }
  const rowAt = (id, k) => (id === 'BldgSW2' && own ? rowY[0] : rowY[k])
  const okAt = { BldgSW: pk(A, 'every11', 0.8, 0.2), BldgSW2: pk(A, 'every11', 0.8, 0.8), CoreSW: pk(A, 'every11', 0.8, 1.6) }
  const emptyInit = id => (id === 'BldgSW' ? 0 : 1 - (id === 'BldgSW2' ? fill2 : fill3)) * (A.on('overwrite11') ? 0 : 1)
  const emptyWarn = A.p('overwrite11', 0.4, 1.7) * fo(A, 'own11', 0.3)
  // pill lane above the arrows
  const pill = A.on('every11') ? 'VLAN 30 on every switch it crosses'
    : A.on('own11') ? 'no VTP domain: each keeps its own list'
      : A.on('overwrite11') ? (P ? 'wrong switch → overwrites all lists' : 'one wrong switch → overwrites everyone\'s list')
        : A.on('off11') ? 'transparent: won\'t take others\' lists · or off'
          : A.on('lists11') ? 'transparent: won\'t take others\' lists'
            : A.on('transparent11') ? 'many set it to transparent'
              : A.on('set11') ? 'copies the VLAN list · once it\'s set up'
                : 'copies the VLAN list'
  const pillKey = A.on('every11') ? 'every11' : A.on('own11') ? 'own11' : A.on('overwrite11') ? 'overwrite11' : A.on('off11') ? 'off11' : A.on('lists11') ? 'lists11' : A.on('transparent11') ? 'transparent11' : A.on('set11') ? 'set11' : 'copying11'
  const pillY = P ? 104 : 104
  const arr = i => [[xs[i] + hw + 8, sy], [xs[i + 1] - hw - 8, sy]]
  const wrong = P ? [270, 478] : [480, 430]
  const listTop = i => [xs[i], ly1 + 2]
  return (
    <g opacity={o} data-obj="vtp board">
      <Tag x={P ? 270 : 480} y={pillY} anchor="middle" text={pill} tone={A.on('overwrite11') && !A.on('own11') ? 'warn' : 'neutral'} o={fi(A, 'copying11', 0.3)} p={A.p(pillKey, pill.length / 44, 0, lin)} />
      {ids.map((id, i) => {
        const x = xs[i]
        return (
          <g key={id}>
            <Dev type="switch" x={x} y={sy} s={ss} t={t} reduced={A.reduced} hi={okAt[id]} />
            <Lt x={x} y={nameY} s={19} w={700}>{id}</Lt>
            <rect x={x - lw} y={ly0} width={2 * lw} height={ly1 - ly0} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
            {VL.map((v, k) => (
              <g key={v} opacity={rows[id][k]}>
                {glowR(x - lw + 8, rowAt(id, k) - 18, 2 * lw - 16, 24, v === '30' ? okAt[id] : 0, 6)}
                <Txt x={x} y={rowAt(id, k)} s={19} w={700}>{`VLAN ${v}`}</Txt>
              </g>
            ))}
            <Txt x={x} y={rowY[1]} s={19} w={600} fill={SEC} o={emptyInit(id)}>(empty)</Txt>
            <Txt x={x} y={rowY[1]} s={19} w={600} fill={WARN} o={emptyWarn}>(empty)</Txt>
          </g>
        )
      })}
      {/* the copy */}
      <g opacity={arrowO}>
        {[0, 1].map(i => <Arw key={i} a={arr(i)[0]} b={arr(i)[1]} p={A.p('copying11', 0.5)} dash />)}
        {copy1 > 0.001 && copy1 < 0.999 && (() => { const q = pointAlong(arr(0), copy1); return <SmallPill x={q[0]} y={q[1] - (P ? 30 : 20)} anchor="middle" text="10 20 30" /> })()}
        {copy2 > 0.001 && copy2 < 0.999 && (() => { const q = pointAlong(arr(1), copy2); return <SmallPill x={q[0]} y={q[1] - (P ? 30 : 20)} anchor="middle" text="10 20 30" /> })()}
        {/* transparent: a new copy stops at BldgSW2 */}
        {transp && retry > 0.001 && (() => { const q = pointAlong([arr(0)[0], [arr(0)[1][0] - 40, sy]], retry); return <SmallPill x={q[0]} y={q[1] - (P ? 30 : 20)} anchor="middle" text="10 20 30" o={retryO} /> })()}
        <XBadge x={arr(0)[1][0] - 12} y={sy} s={0.65} tone="neutral" o={xTr} />
      </g>
      <Tag x={xs[1]} y={ly1 + 22} anchor="middle" text="transparent" tone="soft" o={xTr} />
      {/* overwrite: a wrong switch with an empty list pushes it everywhere */}
      {wrongO > 0.001 && (
        <g opacity={wrongO}>
          <Hull rect={[wrong[0] - hw - 14, wrong[1] - 30, wrong[0] + hw + 14, wrong[1] + 30]} o={1} c={WARN} r={12} w={2.2} dash="7 6" />
          <Dev type="switch" x={wrong[0]} y={wrong[1]} s={ss} t={t} reduced={A.reduced} />
          <Lt x={wrong[0] + hw + 22} y={wrong[1] - 4} s={19} w={700} anchor="start">new switch</Lt>
          <Lt x={wrong[0] + hw + 22} y={wrong[1] + 20} s={19} w={600} anchor="start" fill={WARN}>(empty list)</Lt>
          {[0, 2].map(i => <Arw key={i} a={[wrong[0] + (i ? hw : -hw), wrong[1] - 18]} b={[listTop(i)[0] + (i ? -lw / 2 : lw / 2), listTop(i)[1] + 6]} p={A.p('overwrite11', 0.6, 0.4)} c={WARN} dash />)}
          <Arw a={[wrong[0], wrong[1] - 26]} b={[xs[1], listTop(1)[1] + 6]} p={A.p('overwrite11', 0.6, 0.4)} c={WARN} dash />
        </g>
      )}
      {/* every: VLAN 30 crossing the three switches */}
      {evK > 0.001 && evK < 0.999 && (() => {
        const q = pointAlong([[xs[0], sy - 34], [xs[2], sy - 34]], evK)
        return <SmallPill x={q[0]} y={q[1]} anchor="middle" text="VLAN 30" />
      })()}
      <Burst x={xs[2]} y={rowY[2] - 6} s={A.since('every11') - 1.6} r={20} reduced={A.reduced} />
    </g>
  )
}

registerAnims({
  'desk-open': DeskOpen,
  'switch-job': SwitchJob,
  'vlan-split': VlanSplit,
  'vlan-db': VlanDb,
  'dot1q-tag': Dot1qTag,
  'trunk-config': TrunkConfig,
})
