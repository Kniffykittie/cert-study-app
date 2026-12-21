'use client'
// Chapter 2.2 Part 2 scenes, file d: imaging, rstp, edge, lacp, hashing.
// Source of truth: docs/video-plans/network-plus-2-2b.md (APPROVED v2.2), the scenes' tables and Phone lines, plus Part 1's shared sections
// (docs/video-plans/network-plus-2-2.md: Conventions, "Shared drawings — np-2-2.js", "Scenes → files"). Cue keys come from
// ch-2-2b-lesson.js. Shared drawings: np-2-2.js (CoreMap, SwitchPair). Reused: np-2-1a CmdCard / TagPill, np-2-1d Tag,
// np-1-5 DockChip, np-1-6 Dev / Lt / Hull / path helpers, np-1-2 Pkt, KIT.
// Drawings that live here: StpClock (+ stpGeo), LogLine, ModeGrid, HashBox, SpeedMeters, RuleList, MethodTable (lacp's three
// ways; a local table, so its two-line cells and phone cards follow the plan's coordinates), MiniTree (rstp b5). From
// np-2-2c.js: StepsRail (imaging) and WallLoop + wallGeo (edge b6).
// Scene components (registered at the bottom): stp-imaging, stp-clock, stp-edge, lag-bundle, lag-hash.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { CoreMap, coreGeo, SwitchPair, pairGeo } from '@/components/guide/lessonAnims/np-2-2'
import { Dev, Lt, Hull, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CmdCard } from '@/components/guide/lessonAnims/np-2-1a'
import { Tag } from '@/components/guide/lessonAnims/np-2-1d'
import { CostCircle } from '@/components/guide/lessonAnims/np-2-1'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { StepsRail, WallLoop, wallGeo } from '@/components/guide/lessonAnims/np-2-2c'

const { Txt, Check, XBadge, Chip, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const bumpK = (s, dur) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// a soft glow pulse on a cue (≥ 0.4 s; the drawings turn it into a fill + a small halo pop)
const pulseOf = (A, key, dur = 1.0, delay = 0) => (A.has(key) ? bumpK(A.since(key) - delay, dur) : 0)
// typing progress for a text on a cue (≈ 0.05 s a character, ≤ 1.2 s); `whole` = the beat's last word: appears whole
const typeP = (A, key, text, delay = 0, max = 1.2, whole) => (whole ? (A.on(key, delay) ? 1 : 0) : A.p(key, Math.min(max, Math.max(0.3, String(text).length * 0.05)), delay, x => x))
// a retyped text: before the cue the old text whole, after it the new one typing in
const retype = (A, key, oldText, newText, delay = 0, whole) => (A.on(key, delay) ? { text: newText, p: typeP(A, key, newText, delay, 1.2, whole) } : { text: oldText, p: 1 })
// a soft glow rectangle
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// a label with a halo, typing and an amber glow; anchor start | middle | end
function Label({ x, y, text, o = 1, p = 1, hi = 0, anchor = 'start', s = 19, w = 700, mono, fill = PRI, ring = 0 }) {
  if (o <= 0.001 || text == null || text === '') return null
  const W = mono ? monoW(text, s) : boldW(text, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glowR(x0 - 4, y - s * 0.95, W + 8, s * 1.25, hi, 6)}
      {ring > 0.001 && <rect x={x0 - 7} y={y - s - 3} width={W + 14} height={s + 12} rx={(s + 12) / 2} fill="none" stroke={PRI} strokeWidth="2.2" opacity={clamp(ring)} />}
      <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{typ(text, p)}</Lt>
    </g>
  )
}
// a pill tag (np-2-1d Tag) with an optional neutral ✕ / ✓ disc at its right end; y = its vertical centre
function XTag({ x, y, text, anchor = 'middle', o = 1, p = 1, hi = 0, tone = 'neutral', dash, x2 = 0, ok = 0, s = 19 }) {
  if (o <= 0.001 || !text) return null
  const W = boldW(text, s) + 24
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      <Tag x={x} y={y} text={text} anchor={anchor} tone={tone} dash={dash} p={p} hi={hi} s={s} />
      {x2 > 0.001 && <XBadge x={x0 + W + 2} y={y} s={0.62} o={clamp(x2)} tone="neutral" />}
      {ok > 0.001 && <Check x={x0 + W + 2} y={y} s={0.72} o={clamp(ok)} />}
    </g>
  )
}
// a small arrow
function Arw({ a, b, p = 1, o = 1, c = PRI, w = 3, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const hx = ex - 12 * Math.cos(ang), hy = ey - 12 * Math.sin(ang)
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M ${ex} ${ey} L ${hx - 7 * Math.sin(ang)} ${hy + 7 * Math.cos(ang)} L ${hx + 7 * Math.sin(ang)} ${hy - 7 * Math.cos(ang)} Z`} fill={c} />
    </g>
  )
}
// a small clock glyph (rstp's "30 s?" teaser)
function ClockGlyph({ x, y, r = 14, o = 1, c = PRI }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={c} strokeWidth="2.4" />
      <line x1={x} y1={y} x2={x} y2={y - r * 0.62} stroke={c} strokeWidth="2.4" strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + r * 0.5} y2={y + r * 0.2} stroke={c} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
}
// a riding chip: desktop KIT Chip (s 0.75, ≤ 8 characters), phone a text-less dot (A7)
function Rider({ P, x, y, text, o = 1, c }) {
  if (o <= 0.001) return null
  if (P || !text) return <Chip x={x} y={y} o={o} s={0.6} parts={[{ t: '', w: 22, c: c || PRI }]} />
  return <Chip x={x} y={y} o={o} s={0.75} parts={[{ t: text, w: Math.max(46, String(text).length * 11 + 22), c }]} />
}

// ====================================================================================================================
// stpGeo + StpClock — the 802.1D vs RSTP timeline (rstp)
// ====================================================================================================================
// stpGeo(P) → the plan's coordinates: chips (x, y, w, h), the classic band (x0, k units a second, y0, y1), the bracket and
// its label, the two ping rows, the axis, the rapid band, the leader tag.
export function stpGeo(P) {
  return P ? {
    x0: 40, k: 9.2, s: 19,
    chips: [[24, 80], [278, 80], [24, 118], [278, 118]], chipW: 238, chipH: 32, dis: [402, 172, 114, 28],
    cLabel: [24, 196], band: [204, 234], bracketY: 239, bracketLY: 257, pingC: 272,
    axisY: 300, axisLY: 324, rLabel: [24, 366], rband: [374, 404], pingR: 432, pingLabelX: null,
    leader: null, rchips: null,
  } : {
    x0: 120, k: 14.8, s: 19,
    chips: [[164, 90], [354, 90], [544, 90], [734, 90]], chipW: 182, chipH: 36, dis: [40, 90, 116, 36],
    cLabel: [120, 188], band: [196, 232], bracketY: 240, bracketLY: 262, pingC: 282,
    axisY: 316, axisLY: 338, rLabel: [120, 374], rband: [382, 418], pingR: 460, pingLabelX: 112,
    leader: [136, 444], rchips: [420, 366],
  }
}
// StpClock({ P, o, chips [{ o, text, p, lit, glow, dim }], cLabel / rLabel { text, p, o, hi (glows the "802.1…" part) },
//   classic { frameO, glow, segs [{ from, to (seconds), text, o, dashed, warn, glyph (0..1: the MAC-table glyph) }],
//   endMark }, rapid { frameO, frameP, segs, text, textP, textHi }, axis { o, labelsO, glow15 }, bracket { o, from, to,
//   text, p }, pings { c | r: { o, dots [{ s, ok, o }], glow (the ✕ run) } }, leader { o, text, p }, rchips { o, pulse,
//   pulseFirst, p } })
export function StpClock({ P, o = 1, chips = [], cLabel, rLabel, classic = {}, rapid = {}, axis = {}, bracket, pings = {}, leader, rchips, disabled, lowO = 1 }) {
  if (o <= 0.001) return null
  const G = stpGeo(P)
  const X = s => G.x0 + s * G.k
  const xEnd = X(50)
  const seg = (sg, i, [y0, y1], key) => {
    const so = dflt(sg.o)
    if (so <= 0.001 || sg.to - sg.from <= 0.01) return null
    const xa = X(sg.from), xb = X(Math.min(50, sg.to))
    if (xb - xa < 1) return null
    const c = sg.warn ? WARN : SEC
    const w = xb - xa
    const tw = sg.text ? boldW(sg.text, G.s) : 0
    const glyphW = sg.glyph != null ? 30 : 0
    const tx = xa + (w - glyphW) / 2
    return (
      <g key={`${key}${i}`} opacity={so}>
        <rect x={xa + 1} y={y0 + 1} width={Math.max(0, w - 2)} height={y1 - y0 - 2} rx="6" fill={sg.fill === false ? 'none' : tint(sg.dashed ? 'var(--text-secondary)' : 'var(--text-primary)', sg.dashed ? 6 : 14)} stroke={c} strokeWidth="2" strokeDasharray={sg.dashed ? '7 5' : undefined} />
        {sg.text && tw + 12 < w && <Txt x={tx} y={(y0 + y1) / 2 + G.s * 0.36} s={G.s} w={800} o={dflt(sg.textO)}>{typ(sg.text, dflt(sg.p))}</Txt>}
        {sg.glyph != null && (() => {
          const gx = xb - 24, gy = y0 + 5, gk = clamp(sg.glyph)
          return (
            <g>
              <rect x={gx - 10} y={gy} width="20" height={y1 - y0 - 10} rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
              {[0, 1, 2].map(r => <rect key={r} x={gx - 7} y={gy + 3 + r * ((y1 - y0 - 16) / 3)} width={14 * clamp(gk * 3 - r)} height={(y1 - y0 - 22) / 3} rx="1" fill={PRI} opacity="0.7" />)}
            </g>
          )
        })()}
      </g>
    )
  }
  const dotsRow = (row, y, key) => {
    if (!row || dflt(row.o) <= 0.001) return null
    const gk = clamp(row.glow || 0)
    const bad = (row.dots || []).filter(d => !d.ok && dflt(d.o) > 0.001)
    const r = P ? 5 : 6
    return (
      <g key={key} opacity={dflt(row.o)}>
        {G.pingLabelX != null && <Lt x={G.pingLabelX} y={y + 7} s={19} w={700} anchor="end">ping</Lt>}
        {gk > 0.001 && bad.length > 0 && <rect x={X(bad[0].s) - 12} y={y - 14} width={X(bad[bad.length - 1].s) - X(bad[0].s) + 24} height="28" rx="14" fill={FAULT} opacity={0.18 * gk} />}
        {(row.dots || []).map((d, i) => {
          const dO = dflt(d.o)
          if (dO <= 0.001) return null
          const x = X(d.s)
          return d.ok
            ? <circle key={i} cx={x} cy={y} r={r} fill={OK} opacity={dO} />
            : <g key={i} opacity={dO} stroke={FAULT} strokeWidth="3" strokeLinecap="round"><line x1={x - r} y1={y - r} x2={x + r} y2={y + r} /><line x1={x - r} y1={y + r} x2={x + r} y2={y - r} /></g>
        })}
      </g>
    )
  }
  const rowLabel = (L, at) => {
    if (!L || dflt(L.o) <= 0.001) return null
    const text = L.text, shown = typ(text, dflt(L.p))
    const i = text.indexOf('802.1')
    const hiK = clamp(L.hi || 0)
    const pre = i >= 0 ? text.slice(0, i) : text
    const hiW = i >= 0 ? boldW(text.slice(i, i + 6), 19) : 0
    return (
      <g opacity={dflt(L.o)}>
        {hiK > 0.001 && i >= 0 && glowR(at[0] + boldW(pre, 19) - 3, at[1] - 19, hiW + 6, 25, hiK, 6)}
        <Lt x={at[0]} y={at[1]} s={19} w={800} anchor="start">{shown}</Lt>
      </g>
    )
  }
  const cl = classic, rp = rapid
  const br = bracket
  return (
    <g opacity={o} data-obj="stp clock">
      {/* the dim "disabled" state (b4: classic has five states) */}
      {disabled && dflt(disabled.o) > 0.001 && (() => {
        const [x, y, w, h] = G.dis
        return (
          <g opacity={dflt(disabled.o)}>
            {glowR(x, y, w, h, disabled.glow || 0, h / 2)}
            <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="5 4" />
            <Txt x={x + w / 2} y={y + h / 2 + 7} s={19} w={800} fill={SEC}>disabled</Txt>
          </g>
        )
      })()}
      {/* state chips */}
      {G.chips.map(([x, y], i) => {
        const c = chips[i] || {}
        const co = dflt(c.o)
        if (co <= 0.001) return null
        const lit = clamp(c.lit || 0)
        const gk = clamp(c.glow || 0)
        const text = c.text ?? ''
        const tp = dflt(c.p)
        return (
          <g key={`c${i}`} opacity={co * (1 - 0.6 * clamp(c.dim || 0))}>
            {gk > 0.001 && glowR(x, y, G.chipW, G.chipH, gk, G.chipH / 2)}
            <rect x={x} y={y} width={G.chipW} height={G.chipH} rx={G.chipH / 2} fill={text && tp > 0.001 ? 'var(--surface)' : 'none'} stroke={text && tp > 0.001 ? (lit > 0.5 ? PRI : SEC) : SEC} strokeWidth={lit > 0.5 ? 2.6 : 2} strokeDasharray={text && tp > 0.001 ? undefined : '6 5'} />
            {text && <Txt x={x + G.chipW / 2} y={y + G.chipH / 2 + 7} s={19} w={800}>{typ(text, tp)}</Txt>}
          </g>
        )
      })}
      {rowLabel(cLabel, G.cLabel)}
      {/* classic band */}
      {dflt(cl.frameO, 0) > 0.001 && (
        <g opacity={cl.frameO}>
          {glowR(G.x0, G.band[0], xEnd - G.x0, G.band[1] - G.band[0], cl.glow || 0, 6)}
          <rect x={G.x0} y={G.band[0]} width={xEnd - G.x0} height={G.band[1] - G.band[0]} rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="4 5" />
        </g>
      )}
      {(cl.segs || []).map((sg, i) => seg(sg, i, G.band, 'cs'))}
      {cl.endMark > 0.001 && (
        <g opacity={clamp(cl.endMark)}>
          <line x1={xEnd} y1={G.band[0] - 6} x2={xEnd} y2={G.band[1] + 6} stroke={PRI} strokeWidth="3" />
        </g>
      )}
      <g opacity={lowO}>
      {/* bracket */}
      {br && dflt(br.o) > 0.001 && (() => {
        const xa = X(br.from), xb = X(br.to)
        const y = G.bracketY
        return (
          <g opacity={dflt(br.o)}>
            <path d={`M ${xa} ${y - 5} L ${xa} ${y} L ${xb} ${y} L ${xb} ${y - 5}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
            <Lt x={(xa + xb) / 2} y={G.bracketLY} s={19} w={800}>{typ(br.text, dflt(br.p))}</Lt>
          </g>
        )
      })()}
      {dotsRow(pings.c, G.pingC, 'pc')}
      {/* axis */}
      {dflt(axis.o, 0) > 0.001 && (
        <g opacity={axis.o}>
          <line x1={G.x0} y1={G.axisY} x2={xEnd} y2={G.axisY} stroke={SEC} strokeWidth="2" />
          {[0, 10, 20, 30, 40, 50].map(s => <line key={s} x1={X(s)} y1={G.axisY - 6} x2={X(s)} y2={G.axisY + 6} stroke={SEC} strokeWidth="2" />)}
          {(axis.glow15 || 0) > 0.001 && <circle cx={X(15)} cy={G.axisY} r={10 + 3 * clamp(axis.glow15)} fill={WARN} opacity={0.4 * clamp(axis.glow15)} />}
          {(axis.glow15 || 0) > 0.001 && <line x1={X(15)} y1={G.axisY - 8} x2={X(15)} y2={G.axisY + 8} stroke={PRI} strokeWidth="2.6" opacity={clamp(axis.glow15 * 2)} />}
          {[0, 10, 20, 30, 40, 50].map(s => (
            <Lt key={`l${s}`} x={P && s === 50 ? X(s) + 6 : X(s)} y={G.axisLY} s={19} w={700} mono anchor={P && s === 50 ? 'end' : 'middle'} o={dflt(axis.labelsO, 0)}>{P ? (s === 50 ? '50 s' : String(s)) : `${s} s`}</Lt>
          ))}
        </g>
      )}
      {rowLabel(rLabel, G.rLabel)}
      {/* rapid band */}
      {dflt(rp.frameO, 0) > 0.001 && (
        <g opacity={rp.frameO}>
          {glowR(G.x0, G.rband[0], xEnd - G.x0, G.rband[1] - G.rband[0], rp.glow || 0, 6)}
          <path d={dOf(partialPts([[G.x0, G.rband[0]], [xEnd, G.rband[0]], [xEnd, G.rband[1]], [G.x0, G.rband[1]], [G.x0, G.rband[0]]], dflt(rp.frameP)))} fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="4 5" />
        </g>
      )}
      {(rp.segs || []).map((sg, i) => seg(sg, i, G.rband, 'rs'))}
      {P && rp.text && dflt(rp.textO) > 0.001 && (
        <g opacity={dflt(rp.textO)}>
          {glowR(56, G.rband[0] + 4, boldW(rp.text, 19), G.rband[1] - G.rband[0] - 8, rp.textHi || 0, 6)}
          <Txt x={56} y={(G.rband[0] + G.rband[1]) / 2 + 7} s={19} w={800} anchor="start">{typ(rp.text, dflt(rp.textP))}</Txt>
        </g>
      )}
      {dotsRow(pings.r, G.pingR, 'pr')}
      {P && leader && dflt(leader.o) > 0.001 && <Label x={516} y={G.rLabel[1]} anchor="end" text={leader.text} p={dflt(leader.p)} o={dflt(leader.o)} hi={leader.hi || 0} />}
      {/* the leader tag (desktop) */}
      {!P && leader && dflt(leader.o) > 0.001 && (
        <g opacity={dflt(leader.o)}>
          <line x1={X(0.5)} y1={G.rband[1] + 2} x2={G.leader[0] - 4} y2={G.leader[1] - 16} stroke={SEC} strokeWidth="2" />
          <Label x={G.leader[0]} y={G.leader[1]} text={leader.text} p={dflt(leader.p)} hi={leader.hi || 0} />
        </g>
      )}
      {/* the three rapid state chips (desktop) */}
      {!P && rchips && dflt(rchips.o) > 0.001 && (() => {
        const names = ['discarding', 'learning', 'forwarding']
        let x = G.rchips[0]
        return (
          <g opacity={dflt(rchips.o)}>
            {names.map((n, i) => {
              const W = boldW(n, 19) + 20
              const x0 = x
              x += W + 8
              const pk = clamp((rchips.pulse || 0) + (i === 0 ? rchips.pulseFirst || 0 : 0))
              return (
                <g key={n}>
                  {glowR(x0, G.rchips[1] - 14, W, 28, pk, 14)}
                  <rect x={x0} y={G.rchips[1] - 14} width={W} height="28" rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
                  <Txt x={x0 + W / 2} y={G.rchips[1] + 7} s={19} w={800}>{typ(n, clamp(dflt(rchips.p) * 3 - i))}</Txt>
                </g>
              )
            })}
          </g>
        )
      })()}
      </g>
    </g>
  )
}
// the x of the first rapid state chip ("discarding"), for the b4 merge
const rchipBox = () => ({ x: 420, y: 352, w: boldW('discarding', 19) + 20, h: 28 })

// ====================================================================================================================
// MiniTrees — rstp b5: three tiny 3-switch trees (one per VLAN) that merge into one MSTP instance
// ====================================================================================================================
// trees [{ cx, cy, o, root: 'L' | 'R', label, labelO, ring }]; each: a top switch and two bottom switches, the two links
// touching the root solid, the third dashed with a small neutral ✕.
function MiniTree({ cx, cy, o = 1, root = 'L', label, labelO = 1, ring = 1, s = 1 }) {
  if (o <= 0.001) return null
  const T = [cx, cy - 34], L = [cx - 40 * s, cy + 22], R = [cx + 40 * s, cy + 22]
  const ends = { T, L, R }
  const blocked = root === 'L' ? ['T', 'R'] : root === 'R' ? ['T', 'L'] : ['L', 'R']
  const links = [['T', 'L'], ['T', 'R'], ['L', 'R']]
  const sw = ([x, y]) => <rect x={x - 17} y={y - 8} width="34" height="16" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
  return (
    <g opacity={o} data-obj="mini tree">
      {links.map(([a, b], i) => {
        const isB = (a === blocked[0] && b === blocked[1]) || (a === blocked[1] && b === blocked[0])
        const A0 = ends[a], B0 = ends[b]
        return (
          <g key={i}>
            <line x1={A0[0]} y1={A0[1]} x2={B0[0]} y2={B0[1]} stroke={SEC} strokeWidth="2.4" strokeDasharray={isB ? '5 5' : undefined} />
            {isB && <XBadge x={(A0[0] + B0[0]) / 2} y={(A0[1] + B0[1]) / 2} s={0.42} tone="neutral" />}
          </g>
        )
      })}
      {sw(T)}{sw(L)}{sw(R)}
      {ring > 0.001 && <circle cx={ends[root][0]} cy={ends[root][1]} r="19" fill="none" stroke={PRI} strokeWidth="2.6" opacity={clamp(ring)} />}
      {label && <Lt x={cx} y={cy + 60} s={19} w={800} o={labelO}>{label}</Lt>}
    </g>
  )
}

// ====================================================================================================================
// LogLine — CoreSW's BPDU guard log (np-2-1a CmdCard with one line; phones two lines + an optional third)
// ====================================================================================================================
// LogLine({ P, o, p (typing 0..1 over the whole message), third { text, o, p, glow } (phones), hi })
const LOG_D = '%SPANTREE-2-BLOCK_BPDUGUARD … Fa0/4 … Disabling port.'
const LOG_P = ['%SPANTREE-2-BLOCK_BPDUGUARD', 'BPDU on Fa0/4: disabling port']
function LogLine({ P, o = 1, p = 1, third, hi = 0 }) {
  if (o <= 0.001) return null
  if (!P) return <CmdCard P={P} x={40} y={460} w={880} h={52} lines={[{ text: LOG_D, typed: p, y: 493, fill: 'var(--error-text)' }]} o={o} hi={hi} />
  const n0 = LOG_P[0].length, n1 = LOG_P[1].length
  const k = p * (n0 + n1)
  const lines = [
    { text: LOG_P[0], typed: clamp(k / n0), y: 568, fill: 'var(--error-text)' },
    { text: LOG_P[1], typed: clamp((k - n0) / n1), y: 594 },
  ]
  if (third && dflt(third.o) > 0.001) lines.push({ text: third.text, typed: dflt(third.p), o: dflt(third.o), glow: third.glow || 0, y: 622, fill: 'var(--error-text)' })
  return <CmdCard P={P} x={24} y={540} w={492} h={third && dflt(third.o) > 0.001 ? 98 : 72} lines={lines} o={o} hi={hi} />
}

// ====================================================================================================================
// ModeGrid — LACP's "this end × other end" grid (lacp b4)
// ====================================================================================================================
// ModeGrid({ P, o, cells { aa | ap | pa | pp: { o, ok } } (row = this end, column = other end), caption { text, o, p, hi } })
function modeGridGeo(P) {
  return P
    ? { cols: [160, 280], rows: [444, 500], cw: 112, ch: 48, other: [276, 412], colY: 434, rowX: 150, corner: [150, 434], caption: [270, 600] }
    : { cols: [370, 510], rows: [368, 424], cw: 130, ch: 50, other: [575, 334], colY: 358, rowX: 360, corner: [360, 358], caption: [480, 500] }
}
function ModeGrid({ P, o = 1, cells = {}, caption }) {
  if (o <= 0.001) return null
  const G = modeGridGeo(P)
  const names = ['active', 'passive']
  const keys = [['aa', 'ap'], ['pa', 'pp']]
  return (
    <g opacity={o} data-obj="mode grid">
      <Lt x={G.other[0]} y={G.other[1]} s={19} w={800} fill={SEC}>other end</Lt>
      <Lt x={G.corner[0]} y={G.corner[1]} s={19} w={800} anchor="end" fill={SEC}>this end</Lt>
      {names.map((n, c) => <Lt key={`c${n}`} x={G.cols[c] + G.cw / 2} y={G.colY} s={19} w={800}>{n}</Lt>)}
      {names.map((n, r) => <Lt key={`r${n}`} x={G.rowX} y={G.rows[r] + G.ch / 2 + 7} s={19} w={800} anchor="end">{n}</Lt>)}
      {keys.map((row, r) => row.map((k, c) => {
        const v = cells[k] || {}
        const x = G.cols[c], y = G.rows[r]
        return (
          <g key={k}>
            <rect x={x} y={y} width={G.cw} height={G.ch} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {dflt(v.o, 0) > 0.001 && (v.ok ? <Check x={x + G.cw / 2} y={y + G.ch / 2} s={0.9} o={v.o} /> : <XBadge x={x + G.cw / 2} y={y + G.ch / 2} s={0.8} o={v.o} tone="neutral" />)}
          </g>
        )
      }))}
      {caption && dflt(caption.o) > 0.001 && <XTag x={G.caption[0]} y={G.caption[1]} text={caption.text} p={dflt(caption.p)} o={caption.o} hi={caption.hi || 0} />}
    </g>
  )
}

// ====================================================================================================================
// MethodTable — lacp's three ways to bundle (LACP / PAgP / static); desktop a 3-column table, phones three cards
// ====================================================================================================================
// rows [{ o (slot 0..1), name { text, p }, std [{ text, p }], modes [{ text, p, hi }] }], headO
function methodGeo(P) {
  return P
    ? { cards: [[84, 214], [222, 300], [308, 386]], x0: 24, x1: 516 }
    : { cols: [60, 210, 570], x1: 900, headY: 110, rowsY: [132, 192, 252], rowH: 56 }
}
function MethodTable({ P, o = 1, headO = 1, rows = [] }) {
  if (o <= 0.001) return null
  const G = methodGeo(P)
  if (P) {
    return (
      <g opacity={o} data-obj="method cards">
        {G.cards.map(([y0, y1], i) => {
          const r = rows[i] || {}
          const so = dflt(r.o, 0)
          if (so <= 0.001) return null
          const filled = (r.name?.p || 0) > 0.001
          const lines = [...(r.std || []), ...(r.modes || [])].filter(l => l && l.text)
          return (
            <g key={i} opacity={so}>
              <rect x={G.x0} y={y0} width={G.x1 - G.x0} height={y1 - y0} rx="10" fill={filled ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={filled ? undefined : '6 5'} />
              {filled && <Txt x={G.x0 + 14} y={y0 + 28} s={19} w={900} anchor="start">{typ(r.name.text, r.name.p)}</Txt>}
              {lines.map((l, k) => (
                <g key={k} opacity={dflt(l.o)}>
                  {glowR(G.x0 + 10, y0 + 38 + k * 26, boldW(l.text, 19) + 8, 24, l.hi || 0, 6)}
                  <Txt x={G.x0 + 14} y={y0 + 56 + k * 26} s={19} w={700} anchor="start">{typ(l.text, dflt(l.p))}</Txt>
                </g>
              ))}
            </g>
          )
        })}
      </g>
    )
  }
  const heads = ['method', 'standard?', 'modes']
  return (
    <g opacity={o} data-obj="method table">
      <g opacity={headO}>
        {heads.map((h, i) => <Txt key={h} x={G.cols[i]} y={G.headY} s={20} w={800} anchor="start" fill={SEC}>{h}</Txt>)}
        <line x1={G.cols[0]} y1={G.headY + 10} x2={G.x1} y2={G.headY + 10} stroke={SEC} strokeWidth="2" />
      </g>
      {G.rowsY.map((y0, i) => {
        const r = rows[i] || {}
        const so = dflt(r.o, 0)
        if (so <= 0.001) return null
        const filled = (r.name?.p || 0) > 0.001
        const cell = (list, x) => (list || []).map((l, k) => l && l.text ? (
          <g key={k} opacity={dflt(l.o)}>
            {glowR(x - 4, y0 + 8 + k * 26, boldW(l.text, 19) + 8, 24, l.hi || 0, 6)}
            <Txt x={x} y={y0 + 25 + k * 26} s={19} w={700} anchor="start">{typ(l.text, dflt(l.p))}</Txt>
          </g>
        ) : null)
        return (
          <g key={i} opacity={so}>
            <rect x={G.cols[0] - 10} y={y0} width={G.x1 - G.cols[0] + 20} height={G.rowH} rx="8" fill={filled ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={filled ? undefined : '6 5'} />
            {filled && <Txt x={G.cols[0]} y={y0 + 25} s={20} w={900} anchor="start">{typ(r.name.text, r.name.p)}</Txt>}
            {cell(r.std, G.cols[1])}
            {cell(r.modes, G.cols[2])}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// HashBox — the hash in the center lane (hashing b0–b3)
// ====================================================================================================================
// HashBox({ P, o, text, textP, glow, src { text, o, p }, dst { text, o, p }, inP (arrows into the box 0..1), arrow { o, to:
//   't23' | 't24', p, label, labelO }, out { text, o }, rule { text, o, p }, example { o } })
function hashGeo(P) {
  return P
    ? { box: [150, 436, 390, 488], src: [390, 576], dst: [150, 576], rule: [270, 606], example: [270, 632], outX: 372, outLabel: [348, 272] }
    : { box: [340, 300, 620, 356], src: [610, 404], dst: [350, 404], rule: [480, 442], example: [480, 470], outX: 610, outLabel: [600, 266] }
}
// legend [{ text, o, p, hi }]: rows under the box's text, inside the box (the 0 → cable 1 / 1 → cable 2 key; motion #2)
function HashBox({ P, o = 1, text, textP = 1, glow = 0, src, dst, inP = 1, arrow, out, rule, example, legend }) {
  if (o <= 0.001) return null
  const G = hashGeo(P)
  const [x0, y0, x1, yb] = G.box
  const y1 = yb + (legend ? legend.length * 24 : 0)
  const linkY = P ? { t23: 190, t24: 210 } : { t23: 196, t24: 224 }
  const chip = (c, at) => {
    if (!c || dflt(c.o) <= 0.001) return null
    const W = boldW(c.text, 19) + 24
    const toBox = [at[0] < (x0 + x1) / 2 ? Math.max(x0 + 24, at[0]) : Math.min(x1 - 24, at[0]), y1 + 2]
    return (
      <g opacity={dflt(c.o)}>
        <Arw a={[toBox[0], at[1] - 18]} b={toBox} p={inP} c={SEC} w={2.4} />
        <rect x={at[0] - W / 2} y={at[1] - 16} width={W} height="32" rx="16" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        <Txt x={at[0]} y={at[1] + 7} s={19} w={700}>{typ(c.text, dflt(c.p))}</Txt>
      </g>
    )
  }
  const lines = String(text ?? '').split('\n')
  return (
    <g opacity={o} data-obj="hash box">
      {glowR(x0, y0, x1 - x0, y1 - y0, glow, 14)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" />
      {lines.map((l, i) => <Txt key={i} x={(x0 + x1) / 2} y={(y0 + yb) / 2 + 7 + (i - (lines.length - 1) / 2) * 23} s={19} w={800}>{typ(l, textP)}</Txt>)}
      {legend && legend.map((l, i) => dflt(l.o) > 0.001 && (
        <g key={`lg${i}`} opacity={dflt(l.o)}>
          {glowR((x0 + x1) / 2 - boldW(l.text) / 2 - 4, yb - 8 + i * 24, boldW(l.text) + 8, 24, l.hi || 0, 6)}
          <Txt x={(x0 + x1) / 2} y={yb + 10 + i * 24} s={19} w={700} fill={PRI}>{typ(l.text, dflt(l.p))}</Txt>
        </g>
      ))}
      {arrow && dflt(arrow.o) > 0.001 && (() => {
        const ty = linkY[arrow.to || 't23']
        return (
          <g opacity={dflt(arrow.o)}>
            <Arw a={[G.outX, y0 - 2]} b={[G.outX, ty + 8]} p={dflt(arrow.p)} c={PRI} w={2.6} />
            {arrow.label && <Label x={G.outLabel[0]} y={G.outLabel[1]} text={arrow.label} anchor="end" o={dflt(arrow.labelO)} />}
          </g>
        )
      })()}
      {out && dflt(out.o) > 0.001 && (
        <g opacity={dflt(out.o)}>
          <circle cx={G.outX} cy={y0 - 2} r="15" fill="var(--background)" stroke={PRI} strokeWidth="2.6" />
          <Txt x={G.outX} y={y0 + 5} s={19} w={900} mono>{out.text}</Txt>
        </g>
      )}
      {chip(dst, G.dst)}
      {chip(src, G.src)}
      {rule && dflt(rule.o) > 0.001 && <Lt x={G.rule[0]} y={G.rule[1]} s={19} w={800} o={dflt(rule.o)}>{typ(rule.text, dflt(rule.p))}</Lt>}
      {example && dflt(example.o) > 0.001 && <Tag x={G.example[0]} y={G.example[1]} text="example bits" anchor="middle" tone="soft" o={dflt(example.o)} />}
    </g>
  )
}

// ====================================================================================================================
// SpeedMeters — "total" vs "one transfer" (hashing b4)
// ====================================================================================================================
// SpeedMeters({ P, o, left { text, p, fill, o, hi }, right { … } }): desktop x 40–460 / 500–920, y 470–506; phones stacked
// (x 24–516) at y 544–580 and 594–630.
function SpeedMeters({ P, o = 1, left, right }) {
  if (o <= 0.001) return null
  const boxes = P ? [[24, 544, 516, 580], [24, 594, 516, 630]] : [[40, 470, 460, 506], [500, 470, 920, 506]]
  return (
    <g opacity={o} data-obj="speed meters">
      {[left, right].map((m, i) => {
        if (!m || dflt(m.o) <= 0.001) return null
        const [x0, y0, x1, y1] = boxes[i]
        const f = clamp(m.fill || 0)
        return (
          <g key={i} opacity={dflt(m.o)}>
            {glowR(x0, y0, x1 - x0, y1 - y0, m.hi || 0, 10)}
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {f > 0.001 && <rect x={x0 + 3} y={y0 + 3} width={(x1 - x0 - 6) * f} height={y1 - y0 - 6} rx="8" fill={tint('var(--accent-blue)', 40)} />}
            {(m.cap || 0) > 0.001 && [[y0 - 7, y0 + 3], [y1 - 3, y1 + 7]].map(([a, z], k) => <line key={k} x1={mix(x0, x1, m.capAt ?? 0.5)} y1={a} x2={mix(x0, x1, m.capAt ?? 0.5)} y2={z} stroke={PRI} strokeWidth="3" opacity={clamp(m.cap)} />)}
            <Txt x={x0 + 14} y={(y0 + y1) / 2 + 7} s={19} w={800} anchor="start">{typ(m.text, dflt(m.p))}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// RuleList — "Every member must match" (hashing b5)
// ====================================================================================================================
// RuleList({ P, o, title { o, p }, lines [{ text, p, o, check }] }): desktop x 300–660 from y 300 (pitch 32); phones the
// lower band from y 440 (pitch 36). Each line: a ✓ box, then the text.
function RuleList({ P, o = 1, title, lines = [] }) {
  if (o <= 0.001) return null
  const x0 = P ? 24 : 300, y0 = P ? 446 : 296, pitch = P ? 34 : 32
  const w = P ? 492 : 360
  const n = lines.filter(l => dflt(l.o) > 0.001).length
  return (
    <g opacity={o} data-obj="rule list">
      <rect x={x0} y={y0} width={w} height={44 + Math.max(4, n) * pitch} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {title && dflt(title.o) > 0.001 && <Txt x={x0 + 16} y={y0 + 30} s={19} w={900} anchor="start" o={title.o}>{typ('Every member must match', dflt(title.p))}</Txt>}
      {lines.map((l, i) => {
        if (dflt(l.o) <= 0.001) return null
        const y = y0 + 62 + i * pitch
        return (
          <g key={i} opacity={dflt(l.o)}>
            <rect x={x0 + 16} y={y - 17} width="22" height="22" rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            {(l.check || 0) > 0.001 && <path d={`M ${x0 + 20} ${y - 6} L ${x0 + 26} ${y} L ${x0 + 35} ${y - 13}`} fill="none" stroke={OK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(l.check)} />}
            <Txt x={x0 + 50} y={y} s={19} w={700} anchor="start">{typ(l.text, dflt(l.p))}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// 10 · imaging — Back to the imaging room (stp-imaging)
// ====================================================================================================================
// VPair: the PHONE-only imaging-room drawing (panel round 1, phone #3: the shared phone pair puts the two cables 20 units
// apart and has no room to label all four ends). BldgSW over BldgSW2 with the two cables running DOWN between them 44
// apart (t23 x 248, t24 x 292), every end labelled beside its cable (t23 on the left, t24 on the right), names and subs
// right of the icons, the PCs on the left, ROOT badges above BldgSW / below BldgSW2.
const VP = {
  sw: { BldgSW: [270, 160], BldgSW2: [270, 360] }, s: 0.8, cx: { t23: 248, t24: 292 }, y0: 177, y1: 343,
  name: { BldgSW: [322, 154], BldgSW2: [322, 362] }, root: { BldgSW: [270, 124], BldgSW2: [270, 400] },
  pc: { LabPC: [84, 160], ImagingPC: [84, 360] }, chip: [120, 112],
  port: { 'BldgSW.t23': [236, 204, 'end'], 'BldgSW2.t23': [236, 338, 'end'], 'BldgSW.t24': [304, 204, 'start'], 'BldgSW2.t24': [304, 338, 'start'] },
  role: { 'BldgSW.t23': [236, 230, 'end'], 'BldgSW2.t23': [236, 304, 'end'], 'BldgSW.t24': [304, 230, 'start'], 'BldgSW2.t24': [304, 304, 'start'] },
  cost: { t23: [214, 262], t24: [326, 262], eq: [270, 262] },
}
// Also used by lacp and hashing on phones (round 2, phone N1): bundle { o, p, glow, label, labelO } (the Po1 outline
// round both cables; its label right of the outline at (310, 290)), flows [{ link, dir (1 = down from BldgSW), o, p
// (fixed place) | period + phase, fat }] (text-less dots, A7), ghost { o, stop } (lacp b0's third cable at x 330),
// cables[k].o / cut (an amber what-if gap at the middle).
export const VPAIR = VP
function VPair({ t = 0, reduced, nodes = {}, cables = {}, ports = {}, roles = {}, cost = {}, stubHi = 0, bundle, flows = [], ghost, children }) {
  const cab = k => [[VP.cx[k], VP.y0], [VP.cx[k], VP.y1]]
  const at = (k, u) => [VP.cx[k], mix(VP.y0 + 4, VP.y1 - 4, u)]
  return (
    <g data-obj="imaging pair (phone)">
      {bundle && dflt(bundle.o) > 0.001 && <Hull rect={[236, 172, 304, 348]} o={bundle.o} p={dflt(bundle.p)} glow={bundle.glow || 0} r={20} w={2.4} />}
      {ghost && dflt(ghost.o) > 0.001 && (
        <g opacity={ghost.o}>
          <line x1={330} y1={VP.y0} x2={330} y2={VP.y1} stroke={SEC} strokeWidth="2.4" strokeDasharray="6 7" />
          {(ghost.stop || 0) > 0.001 && <XBadge x={330} y={260} s={0.6} tone="neutral" o={ghost.stop} />}
        </g>
      )}
      {/* router stub */}
      <line x1={238} y1={144} x2={170} y2={120} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      <Tag x={VP.chip[0]} y={VP.chip[1]} text="to routers" anchor="middle" tone="soft" hi={stubHi} />
      {/* access links + PCs */}
      {['LabPC', 'ImagingPC'].map(id => {
        const [x, y] = VP.pc[id]
        return (
          <g key={id}>
            <line x1={x + 27} y1={y} x2={226} y2={y} stroke={SEC} strokeWidth="3" />
            <Dev type="pc" x={x} y={y} s={VP.s} t={t} reduced={reduced} />
            <Lt x={x} y={y + 40} s={19} w={700}>{id}</Lt>
          </g>
        )
      })}
      {/* the two cables */}
      {['t23', 't24'].map(k => {
        const v = cables[k] || {}
        const pts = cab(k)
        const bl = clamp(v.blocked || 0)
        const q = [VP.cx[k], mix(VP.y0, VP.y1, dflt(v.blockAt, 0.5))]
        const off = reduced ? 0 : -((t * 40) % 16) * (v.dir || 1)
        if (dflt(v.o) <= 0.001) return null
        const ck = clamp(v.cut || 0)
        return (
          <g key={k} opacity={dflt(v.o)}>
            {(v.hi || 0) > 0.001 && <path d={dOf(pts)} stroke={WARN} strokeWidth="12" strokeLinecap="round" opacity={0.35 * clamp(v.hi)} />}
            <path d={dOf(pts)} stroke={SEC} strokeWidth="3" strokeLinecap="round" strokeDasharray={bl > 0.5 ? '9 7' : undefined} />
            {(v.flow || 0) > 0.001 && <path d={dOf(pts)} stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={clamp(v.flow)} />}
            {bl > 0.001 && <XBadge x={q[0]} y={q[1]} s={0.62} o={bl} tone="neutral" />}
            {ck > 0.001 && <g opacity={ck}>
              <rect x={VP.cx[k] - 4} y={250} width="8" height="20" fill="var(--background)" />
              {[-1, 1].map(sg => <line key={sg} x1={VP.cx[k] - 9} y1={260 + sg * 10 - 3} x2={VP.cx[k] + 9} y2={260 + sg * 10 + 3} stroke={WARN} strokeWidth="3" strokeLinecap="round" />)}
            </g>}
          </g>
        )
      })}
      {/* riding dots */}
      {flows.map((f, i) => {
        if (dflt(f.o) <= 0.001 || !VP.cx[f.link || 't23']) return null
        const k = f.link || 't23'
        const base = f.p != null ? clamp(f.p) : reduced ? 0.5 : ((t / (f.period || 1.6) + (f.phase || 0)) % 1 + 1) % 1
        const n = f.fat ? 3 : 1
        return Array.from({ length: n }, (_, j) => {
          const u = base - j * 0.09
          if (u < 0) return null
          const q = at(k, (f.dir || 1) > 0 ? u : 1 - u)
          return <Chip key={`${i}-${j}`} x={q[0]} y={q[1]} o={dflt(f.o)} s={0.6} parts={[{ t: '', w: 22, c: f.c || PRI }]} />
        })
      })}
      {/* switches, names, subs, ROOT badges */}
      {['BldgSW', 'BldgSW2'].map(id => {
        const v = nodes[id] || {}
        const [x, y] = VP.sw[id]
        const [nx, ny] = VP.name[id]
        const rb = v.root
        return (
          <g key={id}>
            <Dev type="switch" x={x} y={y} s={VP.s} t={t} reduced={reduced} hi={v.hi || 0} />
            <Lt x={nx} y={ny} s={19} w={700} anchor="start">{id}</Lt>
            {v.sub && (v.subO || 0) > 0.001 && <Label x={nx} y={ny + 24} text={v.sub} o={v.subO} p={dflt(v.subP)} hi={v.subHi || 0} fill={v.subWarn ? WARN : PRI} />}
            {rb && dflt(rb.o) > 0.001 && <Tag x={VP.root[id][0]} y={VP.root[id][1]} anchor="middle" text={rb.text ?? 'ROOT'} tone="neutral" dash={rb.ghost} o={dflt(rb.o) * (rb.ghost ? 0.85 : 1)} hi={rb.hi || 0} />}
          </g>
        )
      })}
      {/* costs */}
      {['t23', 't24'].map(k => cost[k] && dflt(cost[k].o) > 0.001 ? <CostCircle key={k} x={VP.cost[k][0]} y={VP.cost[k][1]} text={cost[k].text} o={cost[k].o} /> : null)}
      {cost.eq && dflt(cost.eq.o) > 0.001 && (
        <g opacity={cost.eq.o}>
          {(cost.eq.pulse || 0) > 0.001 && <circle cx={VP.cost.eq[0]} cy={VP.cost.eq[1]} r={12 + 4 * clamp(cost.eq.pulse)} fill={WARN} opacity={0.3 * clamp(cost.eq.pulse)} />}
          <Txt x={VP.cost.eq[0]} y={VP.cost.eq[1] + 8} s={24} w={900} fill={WARN}>=</Txt>
        </g>
      )}
      {/* port names */}
      {Object.entries(VP.port).map(([k, q]) => {
        const v = ports[k] || {}
        return <Label key={k} x={q[0]} y={q[1]} anchor={q[2]} text={k.endsWith('t24') ? 'Fa0/24' : 'Fa0/23'} o={dflt(v.o)} hi={v.hi || 0} ring={v.ring || 0} />
      })}
      {/* roles */}
      {Object.entries(roles).map(([k, v]) => {
        const q = VP.role[k]
        if (!q || !v || !v.text || dflt(v.o) <= 0.001) return null
        const W = boldW(v.text) + 20
        const x0 = q[2] === 'end' ? q[0] - W : q[0]
        return (
          <g key={k} opacity={dflt(v.o)}>
            {glowR(x0, q[1] - 14, W, 28, v.hi || 0, 14)}
            <rect x={x0} y={q[1] - 14} width={W} height="28" rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            <Txt x={x0 + 10} y={q[1] + 7} s={19} w={800} anchor="start">{typ(v.text, dflt(v.p))}</Txt>
            {v.sub && dflt(v.subO) > 0.001 && <Lt x={x0 + W + 8} y={q[1] + 7} s={19} w={700} anchor="start" fill={SEC} o={dflt(v.subO)}>{v.sub}</Lt>}
          </g>
        )
      })}
      {bundle && dflt(bundle.o) > 0.001 && dflt(bundle.labelO, 0) > 0.001 && (() => {
        const q = bundle.labelAt || [310, 297, 'start']
        return <Label x={q[0]} y={q[1]} anchor={q[2]} text={bundle.label ?? 'Po1'} o={dflt(bundle.o) * dflt(bundle.labelO, 0)} p={dflt(bundle.labelP)} w={800} />
      })()}
      {children}
    </g>
  )
}
// Desktop only: the cable-two (t24) role pills drawn ~16 units UNDER the "Fa0/24" port labels (motion N5: SwitchPair's
// lower role lane sits on the labels). roles { 'BldgSW.t24' | 'BldgSW2.t24': { text, o, p, hi, sub, subO } }; the
// "alternate" sub sits on the pill's line, left of BldgSW2's pill.
function LowerRoles({ roles = {} }) {
  const at = { 'BldgSW.t24': [280, 302, 'start'], 'BldgSW2.t24': [680, 302, 'end'] }
  return Object.entries(at).map(([k, [x, y, an]]) => {
    const v = roles[k]
    if (!v || !v.text || dflt(v.o) <= 0.001) return null
    const W = boldW(v.text) + 20
    const x0 = an === 'end' ? x - W : x
    return (
      <g key={k} opacity={dflt(v.o)}>
        {glowR(x0, y - 14, W, 28, v.hi || 0, 14)}
        <rect x={x0} y={y - 14} width={W} height="28" rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        <Txt x={x0 + 10} y={y + 7} s={19} w={800} anchor="start">{typ(v.text, dflt(v.p))}</Txt>
        {v.sub && dflt(v.subO) > 0.001 && <Lt x={x0 - 8} y={y + 7} s={19} w={700} anchor="end" fill={SEC} o={dflt(v.subO)}>{v.sub}</Lt>}
      </g>
    )
  })
}
const upperRoles = roles => Object.fromEntries(Object.entries(roles).filter(([k]) => !k.endsWith('t24')))
function StpImaging({ A, P }) {
  const b = A.b, t = A.t
  // ---- the step rail: all dashed (reset), then lit / done on the words
  const rail = [
    { lit: A.p('vlan2', 0.4), done: A.p('two3', 0.4), glow: pulseOf(A, 'vlan2') },
    { lit: A.p('two3', 0.4), done: A.p('root5', 0.4), glow: pulseOf(A, 'two3') },
    { lit: A.p('root5', 0.4), done: A.p('designated5', 0.4), glow: pulseOf(A, 'root5') },
    { lit: A.p('designated5', 0.4), done: A.p('job6', 0.4), glow: pulseOf(A, 'designated5') + pulseOf(A, 'job6') },
  ]
  // ---- subs (bridge IDs)
  const subO = A.p('thirtytwo0', 0.3)
  let sub1 = { text: '32798', p: typeP(A, 'thirtytwo0', '32798') }
  let sub2 = { text: '32798', p: typeP(A, 'thirtytwo0', '32798') }
  if (b === 0 && A.on('mac0')) {
    const k = A.p('mac0', 0.5, 0, x => x)
    sub1 = { text: '32798 · MAC?', p: (5 + 7 * k) / 12 }
    sub2 = { ...sub1 }
  }
  let sub1Warn = 0
  if (b >= 2) {
    if (A.on('plus2')) { sub1 = retype(A, 'plus2', '32798', '4096 + 30'); sub1Warn = 1 }
    if (A.on('twentysix2')) { sub1 = retype(A, 'twentysix2', '4096 + 30', '4126'); sub1Warn = 1 }
    if (A.on('wins2')) { sub1 = retype(A, 'wins2', '4126', '4126 · root'); sub1Warn = 0 }
  }
  const sub1Hi = pulseOf(A, 'neighbor4', 1.2)
  const sub2Hi = pulseOf(A, 'lower2', 1.2)
  // ---- ROOT badges: the ghost alternates on «root», both at «either»; the real one on «wins»
  let ghostA = 0, ghostB = 0
  if (b === 0 && A.on('root0')) {
    if (A.on('either0')) { ghostA = ghostB = 0.6 * A.p('either0', 0.3) + (1 - A.p('either0', 0.3)) * 0.5 } else {
      const s = A.since('root0')
      const ph = Math.floor(s / 0.6) % 2
      const f = clamp(((s % 0.6) / 0.6) * 4)
      ghostA = ph === 0 ? f : 1 - f
      ghostB = 1 - ghostA
    }
  }
  if (b === 1) { const k = 1 - A.p('dana1', 0.4); ghostA = ghostB = 0.6 * k }
  const rootO = A.p('wins2', 0.35)
  const rootHi = pulseOf(A, 'every5')
  // ---- center lane (A6: one tag per spot); phones use the empty lower band
  const vlanTagO = b === 0 ? A.p('vlan0', 0.3) : b === 1 ? 1 - A.p('dana1', 0.4) : 0
  const packetTagO = b === 0 ? A.p('packet0', 0.3) : b === 1 ? 1 - A.p('dana1', 0.4) : 0
  // b2 «lower»: one chip "4126 < 32798" between the two bridge IDs (motion #6)
  const ltO = b === 2 ? A.p('lower2', 0.3) * (1 - A.p('wins2', 0.3)) : 0
  const hundredO = b === 3 ? A.p('hundred3', 0.3) : b === 4 ? 1 - A.p('cant4', 0.3) : 0
  // b4's tie-break tags
  const bidO = b === 4 ? A.p('cant4', 0.3) * (1 - A.p('change4', 0.3)) : 0
  const prioO = b === 4 ? A.p('change4', 0.3) * (1 - A.p('own4', 0.3)) : 0
  const ownO = b === 4 ? A.p('own4', 0.3) * (1 - A.p('cabled4', 0.3)) : 0
  const higherO = b === 4 ? (A.on('twentyfour4') ? 1 : 0) : b >= 5 ? 1 - A.p('root5', 0.4) : 0
  const jobTagO = b === 5 ? A.p('idle5', 0.3) : b === 6 ? 1 - A.p('lab6', 0.3) : 0
  // ---- costs (b3 «nineteen» → b4 «id#2»)
  const costO = b === 3 ? A.p('nineteen3', 0.35) : b === 4 ? 1 - A.p('pid4', 0.4) : 0
  const eqO = b === 3 ? A.p('tie3', 0.3) : b === 4 ? 1 - A.p('pid4', 0.4) : 0
  const eqPulse = pulseOf(A, 'tie4')
  // ---- ports
  const portHi = pulseOf(A, 'ethernet3', 1.2)
  const bswPortHi = k => (k === 't23' ? pulseOf(A, 'number4', 0.8) : pulseOf(A, 'number4', 0.8, 0.6)) + pulseOf(A, 'pid4', 1.2)
  const ownHi = pulseOf(A, 'own4', 1.2)
  const ring23 = b === 4 ? A.p('twentythree4', 0.3) : b >= 5 ? 1 - A.p('root5', 0.4) : 0
  const ports = {
    'BldgSW.t23': { hi: portHi + bswPortHi('t23') + ownHi, ring: ring23 },
    'BldgSW.t24': { hi: portHi + bswPortHi('t24') },
    'BldgSW2.t23': { hi: portHi + pulseOf(A, 'cabled4', 1.2) },
    'BldgSW2.t24': { hi: portHi },
  }
  // ---- roles: BldgSW2's Fa0/23 lights as the root port on b4 «cabled»; the rest on b5
  const roles = {}
  const rootRoleO = A.p('cabled4', 0.35)
  if (rootRoleO > 0.001) roles['BldgSW2.t23'] = { text: 'root port', o: rootRoleO, p: typeP(A, 'cabled4', 'root port', 0, 0.6), hi: pulseOf(A, 'cabled4', 1.2) + pulseOf(A, 'root5') }
  const desO = A.p('designated5', 0.35)
  if (desO > 0.001) { roles['BldgSW.t23'] = { text: 'designated', o: desO }; roles['BldgSW.t24'] = { text: 'designated', o: desO } }
  if (b >= 5 && A.on('neither5')) {
    const blk = A.on('blocking5')
    roles['BldgSW2.t24'] = blk
      ? { text: 'blocking', p: typeP(A, 'blocking5', 'blocking'), sub: 'alternate', subO: A.p('blocking5', 0.4, 0.2) }
      : { text: '?', o: A.p('neither5', 0.3) }
  }
  // ---- trunks
  const blocked = A.p('blocking5', 0.3)
  const blockAt = mix(0.5, P ? 0.94 : 0.917, A.p('blocking5', 0.6, 0.35))
  const towardRoot = b === 4 && A.on('same4') && !A.on('cant4', 0.6) ? 1 : 0
  const trunks = {
    t23: { hi: pulseOf(A, 'back0', 1.2) * 0.6 + pulseOf(A, 'same4', 1.4) + pulseOf(A, 'work6', 1.2) + pulseOf(A, 'cabled4', 1.2), flow: towardRoot, dir: -1 },
    t24: { hi: pulseOf(A, 'back0', 1.2) * 0.6 + pulseOf(A, 'same4', 1.4) + pulseOf(A, 'idle5', 1.2) + pulseOf(A, 'start5', 1.0) + pulseOf(A, 'idle6', 1.2) + pulseOf(A, 'work6', 1.2), flow: towardRoot, dir: -1, blocked, blockAt },
  }
  const swHi = pulseOf(A, 'back0', 1.2) + pulseOf(A, 'both0', 1.0)
  // ---- the command card (b1), typed on its spoken words: «command» "spanning-tree vlan", «list», «priority», «four»
  const cmdO = b === 1 ? A.p('command1', 0.35) : b === 2 ? 1 - A.p('vlan2', 0.4) : 0
  const kC = A.p('command1', 0.9, 0.1, x => x), kL = A.p('list1', 0.8, 0, x => x), kP = A.p('priority1', 0.4, 0, x => x), kF = A.p('four1', 0.3, 0, x => x)
  const cmdText = 'BldgSW(config)# spanning-tree vlan 1,10,20,30,99,999 priority 4096'
  const cmdP = (35 * kC + 17 * kL + 9 * kP + 5 * kF) / 66
  const fourHi = pulseOf(A, 'four1', 1.2)
  const useHi = pulseOf(A, 'use1', 1.0) + pulseOf(A, 'list1', 1.0)
  // ---- the CLI card (b6)
  const cliO = b === 6 ? A.p('show6', 0.35) : 0
  const labTagO = b === 6 ? A.p('lab6', 0.3) : 0
  const shortHi = b === 6 ? A.p('short6', 0.4) * (1 - A.p('job6', 0.5)) + pulseOf(A, 'short6', 1.0) * 0.4 : 0
  const clockO = b === 6 && A.on('time6') ? 1 : 0
  const nodes = {
    BldgSW: { hi: swHi + pulseOf(A, 'dana1', 1.2), sub: sub1.text, subP: sub1.p, subO, subWarn: sub1Warn, subHi: sub1Hi, root: rootO > 0.001 ? { o: rootO, hi: rootHi } : ghostA > 0.001 ? { o: ghostA, text: 'ROOT?', ghost: true } : null },
    BldgSW2: { hi: swHi, sub: sub2.text, subP: sub2.p, subO, subHi: sub2Hi, root: ghostB > 0.001 ? { o: ghostB, text: 'ROOT?', ghost: true } : null },
    LabPC: {}, ImagingPC: {},
  }
  const C = P ? [270, 456] : [480, 306]
  const C2 = P ? [270, 492] : [480, 346]
  // phone CLI lines
  const cliLines = P
    ? [
      { text: 'Lab 30 · BldgSW2#', y: 476, fill: SEC },
      { text: 'show spanning-tree vlan 30', y: 502, fill: SEC },
      { text: 'Port   Role Sts Cost', typed: typeP(A, 'lists6', 'Port   Role Sts Cost'), y: 532 },
      { text: 'Fa0/23 Root FWD 19', typed: typeP(A, 'root6', 'Fa0/23 Root FWD 19'), y: 560, marks: [{ sub: 'Root', kind: 'hl', o: shortHi }, { sub: 'FWD', kind: 'hl', o: shortHi }] },
      { text: 'Fa0/24 Altn BLK 19', typed: typeP(A, 'alternate6', 'Fa0/24 Altn BLK 19'), y: 588, marks: [{ sub: 'Altn', kind: 'hl', o: shortHi }, { sub: 'BLK', kind: 'hl', o: shortHi }] },
    ]
    : [
      { text: 'Interface  Role Sts Cost', typed: typeP(A, 'lists6', 'Interface  Role Sts Cost'), y: 390, fill: SEC },
      { text: 'Fa0/23     Root FWD 19', typed: typeP(A, 'root6', 'Fa0/23     Root FWD 19'), y: 420, marks: [{ sub: 'Root', kind: 'hl', o: shortHi }, { sub: 'FWD', kind: 'hl', o: shortHi }] },
      { text: 'Fa0/24     Altn BLK 19', typed: typeP(A, 'alternate6', 'Fa0/24     Altn BLK 19'), y: 450, marks: [{ sub: 'Altn', kind: 'hl', o: shortHi }, { sub: 'BLK', kind: 'hl', o: shortHi }] },
    ]
  const cmdLines = P
    ? [
      { text: 'BldgSW(config)#', typed: clamp(kC * 2), y: 466, fill: SEC },
      { text: 'spanning-tree vlan 1,10,20,30,99,999', typed: (19 * kC + 17 * kL) / 36, y: 494, marks: [{ sub: '1,10,20,30,99,999', kind: 'hl', o: useHi }] },
      { text: '  priority 4096', typed: (10 * kP + 5 * kF) / 15, y: 522, marks: [{ sub: '4096', kind: 'hl', o: fourHi }] },
    ]
    : [{ text: cmdText, typed: cmdP, y: 493, marks: [{ sub: '4096', kind: 'hl', o: fourHi }, { sub: '1,10,20,30,99,999', kind: 'hl', o: useHi }] }]
  const ownText = P ? "neighbor's port ID" : "neighbor's port ID (here: root)"
  return (
    <g>
      <StepsRail P={P} chips={rail} />
      {P
        ? <VPair t={t} reduced={A.reduced} nodes={nodes} cables={trunks} ports={ports} roles={roles} stubHi={pulseOf(A, 'routers1', 1.4)}
          cost={{ t23: { text: '19', o: costO }, t24: { text: '19', o: costO }, eq: { o: eqO, pulse: eqPulse } }} />
        : <SwitchPair P={P} t={t} reduced={A.reduced} links={2} nodes={nodes} trunks={trunks} ports={ports} roles={upperRoles(roles)}
          cost={{ t23: { text: '19', o: costO }, t24: { text: '19', o: costO }, eq: { o: eqO, pulse: eqPulse } }}
          stub={{ o: 1, text: 'to NewBldg + BldgR2', hi: pulseOf(A, 'routers1', 1.4) }} addrO={0} />}
      {!P && <LowerRoles roles={roles} />}
      {/* the b4 "higher" tag next to BldgSW's Fa0/24 */}
      <XTag x={P ? 374 : 352} y={P ? 198 : 271} text="higher" anchor="start" o={higherO} tone="soft" />
      {/* the b2 comparison chip, between the two bridge IDs */}
      <XTag x={P ? 420 : 480} y={P ? 268 : 248} text="4126 < 32798" o={ltO} tone="warn" />
      {/* center lane (phones: the lower band) */}
      <XTag x={C[0]} y={C[1]} text="for VLAN 30" o={vlanTagO} p={typeP(A, 'vlan0', 'for VLAN 30')} />
      <XTag x={C2[0]} y={C2[1]} text="MACs differ per file" o={packetTagO} p={typeP(A, 'packet0', 'MACs differ per file')} />
      <XTag x={C[0]} y={C[1]} text="100 Mbps each" o={hundredO} p={typeP(A, 'hundred3', '100 Mbps each')} />
      <XTag x={C[0] - 14} y={C[1]} text="bridge ID: same switch" o={bidO} dash x2={A.p('cant4', 0.3, 0.3)} tone="soft" />
      <XTag x={C[0]} y={C[1]} text={P ? 'port priority: same' : 'port priority: same on both'} o={prioO} p={typeP(A, 'change4', 'port priority: same on both')} />
      <XTag x={C[0]} y={C[1]} text={ownText} o={ownO} p={typeP(A, 'own4', ownText)} />
      <XTag x={P ? 270 : 480} y={P ? 456 : 330} text="job 1: why it blocks ✓" o={jobTagO} p={typeP(A, 'idle5', 'job 1: why it blocks ✓', 0, 1.0, true)} />
      {/* b1 command card */}
      <CmdCard P={P} x={P ? 24 : 40} y={P ? 440 : 460} w={P ? 492 : 880} h={P ? 98 : 50} lines={cmdLines} o={cmdO} />
      {/* b6 CLI card + lab tag + clock */}
      <CmdCard P={P} x={P ? 24 : 258} y={P ? 448 : 324} w={P ? 492 : 422} h={P ? 154 : 140} prompt={P ? undefined : 'BldgSW2# show spanning-tree vlan 30'} lines={cliLines} o={cliO} />
      {!P && <Label x={40} y={503} text="Lab 30 · steps 2–3" o={labTagO} p={typeP(A, 'lab6', 'Lab 30 · steps 2–3')} />}
      {clockO > 0 && (
        <g>
          <ClockGlyph x={P ? 420 : 576} y={P ? 424 : 496} />
          <Label x={P ? 442 : 598} y={P ? 431 : 503} text="30 s?" s={19} w={800} />
          <Burst x={P ? 420 : 576} y={P ? 424 : 496} s={A.since('time6')} r={16} reduced={A.reduced} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 11 · rstp — Thirty seconds, or one (stp-clock)
// ====================================================================================================================
const dotsOf = (lostFrom, lostTo, reveal = 1, pre = true) => {
  const out = []
  const all = []
  for (let s = 0; s <= 50; s += 2) all.push(s)
  const n = all.length
  all.forEach((s, i) => {
    const ok = !(s >= lostFrom && s <= lostTo)
    const o = s === 0 && pre ? 1 : clamp(reveal * n - i + 1)
    out.push({ s, ok: s === 0 && pre ? true : ok, o })
  })
  return out
}
function StpClockScene({ A, P }) {
  const b = A.b, t = A.t
  const G = stpGeo(P)
  // b5 «set»: the timeline steps back (chips + classic row dim to 30 %, the rest fades) and the VLAN trees lead (motion #13)
  const dim5 = 1 - 0.7 * A.p('naming5', 0.4)
  const low5 = 1 - A.p('naming5', 0.4)
  // ---- chips
  const ch = [{}, {}, {}, {}]
  if (A.on('earn0')) { ch[0] = { text: 'blocking', p: typeP(A, 'earn0', 'blocking') }; ch[3] = { text: 'forwarding', p: typeP(A, 'earn0', 'forwarding', 0.2) } }
  if (A.on('listening1')) ch[1] = { text: A.on('fifteen1') ? 'listening · 15 s' : 'listening', p: A.on('fifteen1') ? (9 + 7 * A.p('fifteen1', 0.4, 0, x => x)) / 16 : typeP(A, 'listening1', 'listening') }
  if (A.on('learning1')) ch[2] = { text: 'learning · 15 s', p: typeP(A, 'learning1', 'learning · 15 s') }
  ch[3].lit = A.p('last1', 0.3)
  ch[3].glow = pulseOf(A, 'last1', 1.2)
  ch[1].glow = pulseOf(A, 'fifteen1', 1.0)
  if (P && b === 4 && A.on('replaces4')) {
    ch[0].glow = pulseOf(A, 'replaces4', 0.8, 0.5)
    ch[1].glow = pulseOf(A, 'three4', 0.8)
    if (A.on('three4', 0.8)) { ch[0] = { ...ch[0], text: 'discarding', p: typeP(A, 'three4', 'discarding', 0.8) }; ch[1] = { ...ch[1], dim: A.p('three4', 0.4, 0.8) } }
  }
  if (P && b === 5) { ch[0] = { ...ch[0], text: 'discarding', p: 1 }; ch[1] = { ...ch[1], dim: 1 } }
  // the dim "disabled" state: classic 802.1D has five states (SME #1); shown on b4 «covers», merged into discarding
  const disO = b === 4 ? A.p('replaces4', 0.3) * (P ? 1 - 0.6 * A.p('three4', 0.4, 0.8) : 1) : b === 5 && P ? 0.4 : 0
  const disabled = { o: disO, glow: P ? pulseOf(A, 'replaces4', 0.8) : 0 }
  // ---- the classic band
  const gL = A.p('listening1', 0.8, 0, x => x), gR = A.p('learning1', 0.8, 0, x => x), gF = A.p('last1', 0.7, 0, x => x)
  const shift = b === 2 ? A.p('twenty2', 0.6) * (1 - A.p('itself2', 0.6)) : 0
  const off = 20 * shift
  const segs = []
  if (shift > 0.001) segs.push({ from: 0, to: off, text: P ? 'waiting ≤ 20 s' : 'waiting · up to 20 s', dashed: true, o: 1, textO: clamp(shift * 3 - 2) })
  if (gL > 0) segs.push({ from: off, to: off + 15 * gL, text: 'listening' })
  if (gR > 0) segs.push({ from: off + 15, to: off + 15 + 15 * gR, text: 'learning', glyph: A.p('table1', 0.9, 0, x => x) })
  if (gF > 0) segs.push({ from: off + 30, to: Math.min(50, off + 30 + 20 * gF), text: 'forwarding' })
  // ---- the bracket
  const brO = A.p('thirty2', 0.35)
  const wide = b === 2 ? A.p('fifty2', 0.5) * (1 - A.p('itself2', 0.6)) : 0
  const brText = b === 2 && A.on('fifty2') && !A.on('itself2') ? '30–50 s' : '≈ 30 s'
  const brTo = 30 + 20 * wide
  // ---- the ping rows
  const pingCO = A.p('ping2', 0.3)
  const repl = A.p('replies2', 0.7, 0, x => x)
  const pingC = { o: pingCO, dots: dotsOf(2, 28, repl), glow: pulseOf(A, 'before4', 1.4) + (b === 4 && A.on('before4') ? 0.5 : 0) }
  const pingR = { o: A.p('second3', 0.3), dots: dotsOf(2, 2, A.p('second3', 0.7, 0, x => x)), glow: pulseOf(A, 'after4', 1.2) + (b === 4 && A.on('after4') ? 0.5 : 0) }
  // ---- the rapid band
  const fwd = A.p('straight3', 0.3)
  const rsegs = []
  if (fwd > 0.001) {
    rsegs.push({ from: 0, to: 1, o: fwd })
    rsegs.push({ from: 1, to: 50, text: 'forwarding', o: fwd })
  }
  const rapid = { frameO: A.p('fixes3', 0.3), frameP: A.p('fixes3', 0.8, 0, x => x), segs: rsegs }
  // ---- labels
  const cLabel = { text: 'classic: 802.1D', p: typeP(A, 'classic0', 'classic: 802.1D'), o: A.p('classic0', 0.2) }
  const rLabel = { text: 'rapid: 802.1w', p: typeP(A, 'rapid3', 'rapid: 802.1w'), o: A.p('rapid3', 0.2), hi: pulseOf(A, 'rstp3', 1.2) + pulseOf(A, 'ieee4', 1.2) + pulseOf(A, 'pvst4', 1.0) }
  // ---- axis
  const axis = { o: 1, labelsO: A.p('fifteen1', 0.4), glow15: pulseOf(A, 'fifteen1', 1.2) }
  // ---- leader + rapid chips (desktop)
  // the ~1 s gap is detection + an immediate move to forwarding, not "discarding" (SME b)
  const leader = { o: A.p('second3', 0.3), text: 'recovery ≈ 1 s', p: typeP(A, 'second3', 'recovery ≈ 1 s') }
  const rchips = { o: A.p('discarding4', 0.3), p: A.p('discarding4', 1.0, 0, x => x), pulseFirst: pulseOf(A, 'replaces4', 0.8, 0.8) + pulseOf(A, 'replaces4', 0.8, 1.5) + pulseOf(A, 'three4', 0.8, 0.8) }
  // ---- the merge (desktop b4 «covers» → «listening»): copies of "disabled", "blocking" and "listening" fly onto "discarding"
  const flyKey = ['replaces4', 'replaces4', 'three4'], flyDelay = [0, 0.7, 0]
  const fly = i => (!P && b === 4 ? A.p(flyKey[i], 0.8, flyDelay[i], x => x * x * (3 - 2 * x)) : 0)
  const flyO = i => (!P && b === 4 && A.on(flyKey[i], flyDelay[i]) ? 1 - A.p(flyKey[i], 0.25, flyDelay[i] + 0.8) : 0)
  const flySrc = [[...G.dis.slice(0, 2), G.dis[2], G.dis[3], 'disabled'], [...G.chips[0], G.chipW, G.chipH, 'blocking'], [...G.chips[1], G.chipW, G.chipH, 'listening']]
  const RB = rchipBox()
  // ---- command card + comparison tag (b4)
  const cardO = A.p('start4', 0.35)
  const cmd = 'spanning-tree mode rapid-pvst'
  const cmdP = (19 * A.p('start4', 0.8, 0.2, x => x) + 10 * A.p('rapidpvst4', 0.5, 0, x => x)) / 29
  const gloss = ' = rapid, per VLAN'
  const glossP = typeP(A, 'vlan4', gloss)
  const pvHi = pulseOf(A, 'vlan4', 1.2)
  const cmpText = A.on('after4') ? 'lab: ≈ 30 s lost → 1–2 pings' : 'lab: ≈ 30 s lost'
  const cmpO = A.p('before4', 0.3)
  const cmpP = A.on('after4') ? 1 : typeP(A, 'before4', cmpText)
  // ---- the mini pair (top-right; phones under the rapid ping row)
  const miniO = 1
  const cutOnPair = A.p('fails0', 0.35) * (b === 2 ? 1 - A.p('further2', 0.4) + A.p('itself2', 0.4) : 1)
  const ghostO = !P && b === 2 ? A.p('further2', 0.4, 0.1) * (1 - A.p('itself2', 0.4)) : 0
  const pairTagO = (1 - (b === 2 ? A.p('further2', 0.3) * (1 - A.p('itself2', 0.4)) : 0)) * (1 - (!P ? A.p('ready3', 0.3) : 0))
  const readyO = !P ? A.p('ready3', 0.3) : 0
  const pairText = b === 2 && A.on('itself2') ? 'Lab 30: BldgSW2 Fa0/23 shutdown' : 'Lab 30 pair'
  const pairP = b === 2 && A.on('itself2') ? typeP(A, 'itself2', pairText) : 1
  // ---- b3: a new link between two switches: one proposes, the other agrees, it forwards at once
  const prO = b === 3 ? A.p('propose3', 0.3) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  const prP = A.p('propose3', 0.9, 0, x => x)
  const agP = A.p('agrees3', 0.9, 0, x => x)
  const fwdO = A.p('agrees3', 0.3, 0.9)
  const bpduO = A.p('spare0', 0.3) * (1 - A.p('stop2', 0.4))
  const lowHi = pulseOf(A, 'spare0', 1.2) + pulseOf(A, 'ready3', 1.4)
  const mini = P ? { x: 270, y: 495 } : { x: 790, y: 52 }
  const bandPulse = P ? pulseOf(A, 'further2', 1.2) : 0
  // ---- b5: three VLAN trees with DIFFERENT roots lead, the names go under them, the trees merge on «groups»
  const n5 = b === 5 ? 1 : 0
  const t1O = n5 * A.p('pvst5', 0.35)
  const t1Hi = pulseOf(A, 'vlan5', 1.2) + pulseOf(A, 'names5', 1.2) + (P ? pulseOf(A, 'bridge5', 1.2) : 0)
  const cbO = !P ? n5 * A.p('bridge5', 0.35) : 0
  const t2O = n5 * A.p('rapid5', 0.35)
  const t3O = n5 * A.p('mstp5', 0.35)
  const tagX = P ? 24 : 120
  const tagY = [420, 456, 492]
  const t1 = 'PVST+ · Cisco · one tree per VLAN'
  const t2 = 'Rapid PVST+ · the same, with RSTP'
  const t3 = P ? 'MSTP · 802.1s · VLANs grouped' : 'MSTP · 802.1s · VLANs grouped into a few trees'
  const treeCx = P ? [110, 270, 430] : [300, 480, 660]
  const treeCy = P ? 300 : 296
  const mid = treeCx[1]
  const gK = A.p('groups5', 1.2, 0, x => x * x * (3 - 2 * x))
  const roots = ['L', 'R', 'T']
  const trees = [0, 1, 2].map(i => ({
    cx: mix(treeCx[i], mid, gK), root: roots[i], label: `VLAN ${(i + 1) * 10}`,
    o: n5 * A.p('naming5', 0.35, 0.3 + i * 0.2) * (i === 0 ? 1 : 1 - clamp(gK * 1.5 - 0.5)),
    ring: pulseOf(A, 'roots5', 1.0, i * 0.25) + 1, labelO: 1 - gK,
  }))
  const mergedO = n5 * A.p('groups5', 0.4, 1.1)
  return (
    <g>
      <g opacity={dim5}>
        <StpClock P={P} chips={ch} cLabel={cLabel} rLabel={rLabel} disabled={disabled} lowO={low5}
          classic={{ frameO: 1, glow: bandPulse, segs, endMark: shift > 0.9 ? 1 : 0 }}
          rapid={rapid} axis={axis} bracket={{ o: brO, from: 0, to: brTo, text: brText }} pings={{ c: pingC, r: pingR }}
          leader={leader} rchips={rchips} />
      </g>
      <g opacity={low5}>
        {/* the merge copies */}
        {[0, 1, 2].map(i => {
          const mo = flyO(i)
          if (mo <= 0.001) return null
          const k = fly(i)
          const [x, y, w0, h0, label] = flySrc[i]
          const X0 = mix(x, RB.x, k), Y0 = mix(y, RB.y, k), W = mix(w0, RB.w, k), H = mix(h0, RB.h, k)
          return (
            <g key={i} opacity={mo}>
              <rect x={X0} y={Y0} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
              <Txt x={X0 + W / 2} y={Y0 + H / 2 + 7} s={19} w={800} o={1 - k}>{label}</Txt>
            </g>
          )
        })}
        {/* b3: proposal / agreement on a new link */}
        {prO > 0.001 && (() => {
          const y = P ? 610 : 441, xa = P ? 120 : 340, xb = P ? 420 : 540
          const a = xa + 26, z = xb - 26
          const pq = mix(a, z, prP), aq = mix(z, a, agP)
          return (
            <g opacity={prO} data-obj="proposal">
              <line x1={a} y1={y} x2={z} y2={y} stroke={fwdO > 0.5 ? PRI : SEC} strokeWidth="3" strokeDasharray={fwdO > 0.5 ? undefined : '8 6'} />
              <Dev type="switch" x={xa} y={y} s={0.45} />
              <Dev type="switch" x={xb} y={y} s={0.45} />
              {A.on('propose3') && prP < 1 && <Chip x={pq} y={y} s={P ? 0.7 : 0.75} parts={[{ t: 'proposal →', w: 120 }]} />}
              {A.on('agrees3') && agP < 1 && <Chip x={aq} y={y} s={P ? 0.7 : 0.75} parts={[{ t: '← agree', w: 96 }]} />}
              {fwdO > 0.001 && <Label x={P ? (a + z) / 2 : xb + 34} y={P ? y - 18 : y + 7} anchor={P ? 'middle' : 'start'} text="forwarding ✓" o={fwdO} />}
            </g>
          )
        })()}
        {/* command card */}
        <CmdCard P={P} x={P ? 24 : 120} y={P ? 560 : 480} w={P ? 492 : 570} h={P ? 58 : 36} o={cardO}
          lines={P
            ? [{ text: cmd, typed: cmdP, y: 584, marks: [{ sub: 'rapid-pvst', kind: 'hl', o: pvHi }] }, { text: gloss.trim(), typed: glossP, y: 608, o: A.p('vlan4', 0.2) }]
            : [{ text: cmd + (A.on('vlan4') ? gloss : ''), typed: A.on('vlan4') ? (cmd.length + gloss.length * glossP) / (cmd.length + gloss.length) : cmdP, y: 505, marks: [{ sub: 'rapid-pvst', kind: 'hl', o: pvHi }] }]} />
        <Label x={P ? 270 : 860} y={P ? 642 : 262} anchor={P ? 'middle' : 'end'} text={cmpText} p={cmpP} o={cmpO} />
        {/* the comparison and card belong to the lower block; the mini pair too */}
        {/* the mini pair */}
        <SwitchPair P={P} t={t} reduced={A.reduced} links={2} mini={mini} o={miniO}
          trunks={{ t23: { cut: cutOnPair }, t24: { hi: lowHi } }}
          flows={[{ link: 't23', o: bpduO, period: 1.2 }, { link: 't24', o: bpduO, period: 1.2, phase: 0.5, dir: -1 }]} />
        {!P && <Label x={650} y={59} anchor="end" text={pairText} p={pairP} o={miniO * pairTagO} />}
        {P && <Label x={270} y={544} anchor="middle" text={pairText} p={pairP} o={miniO * pairTagO} />}
        {readyO > 0.001 && <Tag x={664} y={56} text="spare: ready" anchor="end" tone="neutral" o={readyO} />}
        {ghostO > 0.001 && (
          <g opacity={ghostO}>
            <Dev type="switch" x={590} y={52} s={0.45} ghost={1} />
            <line x1={616} y1={52} x2={674} y2={52} stroke={SEC} strokeWidth="2.4" />
            {[-1, 1].map(sg => <line key={sg} x1={645 + sg * 8 - 3} y1={43} x2={645 + sg * 8 + 3} y2={61} stroke={WARN} strokeWidth="3" strokeLinecap="round" />)}
          </g>
        )}
      </g>
      {/* b5 naming: trees first, the names under them */}
      {n5 > 0 && (
        <g>
          {trees.map((tr, i) => <MiniTree key={i} cx={tr.cx} cy={treeCy} o={tr.o} root={tr.root} label={tr.label} labelO={tr.labelO} ring={tr.ring} />)}
          {mergedO > 0.001 && <Lt x={mid} y={treeCy + 60} s={19} w={800} o={mergedO}>instance 1: VLANs 10–30</Lt>}
          <Tag x={tagX} y={tagY[0]} text={t1} anchor="start" tone="neutral" o={t1O} p={typeP(A, 'pvst5', t1)} hi={t1Hi} />
          <Tag x={530} y={tagY[0]} text="4126 = 4096 + 30" anchor="start" tone="soft" mono o={cbO} p={typeP(A, 'bridge5', '4126 = 4096 + 30')} />
          <Tag x={tagX} y={tagY[1]} text={t2} anchor="start" tone="neutral" o={t2O} p={typeP(A, 'rapid5', t2)} hi={pulseOf(A, 'names5', 1.2, 0.2)} />
          <Tag x={tagX} y={tagY[2]} text={t3} anchor="start" tone="neutral" o={t3O} p={typeP(A, 'mstp5', t3)} hi={pulseOf(A, 'names5', 1.2, 0.4) + pulseOf(A, 'instead5', 1.0)} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 12 · edge — PortFast and BPDU guard (stp-edge)
// ====================================================================================================================
function StpEdge({ A, P }) {
  const b = A.b, t = A.t
  // b2 «behind»: on desktop the spare jack slides 70 right so LobbyPC has room beside the phone (motion #8)
  const jackK = !P ? (b === 2 ? A.p('behind2', 0.5) : b === 3 ? 1 - A.p('trusts3', 0.5) : 0) : 0
  const ovr = P ? 'edge' : { preset: 'edge', at: { Jack4: [800 + 70 * jackK, 360], LobbyPC: [700 + 40 * jackK, 360] } }
  const G = coreGeo(P, 'core', ovr)
  const N = G.nodes
  const mapO = 1 - A.p('angle6', 0.4)
  const wallO = A.p('angle6', 0.4, 0.3)
  // ---- names, dock chip
  const nameO = A.p('headquarters0', 0.4)
  const dockO = A.p('two0', 0.35) * mapO
  const doneK = A.on('done5')
  const dockText = doneK ? 'Desk ports ✓ · PortFast + BPDU guard' : 'Desk ports'
  const dockP = doneK ? typeP(A, 'done5', dockText, 0, 1.0, true) : typeP(A, 'two0', dockText)
  // ---- port tags
  const ids = ['fa1', 'fa2', 'fa3', 'fa4']
  const tagHi = id => {
    const i = ids.indexOf(id)
    let k = pulseOf(A, 'desk0', 0.8, i * 0.25) + pulseOf(A, 'desk2', 0.8, i * 0.2)
    if (id === 'fa1') k += pulseOf(A, 'mark2', 1.2)
    if (id === 'fa3') k += pulseOf(A, 'edge2', 0.9)
    return k
  }
  const ed = b === 4 ? A.p('errdisabled4', 0.4) : b === 5 ? 1 - A.p('no5', 0.5) : 0
  const healed = b === 5 && A.on('no5', 0.4)
  const portTags = {}
  ids.forEach(id => { portTags[id] = { text: `Fa0/${ids.indexOf(id) + 1}`, hi: tagHi(id) } })
  if (!P) {
    if (b === 4 && A.on('errdisabled4')) portTags.fa4 = { ...portTags.fa4, text2: 'err-disabled', p2: typeP(A, 'errdisabled4', 'err-disabled'), hi2: pulseOf(A, 'violation4', 1.0) + (A.on('violation4') ? 0.4 : 0) }
    if (b === 5) portTags.fa4 = { ...portTags.fa4, text2: healed ? '✓' : 'err-disabled', o2: healed ? A.p('no5', 0.3, 0.4) : 1 - A.p('no5', 0.3) }
  }
  // ---- devices + links
  const lobbyO = b === 2 ? A.p('behind2', 0.4) : b === 3 ? 1 - A.p('trusts3', 0.4) : 0
  const rogueO = b === 4 ? A.p('visitor4', 0.4) : b === 5 ? 1 - A.p('away5', 0.4) : 0
  const rogueNameO = b === 4 ? A.p('roguesw4', 0.3) : 1
  const nodes = {
    CoreSW: { nameO },
    StaffPC2: { nameO, hi: pulseOf(A, 'boots0', 1.2) + pulseOf(A, 'end1', 1.2) },
    ExamPC2: { nameO, hi: pulseOf(A, 'end1', 1.2) },
    Phone: { nameO },
  }
  if (lobbyO > 0.001) nodes.LobbyPC = { o: lobbyO, nameO: 1 }
  const fa1Flow = b === 0 ? A.p('boots0', 0.4) : 0
  const links = {
    fa1: { hi: pulseOf(A, 'boots0', 1.2), pulse: b === 0 ? A.p('boots0', 0.9, 0, x => x) : 0, flow: fa1Flow * (1 - A.p('listening0', 0.3)) },
    fa3: { hi: pulseOf(A, 'phones2', 1.4) },
    fa4: { hi: pulseOf(A, 'trusts3', 1.4) },
  }
  if (lobbyO > 0.001) links.pcport = { o: 1, p: A.p('behind2', 0.6, 0, x => x) }
  // ---- the port-state card
  let card = null
  const sc = (text, key, extra = {}) => ({ text, p: typeP(A, key, text), ...extra })
  if (b === 0 && A.on('listening0')) {
    const s = A.since('listening0') - 0.6
    const n = s < 0 ? 30 : Math.max(0, 30 - 5 * Math.floor(s / 0.3 + 1e-6))
    card = sc('Fa0/1 · listening → learning', 'listening0', { timer: { text: A.on('frame0') ? '0 s' : `${n} s` } })
  }
  if (b === 1) {
    card = { text: 'Fa0/1 · listening → learning', p: 1, timer: { text: '0 s' } }
    if (A.on('edge1')) card = sc('Fa0/1 · edge port', 'edge1')
    if (A.on('skip1')) card = sc('Fa0/1 · forwarding', 'skip1', { timer: { text: '0 s' } })
  }
  if (b === 2) {
    card = { text: 'Fa0/1 · forwarding', p: 1, timer: { text: '0 s' } }
    if (A.on('expect2')) card = sc('Fa0/1 · rapid spanning tree?', 'expect2')
    if (A.on('agree2')) card = sc("Fa0/1 · a PC can't agree", 'agree2')
    if (A.on('answer2')) card = sc('Fa0/1 · still waits', 'answer2', { timer: { text: '30 s' } })
    if (A.on('desk2')) card = sc('Fa0/1–4 · PortFast ✓', 'desk2')
  }
  if (b === 3) {
    card = { text: 'Fa0/1–4 · PortFast ✓', p: 1 }
    if (A.on('never3')) card = sc('PCs send no BPDUs', 'never3')
    if (A.on('down3')) card = sc('Fa0/4 · would shut down', 'down3', { warn: 1 })
  }
  if (b === 4) card = { text: 'Fa0/4 · would shut down', p: 1, warn: 1, o: 1 - A.p('visitor4', 0.3) }
  const stateCard = card ? { o: dflt(card.o) * (b === 0 ? A.p('listening0', 0.3) : 1), text: card.text, p: card.p, warn: card.warn, timer: card.timer ? { text: card.timer.text, o: 1 } : null, hi: b === 1 ? pulseOf(A, 'skip1', 1.0) : 0 } : null
  // ---- frames on fa1
  const fa1 = G.links.fa1
  const frame0 = b === 0 && A.on('frame0') ? clamp(0.5 + A.since('frame0') / 1.2) : null
  const frame1 = b === 1 && A.on('once1') ? A.p('once1', 0.8, 0, x => x) : null
  const frameAt = frame0 ?? frame1
  const frameO = frameAt != null ? (b === 1 ? 1 - A.p('end1', 0.4) : 1) : 0
  const frameOk = b === 1 ? A.p('once1', 0.3, 0.8) * (1 - A.p('end1', 0.4)) : 0
  // ---- ghost loop by StaffPC2 (b1 «loop»)
  const loopO = b === 1 ? A.p('loop1', 0.3) * (1 - A.p('portfast1', 0.4)) : 0
  const loopC = P ? [60, 244] : [118, 326]
  // ---- ghost switch at jack4 (b1 «switch», b3 «does»/«switch#2»)
  const ghostSw = b === 1 ? A.p('switch1', 0.3) : b === 2 ? 1 - A.p('expect2', 0.4) : b === 3 ? Math.max(A.p('does3', 0.3) * (1 - A.p('guard3', 0.4)), A.p('sw3', 0.3) * (1 - A.p('down3', 0.4))) : 0
  const neverO = b === 1 ? A.p('switch1', 0.3) : b === 2 ? 1 - A.p('expect2', 0.4) : 0
  const j4 = [N.Jack4.x, N.Jack4.y]
  // ---- b3 amber loop trace through the ghost switch (1 s)
  const loop3 = b === 3 && A.on('loop3') ? bumpK(A.since('loop3'), 1.3) : 0
  // ---- the handshake (b2)
  const hsO = b === 2 ? A.p('handshake2', 0.3) * (1 - A.p('portfast2', 0.4)) : 0
  const hsP = A.p('handshake2', 0.8, 0, x => x)
  // «proposal»: the switch's proposal runs down Fa0/1; «agree»: a "?" at the PC and no reply (neutral ✕ on the way back)
  const agreeO = b === 2 ? A.p('handshake2', 0.3, 0.4) * (1 - A.p('portfast2', 0.4)) : 0
  const noAnsO = b === 2 ? A.p('agree2', 0.3) * (1 - A.p('portfast2', 0.4)) : 0
  const off = P ? 16 : 22
  const u1 = [fa1[1][0] - fa1[0][0], fa1[1][1] - fa1[0][1]]
  const L1 = Math.hypot(u1[0], u1[1])
  const nrm = [-u1[1] / L1 * off, u1[0] / L1 * off]
  const hsA = [mix(fa1[0][0], fa1[1][0], 0.12) - nrm[0], mix(fa1[0][1], fa1[1][1], 0.12) - nrm[1]]
  const hsB = [mix(fa1[0][0], fa1[1][0], 0.82) - nrm[0], mix(fa1[0][1], fa1[1][1], 0.82) - nrm[1]]
  const retQ = pointAlong(fa1, 0.6)
  const agreeQ = [mix(fa1[0][0], fa1[1][0], P ? 0.3 : 0.36) - nrm[0] * 2.6, mix(fa1[0][1], fa1[1][1], P ? 0.3 : 0.36) - nrm[1] * 2.6]
  // ---- the BPDU chips (b3 ghost, b4 real)
  const fa4 = G.links.fa4
  const rev4 = [...fa4].reverse()
  const bp3 = b === 3 && A.on('arrives3') ? A.p('arrives3', 1.2, 0, x => x) : null
  const bp3O = b === 3 ? A.p('arrives3', 0.2) * (1 - A.p('down3', 0.4)) : 0
  const bp4 = b === 4 && A.on('four4') ? A.p('four4', 1.2, 0, x => x) : null
  const bp4O = b === 4 ? A.p('four4', 0.2) * (1 - A.p('errdisabled4', 0.4)) : 0
  // ---- CmdCard (portfast / bpduguard / recovery)
  const cardP = A.p('portfast1', 0.35)
  const recover = b === 5 && A.on('shut5')
  const header = P && b >= 2 && !recover && A.on('lab2')
  const cmdLines = []
  if (recover) {
    cmdLines.push({ text: 'interface FastEthernet0/4', typed: typeP(A, 'shut5', 'interface FastEthernet0/4') })
    cmdLines.push({ text: 'shutdown', typed: typeP(A, 'shut5', 'shutdown', 0.6) })
    cmdLines.push({ text: 'no shutdown', typed: typeP(A, 'no5', 'no shutdown'), o: A.p('no5', 0.2) })
  } else {
    // where to type them: the four desk ports at once (phone #17); phones fold the lab name into the same line
    const ir = P ? 'CoreSW(config)# interface range fa0/1-4' : 'interface range fa0/1 - 4'
    cmdLines.push({ text: ir, typed: typeP(A, 'portfast1', ir), fill: P ? PRI : SEC })
    cmdLines.push({ text: 'spanning-tree portfast', typed: typeP(A, 'portfast1', 'spanning-tree portfast', 0.6) })
    if (b >= 3 && A.on('guard3')) cmdLines.push({ text: 'spanning-tree bpduguard enable', typed: typeP(A, 'guard3', 'spanning-tree bpduguard enable') })
  }
  const pitch = P ? 22 : 30
  const cardY = P ? 72 : 84
  cmdLines.forEach((l, i) => { l.y = cardY + (P ? 21 : 32) + i * pitch })
  const cardH = Math.max(P ? 74 : 62, (P ? 21 : 32) + (cmdLines.length - 1) * pitch + (P ? 10 : 18))
  const cardO = cardP * mapO
  const cardHi = P ? pulseOf(A, 'portfast2', 1.2) : 0
  const rstpTagO = !P && b === 2 ? A.p('portfast2', 0.3) : !P && b === 3 ? 1 - A.p('trusts3', 0.4) : 0
  const labTagO = !P ? (b === 2 ? A.p('lab2', 0.3) : b >= 3 ? 1 : 0) * mapO : 0
  // ---- LogLine (b4) + the red dot pulse (b5)
  const logO = b === 4 ? A.p('logs4', 0.3) : b === 5 ? 1 - A.p('away5', 0.4) : 0
  const logP = A.p('logs4', 1.2, 0, x => x)
  const third = P && b >= 4 && A.on('errdisabled4') ? { text: 'Fa0/4: err-disabled', p: b === 4 ? typeP(A, 'errdisabled4', 'Fa0/4: err-disabled') : 1, glow: pulseOf(A, 'violation4', 1.0) + (b === 4 && A.on('violation4') ? 0.5 : 0) } : null
  const dotPulse = b === 5 ? pulseOf(A, 'stays5', 1.4) : 0
  const dotQ = pointAlong(fa4, 0.06)
  // ---- b6 wall loop
  const wl = {
    cableO: 1, cableP: A.p('patch6', 0.9, 0, x => x),

    stp: { text: 'spanning tree: on', o: A.p('on6', 0.3), p: typeP(A, 'on6', 'spanning tree: on') },
    ports: {
      // «both»: often both ports err-disable (SME a)
      a: b === 6 && A.on('both6')
        ? { text: 'err-disabled', o: 1, p: typeP(A, 'both6', 'err-disabled'), tone: 'fault', dot: A.p('both6', 0.3) }
        : { text: 'BPDU guard', o: A.p('guard6', 0.3), p: typeP(A, 'guard6', 'BPDU guard') },
      b: A.on('errdisables6')
        ? { text: 'err-disabled', o: 1, p: typeP(A, 'errdisables6', 'err-disabled'), tone: 'fault', dot: A.p('errdisables6', 0.3) }
        : { text: 'BPDU guard', o: A.p('guard6', 0.3), p: typeP(A, 'guard6', 'BPDU guard', 0.2) },
    },
    bpdu: b === 6 && A.on('own6') ? { o: 1 - A.p('errdisables6', 0.3), u: A.on('back6') ? mix(0.3, 1, A.p('back6', 1.4, 0, x => x)) : 0.3 * A.p('own6', 1.0, 0, x => x) } : null,
  }
  const stormO = b === 6 && A.on('storm6') ? 1 : 0
  const WG = wallGeo(P)
  const deskHi = pulseOf(A, 'desk6', 1.2)
  const fq = frameAt != null ? pointAlong(fa1, frameAt) : null
  const bq3 = bp3 != null ? pointAlong(rev4, bp3) : null
  const bq4 = bp4 != null ? pointAlong(rev4, bp4) : null
  return (
    <g>
      <g opacity={mapO}>
        <CoreMap P={P} t={t} reduced={A.reduced} layout="core" portTagAt="device" nodes={nodes} links={links} portTags={portTags}
          jack4={{ o: 1, hi: pulseOf(A, 'trusts3', 1.2) }} rogue={{ o: rogueO, nameO: rogueNameO }} cross={0} overrides={ovr}
          errdisabled={{ fa4: ed }} stateCard={stateCard} />
        {dotPulse > 0.001 && <circle cx={dotQ[0]} cy={dotQ[1]} r={10 + 6 * dotPulse} fill={FAULT} opacity={0.35 * dotPulse} />}
        {/* ghost loop by StaffPC2 */}
        {loopO > 0.001 && (() => {
          // a small loop arrow, crossed out: "no loop" (motion nice: the dashed ring read like a fault)
          const r = P ? 20 : 24, [cx, cy] = loopC
          const a0 = -0.35 * Math.PI, a1 = 1.45 * Math.PI
          const sp = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], ep = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)]
          return (
            <g opacity={loopO}>
              <path d={`M ${sp[0]} ${sp[1]} A ${r} ${r} 0 1 1 ${ep[0]} ${ep[1]}`} fill="none" stroke={SEC} strokeWidth="2.6" />
              <path d={`M ${ep[0] - 8} ${ep[1] - 4} L ${ep[0]} ${ep[1]} L ${ep[0] - 2} ${ep[1] + 9}`} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <XBadge x={cx} y={cy} s={0.55} tone="neutral" />
              <Label x={P ? 26 : cx} y={cy + r + 24} anchor={P ? 'start' : 'middle'} text="no loop" />
            </g>
          )
        })()}
        {/* the ghost switch at jack4 */}
        {ghostSw > 0.001 && <Dev type="switch" x={j4[0]} y={j4[1]} s={P ? 0.6 : 0.8} ghost={1} o={ghostSw} />}
        {ghostSw > 0.001 && b === 1 && <XBadge x={j4[0] + (P ? 38 : 52)} y={j4[1] - (P ? 18 : 22)} s={0.6} tone="neutral" o={ghostSw} />}
        {neverO > 0.001 && (P
          ? <g opacity={neverO}><Label x={466} y={244} anchor="middle" text="never to" /><Label x={466} y={268} anchor="middle" text="a switch" /></g>
          : <XTag x={808} y={270} text="never to a switch" o={neverO} p={typeP(A, 'switch1', 'never to a switch', 0, 1.2, true)} />)}
        {loop3 > 0.001 && (() => {
          const a = fa4[0], z = [j4[0], j4[1] - 12]
          const bulge = P ? 40 : 60
          const d = `M ${a[0]} ${a[1]} L ${z[0]} ${z[1]} Q ${z[0] + bulge} ${(a[1] + z[1]) / 2} ${a[0] + (P ? 20 : 30)} ${a[1]}`
          return <path d={d} fill="none" stroke={WARN} strokeWidth="4" strokeDasharray="10 7" opacity={loop3} />
        })()}
        {/* the handshake that a PC can't answer */}
        {hsO > 0.001 && (
          <g opacity={hsO}>
            <Arw a={hsA} b={hsB} p={hsP} c={PRI} w={2.6} dash="7 5" />
            {agreeO > 0.001 && <XTag x={agreeQ[0]} y={agreeQ[1]} text="proposal" o={agreeO} p={typeP(A, 'handshake2', 'proposal', 0.4)} />}
            {noAnsO > 0.001 && <XBadge x={retQ[0]} y={retQ[1]} s={0.6} tone="neutral" o={noAnsO} />}
            {noAnsO > 0.001 && <XTag x={N.StaffPC2.x + (P ? 36 : 50)} y={N.StaffPC2.y - (P ? 34 : 40)} text="?" o={noAnsO} tone="soft" />}
          </g>
        )}
        {/* frames / BPDUs */}
        {fq && frameO > 0.001 && <Rider P={P} x={fq[0]} y={fq[1]} text="frame" o={frameO} />}
        {frameOk > 0.001 && <Check x={N.StaffPC2.x + (P ? 34 : 44)} y={N.StaffPC2.y - (P ? 30 : 34)} s={0.7} o={frameOk} />}
        {bq3 && bp3O > 0.001 && <g opacity={0.7}><Rider P={P} x={bq3[0]} y={bq3[1]} text="BPDU" o={bp3O} /></g>}
        {bq4 && bp4O > 0.001 && <Rider P={P} x={bq4[0]} y={bq4[1]} text="BPDU" o={bp4O} />}
        {/* command card + tags */}
        <CmdCard P={P} x={P ? 24 : 40} y={cardY} w={P ? 492 : 364} h={cardH} lines={cmdLines} o={cardO} hi={cardHi} title={header ? 'Lab 31 · step 4' : undefined} titleO={header ? A.p('lab2', 0.3) : 0} />
        {!P && <Label x={40} y={222} text="RSTP: PortFast = edge port" o={rstpTagO} p={typeP(A, 'portfast2', 'RSTP: PortFast = edge port')} />}
        {!P && <Label x={920} y={114} anchor="end" text="Lab 31 · step 4" o={labTagO} p={b === 2 ? typeP(A, 'lab2', 'Lab 31 · step 4') : 1} />}
        <LogLine P={P} o={logO} p={logP} third={third} />
        <DockChip P={P} text={dockText} p={dockP} o={dockO} mark={doneK ? 'done' : 'open'} />
      </g>
      {wallO > 0.001 && deskHi > 0.001 && ['a', 'b'].map(k => <path key={k} d={dOf(WG.cables[k])} fill="none" stroke={WARN} strokeWidth="12" strokeLinecap="round" opacity={0.35 * deskHi * wallO} />)}
      {wallO > 0.001 && <WallLoop P={P} t={t} reduced={A.reduced} o={wallO} {...wl} />}
      {stormO > 0 && <XTag x={P ? 270 : 480} y={500} text="storm" dash tone="soft" x2={1} />}
    </g>
  )
}

// ====================================================================================================================
// 13 · lacp — Two cables, one link (lag-bundle)
// ====================================================================================================================
// a small "what spanning tree sees" inset / the miscabled-bundle inset: two (or three) mini switches in a framed box
function MiniSw({ x, y, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return <Dev type="switch" x={x} y={y} s={0.42} o={o} hi={hi} />
}
function SeesInset({ P, o = 1, linkHi = 0, ok = 0 }) {
  if (o <= 0.001) return null
  const box = P ? [24, 446, 516, 544] : [560, 440, 920, 528]
  const a = P ? [130, 516] : [640, 502], z = P ? [410, 516] : [840, 502]
  return (
    <g opacity={o} data-obj="sees inset">
      <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={(box[0] + box[2]) / 2} y={box[1] + 26} s={19} w={800}>what spanning tree sees</Txt>
      {linkHi > 0.001 && <line x1={a[0] + 24} y1={a[1]} x2={z[0] - 24} y2={z[1]} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={0.35 * clamp(linkHi)} />}
      <line x1={a[0] + 24} y1={a[1]} x2={z[0] - 24} y2={z[1]} stroke={SEC} strokeWidth="6" strokeLinecap="round" />
      <MiniSw x={a[0]} y={a[1]} />
      <MiniSw x={z[0]} y={z[1]} />
      <Tag x={(a[0] + z[0]) / 2 - (ok > 0.001 ? 18 : 0)} y={a[1]} text="Po1" anchor="middle" tone="neutral" />
      {ok > 0.001 && <Check x={(a[0] + z[0]) / 2 + 34} y={a[1]} s={0.8} o={ok} />}
    </g>
  )
}
function LagBundle({ A, P }) {
  const b = A.b, t = A.t
  const G = pairGeo(P, 'p2')
  // the picture: the pair (b0–b2, b6–b7), the table (b3–b5)
  const pairO = b <= 2 ? (b === 2 ? 1 : 1) : b === 3 ? 1 - A.p('agree3', 0.4) : b >= 6 ? A.p('lab6', 0.4, 0.3) : 0
  const tableO = b === 3 ? A.p('agree3', 0.4, 0.3) : b === 4 || b === 5 ? 1 : b === 6 ? 1 - A.p('lab6', 0.4) : 0
  // ---- roles (b0–b1, fade on b2 «sees»), ROOT, subs
  const roleO = b <= 1 ? 1 : b === 2 ? 1 - A.p('sees2', 0.4) : 0
  const ghost3 = b === 0 ? A.p('more0', 0.3) * (1 - A.p('extra0', 0.4, 1.0)) : 0
  const laneO = 1 - ghost3
  const roleHi = pulseOf(A, 'election0', 1.2)
  const roles = {}
  if (roleO > 0.001) {
    roles['BldgSW2.t23'] = { text: 'root port', o: roleO, hi: roleHi }
    roles['BldgSW2.t24'] = { text: 'blocking', sub: P ? 'alternate' : undefined, o: roleO * laneO, hi: roleHi }
    roles['BldgSW.t23'] = { text: 'designated', o: roleO }
    roles['BldgSW.t24'] = { text: 'designated', o: roleO * laneO }
  }
  const ports = {
    'BldgSW.t23': { hi: pulseOf(A, 'twentyfour6', 1.2) },
    'BldgSW.t24': { o: laneO, hi: pulseOf(A, 'twentyfour6', 1.2) },
    'BldgSW2.t23': { hi: pulseOf(A, 'twentyfour6', 1.2) },
    'BldgSW2.t24': { o: laneO, hi: pulseOf(A, 'twentyfour6', 1.2) },
  }
  // ---- t24: blocked until b2 «blocks»
  const blocked = b <= 1 ? 1 : b === 2 ? 1 - A.p('blocks2', 0.4) : 0
  const flowsOn = b === 2 ? A.p('both2', 0.3) : b === 7 ? A.p('traffic7', 0.3) : 0
  const flows = flowsOn > 0.001 ? [
    { link: 't23', dir: -1, text: 'upload', fat: true, o: flowsOn, phase: 0 },
    { link: 't24', dir: -1, text: 'upload', fat: true, o: flowsOn, phase: 0.5 },
  ] : []
  const trunks = {
    t23: { hi: pulseOf(A, 'cables2', 1.2) },
    t24: { blocked, blockAt: P ? 0.94 : 0.917, hi: pulseOf(A, 'idle0', 1.2) + pulseOf(A, 'cables2', 1.2) },
  }
  // ---- the bundle hull (b1 on) + its label
  const hullP = A.p('bundles1', 0.8, 0, x => x)
  const hullO = b >= 1 ? 1 : 0
  const labelO = b === 1 ? A.p('po1', 0.3) : b === 2 ? 1 : b >= 6 ? 1 : 0
  // ---- center tags
  const C = P ? [270, 456] : [480, 353]
  const aggText = b === 1 && A.on('etherchannel1') ? 'EtherChannel (Cisco)' : 'link aggregation'
  const aggO = b === 0 ? A.p('aggregation0', 0.3) : b === 1 ? 1 - A.p('po1', 0.3) : 0
  const aggP = b === 1 && A.on('etherchannel1') ? typeP(A, 'etherchannel1', aggText) : typeP(A, 'aggregation0', aggText, 0, 1.2, true)
  const lagO = b === 1 ? A.p('lag1', 0.3) : b === 2 ? 1 - A.p('sees2', 0.4) : 0
  const nicO = b === 1 ? (A.on('teaming1') ? 1 : 0) : b === 2 ? 1 - A.p('sees2', 0.4) : 0
  // ---- the inset (b2)
  const insetO = b === 2 ? A.p('sees2', 0.4) : b === 3 ? 1 - A.p('agree3', 0.4) : 0
  // ---- the ghost third cable (b0)
  const gy = P ? 226 : 252
  const gx0 = G.links.t23[0][0], gx1 = G.links.t23[1][0]
  // ---- method table rows
  const rows = [
    {
      o: P ? A.p('agree3', 0.4, 0.30) : A.p('three3', 0.3),
      name: { text: 'LACP', p: typeP(A, 'lacp3', 'LACP') },
      std: [
        { text: A.on('ad3') ? 'open standard · IEEE 802.3ad' : 'open standard', p: A.on('ad3') ? (13 + 15 * A.p('ad3', 0.6, 0, x => x)) / 28 : typeP(A, 'standard3', 'open standard'), o: A.p('standard3', 0.2) },
        { text: '→ now 802.1AX', p: typeP(A, 'ax3', '→ now 802.1AX'), o: A.p('ax3', 0.2) },
      ],
      modes: P
        ? [{ text: A.on('passive3') ? 'active (starts) · passive (answers)' : 'active (starts)', p: A.on('passive3') ? (15 + 20 * A.p('passive3', 0.8, 0, x => x)) / 35 : typeP(A, 'active3', 'active (starts)'), o: A.p('active3', 0.2) }]
        : [
          { text: 'active (starts)', p: typeP(A, 'active3', 'active (starts)'), o: A.p('active3', 0.2) },
          { text: 'passive (answers)', p: typeP(A, 'passive3', 'passive (answers)'), o: A.p('passive3', 0.2) },
        ],
    },
    {
      o: P ? A.p('agree3', 0.4, 0.45) : A.p('three3', 0.3, 0.15),
      name: { text: P ? 'PAgP · Cisco only' : 'PAgP', p: typeP(A, 'pagp5', 'PAgP · Cisco only') },
      std: P ? [] : [{ text: 'Cisco only', p: typeP(A, 'pagp5', 'Cisco only', 0.3), o: A.p('pagp5', 0.2) }],
      modes: [
        { text: P && A.on('des5') ? 'desirable · auto · ≥ 1 desirable' : 'desirable · auto', p: P && A.on('des5') ? (16 + 16 * A.p('des5', 0.6, 0, x => x)) / 32 : typeP(A, 'desirable5', 'desirable · auto'), o: A.p('desirable5', 0.2) },
        ...(P ? [] : [{ text: '≥ 1 desirable', p: typeP(A, 'des5', '≥ 1 desirable'), o: A.p('des5', 0.2) }]),
      ],
    },
    {
      o: P ? A.p('agree3', 0.4, 0.60) : A.p('three3', 0.3, 0.3),
      name: { text: P ? 'static · no negotiation' : 'static', p: typeP(A, 'static5', 'static · no negotiation') },
      std: P ? [] : [{ text: 'no negotiation', p: typeP(A, 'static5', 'no negotiation', 0.3), o: A.p('static5', 0.2) }],
      modes: [{ text: 'on · on', p: A.on('on5') ? 1 : 0, o: A.on('on5') ? 1 : 0 }],
    },
  ]
  // ---- mode grid (b4)
  const gridO = b === 4 ? A.p('trap4', 0.4) : b === 5 ? 1 - A.p('pagp5', 0.4) : 0
  const okC = i => (A.on('active4', i * 0.2) ? 1 : 0)
  const cells = { pp: { o: A.p('passive4', 0.3) }, aa: { ok: 1, o: okC(0) }, ap: { ok: 1, o: okC(1) }, pa: { ok: 1, o: okC(2) } }
  const capText = b === 4 && A.on('active4') ? 'at least one active' : 'no one asks'
  const capO = b === 4 ? A.p('asks4', 0.3) : b === 5 ? 1 - A.p('pagp5', 0.4) : 0
  const caption = { text: capText, o: capO, p: b === 4 && A.on('active4') ? 1 : typeP(A, 'asks4', 'no one asks') }
  // ---- b6–b7 the lab card
  const labTagO = !P && b >= 6 ? A.p('lab6', 0.3, 0.3) : 0
  const card6 = b === 6 && A.on('channelgroup6')
  const card7 = b === 7
  const cardO = b === 6 ? A.p('channelgroup6', 0.35) : b === 7 ? 1 : 0
  const sumOn = b === 6 && A.on('summary6')
  const outLine = '1  Po1(SU)  LACP  Fa0/23(P) Fa0/24(P)'
  const suHi = pulseOf(A, 'use6', 1.2) + (b === 6 && A.on('use6') ? 0.4 : 0) * (1 - A.p('bundled6', 0.4))
  const pHi = pulseOf(A, 'bundled6', 1.0) + (b === 6 && A.on('bundled6') ? 0.4 : 0)
  let cLines = []
  if (card6 && !sumOn) cLines = [{ text: 'channel-group 1 mode active', typed: typeP(A, 'channelgroup6', 'channel-group 1 mode active') }]
  if (sumOn) {
    cLines = [
      { text: 'show etherchannel summary', typed: typeP(A, 'summary6', 'show etherchannel summary') },
      { text: outLine, typed: typeP(A, 'summary6', outLine, 0.6, 1.2), marks: [{ sub: '(SU)', kind: 'hl', o: suHi }, { sub: '(P)', nth: 0, kind: 'hl', o: pHi }, { sub: '(P)', nth: 1, kind: 'hl', o: pHi }] },
    ]
    if (P && A.on('use6')) cLines.push({ text: 'S = layer 2 · U = in use', typed: typeP(A, 'use6', 'S = layer 2 · U = in use'), fill: SEC })
  }
  if (card7) {
    cLines = A.on('spanningtree7')
      ? [{ text: 'BldgSW# show spanning-tree vlan 30', typed: typeP(A, 'spanningtree7', 'BldgSW# show spanning-tree vlan 30') }, { text: 'Po1  Desg  FWD', typed: typeP(A, 'spanningtree7', 'Po1  Desg  FWD', 0.8) }]
      : [{ text: 'show etherchannel summary', typed: 1 }, { text: outLine, typed: 1 }]
  }
  if (P && cardO > 0.001) cLines = [{ text: 'Lab 30 · step 5', fill: SEC, typed: 1 }, ...cLines]
  const cardY = P ? 446 : (cLines.length > 1 ? 446 : 460)
  cLines.forEach((l, i) => { l.y = cardY + (P ? 26 : 30) + i * (P ? 28 : 28) })
  const cardH = (P ? 26 : 30) + (cLines.length - 1) * 28 + 16
  const suTagO = !P ? (b === 6 ? A.p('use6', 0.3) : b === 7 ? 1 - A.p('spanningtree7', 0.3) : 0) : 0
  const okO = b === 7 ? A.p('nothing7', 0.35) : 0
  const howO = b === 7 ? A.p('share7', 0.3) : 0
  const doneK = A.on('done7')
  const dockText = doneK ? 'Imaging room ✓ · LACP Po1' : 'Imaging room'
  // lacp b0 «back»: "Back to the imaging room, and job one"
  const dockO = A.p('back0', 0.35)
  const dockP = doneK ? 1 : typeP(A, 'back0', 'Imaging room')
  const phoneSub = '4126 · root'
  const nodes = {
    BldgSW: { sub: phoneSub, subO: 1, root: { o: 1 } },
    BldgSW2: { sub: '32798', subO: 1 },
    LabPC: {}, ImagingPC: {},
  }
  return (
    <g>
      <DockChip P={P} text={dockText} p={dockP} o={dockO} mark={doneK ? 'done' : 'open'} hi={pulseOf(A, 'done7', 1.0)} />
      {labTagO > 0.001 && <Label x={920} y={53} anchor="end" text="Lab 30 · step 5" o={labTagO} />}
      <g opacity={pairO}>
        {P
          ? <VPair t={t} reduced={A.reduced} nodes={nodes} cables={trunks} ports={ports} roles={roles} flows={flows}
            bundle={hullO ? { o: 1, p: b === 1 ? hullP : 1, glow: pulseOf(A, 'logical1', 1.4), labelO, labelAt: [228, 274, 'end'] } : undefined}
            ghost={{ o: ghost3, stop: A.p('extra0', 0.3) }} />
          : <SwitchPair P={P} t={t} reduced={A.reduced} links={2} nodes={nodes} trunks={trunks} ports={ports} roles={upperRoles(roles)}
            bundle={hullO ? { o: 1, p: b === 1 ? hullP : 1, glow: pulseOf(A, 'logical1', 1.4) + pulseOf(A, 'agree7', 1.2), labelO: 0 } : undefined}
            flows={flows} stub={{ o: 1, text: 'to NewBldg + BldgR2' }} addrO={0} />}
        {/* desktop: the Po1 label sits under the lower role pills (they now sit under the Fa0/24 labels; motion N5) */}
        {!P && hullO > 0 && <Label x={480} y={353} anchor="middle" text="Po1 · port channel 1" o={labelO} s={20} w={800} />}
        {!P && <LowerRoles roles={roles} />}
        {!P && ghost3 > 0.001 && (
          <g opacity={ghost3}>
            <line x1={gx0} y1={gy} x2={gx1} y2={gy} stroke={SEC} strokeWidth="2.4" strokeDasharray="6 7" />
            <XBadge x={(gx0 + gx1) / 2} y={gy} s={0.6} tone="neutral" o={A.p('extra0', 0.3)} />
          </g>
        )}
        <XTag x={C[0]} y={C[1]} text={aggText} o={aggO} p={aggP} />
        {!P && <XTag x={400} y={388} text="LAG" o={lagO} />}
        {!P && <XTag x={452} y={388} anchor="start" text="NIC teaming (servers)" o={nicO} />}
        {P && <XTag x={270} y={492} text={nicO > 0.5 ? 'LAG · NIC teaming' : 'LAG'} o={lagO} />}
        <SeesInset P={P} o={insetO} linkHi={pulseOf(A, 'onelink2', 1.2)} ok={A.p('loop2', 0.3)} />
        <XTag x={480} y={392} text="S = layer 2 · U = in use" o={suTagO} p={typeP(A, 'use6', 'S = layer 2 · U = in use')} />
        {okO > 0.001 && <Check x={P ? 270 : 480} y={P ? 262 : 170} s={0.85} o={okO} />}
        <XTag x={P ? 310 : 480} y={P ? 262 : 392} anchor={P ? 'start' : 'middle'} text="how?" o={howO} tone="soft" />
      </g>
      <g opacity={tableO}>
        <MethodTable P={P} rows={rows} headO={A.p('agree3', 0.4, 0.3)} />
        <ModeGrid P={P} o={gridO} cells={cells} caption={caption} />
      </g>
      <CmdCard P={P} x={P ? 24 : 40} y={cardY} w={P ? 492 : 880} h={cardH} lines={cLines} o={cardO} />
    </g>
  )
}

// ====================================================================================================================
// 14 · hashing — One conversation, one cable (lag-hash)
// ====================================================================================================================
function LagHash({ A, P }) {
  const b = A.b, t = A.t
  const G = pairGeo(P, 'p2')
  // ---- the hull + its label (cleared at b7's start: the "on" what-if is a different bundle)
  const labelO = b === 0 ? 1 - A.p('hash0', 0.4) : b === 6 ? A.p('capacity6', 0.3) : b === 7 ? 1 - A.p('#7', 0.4) : 0
  const labelText = b >= 6 ? (P ? 'Po1 · 100 now' : 'Po1 · 100 Mbps now') : P ? 'Po1' : 'Po1 · port channel 1'
  const hullGlow = pulseOf(A, 'agree7', 1.2)
  // ---- HashBox (b0 «hash» → b3; dimmed, not removed, on b3 «many»; gone on «huge»)
  const hbO = b === 0 ? A.p('hash0', 0.4) : b === 1 || b === 2 ? 1 : b === 3 ? (1 - 0.65 * A.p('many3', 0.4)) * (1 - A.p('huge3', 0.4)) : 0
  let boxText = 'hash'
  if (b === 0 && A.on('mac0')) boxText = 'hash\nMAC · IP'
  if (b === 0 && A.on('tcp0')) boxText = P ? 'hash\nMAC · IP · (TCP/UDP)' : 'hash\nMAC · IP · (TCP/UDP ports)'
  if (b >= 1) boxText = P ? 'hash → cable' : 'hash: last bits → cable'
  const boxShown = b === 1 && !A.on('simple1') ? (P ? 'hash\nMAC · IP · (TCP/UDP)' : 'hash\nMAC · IP · (TCP/UDP ports)') : boxText
  const boxP = b === 1 && A.on('simple1') ? typeP(A, 'simple1', boxText) : 1
  let src = { text: 'source', p: 1 }
  let dst = { text: 'destination', p: 1 }
  if (b >= 1 && A.on('source1')) src = retype(A, 'source1', 'source', 'src …?')
  if (b >= 1 && A.on('destination1')) dst = retype(A, 'destination1', 'destination', 'dst …?')
  if (b >= 2) { src = { text: 'src …?', p: 1 }; dst = { text: 'dst …?', p: 1 } }
  if (b >= 2 && A.on('one2')) src = retype(A, 'one2', 'src …?', 'ImagingPC …1')
  if (b >= 2 && A.on('labpc2')) dst = retype(A, 'labpc2', 'dst …?', 'LabPC …1')
  if (b >= 2 && A.on('gateway2')) dst = retype(A, 'gateway2', 'LabPC …1', 'gateway …0')
  const inO = b === 0 ? A.p('addresses0', 0.4) : 1
  const inP = b === 0 ? A.p('addresses0', 0.6, 0.2) : 1
  const ruleText = A.on('differ1') ? 'same → 0 · different → 1' : 'same → 0'
  const rule = { text: ruleText, o: A.p('same1', 0.3), p: A.on('differ1') ? (8 + 16 * A.p('differ1', 0.5, 0, x => x)) / 24 : typeP(A, 'same1', 'same → 0') }
  const example = { o: b === 2 ? A.p('say2', 0.3) : b === 3 ? 1 : 0 }
  const outTo = b === 2 && A.on('two2') ? 't24' : 't23'
  const out = b === 2 && A.on('zero2') ? { text: A.on('two2') ? '1' : '0', o: 1 } : null
  const arrow = { o: P ? 0 : b === 0 ? (A.on('cable0') ? 1 : 0) : 1, to: outTo, p: 1, label: b === 0 ? '→ cable' : null }
  const boxGlow = b === 3 && A.on('always3') && !A.on('many3') ? 0.5 + 0.5 * Math.sin(A.since('always3') * Math.PI * 2 / 1.6) : 0
  // ---- the key inside the box (b1 «zero#2» / «two») + "1" / "2" badges on the cables (motion #2)
  const k0 = A.p('zero1', 0.3), k1 = b === 1 ? (A.on('two1') ? 1 : 0) : b > 1 ? 1 : 0
  const legend = b >= 1 ? (P
    ? [{ text: '0 → cable 1', o: k0, hi: pulseOf(A, 'zero2', 1.0) }, { text: '1 → cable 2', o: k1, hi: pulseOf(A, 'two2', 1.0) }]
    : [{ text: k1 ? '0 → cable 1 · 1 → cable 2' : '0 → cable 1', o: k0, p: 1, hi: pulseOf(A, 'zero2', 1.0) + pulseOf(A, 'two2', 1.0) }]) : null
  const badge1O = A.p('zero1', 0.3), badge2O = k1 * (b === 7 ? 1 - A.p('miscabled7', 0.3) : 1)
  // badges sit just outside the bundle (above cable 1, below cable 2), on a short tick, so riding chips never cover them
  const bq = P ? { 1: [214, 262, 248, 'x'], 2: [326, 262, 292, 'x'] } : { 1: [600, 170, 196], 2: [600, 250, 224] }
  const badgeHi = n => (n === 1 ? pulseOf(A, 'zero2', 1.0) : pulseOf(A, 'two2', 1.0)) + (P && b === 0 && A.on('cable0') && n === 1 ? 0.6 : 0)
  // ---- the frame that does NOT split (b0 «split», motion #14): "frame" → a dashed cut → "½ | ½" heading for both cables → ⊗
  const splitO = b === 0 && A.on('split0') ? 1 - A.p('split0', 0.4, 2.4) : 0
  const cutK = A.p('split0', 0.3, 0.7), splitK = A.p('split0', 0.6, 1.0)
  const sx = P ? 270 : 480, sy = P ? 470 : 268
  const fw = P ? 110 : 130, fh = P ? 34 : 36
  // ---- riding chips
  const flows = []
  const convO = b === 2 ? 1 : b === 3 ? 1 - A.p('many3', 0.2) : 0
  if (convO > 0.001) {
    if (b === 3 && A.on('order3')) {
      ;['1', '2', '3'].forEach((n, i) => flows.push({ link: 't23', dir: -1, text: n, o: convO, phase: -i * 0.16, period: 2.4 }))
    } else flows.push({ link: 't23', dir: -1, text: '→ LabPC', o: convO * A.p('zero2', 0.3), period: 2.0 })
    flows.push({ link: 't24', dir: -1, text: '→ gw', o: convO * A.p('two2', 0.3), period: 2.0, phase: 0.5 })
  }
  // b3 «many» (motion #3): six bright one-shot conversations, alternating cables, then a tally
  const MANY = ['PC1→Lab', 'PC1→gw', 'PC2→sv1', 'PC2→gw', 'PC3→Lab', 'PC3→sv2']
  let tally = [0, 0]
  if (b === 3 && A.on('many3')) {
    MANY.forEach((txt, i) => {
      const u = A.p('many3', 1.0, i * 0.5, x => x)
      const link = i % 2 ? 't24' : 't23'
      if (u >= 1) tally[i % 2] += 1
      if (u > 0 && u < 1) flows.push({ link, dir: -1, text: txt, p: u, o: 1 })
    })
  }
  const tallyO = b === 3 ? A.p('many3', 0.3, 0.6) : 0
  const tallyText = P ? `cable 1: ${tally[0]} · 2: ${tally[1]}` : `cable 1: ${tally[0]} · cable 2: ${tally[1]}`
  const backupO = b === 3 ? A.p('huge3', 0.3) : b === 4 ? 1 - A.p('hund4', 0.4) : 0
  if (backupO > 0.001) flows.push({ link: 't23', dir: -1, text: 'backup', fat: true, o: backupO, period: 2.2 })
  // b4: one upload; then (MAC-only) every off-subnet upload lands on cable 1; «ip» → they spread
  const uploadO = b === 4 ? A.p('upload4', 0.3) * (1 - A.p('same4', 0.3)) : 0
  if (uploadO > 0.001) flows.push({ link: 't23', dir: -1, text: 'upload', o: uploadO, period: 2.0, phase: 0.5 })
  const sameO = b === 4 ? A.p('same4', 0.3) : 0
  const spreadK = b === 4 ? A.p('spreads4', 0.3) : 0
  if (sameO > 0.001) {
    flows.push({ link: 't23', dir: -1, text: 'srv1·gw', o: sameO, period: 2.0 })
    flows.push({ link: spreadK > 0.5 ? 't24' : 't23', dir: -1, text: 'srv2·gw', o: sameO, period: 2.0, phase: 0.5 })
    flows.push({ link: 't23', dir: -1, text: 'PC2·sv1', o: sameO * (1 - spreadK), period: 2.0, phase: 0.25 })
    flows.push({ link: 't24', dir: -1, text: 'PC3·sv2', o: spreadK, period: 2.0, phase: 0.75 })
  }
  const tailO = b === 6 ? A.p('fails6', 0.3) : b === 7 ? 1 : 0
  if (tailO > 0.001) {
    flows.push({ link: 't23', dir: -1, text: 'upload', o: tailO, period: 1.8 })
    flows.push({ link: 't23', dir: -1, text: 'upload', o: tailO, period: 1.8, phase: 0.5 })
    if (b === 7) flows.push({ link: 't24', dir: -1, text: 'upload', o: A.p('why7', 0.3, 0.3) * (1 - A.p('nothing7', 0.3)), period: 1.8, phase: 0.25 })
  }
  // ---- b7: with "on", cable two plugged into the wrong switch joins anyway → a loop (on the main picture)
  const wrongK = b === 7 ? A.p('miscabled7', 0.8, 0, x => x * x * (3 - 2 * x)) : 0
  const ifO = b === 7 ? A.p('nothing7', 0.4) : 0
  const loopK = b === 7 ? A.p('loop7', 0.5) * (1 - A.p('agree7', 0.4)) : 0
  const stopK = b === 7 && A.on('agree7') ? 1 : 0
  const third = P ? [440, 290] : [560, 296]
  const thS = P ? 0.6 : 0.8, thHalf = [54 * thS, 20 * thS]
  const t24a = P ? [VPAIR.cx.t24, VPAIR.y0] : G.links.t24[0], t24b = P ? [VPAIR.cx.t24, VPAIR.y1] : G.links.t24[1]
  const wrongEnd = [mix(t24b[0], third[0] - thHalf[0], wrongK), mix(t24b[1], third[1], wrongK)]
  const thirdToB2 = P ? [[third[0], third[1] + thHalf[1]], [305, 345]] : [[third[0] + thHalf[0], third[1]], [G.nodes.BldgSW2.x - G.nodes.BldgSW2.half[0] + 8, G.nodes.BldgSW2.y + G.nodes.BldgSW2.half[1]]]
  // ---- trunks
  const cut = b === 6 ? A.p('fails6', 0.3) : b === 7 ? 1 - A.p('why7', 0.4) : 0
  const trunks = {
    t23: { hi: pulseOf(A, 'share0', 1.2) + pulseOf(A, 'stays3', 1.2) + pulseOf(A, 'cables4', 1.2) },
    t24: { hi: pulseOf(A, 'share0', 1.2) + pulseOf(A, 'cables4', 1.2), cut, o: wrongK > 0.001 ? 0 : 1 },
  }
  const idleO = b === 3 ? (A.on('only3') ? 1 : 0) : b === 4 ? 1 - A.p('exam4', 0.4) : 0
  // ---- b4 meters, machines, destinations, center tags
  const mO = b === 4 ? A.p('exam4', 0.35) : b === 5 ? 1 - A.p('rules5', 0.4) : 0
  const po1 = b === 4 && A.on('po14')
  const left = po1 ? { ...retype(A, 'po14', '', 'Po1: 2 × 100 = 200 Mbps total'), fill: 1 } : { text: 'exam: 2 × 1 Gbps = 2 Gbps total', p: typeP(A, 'exam4', 'exam: 2 × 1 Gbps = 2 Gbps total'), fill: A.p('total4', 0.9) }
  const rightOn = b >= 4 && A.on('transfer4')
  const hund = b === 4 && A.on('hund4')
  const right = rightOn ? { ...(hund ? retype(A, 'hund4', '', 'one upload ≤ 100 Mbps') : { text: 'one transfer ≤ 1 Gbps', p: typeP(A, 'transfer4', 'one transfer ≤ 1 Gbps') }), fill: 0.5 * A.p('transfer4', 0.8, 0.3), cap: 1, capAt: 0.5, o: A.p('transfer4', 0.3) } : null
  const ghostO = b === 4 ? A.p('machines4', 0.4) : b === 5 ? 1 - A.p('rules5', 0.4) : 0
  const ghostHi = pulseOf(A, 'machines4', 1.2)
  const destO = !P ? (b === 4 ? 1 : b === 5 ? 1 - A.p('rules5', 0.4) : 0) : 0
  const reached = b >= 4 && A.on('matters4')
  const dests = ['→ LabPC', reached ? '→ server 1 · gw' : '→ server 1', reached ? '→ server 2 · gw' : '→ server 2']
  const gwHi = pulseOf(A, 'matters4', 1.2) + pulseOf(A, 'gateways4', 1.2)
  // 306: "MAC-only hash: same answer" on «same» → "hash: MAC + IP" on «ip» (✓ on «cables»); 346: the gateway's MAC
  const t306O = b === 4 ? A.p('same4', 0.3) : b === 5 ? 1 - A.p('rules5', 0.4) : 0
  const t306 = b === 4 && A.on('ip4') ? retype(A, 'ip4', '', 'hash: MAC + IP') : { text: P ? 'MAC-only: same answer' : 'MAC-only hash: same answer', p: typeP(A, 'same4', 'MAC-only hash: same answer') }
  const t306Ok = (b === 4 && A.on('cables4')) || b === 5 ? A.p('cables4', 0.3) : 0
  const gwO = b === 4 ? A.p('gateways4', 0.3) : b === 5 ? 1 - A.p('rules5', 0.4) : 0
  const gwText = P ? "one MAC: the gateway's" : "servers 1 + 2: the gateway's MAC"
  // ---- b5 rules
  const rlO = b === 5 ? A.p('rules5', 0.4, 0.3) : b === 6 ? 1 - A.p('fails6', 0.4) : 0
  const ruleLines = [
    { text: 'speed + duplex', p: typeP(A, 'speed5', 'speed + duplex'), o: A.p('speed5', 0.2), check: A.p('speed5', 0.3, 0.6) },
    { text: A.on('trunks5') ? 'access (one VLAN) or trunk' : 'access (one VLAN)', p: A.on('trunks5') ? (17 + 9 * A.p('trunks5', 0.5, 0, x => x)) / 26 : typeP(A, 'mode5', 'access (one VLAN)'), o: A.p('mode5', 0.2), check: A.p('mode5', 0.3, 0.6) },
    { text: 'the same allowed VLANs', p: typeP(A, 'allowed5', 'the same allowed VLANs'), o: A.p('allowed5', 0.2), check: A.p('allowed5', 0.3, 0.6) },
    { text: 'the same native VLAN', p: typeP(A, 'native5', 'the same native VLAN'), o: A.p('native5', 0.2), check: A.p('native5', 0.3, 0.6) },
  ]
  // b5 «suspended»: a pill ~22 units under cable two's midpoint (motion #10), not on "Fa0/24"
  const suspO = b === 5 ? A.p('suspended5', 0.3) : b === 6 ? 1 - A.p('fails6', 0.3) : 0
  // ---- b6
  const noChgO = b === 6 ? (A.on('all6') ? 1 : 0) : b === 7 ? 1 - A.p('why7', 0.3) : 0
  const ports = P ? {} : { 'BldgSW.t23': {}, 'BldgSW.t24': {}, 'BldgSW2.t23': {}, 'BldgSW2.t24': { o: 1 - wrongK } }
  const belongHi = pulseOf(A, 'belong7', 1.2)
  const nodes = { BldgSW: { sub: '4126 · root', subO: 1, root: { o: 1 }, hi: belongHi }, BldgSW2: { sub: '32798', subO: 1, hi: belongHi }, LabPC: {}, ImagingPC: { hi: ghostHi } }
  const ghosts = P ? [[84, 440, 'PC 2']] : [[830, 360, 'PC 2'], [890, 360, 'PC 3']]
  const C = P ? [270, 456] : [480, 306]
  const C2 = P ? [270, 492] : [480, 346]
  const frameR = P ? [30, 92, 510, 420] : [176, 160, 900, 348]
  const loopPts = P
    ? [[248, 177], [248, 343], thirdToB2[1], thirdToB2[0], [third[0] - thHalf[0], third[1]], t24a, [248, 177]]
    : [G.links.t23[0], G.links.t23[1], thirdToB2[1], thirdToB2[0], [third[0] - thHalf[0], third[1]], t24a, G.links.t23[0]]
  const wrongMid = [mix(t24a[0], wrongEnd[0], 0.5), mix(t24a[1], wrongEnd[1], 0.5)]
  return (
    <g>
      <DockChip P={P} text="Imaging room ✓ · LACP Po1" mark="done" />
      {/* b7: the what-if frame */}
      {ifO > 0.001 && (
        <g opacity={ifO} data-obj="what if">
          <rect x={frameR[0]} y={frameR[1]} width={frameR[2] - frameR[0]} height={frameR[3] - frameR[1]} rx="16" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="10 7" />
          <Tag x={frameR[2] - 12} y={frameR[1]} text="what if: mode on" anchor="end" tone="warn" />
        </g>
      )}
      {/* the loop trace is drawn UNDER the pair, so riding chips stay on top (motion N1) */}
      {loopK > 0.001 && <path d={dOf(loopPts)} fill="none" stroke={WARN} strokeWidth="9" strokeLinejoin="round" strokeDasharray="12 8" strokeDashoffset={A.reduced ? 0 : -((t * 40) % 20)} opacity={0.45 * loopK} />}
      {P
        ? <VPair t={t} reduced={A.reduced} nodes={nodes} cables={trunks} ports={{ 'BldgSW.t23': { o: 0 }, 'BldgSW.t24': { o: 0 }, 'BldgSW2.t23': { o: 0 }, 'BldgSW2.t24': { o: 0 } }}
          bundle={{ o: 1, glow: hullGlow, labelO, label: labelText }} flows={flows} />
        : <SwitchPair P={P} t={t} reduced={A.reduced} links={2} nodes={nodes} trunks={trunks} ports={ports}
          bundle={{ o: 1, glow: hullGlow, labelO, label: labelText }} flows={flows} addrO={0}
          stub={{ o: 1, text: 'to NewBldg + BldgR2' }} />}
      {/* b7: cable two swings to a third switch */}
      {wrongK > 0.001 && (
        <g>
          <line x1={t24a[0]} y1={t24a[1]} x2={wrongEnd[0]} y2={wrongEnd[1]} stroke={WARN} strokeWidth="3" strokeLinecap="round" />
          <g opacity={A.p('miscabled7', 0.4, 0.4)}>
            <line x1={thirdToB2[0][0]} y1={thirdToB2[0][1]} x2={thirdToB2[1][0]} y2={thirdToB2[1][1]} stroke={SEC} strokeWidth="3" />
            <Dev type="switch" x={third[0]} y={third[1]} s={thS} t={t} reduced={A.reduced} />
            <Lt x={third[0]} y={third[1] + thHalf[1] + 24} s={19} w={700}>{P ? 'other switch' : 'another switch'}</Lt>
          </g>
          {stopK > 0 && <XBadge x={wrongMid[0]} y={wrongMid[1]} s={0.62} tone="neutral" />}
          {stopK > 0 && <XTag x={P ? 440 : 300} y={P ? 380 : 290} text={P ? 'LACP: no' : 'LACP: not agreed'} tone="neutral" />}
        </g>
      )}
      {ifO > 0.001 && <XTag x={P ? 270 : 640} y={P ? 456 : 112} text={P ? 'on · no checks' : 'Po1 · mode on · no checks'} tone="warn" o={ifO * (1 - stopK)} p={typeP(A, 'nothing7', 'Po1 · mode on · no checks')} />}
      {/* cable badges "1" / "2" */}
      {[1, 2].map(n => {
        const bo = n === 1 ? badge1O : badge2O
        if (bo <= 0.001) return null
        return (
          <g key={n} opacity={bo}>
            {bq[n][3] ? <line x1={bq[n][0]} y1={bq[n][1]} x2={bq[n][2]} y2={bq[n][1]} stroke={PRI} strokeWidth="2" /> : <line x1={bq[n][0]} y1={bq[n][1]} x2={bq[n][0]} y2={bq[n][2]} stroke={PRI} strokeWidth="2" />}
            {glowR(bq[n][0] - 13, bq[n][1] - 13, 26, 26, badgeHi(n), 13)}
            <circle cx={bq[n][0]} cy={bq[n][1]} r="13" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Txt x={bq[n][0]} y={bq[n][1] + 7} s={19} w={900}>{String(n)}</Txt>
          </g>
        )
      })}
      {/* the frame that does NOT split (b0) */}
      {splitO > 0.001 && (
        <g opacity={splitO} data-obj="split frame">
          {[-1, 1].map(sg => (
            <g key={sg} transform={`translate(${sg * 26 * splitK} ${-10 * splitK})`}>
              <rect x={sg < 0 ? sx - fw / 2 : sx} y={sy - fh / 2} width={fw / 2} height={fh} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
              {splitK > 0.3 && <Txt x={sx + (sg * fw) / 4} y={sy + 7} s={19} w={800} o={clamp(splitK * 2 - 0.6)}>½</Txt>}
            </g>
          ))}
          {splitK < 0.3 && <Txt x={sx} y={sy + 7} s={19} w={800}>frame</Txt>}
          {cutK > 0.001 && <line x1={sx} y1={sy - fh / 2 - 8} x2={sx} y2={sy + fh / 2 + 8} stroke={WARN} strokeWidth="2.4" strokeDasharray="4 4" opacity={cutK} />}
          <XBadge x={sx} y={sy} s={0.62} tone="neutral" o={A.p('split0', 0.3, 1.6)} />
        </g>
      )}
      <HashBox P={P} o={hbO} text={boxShown} textP={boxP} glow={boxGlow + pulseOf(A, 'hash0', 1.0)} legend={legend}
        src={{ ...src, o: inO }} dst={{ ...dst, o: inO }} inP={inP} arrow={arrow} out={out} rule={rule} example={example} />
      {/* phone legend (b2) */}
      {P && convO > 0.001 && (
        <g opacity={convO}>
          <Label x={26} y={255} text="● LabPC: cable 1" o={A.p('zero2', 0.3)} />
          <Label x={26} y={281} text="● gw: cable 2" o={A.p('two2', 0.3)} />
        </g>
      )}
      {tallyO > 0.001 && <XTag x={P ? 344 : 480} y={P ? 262 : 496} anchor={P ? 'start' : 'middle'} text={tallyText} o={tallyO} tone="neutral" />}
      {idleO > 0.001 && (P
        ? <Label x={344} y={307} text="idle" o={idleO} />
        : <XTag x={480} y={254} text="idle for this one" o={idleO} tone="soft" />)}
      {/* b4 */}
      <SpeedMeters P={P} o={mO} left={left} right={right} />
      {ghostO > 0.001 && ghosts.map(([x, y, nm], i) => (
        <g key={i} opacity={ghostO * 0.75}>
          {P && <line x1={x + 20} y1={y - 8} x2={229} y2={370} stroke={SEC} strokeWidth="2.4" />}
          <Dev type="pc" x={x} y={y} s={0.6} hi={ghostHi} />
          <Lt x={x} y={y + 40} s={19} w={700}>{nm}</Lt>
        </g>
      ))}
      {destO > 0.001 && dests.map((d, i) => <Label key={i} x={44} y={i * 24 + 291} text={d} o={destO * A.p('destinations4', 0.3, i * 0.2)} hi={i > 0 ? gwHi : 0} />)}
      <XTag x={C[0]} y={C[1]} text={t306.text} o={t306O} p={t306.p} ok={t306Ok} tone={b === 4 && !A.on('ip4') ? 'warn' : 'neutral'} />
      <XTag x={C2[0]} y={C2[1]} text={gwText} o={gwO} p={typeP(A, 'gateways4', gwText)} />
      {/* b5 */}
      <RuleList P={P} o={rlO} title={{ o: 1, p: typeP(A, 'rules5', 'Every member must match', 0.3) }} lines={ruleLines} />
      <XTag x={P ? 344 : 480} y={P ? 262 : 246} anchor={P ? 'start' : 'middle'} text={P ? 'suspended' : '(s) suspended'} o={suspO} tone="warn" />
      {/* b6 */}
      <XTag x={P ? 270 : 480} y={P ? 470 : 360} text={P ? 'STP: no change' : 'spanning tree: no change'} o={noChgO} ok={noChgO} />
      {/* b7: LACP only bundles what both ends agree on */}
      {stopK > 0 && <Check x={P ? 270 : 480} y={P ? 262 : 170} s={0.85} />}
    </g>
  )
}

registerAnims({
  'stp-imaging': StpImaging,
  'stp-clock': StpClockScene,
  'stp-edge': StpEdge,
  'lag-bundle': LagBundle,
  'lag-hash': LagHash,
})
