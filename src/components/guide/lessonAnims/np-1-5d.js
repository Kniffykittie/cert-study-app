'use client'
// Chapter 1.5 video scenes, file d: wifi-bands … final. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (Whiteboard, DockChip, FiveQs, AnnexMap, OrbitView,
// RowTable), LabStrip (np-1-4.js), Glyph (np-1-2.js), KIT (LessonAnims.js).
// - `wifi-bands` (scene wifi-bands): split frame: the AP and its range rings on the left, the three band blocks on the
//   right; the 2.4 GHz block opens into the eleven channel arches, the 5 GHz block into highway lanes
// - `wifi-table` (scene wifi-std): the 802.11 ladder (RowTable with band slots), the memory trick, the speed cautions,
//   then the exam-room drawing (Whiteboard card 4 docks) and the Lab 16 strip
// - `sky-links` (scene sky): cellular (building, tower, site, the 4G / 5G rows, the van), then OrbitView: GEO, the
//   143,000 km round trip, the call window, LEO
// - `media-final` (scene final): Dana's whiteboard, done: answers + ticks, card 2 → the complete AnnexMap and back, the
//   five questions fold into the distance ladder, the environment pill, every ✓ pops
// title-icons, part-map and class-plan are teach.js.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Whiteboard, DockChip, WbCard, wbGeo, FiveQs, AnnexMap, OrbitView, orbitGeo, orbitLeg, RowTable } from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Device, Pill, Check, Burst, XBadge, tint, clamp, mix } = KIT

const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', WARN = 'var(--warning)'
const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const bump = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
// in on one cue, out on another (either may be omitted; '#k' = the start of beat k)
const io = (A, a, b, d = 0.4, da = 0, db = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d, db) : 1)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)
// a one-off pulse after a cue (0 under reduced motion)
const pulse = (A, key, dur = 1.2, delay = 0) => (A.reduced || !A.has(key) ? 0 : bump(A.since(key) - delay, dur))

// a rounded tag (text in a pill-shaped outline); c = outline + text colour
function Tag({ x, y, text, p = 1, o = 1, s = 19, c = 'var(--text-primary)', anchor = 'middle', w = 800, fill = 'var(--surface)', glow = 0 }) {
  if (o <= 0.001 || !text) return null
  const W = tw(text, s) + 24, H = s + 12
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glow > 0.001 && <rect x={x0 - 5} y={y - s - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * glow} />}
      <rect x={x0} y={y - s * 0.95 - 2} width={W} height={H} rx={H / 2} fill={fill} stroke={c} strokeWidth="2" />
      <Txt x={x0 + W / 2} y={y} s={s} w={w} fill={c === 'var(--text-secondary)' ? 'var(--text-primary)' : c === FAULT ? FAULT_TEXT : c}>{typ(text, p)}</Txt>
    </g>
  )
}

// a ceiling access point (a disc with a status light) + optional wifi glyph above
function ApIcon({ x, y, s = 1, o = 1, hi = 0, glyph = true }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="access point">
      {hi > 0.001 && <ellipse cx="0" cy="0" rx="48" ry="26" fill={WARN} opacity={0.3 * hi} />}
      <rect x="-34" y="-11" width="68" height="22" rx="11" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.6" />
      <circle cx="0" cy="0" r="3.4" fill="var(--text-primary)" />
      {glyph && <g transform="translate(0 -30) scale(0.8)"><Glyph kind="wifi" c="var(--text-primary)" /></g>}
    </g>
  )
}

function Laptop({ x, y, s = 1, o = 1, c = 'var(--text-secondary)', old = false }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="laptop">
      <rect x="-22" y="-20" width="44" height="28" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.6" strokeDasharray={old ? '5 3' : undefined} />
      <rect x="-17" y="-15" width="34" height="18" rx="1.5" fill="var(--accent-blue)" fillOpacity="0.18" />
      <path d="M -28 8 L 28 8 L 24 14 L -24 14 Z" fill="var(--surface)" stroke={c} strokeWidth="2.6" strokeLinejoin="round" />
    </g>
  )
}

// a microwave oven and the Bluetooth rune (wifi-bands b3)
function Microwave({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="microwave" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round">
      <rect x="-19" y="-13" width="38" height="26" rx="3" fill="var(--surface)" />
      <rect x="-14" y="-8" width="20" height="16" rx="2" />
      <circle cx="12" cy="-4" r="2" /><circle cx="12" cy="4" r="2" />
    </g>
  )
}
function BluetoothIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="bluetooth">
      <circle r="15" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      <path d="M -6 -5 L 6 5 L 0 10 L 0 -10 L 6 -5 L -6 5" fill="none" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  )
}

// A circle drawn as a polyline, split into runs; `seg(x, y)` returns the opacity of each point's run (so part of a ring
// can be faint: past the wall, or near the top margin on phones).
function RingRuns({ cx, cy, r, seg, stroke = 'var(--text-primary)', w = 2.6, dash, o = 1 }) {
  if (o <= 0.001 || r <= 1) return null
  const N = 96
  const pts = Array.from({ length: N + 1 }, (_, i) => { const a = (i / N) * Math.PI * 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  const runs = []
  let cur = null
  pts.forEach(p => {
    const k = seg ? seg(p[0], p[1]) : 1
    if (!cur || cur.k !== k) { if (cur) cur.pts.push(p); cur = { k, pts: [p] }; runs.push(cur) } else cur.pts.push(p)
  })
  return (
    <g opacity={o}>
      {runs.map((rn, i) => rn.k > 0.001 && rn.pts.length > 1 && <polyline key={i} points={rn.pts.map(p => p.join(',')).join(' ')} fill="none" stroke={stroke} strokeWidth={w} strokeDasharray={dash} opacity={rn.k} />)}
    </g>
  )
}

// ======================================================================================================================
// 18 · wifi-bands — Three Wi-Fi bands (`wifi-bands`)
// ======================================================================================================================

function bandsGeo(P) {
  return P ? {
    ap: [270, 190], apLabelY: 150, title: [24, 48, 'start'], ts: 22, chip: [506, 46, 'end'],
    axis: [24, 516, 620], base: { c: [120, 270, 420], w: [110, 110, 110] }, room: { c: [90, 240, 420], w: [92, 128, 160] }, bh: 40,
    bars: [14, 26, 40], barW: 24, nts: [24, 530, 'start'], ghz: [270, 500], next: [420, 500],
    rings: [170, 120, 80], ringTagY: 196, wall: { h: true, y: 340, x0: 70, x1: 470 }, ranges: { x: 40, y: [400, 432, 464] },
    panel: [24, 396, 492, 224], arch: { x0: 44, x1: 496, base: 572, top: 466, num: 600 }, head: [40, 424], headTag: [500, 424],
    lanes: { x0: 44, x1: 496, y0: 440, y1: 584 },
    icons: { mw: [66, 540], bt: [114, 540], lbl: [40, 512] }, sixE: [506, 476], sixNext: [506, 450],
  } : {
    ap: [220, 220], apLabelY: 160, title: [480, 70, 'start'], ts: 24, chip: [920, 50, 'end'],
    axis: [480, 900, 440], base: { c: [540, 700, 860], w: [100, 100, 100] }, room: { c: [522, 650, 820], w: [84, 120, 150] }, bh: 40,
    bars: [40, 70, 92], barW: 30, nts: [690, 466, 'middle'], ghz: [690, 494], next: [846, 494],
    rings: [180, 120, 80], ringTagY: 226, wall: { h: false, x: 352, w: 12, y0: 60, y1: 400 }, ranges: { x: 60, y: [420, 448, 476] },
    panel: [80, 250, 820, 190], arch: { x0: 110, x1: 870, base: 404, top: 300, num: 430 }, head: [96, 280], headTag: [884, 280],
    lanes: { x0: 110, x1: 870, y0: 296, y1: 414 },
    icons: { mw: [500, 326], bt: [546, 326], lbl: [522, 296] }, sixE: [912, 280], sixNext: [912, 254],
  }
}

function WifiBands({ A, P, scene }) {
  const V = scene.visual
  const G = bandsGeo(P)
  const b = A.b, t = A.t
  const [ax, ay] = G.ap
  // --- AP, its label pill, the radiating arcs (b0), the range rings + wall (b1)
  const apO = 1
  const airO = b === 0 ? A.p('air', 0.6) : b === 1 ? 1 - A.p('farther', 0.5) : 0
  const lblO = b === 0 ? A.p('access', 0.35) : b === 1 ? 1 - A.p('farther', 0.35) : 0
  const lblText = typ(V.apLabel[0][0], tp(A, 'access', V.apLabel[0][0])) + (A.on('aps') ? typ(V.apLabel[1][0], tp(A, 'aps', V.apLabel[1][0])) : '')
  const ringsOn = b === 1 ? 1 : b === 2 ? 1 - A.p('divided', 0.5) : 0
  const ringP = [A.p('farther', 0.7), A.p('farther', 0.7, 0.35), A.p('farther', 0.7, 0.7)]
  const shrink = A.p('fade', 0.8)
  const R = [G.rings[0], G.rings[1] - 16 * shrink, G.rings[2] - 12 * shrink]
  const wallO = (b === 1 ? A.p('walls', 0.4) : 0) * ringsOn
  const beyondK = 1 - 0.4 * A.p('walls', 0.5)
  const seg = i => (x, y) => {
    let k = 1
    if (i === 0) {
      if (P && y < 60) k = 0.35
      const past = G.wall.h ? y > G.wall.y + 6 : x > G.wall.x + G.wall.w
      if (past) k = Math.min(k, beyondK)
    }
    return k
  }
  // --- the band blocks
  const roomK = b === 1 ? A.p('room', 0.8, 0, easeInOut) : b > 1 ? 1 : 0
  const blk = i => {
    const c = mix(G.base.c[i], G.room.c[i], roomK), w = mix(G.base.w[i], G.room.w[i], roomK)
    return [c - w / 2, G.axis[2] - G.bh, w, G.bh]
  }
  const threeO = b === 0 ? A.p('three', 0.4) : 1
  const bandP = [tp(A, 'four', V.bands[0][0]), tp(A, 'five', V.bands[1][0]), tp(A, 'six', V.bands[2][0])].map(v => (b === 0 ? v : 1))
  const lanesO = b === 1 ? A.p('lanes', 0.5) : b > 1 ? 1 : 0
  const dataK = b === 1 ? A.p('data', 0.9, 0, easeInOut) : b > 1 ? 1 : 0
  // zoom panels (b2): the 2.4 block opens into the channel arches, then the 5 block into lanes; b3 «crowded» closes it
  const z24 = b === 2 ? A.p('divided', 0.7, 0, easeInOut) * (1 - A.p('wider', 0.6, 0, easeInOut)) : 0
  const z5 = b === 2 ? A.p('wider', 0.7, 0.35, easeInOut) : b === 3 ? 1 - A.p('crowded', 0.6, 0, easeInOut) : 0
  const zoom = Math.max(z24, z5)
  const blocksO = 1 - clamp(zoom * 1.6)
  // tags
  const ntsO = b === 0 ? A.p('six', 0.4) : b === 1 || (!P && b > 1) ? 1 : b === 2 ? 1 - A.p('divided', 0.4) : 0
  const ghzO = b === 0 ? A.p('billions', 0.4) : b === 1 ? 1 - A.p('room', 0.3) : 0
  const roomO = b === 1 ? A.p('room', 0.4, 0.2) : b === 2 ? 1 - A.p('divided', 0.4) : 0
  const nextO = b === 1 ? A.p('next', 0.35) : b === 2 ? 1 - A.p('divided', 0.4) : 0
  const rangeO = b === 2 ? 1 - A.p('divided', 0.4) : b === 1 ? 1 : 0
  const ranges = P ? V.rangesPhone : V.ranges
  const titleO = b === 0 ? A.p('80211', 0.4) : P && b >= 1 ? (b === 1 ? 1 - A.p('farther', 0.4) : A.p('crowded', 0.4)) : 1
  const chipO = b === 0 ? A.p('move', 0.3) * (1 - A.p('move', 0.4, 2.0)) : 0

  const block = i => {
    const [x, y, w, h] = blk(i)
    const lbl = V.bands[i][0]
    const named = bandP[i]
    const glow6 = i === 2 && b === 3 ? A.p('empty', 0.5) * (1 - 0.5 * A.p('6e', 0.5)) : 0
    const nLanes = [3, 5, 7][i]
    return (
      <g key={i} data-obj={`band ${lbl}`}>
        {glow6 > 0.001 && <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx="12" fill="var(--success)" opacity={0.3 * glow6} />}
        <rect x={x} y={y} width={w} height={h} rx="8" fill={named > 0.01 ? tint('var(--accent-blue)', 18) : 'var(--surface)'} stroke={named > 0.01 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2.4" strokeDasharray={named > 0.01 ? undefined : '6 5'} />
        {lanesO > 0.001 && Array.from({ length: nLanes }, (_, k) => <line key={k} x1={x + (w * (k + 1)) / (nLanes + 1)} y1={y + 4} x2={x + (w * (k + 1)) / (nLanes + 1)} y2={y + h - 4} stroke="var(--text-secondary)" strokeWidth="1.4" opacity={0.6 * lanesO} />)}
        {named > 0.001 && <g><rect x={x + w / 2 - tw(lbl, 19) / 2 - 6} y={y + h / 2 - 13} width={tw(lbl, 19) + 12} height="24" rx="5" fill="var(--surface)" opacity={lanesO * 0.9} /><Txt x={x + w / 2} y={y + h / 2 + 7} s={19} w={800}>{typ(lbl, named)}</Txt></g>}
        {dataK > 0.001 && <rect x={x + w / 2 - G.barW / 2} y={y - G.bars[i] * dataK} width={G.barW} height={G.bars[i] * dataK} rx="3" fill="var(--text-primary)" opacity="0.75" />}
      </g>
    )
  }

  // the zoom panel
  const panel = (zi, zk) => {
    if (zk <= 0.001) return null
    const from = blk(zi), to = G.panel
    const r = from.map((v, k) => mix(v, to[k], zk))
    const inner = clamp((zk - 0.85) / 0.15)
    const { x0, x1, base, top, num } = G.arch
    const fx = mhz => x0 + ((mhz - 2401) / (2473 - 2401)) * (x1 - x0)
    const ov = A.p('overlap', 0.5), el = A.p('eleven', 0.5)
    return (
      <g data-obj={zi === 0 ? '2.4 GHz channels' : '5 GHz lanes'}>
        <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="10" fill={tint('var(--accent-blue)', 10)} stroke="var(--text-primary)" strokeWidth="2.4" />
        {inner > 0.001 && <g opacity={inner}>
          <Txt x={G.head[0]} y={G.head[1]} s={20} w={800} anchor="start">{zi === 0 ? '2.4 GHz' : '5 GHz'}</Txt>
          {zi === 0 && <g>
            <line x1={x0} y1={base} x2={x1} y2={base} stroke="var(--text-secondary)" strokeWidth="2" />
            {Array.from({ length: 11 }, (_, n) => {
              const ch = n + 1, mid = 2412 + 5 * n
              const a = fx(mid - 10), bb = fx(mid + 10), tp2 = top + (n % 2) * 16
              const keep = ch === 1 || ch === 6 || ch === 11
              const drawP = A.p('divided', 0.4, 0.5 + n * 0.12)
              const hot = ch <= 5 ? ov * (1 - el) : 0
              const op = drawP * (keep ? 1 : 1 - 0.85 * el)
              const stroke = keep && el > 0.5 ? 'var(--text-primary)' : hot > 0.3 ? WARN : 'var(--text-secondary)'
              return (
                <g key={n} opacity={op}>
                  <path d={`M ${a} ${base} C ${a + 6} ${tp2}, ${bb - 6} ${tp2}, ${bb} ${base}`} fill={hot > 0.01 ? WARN : keep && el > 0.01 ? 'var(--accent-blue)' : 'none'} fillOpacity={hot > 0.01 ? 0.2 * hot : keep ? 0.3 * el : 0} stroke={stroke} strokeWidth={keep && el > 0.5 ? 3 : 2} />
                  <Txt x={fx(mid)} y={num} s={19} w={keep && el > 0.5 ? 900 : 600} fill={keep && el > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{ch}</Txt>
                </g>
              )
            })}
            <Txt x={G.headTag[0]} y={G.headTag[1]} s={20} w={800} anchor="end" o={el}>{typ(V.channels, tp(A, 'eleven', V.channels))}</Txt>
          </g>}
          {zi === 1 && <Lanes A={A} G={G} t={t} V={V} />}
        </g>}
      </g>
    )
  }

  return (
    <g>
      {/* left: the AP and its rings */}
      {airO > 0.001 && [0, 1, 2].map(i => {
        const ph = A.reduced ? 0.5 : (t * 0.45 + i / 3) % 1
        return <circle key={i} cx={ax} cy={ay} r={36 + ph * (P ? 110 : 150)} fill="none" stroke="var(--text-secondary)" strokeWidth="2" opacity={airO * 0.45 * (1 - ph)} />
      })}
      {ringsOn > 0.001 && [0, 1, 2].map(i => (
        <g key={i} opacity={ringsOn}>
          <RingRuns cx={ax} cy={ay} r={R[i] * ringP[i]} seg={seg(i)} stroke={i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)'} w={i === 0 ? 3 : 2.4} o={ringP[i] > 0.001 ? 1 : 0} />
          <Txt x={ax - R[i] + (P ? 18 : 20)} y={G.ringTagY} s={19} w={800} o={ringP[i]} fill="var(--text-primary)">{['2.4', '5', '6'][i]}</Txt>
        </g>
      ))}
      {wallO > 0.001 && (G.wall.h
        ? <rect x={G.wall.x0} y={G.wall.y - 6} width={G.wall.x1 - G.wall.x0} height="12" rx="2" fill="var(--text-secondary)" opacity={0.7 * wallO} data-obj="wall" />
        : <rect x={G.wall.x} y={G.wall.y0} width={G.wall.w} height={G.wall.y1 - G.wall.y0} rx="2" fill="var(--text-secondary)" opacity={0.7 * wallO} data-obj="wall" />)}
      <ApIcon x={ax} y={ay} o={apO} />
      {lblO > 0.001 && <Pill x={ax} y={G.apLabelY - 12} text={lblText || ' '} s={19} c="var(--text-primary)" o={lblO} w={tw(V.apLabel[0][0] + V.apLabel[1][0], 19) + 28} />}
      {ranges.map(([text, key], i) => <Txt key={i} x={G.ranges.x} y={G.ranges.y[i]} s={19} w={700} anchor="start" o={rangeO * (b === 1 ? A.p(key, 0.35) : 1)}>{typ(text, b === 1 ? tp(A, key, text) : 1)}</Txt>)}
      {/* right: the band axis and blocks */}
      <g opacity={threeO}>
        <line x1={G.axis[0]} y1={G.axis[2]} x2={G.axis[1]} y2={G.axis[2]} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={blocksO} />
        <g opacity={blocksO}>{[0, 1, 2].map(block)}</g>
      </g>
      {threeO <= 0.001 && <line x1={G.axis[0]} y1={G.axis[2]} x2={G.axis[1]} y2={G.axis[2]} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={0.6} />}
      {panel(0, z24)}
      {panel(1, z5)}
      <Txt x={G.nts[0]} y={G.nts[1]} s={19} w={600} anchor={G.nts[2]} fill="var(--text-secondary)" o={ntsO * blocksO}>{V.notToScale}</Txt>
      <Txt x={G.ghz[0]} y={G.ghz[1]} s={19} w={700} o={ghzO}>{typ(V.ghz, tp(A, 'billions', V.ghz))}</Txt>
      <Txt x={G.ghz[0]} y={G.ghz[1]} s={19} w={700} o={roomO}>{typ(V.room, tp(A, 'room', V.room, 0.2))}</Txt>
      <Txt x={G.next[0] + (P ? 6 : 0)} y={G.next[1]} s={19} w={800} anchor="start" fill="var(--purple-text)" o={nextO}>{V.next}</Txt>
      {/* b3: crowded 2.4, empty 6 */}
      {b === 3 && <g>
        <Microwave x={G.icons.mw[0]} y={G.icons.mw[1]} o={A.p('microwave', 0.4)} />
        <BluetoothIcon x={G.icons.bt[0]} y={G.icons.bt[1]} o={A.p('bluetooth', 0.4)} />
        <Txt x={G.icons.lbl[0]} y={G.icons.lbl[1]} s={19} w={700} anchor={P ? 'start' : 'middle'} o={A.p('microwave', 0.3)}>{typ('microwave', tp(A, 'microwave', 'microwave')) + (A.on('bluetooth') ? typ(' · Bluetooth', tp(A, 'bluetooth', ' · Bluetooth')) : '')}</Txt>
        <Txt x={G.sixE[0]} y={G.sixE[1]} s={19} w={800} anchor="end" o={A.p('6e', 0.35)}>{typ(V.sixE, tp(A, '6e', V.sixE))}</Txt>
        <Txt x={G.sixNext[0]} y={G.sixNext[1]} s={19} w={800} anchor="end" fill="var(--purple-text)" o={A.p('moment', 0.35)}>{V.next}</Txt>
      </g>}
      {/* top: the title, the five-questions callback */}
      <Txt x={G.title[0]} y={G.title[1]} s={G.ts} w={800} anchor={G.title[2]} o={titleO}>{typ(V.title, b === 0 ? tp(A, '80211', V.title) : 1)}</Txt>
      {chipO > 0.001 && <FiveQs P={P} chip={3} chipAt={G.chip} chipO={chipO} />}
    </g>
  )
}

// the 5 GHz highway lanes (wifi-bands b2 «wider» … «fewer»)
function Lanes({ A, G, t, V }) {
  const { x0, x1, y0, y1 } = G.lanes
  const slot = (x1 - x0) / 8
  const w0 = 1 + A.p('highway', 0.7, 0, easeInOut) + 2 * A.p('carries', 0.7, 0, easeInOut)
  const wo = 1 + 3 * A.p('fewer', 0.8, 0, easeInOut)
  const lanes = [{ x: x0, w: w0 * slot, main: true }]
  let x = x0 + w0 * slot
  while (x < x1 - 1) { const w = Math.min(wo * slot, x1 - x); lanes.push({ x, w, main: false }); x += w }
  const n = A.on('fewer') && A.p('fewer', 0.8) > 0.6 ? 2 : lanes.length
  const dots = Math.round(2 * w0)
  const countText = `${n} lanes`
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.6" />
      {lanes.map((ln, i) => (
        <g key={i}>
          {ln.main && <rect x={ln.x + 2} y={y0 + 2} width={Math.max(0, ln.w - 4)} height={y1 - y0 - 4} rx="5" fill="var(--accent-blue)" opacity={0.22 + 0.15 * A.p('highway', 0.5)} />}
          {i > 0 && <line x1={ln.x} y1={y0 + 4} x2={ln.x} y2={y1 - 4} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="10 8" />}
        </g>
      ))}
      {Array.from({ length: dots }, (_, k) => {
        const col = k % Math.max(1, Math.round(w0))
        const ph = A.reduced ? (k / dots) : (t * 0.35 + k / dots) % 1
        const cx = lanes[0].x + ((col + 0.5) / Math.max(1, Math.round(w0))) * lanes[0].w
        const cy = y1 - 10 - ph * (y1 - y0 - 20)
        return <rect key={k} x={cx - 7} y={cy - 9} width="14" height="18" rx="4" fill="var(--text-primary)" opacity={0.85 * clamp(Math.min(ph, 1 - ph) * 8)} />
      })}
      <Txt x={G.headTag[0]} y={G.headTag[1]} s={20} w={800} anchor="end">{countText + (A.on('fewer') ? typ(` · ${V.fewer}`, tp(A, 'fewer', V.fewer)) : '')}</Txt>
    </g>
  )
}


// ======================================================================================================================
// 19 · wifi-std — The 802.11 standards (`wifi-table`)
// ======================================================================================================================

// MIMO: three little antennas
function MimoIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinecap="round" data-obj="mimo">
      {[-8, 0, 8].map(dx => <g key={dx}><line x1={dx} y1="8" x2={dx} y2="-6" /><circle cx={dx} cy="-8" r="2" fill="var(--text-primary)" /></g>)}
      <line x1="-11" y1="8" x2="11" y2="8" />
    </g>
  )
}
// a product box with "Wi-Fi 6" on it
function ProductBox({ x, y, text, o = 1, P }) {
  if (o <= 0.001) return null
  const w = P ? 96 : 110, h = P ? 40 : 56
  return (
    <g opacity={o} data-obj="product box">
      <path d={`M ${x - w / 2} ${y - h / 2} l 12 -10 l ${w} 0 l 0 ${h} l -12 10 Z`} fill={tint('var(--text-secondary)', 12)} stroke="var(--text-secondary)" strokeWidth="2" strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      <Txt x={x} y={y + 7} s={19} w={900}>{text}</Txt>
    </g>
  )
}
// a pie split among four users
function SharePie({ x, y, o = 1, k = 1 }) {
  if (o <= 0.001) return null
  const r = 24
  return (
    <g opacity={o} data-obj="shared channel">
      <circle cx={x} cy={y} r={r} fill={tint('var(--accent-blue)', 30)} stroke="var(--text-primary)" strokeWidth="2.4" />
      {[0, 90, 180, 270].map(a => { const q = (a * Math.PI) / 180; return <line key={a} x1={x} y1={y} x2={x + r * Math.cos(q)} y2={y + r * Math.sin(q)} stroke="var(--text-primary)" strokeWidth="2" opacity={k} /> })}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={x + sx * (r + 14)} cy={y + sy * (r - 6)} r="6" fill="var(--text-secondary)" opacity={k} />)}
    </g>
  )
}
// a little X-ray file with a slow progress bar
function XrayFile({ x, y, text, p = 0, o = 1, P }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="x-ray file">
      <path d={`M ${x - 14} ${y - 18} L ${x + 6} ${y - 18} L ${x + 14} ${y - 10} L ${x + 14} ${y + 18} L ${x - 14} ${y + 18} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d={`M ${x - 6} ${y + 10} L ${x - 6} ${y - 8} M ${x + 4} ${y + 10} L ${x + 4} ${y - 8} M ${x - 6} ${y - 2} L ${x + 4} ${y - 2}`} stroke="var(--text-secondary)" strokeWidth="2" />
      <Txt x={x + 26} y={y - 2} s={19} w={800} anchor="start">{text}</Txt>
      <rect x={x + 26} y={y + 8} width={P ? 100 : 120} height="10" rx="5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <rect x={x + 27} y={y + 9} width={Math.max(0, (P ? 98 : 118) * clamp(p))} height="8" rx="4" fill={FAULT} opacity="0.85" />
    </g>
  )
}
function SwitchBox({ x, y, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="switch">
      {hi > 0.001 && <rect x={x - 48} y={y - 22} width="96" height="44" rx="10" fill={WARN} opacity={0.35 * hi} />}
      <rect x={x - 40} y={y - 14} width="80" height="28" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      {[0, 1, 2, 3].map(i => <rect key={i} x={x - 32 + i * 16} y={y - 4} width="10" height="9" rx="1.5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />)}
    </g>
  )
}

const STD_BANDS = { '2.4': 0, 5: 1, 6: 2 }

function stdGeo(P) {
  return P ? {
    headerY: 100, rowY: n => 140 + 58 * n, x0: 24, x1: 516,
    headers: [{ text: 'Standard · name', x: 32 }, { text: 'bands · speed', x: 204 }],
    slots: { px: 420, pw: 26, gap: 6 },
    letter: [24, 66, 'start'], oldest: [506, 66, 'end'],
    laneTitle: [32, 586], chipY: 622, box: [452, 620], laneTag: [32, 604],
    busy: [380, 604], leaderX: 380, tagX: 404,
  } : {
    headerY: 92, rowY: n => 140 + 42 * n, x0: 40, x1: 920,
    headers: [{ text: 'Standard', x: 60 }, { text: 'Name', x: 250 }, { text: 'Bands', x: 540 }, { text: 'Top speed', x: 760 }],
    cols: [{ x: 60, mono: true, s: 22, w: 800 }, { x: 250, s: 20 }, { x: 540, s: 20 }, { x: 760, s: 20 }],
    slots: { x: 430, w: 28, gap: 6 },
    letter: [920, 62, 'end'], oldest: [36, 62, 'start'], arrowX: 44,
    laneTitle: [60, 452], chipY: 492, box: [566, 482], laneTag: [60, 476],
    busy: [190, 478], leaderX: 202, tagX: 760,
  }
}

function WifiTable({ A, P, scene }) {
  const V = scene.visual
  const G = stdGeo(P)
  const b = A.b, t = A.t
  const R = V.rows
  const tableO = b < 6 ? 1 : 1 - A.p('rooms', 0.5)
  const headO = b === 0 ? A.p('standards', 0.4) : 1
  // b4 groups: [rows, from cue, to cue]
  const grp = { a: [[1, 4], 'a', 'b'], bg: [[0, 2], 'g', 'n4'], both: [[3, 5], 'both', 'xwins'] }
  const rowHi = i => {
    if (b !== 4) return 0
    if (i === 1) return io(A, 'ra', 'b')
    if (i === 4) return io(A, 'rac', 'b')
    if (i === 0) return io(A, 'b', 'n4')
    if (i === 2) return io(A, 'g', 'n4')
    if (i === 3) return io(A, 'n4', 'laptop')
    if (i === 5) return io(A, 'ax4', 'laptop')
    return 0
  }
  const slotGlow = (i, band) => {
    if (b !== 4) return 0
    for (const [rows, from, to] of Object.values(grp)) if (rows.includes(i)) {
      const want = from === 'a' ? [1] : from === 'g' ? [0] : [0, 1]
      if (want.includes(band)) return io(A, from, to)
    }
    return 0
  }
  const tagFor = i => (i === 1 || i === 4 ? [V.trick.fiveOnly, 'a'] : i === 0 || i === 2 ? [V.trick.twoOnly, 'g'] : i === 3 || i === 5 ? [V.trick.both, 'both'] : null)
  const speedO = b < 4 ? 1 : b === 4 ? 1 - A.p('trick', 0.4) : b === 5 ? A.p('speed', 0.4) * (1 - 0.5 * A.p('real', 0.5)) : 0.5
  const sixE = R[5].sixE
  const sixEP = b === 3 ? A.p('6e', 0.4) : b > 3 ? 1 : 0
  // when each row's cells appear: [row, name, bands, speed]
  const rowAt = i => R[i].cue
  const bandCue = i => (i === 3 ? 'nboth' : i === 4 ? 'acband' : i === 5 ? 'axboth' : R[i].cue)
  const rows = R.map((r, i) => {
    const ro = A.p(rowAt(i), 0.45)
    const bp = A.p(bandCue(i), 0.4)
    const sp = A.p(r.speed[1], 0.4)
    const bandsT = i === 5 && sixEP > 0.5 ? sixE.bands : r.bands
    const slotL = r.slots.map(n => STD_BANDS[n])
    const slots = [0, 1, 2].map(k => {
      const isSix = i === 5 && k === 2
      return { f: isSix ? sixEP : slotL.includes(k) ? bp : 0, dash: isSix, glow: slotGlow(i, k) }
    })
    const ph = r.phone
    const line1 = i === 5 && sixEP > 0.5 ? sixE.phone[0] : ph[0]
    const line2 = (i === 5 && sixEP > 0.5 ? sixE.phone[1] : ph[1]).split(' · ')
    const bandPh = line2[0], speedPh = line2.slice(1).filter(x => x !== 'MIMO').join(' · ')
    const cells = P
      ? [{ t: line1 }, { t: bandPh, o: bp }, { t: speedPh, o: sp * (b === 5 ? 1 - 0.5 * A.p('real', 0.5) : 1) }, ...(i === 3 ? [{ t: 'MIMO', o: A.p('mimo', 0.4) }] : [])]
      : [{ t: r.std }, { t: r.name, c: r.name === '—' ? 'var(--text-secondary)' : undefined }, { t: bandsT, o: bp, glow: i === 5 && b === 3 ? pulse(A, '6e', 1.4) : 0 }, { t: r.speed[0], o: sp * speedO, p: b === 0 ? 1 : tp(A, r.speed[1], r.speed[0]) }]
    return { y: G.rowY(i), o: ro, dx: 40 * (1 - ro), hi: rowHi(i), cells, slots }
  })
  const pcols = [{ x: 32, line: 0 }, { x: 32, line: 1 }, { x: 32, line: 1 }, { x: 32, line: 1 }]
  const headers = G.headers.map((h, k) => {
    const isBands = P ? false : k === 2
    const isSpeed = P ? k === 1 : k === 3
    const tag = isSpeed ? (b === 5 && !P ? null : { text: V.approx, o: b === 0 ? A.p('roughly', 0.35) : 1 }) : null
    return { ...h, o: headO, outline: isBands && b === 0 ? A.p('bands', 0.4) * 1 : 0, glow: isBands && b === 0 ? pulse(A, 'bands', 1.4) : isSpeed && b === 5 ? pulse(A, 'speed', 1.4) : 0, tag }
  })
  const slotsCfg = { ...G.slots, labels: V.slotNames, o: headO }
  // column outlines: the band slots (b0 «bands», b4 «trick»), the speed column (b5 «speed»)
  const lastY = G.rowY(6) + (P ? 34 : 14)
  const outlines = P ? [
    { x0: 412, x1: 514, y0: G.headerY - 24, y1: lastY, o: (b === 0 ? A.p('bands', 0.4) * (1 - A.p('roughly', 0.4)) : 0) + (b === 4 ? A.p('trick', 0.4) * (1 - A.p('laptop', 0.4)) : 0) },
  ] : [
    { x0: 422, x1: 534, y0: G.headerY - 28, y1: lastY, o: (b === 0 ? A.p('bands', 0.4) * (1 - A.p('roughly', 0.4)) : 0) + (b === 4 ? A.p('trick', 0.4) * (1 - A.p('laptop', 0.4)) : 0) },
    { x0: 748, x1: 908, y0: G.headerY - 28, y1: lastY, o: b === 5 ? A.p('speed', 0.4) : 0 },
  ]

  // ---- b0 lane: since 2018 → generations, chips, the box
  const laneO0 = b === 0 ? 1 : b === 1 ? 1 - A.p('#1', 0.5) : 0
  const laneTitle = A.on('generation') || b > 0 ? V.laneTitle[1][0] : V.laneTitle[0][0]
  const laneTitleP = b === 0 ? (A.on('generation') ? tp(A, 'generation', V.laneTitle[1][0]) : tp(A, 'eighteen', V.laneTitle[0][0])) : 1
  const chipW = V.generations.map(([text]) => tw(text, 19) + 28)
  const chips = V.generations.map(([text, key], i) => {
    const left = G.laneTitle[0] + chipW.slice(0, i).reduce((m, w) => m + w + 10, 0)
    return { text, key, x: left + chipW[i] / 2, o: A.p(key, 0.3) }
  })
  // ---- b1 arrow a → g ; b2 MIMO + (in the standard) ; b3 busy rooms ; b4 X wins + laptop ; b5 cautions
  const ac = G.rowY(4), axY = G.rowY(5)
  const busyO = b === 3 ? A.p('busy', 0.4) : 0
  const xwinsO = b === 4 ? A.p('xwins', 0.4) * (P ? 1 - A.p('laptop', 0.4) : 1) : 0
  const lapO = b === 4 ? A.p('laptop', 0.4) : 0
  const seeO = b === 4 ? A.p('see', 0.4) : 0

  // ---- b6 the exam room
  const roomO = b === 6 ? A.p('rooms', 0.5, 0.6) : b > 6 ? 1 : 0
  return (
    <g>
      {tableO > 0.001 && <g opacity={tableO}>
        <RowTable P={P} x0={G.x0} x1={G.x1} headerY={G.headerY} headers={headers} cols={G.cols} pcols={pcols} rows={rows} slots={slotsCfg} outlines={outlines} />
        {/* oldest first (b0) */}
        {(() => {
          const o = A.p('oldest', 0.4) * (b === 0 ? 1 : 1)
          if (o <= 0.001) return null
          return (
            <g opacity={o}>
              <Txt x={G.oldest[0]} y={G.oldest[1]} s={19} w={800} anchor={G.oldest[2]} fill="var(--purple-text)">{P ? '↓ oldest first' : 'oldest first'}</Txt>
              {!P && <line x1={G.arrowX} y1={74} x2={G.arrowX} y2={74 + (G.rowY(6) - 66) * A.p('oldest', 0.9)} stroke="var(--purple-text)" strokeWidth="2.4" />}
              {!P && A.p('oldest', 0.9) > 0.9 && <path d={`M ${G.arrowX - 6} ${G.rowY(6) - 2} L ${G.arrowX} ${G.rowY(6) + 8} L ${G.arrowX + 6} ${G.rowY(6) - 2}`} fill="var(--purple-text)" />}
            </g>
          )
        })()}
        {/* letter tag (b0) */}
        <Txt x={G.letter[0]} y={G.letter[1]} s={19} w={800} anchor={G.letter[2]} o={b === 0 ? A.p('letter', 0.35) : b === 1 ? 1 - A.p('#1', 0.4) : 0}>{typ(V.letterTag, b === 0 ? tp(A, 'letter', V.letterTag) : 1)}</Txt>
        {/* b0 lane */}
        {laneO0 > 0.001 && <g opacity={laneO0}>
          <Txt x={G.laneTitle[0]} y={G.laneTitle[1]} s={19} w={800} anchor="start" o={A.p('eighteen', 0.35)} fill="var(--text-secondary)">{typ(laneTitle, laneTitleP)}</Txt>
          {chips.map(c => <Pill key={c.key} x={c.x} y={G.chipY + 6} text={c.text} s={19} c="var(--text-primary)" o={c.o} />)}
          <ProductBox P={P} x={G.box[0]} y={G.box[1]} text={V.box} o={A.p('box', 0.4)} />
        </g>}
        {/* b1: speeds carried to 2.4 */}
        {!P && b === 1 && A.p('bringing', 0.5) > 0.001 && <Arrow2 x={856} y1={G.rowY(1) - 6} y2={G.rowY(2) - 10} p={A.p('bringing', 0.6)} />}
        {/* b2: MIMO, (in the standard) */}
        {!P && <MimoIcon x={345} y={G.rowY(3) - 8} o={A.p('mimo', 0.4)} />}
        {!P && <Txt x={364} y={G.rowY(3)} s={19} w={800} anchor="start" o={A.p('mimo', 0.4)}>MIMO</Txt>}
        {b === 2 && <Txt x={P ? G.laneTag[0] : 760} y={P ? G.laneTag[1] : ac + 24} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={A.p('standard', 0.35)}>{typ(P ? `≈ 6.9 Gbps ${R[4].note[0]}` : R[4].note[0], tp(A, 'standard', R[4].note[0]))}</Txt>}
        {/* b3: busy rooms */}
        {busyO > 0.001 && <g opacity={busyO}>
          <line x1={G.leaderX} y1={P ? G.busy[1] - 22 : G.busy[1] - 24} x2={G.leaderX} y2={axY + (P ? 34 : 10)} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 4" />
          <Tag x={G.busy[0]} y={G.busy[1]} text={V.busy} anchor={P ? 'middle' : 'start'} p={tp(A, 'busy', V.busy)} />
        </g>}
        {/* b4: tags, X wins, the laptop that can't see 5 GHz */}
        {b === 4 && R.map((r, i) => {
          const tg = tagFor(i)
          if (!tg) return null
          const o = A.p(tg[1], 0.4)
          return <Txt key={i} x={P ? G.tagX : G.tagX} y={P ? G.rowY(i) + 26 : G.rowY(i)} s={19} w={800} anchor={P ? 'end' : 'start'} o={o} fill="var(--purple-text)">{typ(tg[0], tp(A, tg[1], tg[0]))}</Txt>
        })}
        {xwinsO > 0.001 && <g opacity={xwinsO}>
          <line x1={G.leaderX} y1={P ? G.busy[1] - 22 : G.busy[1] - 24} x2={G.leaderX} y2={axY + (P ? 34 : 10)} stroke={WARN} strokeWidth="2" strokeDasharray="4 4" />
          <Tag x={P ? 270 : G.busy[0]} y={G.busy[1]} text={V.trick.xWins} anchor={P ? 'middle' : 'start'} c={WARN} p={tp(A, 'xwins', V.trick.xWins)} />
        </g>}
        {lapO > 0.001 && (P ? (
          <g opacity={lapO}>
            <Laptop x={62} y={614} c="var(--text-primary)" />
            <Txt x={100} y={620} s={19} w={800} anchor="start">{V.trick.laptop}</Txt>
            <XBadge x={210} y={612} o={seeO} />
            <ApIcon x={330} y={612} s={0.8} glyph={false} />
            <Txt x={372} y={620} s={19} w={800} anchor="start">{V.trick.ap}</Txt>
          </g>
        ) : (
          <g opacity={lapO}>
            <Laptop x={600} y={466} c="var(--text-primary)" />
            <Txt x={600} y={506} s={19} w={800}>{V.trick.laptop}</Txt>
            <rect x={650} y={446} width={96} height={54} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" opacity={seeO} />
            <Txt x={698} y={466} s={19} w={700} fill="var(--text-secondary)" o={seeO}>networks</Txt>
            <XBadge x={698} y={486} s={0.7} o={seeO} />
            <ApIcon x={830} y={474} s={0.9} glyph />
            <Txt x={830} y={506} s={19} w={800}>{V.trick.ap}</Txt>
          </g>
        ))}
        {b === 5 && <Cautions A={A} P={P} V={V} G={G} />}
      </g>}
      {roomO > 0.001 || b === 6 ? <ExamRoom A={A} P={P} V={V} o={roomO} /> : null}
      {b >= 6 && <Whiteboard P={P} o={b === 6 ? A.p('rooms', 0.3) : 1} frameO={0} cards={[{ o: 0 }, { o: 0 }, { o: 0 }, {}]} dock={{ card: 3, k: b === 6 ? A.p('rooms', 0.9, 0.45, easeInOut) : 1, text: V.board.cards[3].dock, mark: 'open' }} />}
    </g>
  )
}

// a small curved arrow down the speed column (a's 54 → g's row)
function Arrow2({ x, y1, y2, p }) {
  const ey = mix(y1, y2, p)
  return (
    <g>
      <path d={`M ${x} ${y1} Q ${x + 16} ${(y1 + ey) / 2} ${x} ${ey}`} fill="none" stroke="var(--purple-text)" strokeWidth="2.4" />
      {p > 0.9 && <path d={`M ${x - 6} ${y2 - 8} L ${x} ${y2} L ${x + 6} ${y2 - 9}`} fill="none" stroke="var(--purple-text)" strokeWidth="2.4" strokeLinejoin="round" />}
    </g>
  )
}

// b5: theoretical max, the room with nobody else, real throughput, the shared pie, backward compatibility
function Cautions({ A, P, V, G }) {
  const C = V.caution
  const grp1 = 1 - A.p('backward', 0.4)
  if (P) {
    const s1 = A.p('theoretical', 0.35) * (1 - A.p('shares', 0.4))
    const s2 = A.p('shares', 0.4) * grp1
    const s3 = A.p('backward', 0.4)
    const t1 = typ(V.cautionPhone[0][0], tp(A, 'theoretical', V.cautionPhone[0][0]))
    const shown1 = A.on('real') ? t1 : t1.split(' · ')[0]
    return (
      <g>
        <Txt x={32} y={600} s={19} w={800} anchor="start" o={s1}>{shown1}</Txt>
        <g opacity={s1 * A.p('device', 0.4)}>
          {A.p('nobody', 0.4) > 0.001 && <rect x={392} y={578} width={120} height={58} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" opacity={A.p('nobody', 0.4)} />}
          <ApIcon x={430} y={604} s={0.6} glyph={false} />
          <Laptop x={478} y={612} s={0.7} c="var(--text-primary)" />
        </g>
        <g opacity={s2}><SharePie x={270} y={606} /></g>
        <g opacity={s3}>
          <Txt x={32} y={592} s={19} w={800} anchor="start">{typ(C.compat, tp(A, 'backward', C.compat))}</Txt>
          <Laptop x={52} y={630} s={0.8} old o={A.p('oldg', 0.4)} />
          <ApIcon x={470} y={626} s={0.7} glyph={false} o={A.p('oldg', 0.4)} />
          {A.p('connects', 0.5) > 0.001 && <line x1={84} y1={644} x2={84 + (430 - 84) * A.p('connects', 0.8)} y2={644} stroke="var(--text-primary)" strokeWidth="2.4" strokeDasharray="7 5" />}
          <Txt x={270} y={630} s={19} w={800} o={A.p('on24', 0.4)}>{typ(V.cautionPhone[1][0], tp(A, 'on24', V.cautionPhone[1][0]))}</Txt>
        </g>
      </g>
    )
  }
  const g1 = A.p('device', 0.4) * grp1
  return (
    <g>
      <Txt x={908} y={G.letter[1]} s={19} w={800} anchor="end" o={A.p('theoretical', 0.35)} fill="var(--purple-text)">{typ(C.theoretical, tp(A, 'theoretical', C.theoretical))}</Txt>
      <g opacity={g1}>
        {A.p('nobody', 0.4) > 0.001 && <rect x={60} y={438} width={190} height={74} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" opacity={A.p('nobody', 0.4)} />}
        <ApIcon x={116} y={482} s={0.8} />
        <Laptop x={196} y={486} c="var(--text-primary)" />
      </g>
      <Txt x={272} y={482} s={19} w={800} anchor="start" o={A.p('real', 0.4) * grp1}>{typ(C.real, tp(A, 'real', C.real))}</Txt>
      <g opacity={A.p('shares', 0.4) * grp1}><SharePie x={480} y={476} /></g>
      <g opacity={A.p('backward', 0.4)}>
        <Txt x={60} y={476} s={19} w={800} anchor="start">{typ(C.compat, tp(A, 'backward', C.compat))}</Txt>
        <Laptop x={420} y={466} old o={A.p('oldg', 0.4)} />
        <Txt x={420} y={506} s={19} w={700} fill="var(--text-secondary)" o={A.p('oldg', 0.4)}>802.11g</Txt>
        <ApIcon x={820} y={470} s={0.9} glyph={false} o={A.p('oldg', 0.4)} />
        <Txt x={820} y={506} s={19} w={700} fill="var(--text-secondary)" o={A.p('oldg', 0.4)}>Wi-Fi 6 AP</Txt>
        {A.p('connects', 0.5) > 0.001 && <line x1={456} y1={470} x2={456 + (780 - 456) * A.p('connects', 0.8)} y2={470} stroke="var(--text-primary)" strokeWidth="2.6" strokeDasharray="8 6" />}
        <Txt x={618} y={446} s={19} w={800} o={A.p('on24', 0.4)}>{typ(C.link[0][0], tp(A, 'on24', C.link[0][0])) + (A.on('speeds') ? typ(C.link[1][0], tp(A, 'speeds', C.link[1][0])) : '')}</Txt>
      </g>
    </g>
  )
}

// b6: the exam room (AP on the ceiling, a tablet, a cable to a switch) + the Lab 16 strip
function ExamRoom({ A, P, V, o }) {
  const Rm = V.room
  const G = P ? {
    ceil: [40, 500, 100], ap: [270, 140], apTag: [312, 136], tablet: [130, 330], tabTag: [130, 390], xray: [214, 320],
    waves: [[250, 170], [150, 290]], gig: [320, 240, 'start'],
    cable: [[300, 130], [300, 112], [470, 112], [470, 480], [440, 480]], sw: [400, 480], catTag: [458, 300, 'end'], portTag: [400, 530],
    weakest: [270, 420, 'middle'], lab: 570,
  } : {
    ceil: [60, 900, 110], ap: [250, 132], apTag: [300, 140], tablet: [230, 330], tabTag: [230, 394], xray: [320, 318],
    waves: [[248, 156], [232, 290]], gig: [300, 230, 'start'],
    cable: [[284, 128], [284, 120], [700, 120], [700, 376]], sw: [700, 390], catTag: [716, 262, 'start'], portTag: [700, 436],
    weakest: [686, 214, 'end'], lab: 456,
  }
  const buys = A.p('buys', 0.4)
  const portHi = A.p('port', 0.5)
  const apTagText = buys > 0.5 ? Rm.ap[1][0] : Rm.ap[0][0]
  const cablePts = G.cable.map(p => p.join(',')).join(' ')
  const wv = (k, i) => {
    const [a, bb] = G.waves
    const ph = A.reduced ? 0.5 : (A.t * 0.6 + i / 3) % 1
    const x = mix(a[0], bb[0], ph), y = mix(a[1], bb[1], ph)
    return <path key={i} d={`M ${x - 16} ${y - 6} Q ${x} ${y + 6} ${x + 16} ${y - 6}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" opacity={k * 0.8 * clamp(Math.min(ph, 1 - ph) * 5)} />
  }
  return (
    <g opacity={o} data-obj="exam room">
      <line x1={G.ceil[0]} y1={G.ceil[2]} x2={G.ceil[1]} y2={G.ceil[2]} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="14 6" />
      {portHi > 0.001 && <polyline points={cablePts} fill="none" stroke={WARN} strokeWidth="14" strokeLinejoin="round" opacity={0.35 * portHi} />}
      <polyline points={cablePts} fill="none" stroke="var(--text-primary)" strokeWidth="3.2" strokeLinejoin="round" />
      <ApIcon x={G.ap[0]} y={G.ap[1]} glyph={false} hi={pulse(A, 'buys', 1.2)} />
      {[0, 1, 2].map(i => wv(1, i))}
      <SwitchBox x={G.sw[0]} y={G.sw[1]} hi={portHi} />
      <g transform={`translate(${G.tablet[0]} ${G.tablet[1]}) scale(2)`}><Glyph kind="tablet" c="var(--text-primary)" /></g>
      {/* AP tag: 802.11n · Wi-Fi 4 → Wi-Fi 6 (amber change) */}
      {P && buys < 0.5
        ? <g opacity={A.p('apn', 0.4)}><Txt x={G.apTag[0]} y={G.apTag[1]} s={19} w={800} anchor="start">802.11n</Txt><Txt x={G.apTag[0]} y={G.apTag[1] + 24} s={19} w={800} anchor="start">Wi-Fi 4</Txt></g>
        : <Tag x={G.apTag[0]} y={G.apTag[1] + 6} text={apTagText} anchor="start" o={A.p('apn', 0.4)} c={buys > 0.5 ? WARN : 'var(--text-primary)'} glow={pulse(A, 'buys', 1.2)} />}
      <XrayFile P={P} x={G.xray[0]} y={G.xray[1]} text={Rm.xray} o={A.p('fortymegabyte', 0.4)} p={0.06 + 0.1 * (Number.isFinite(A.since('fortymegabyte')) ? clamp(A.since('fortymegabyte') / 25) : A.on('fortymegabyte') ? 1 : 0)} />
      <Txt x={G.tabTag[0]} y={G.tabTag[1]} s={19} w={800} o={A.p('tablets', 0.4)}>{Rm.tablet}</Txt>
      <Txt x={G.gig[0]} y={G.gig[1]} s={19} w={800} anchor={G.gig[2]} o={A.p('gigabit', 0.4)}>{Rm.radio}</Txt>
      <Txt x={G.catTag[0]} y={G.catTag[1]} s={19} w={800} anchor={G.catTag[2]} o={A.p('6a', 0.4)}>{Rm.cable}</Txt>
      <Txt x={G.portTag[0]} y={G.portTag[1]} s={19} w={800} o={A.p('faster', 0.4)}>{typ(Rm.port, tp(A, 'faster', Rm.port))}</Txt>
      <Txt x={G.weakest[0]} y={G.weakest[1]} s={19} w={800} anchor={G.weakest[2]} fill="var(--purple-text)" o={A.p('bottleneck', 0.4)}>{typ(Rm.weakest, tp(A, 'bottleneck', Rm.weakest))}</Txt>
      <LabStrip P={P} y={G.lab} lab={V.lab.lab} text={V.lab.text} o={A.p(V.lab.cue, 0.4)} p={tp(A, V.lab.cue, `Lab ${V.lab.lab} · ${V.lab.text}`)} />
    </g>
  )
}


// ======================================================================================================================
// 20 · sky — Cellular and satellite (`sky-links`)
// ======================================================================================================================

// the mobile clinic van (same drawing as OrbitView's), standing on (x, y) = its wheels' baseline; dish on the roof
function Van({ x, y, o = 1, dish = 0, dishRot = 0, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="van">
      {hi > 0.001 && <ellipse cx={x} cy={y - 16} rx="48" ry="26" fill={WARN} opacity={0.3 * hi} />}
      <path d={`M ${x - 34} ${y - 4} L ${x - 34} ${y - 26} L ${x + 18} ${y - 26} L ${x + 30} ${y - 14} L ${x + 34} ${y - 14} L ${x + 34} ${y - 4} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx={x - 20} cy={y - 3} r="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" /><circle cx={x + 20} cy={y - 3} r="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" />
      <g fill="var(--text-secondary)"><circle cx={x - 12} cy={y - 14} r="3" /><circle cx={x - 18} cy={y - 19} r="1.8" /><circle cx={x - 12} cy={y - 21} r="1.8" /><circle cx={x - 6} cy={y - 19} r="1.8" /></g>
      {dish > 0.001 && <g opacity={dish} transform={`translate(${x} ${y - 38}) rotate(${dishRot}) scale(0.75)`}><Glyph kind="dish" c="var(--text-primary)" /></g>}
    </g>
  )
}
function House({ x, y, w = 110, h = 80, o = 1, label, door = true }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={label || 'building'}>
      <path d={`M ${x - w / 2} ${y} L ${x - w / 2} ${y - h} L ${x} ${y - h - 26} L ${x + w / 2} ${y - h} L ${x + w / 2} ${y} Z`} fill={tint('var(--text-secondary)', 8)} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      {door && <rect x={x - 9} y={y - 26} width="18" height="26" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />}
    </g>
  )
}
function Router({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="cellular router">
      <rect x={x - 28} y={y - 12} width="56" height="24" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      <path d={`M ${x - 16} ${y - 12} L ${x - 20} ${y - 30} M ${x + 16} ${y - 12} L ${x + 20} ${y - 30}`} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
      <rect x={x + 10} y={y - 4} width="10" height="8" rx="1.5" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.4" />
      {[0, 1, 2].map(i => <circle key={i} cx={x - 16 + i * 8} cy={y} r="2" fill="var(--text-secondary)" />)}
    </g>
  )
}
function SimCard({ x, y, o = 1, label }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="sim card">
      <path d={`M ${x - 9} ${y - 12} L ${x + 4} ${y - 12} L ${x + 9} ${y - 7} L ${x + 9} ${y + 12} L ${x - 9} ${y + 12} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" strokeLinejoin="round" />
      <rect x={x - 5} y={y - 3} width="10" height="9" rx="1.5" fill="var(--text-secondary)" />
      {label && <Txt x={x + 16} y={y + 7} s={19} w={800} anchor="start">{label}</Txt>}
    </g>
  )
}
function ChipIcon({ x, y, o = 1, label }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="esim">
      <rect x={x - 9} y={y - 9} width="18" height="18" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      {[-5, 0, 5].map(d => <g key={d}><line x1={x - 13} y1={y + d} x2={x - 9} y2={y + d} stroke="var(--text-primary)" strokeWidth="1.6" /><line x1={x + 9} y1={y + d} x2={x + 13} y2={y + d} stroke="var(--text-primary)" strokeWidth="1.6" /></g>)}
      {label && <Txt x={x + 20} y={y + 7} s={19} w={800} anchor="start">{label}</Txt>}
    </g>
  )
}
function PhoneIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} data-obj="phone"><rect x={x - 9} y={y - 16} width="18" height="32" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" /><circle cx={x} cy={y + 11} r="1.8" fill="var(--text-primary)" /></g>
}
function Tree({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="tree">
      <line x1={x} y1={y + 10} x2={x} y2={y + 34} stroke="var(--text-secondary)" strokeWidth="4" strokeLinecap="round" />
      <circle cx={x} cy={y} r="20" fill={tint('var(--success)', 30)} stroke="var(--text-secondary)" strokeWidth="2.2" />
    </g>
  )
}
function Tent({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} data-obj="tent"><path d={`M ${x - 26} ${y} L ${x} ${y - 34} L ${x + 26} ${y} Z M ${x} ${y - 34} L ${x - 6} ${y} M ${x} ${y - 34} L ${x + 6} ${y}`} fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" /></g>
}
function Gauge({ x, y, o = 1, k = 0.8, label }) {
  if (o <= 0.001) return null
  const a = Math.PI * (1 - k)
  return (
    <g opacity={o} data-obj="data cap gauge">
      <path d={`M ${x - 22} ${y} A 22 22 0 0 1 ${x + 22} ${y}`} fill="none" stroke="var(--text-secondary)" strokeWidth="4" />
      <path d={`M ${x + 22 * Math.cos(Math.PI * 0.2)} ${y - 22 * Math.sin(Math.PI * 0.2)} A 22 22 0 0 1 ${x + 22} ${y}`} fill="none" stroke={WARN} strokeWidth="4" />
      <line x1={x} y1={y} x2={x + 18 * Math.cos(a)} y2={y - 18 * Math.sin(a)} stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={x} cy={y} r="3" fill="var(--text-primary)" />
      {label && <Txt x={x} y={y + 22} s={19} w={700} fill="var(--text-secondary)">{label}</Txt>}
    </g>
  )
}
function SignalBars({ x, y, o = 1, n = 4, lit = 4, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  return <g opacity={o} data-obj="signal bars">{Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * 7} y={y - 6 - i * 5} width="5" height={6 + i * 5} rx="1" fill={i < lit ? c : 'none'} stroke={c} strokeWidth="1.4" />)}</g>
}
function Barn({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} data-obj="farm"><path d={`M ${x - 22} ${y} L ${x - 22} ${y - 26} L ${x} ${y - 40} L ${x + 22} ${y - 26} L ${x + 22} ${y} Z`} fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" /><path d={`M ${x - 9} ${y} L ${x - 9} ${y - 16} L ${x + 9} ${y - 16} L ${x + 9} ${y} M ${x - 9} ${y - 16} L ${x + 9} ${y} M ${x + 9} ${y - 16} L ${x - 9} ${y}`} fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" /></g>
}
function Town({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} data-obj="town">{[[-18, 30, 16], [0, 44, 18], [18, 24, 14]].map(([dx, h, w], i) => <rect key={i} x={x + dx - w / 2} y={y - h} width={w} height={h} fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2" />)}</g>
}
function Face({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="18" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2.2" />
      <circle cx="-6" cy="-3" r="2.2" fill="var(--text-primary)" /><circle cx="6" cy="-3" r="2.2" fill="var(--text-primary)" />
      <path d="M -6 7 Q 0 11 6 7" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M -20 34 Q 0 16 20 34" fill="none" stroke="var(--text-primary)" strokeWidth="2.2" />
    </g>
  )
}
function Bubble({ x, y, w = 56, o = 1, c = 'var(--text-primary)', text = '…', fill = 'var(--surface)' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - 15} width={w} height="28" rx="12" fill={fill} stroke={c} strokeWidth="2.2" />
      <Txt x={x} y={y + 6} s={19} w={900} fill={c === WARN ? 'var(--text-primary)' : c}>{text}</Txt>
    </g>
  )
}

function skyGeo(P) {
  const O = orbitGeo(P)
  return P ? {
    O, ground: 360, house: [110, 360], bubble: [110, 312, 72], tower: [270, 318], towerS: 2, phone: [318, 344], site: [440, 360], siteLbl: [440, 268],
    router: [440, 332], sim: [520, 332], simIn: [456, 332], esim: [412, 400], q: [270, 300],
    rows: [32, 470, 510], beam: [[282, 284], [384, 222]], tree: [392, 212], ring: 100, lowerLbl: [270, 438],
    tags: [[32, 470, 'start'], [32, 510, 'start']], tent: [80, 630], van0: [300, 600], gauge: [440, 624], bars: [366, 312],
    farm: [62, 0], altY: [528, 118], altBreak: 300, pin: 270, turns: [380, 612], fixed: [150, 646],
    win: [260, 250, 256, 140], q2: [388, 416], chip: [270, 624], proc: [428, 222],
    talk: [270, 624], rainX: 150, fadeTag: [40, 466, 'start'], town: 52, vanTown: 112, check: [150, 488],
  } : {
    O, ground: 400, house: [150, 400], bubble: [150, 348, 96], tower: [480, 356], towerS: 2.4, phone: [546, 384], site: [820, 400], siteLbl: [820, 290],
    router: [820, 350], sim: [920, 350], simIn: [836, 350], esim: [786, 386], q: [480, 330],
    rows: [420, 120, 180], beam: [[494, 316], [652, 250]], tree: [664, 244], ring: 130, lowerLbl: [480, 500],
    tags: [[920, 118, 'end'], [920, 158, 'end']], tent: [590, 400], van0: [690, 400], gauge: [640, 300], bars: [886, 340],
    farm: [230, 0], altY: [352, 100], altBreak: 226, pin: 480, turns: [596, 446], fixed: [318, 476],
    win: [40, 160, 270, 140], q2: [175, 336], chip: null, proc: [840, 166],
    talk: [175, 336], rainX: 330, fadeTag: [252, 300, 'end'], town: 130, vanTown: 212, check: [330, 318],
  }
}

function SkyLinks({ A, P, scene }) {
  const V = scene.visual
  const G = skyGeo(P)
  const O = G.O
  const b = A.b, t = A.t
  // ---- part 1 (b0–b2): cellular
  const p1 = b < 3 ? 1 : b === 3 ? 1 - A.p('sky0', 0.6) : 0
  const towerO = b === 0 ? A.p('cellular', 0.4) : 1
  const qO = b === 0 ? A.p('options', 0.3) * (1 - A.p('cellular', 0.3)) : 0
  const rowsO = b === 1 ? 1 : b === 2 ? 1 - A.p('backup', 0.4) : 0
  const b1O = rowsO
  const simK = b === 0 ? A.p('sim', 0.8, 0, easeInOut) : 1
  // ---- van: b2 drives in, b3 drives to the farm, b7 to town and back
  const surf = O.surf
  const vanX = b < 3 ? mix(P ? 560 : 1000, G.van0[0], A.p('van', 1.2, 0, easeInOut))
    : b === 3 ? mix(G.van0[0], O.van[0], A.p('farm', 1.6, 0, easeInOut))
      : b === 7 ? mix(mix(O.van[0], G.vanTown, A.p('town', 1.2, 0, easeInOut)), O.van[0], A.p('roof', 1.2, 0, easeInOut))
        : O.van[0]
  const vanY = b < 3 ? G.van0[1] : b === 3 ? mix(G.van0[1], surf(vanX), A.p('farm', 1.6, 0, easeInOut)) : surf(vanX)
  const vanO = b < 2 ? 0 : b === 2 ? A.p('van', 0.4) : 1
  const dishO = b < 3 ? 0 : b === 3 ? A.p('dish', 0.4) : 1
  // ---- part 2 (b3–b8): orbit
  const drawK = b < 3 ? 0 : b === 3 ? A.p('sky0', 1.6, 0.1, easeInOut) : 1
  const starsO = b < 3 ? 0 : b === 3 ? A.p('sky0', 1, 0.6) * 0.8 : 0.5
  const starsDx = b === 3 && A.on('spot') ? -(A.reduced ? 40 : A.since('spot') * 26) : b === 3 ? 0 : -60
  const altO = b === 3 ? A.p('orbits', 0.4) : b === 4 ? 1 : b === 5 ? 1 - A.p('delay', 0.4) : 0
  const altP = b === 3 ? A.p('orbits', 1.2) : 1
  const geoO = b < 3 ? 0 : b === 3 ? A.p('geostationary', 0.5) : 1
  const spotO = b === 3 ? A.p('spot', 0.4) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  const fixedO = b === 3 ? A.p('fixed', 0.4) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  const leg0 = b < 3 ? 0 : b === 3 ? A.p('geostationary', 1.0, 0.3) : 1
  const legs = [leg0, b === 5 ? A.p('down', 1.0) : b > 5 ? 1 : 0, b === 5 ? A.p('reply', 1.0) : b > 5 ? 1 : 0, b === 5 ? A.p('reply', 1.0, 1.0) : b > 5 ? 1 : 0]
  const legHi = [b === 4 ? A.p('geo', 0.4) * (1 - A.p('notice', 0.6)) + pulse(A, 'travel', 1.2) : 0, 0, 0, 0]
  if (b === 6) [0, 1, 2, 3].forEach(i => { legHi[i] += pulse(A, 'distance', 0.7, i * 0.45) })
  const legO = b === 6 ? 1 - 0.65 * A.p('fix', 0.6) : b > 6 ? 0.35 : 1
  const stationO = b < 5 ? 0 : b === 5 ? A.p('down', 0.4, 0.6) : 1
  // the travelling request / reply chip
  let chipPos = null
  if (b === 4 && A.on('travel')) { const k = clamp(A.since('travel') / 0.7); if (k < 1) chipPos = orbitLeg(P, 0, k) }
  if (b === 5) {
    const seq = [['request', 0, 'down'], ['down', 1, 'reply'], ['reply', 2, null], ['reply', 3, null]]
    seq.forEach(([key, leg, until], i) => {
      if (!A.on(key)) return
      const st = A.since(key) - (i === 3 ? 1.0 : 0)
      if (st < 0) return
      const k = clamp(st / 1.0)
      if (until && A.on(until)) return
      if (i === 2 && st > 1.0) return
      if (k < 1 || i < 2) chipPos = orbitLeg(P, leg, k)
    })
  }
  if (b === 6 && A.on('hears')) { const k = clamp(A.since('hears') / 1.6); if (k < 1) chipPos = orbitLeg(P, k < 0.5 ? 2 : 3, (k % 0.5) * 2) }
  // counter + GEO stopwatch
  const counterVals = ['0 km', '35,800 km', '35,800 × 2', '35,800 × 4', '≈ 143,000 km']
  const cIdx = ['calculation', 'request', 'down', 'reply', 'fortythree'].reduce((m, k, i) => (A.on(k) ? i : m), 0)
  const calcO = b < 5 ? 0 : b === 5 ? A.p('calculation', 0.4) : 1
  const counter = calcO > 0.001 ? { o: calcO, text: b > 5 ? counterVals[4] : counterVals[cIdx], title: (b > 5 || A.on('light')) ? '÷ speed of light' : 'distance', hi: b === 5 ? pulse(A, 'fortythree', 1.2) : 0 } : null
  const wIdx = ['calculation', 'half', 'six'].reduce((m, k, i) => (A.on(k) ? i : m), 0)
  let watchText = b > 5 ? '≈ 600 ms' : ['0 s', '≈ 0.48 s', '≈ 600 ms'][wIdx]
  if (P && b === 6 && A.on('hears')) { const sN = A.since('hears'); if (sN < 2) watchText = V.legsPhone[0]; else if (sN < 4) watchText = V.legsPhone[1] }
  const geoWatch = calcO > 0.001 ? { o: calcO, text: watchText, hi: b === 6 ? pulse(A, 'hears', 1.4, 0.6) + pulse(A, 'instinct', 1.0) : b === 5 ? pulse(A, 'six', 1.2) : 0 } : null
  const procO = b === 5 ? A.p('processing', 0.4) : b === 6 ? (P ? 1 - A.p('#6', 0.4) : 1 - A.p('fix', 0.4)) : 0
  // LEO
  const leoO = b < 6 ? 0 : b === 6 ? A.p('leo', 0.6) : 1
  const leoN = b === 7 ? Math.round(mix(6, 14, A.p('fleet', 0.8))) : 6
  const leoPhase = b === 7 && A.on('race') && !A.reduced ? A.since('race') * 0.05 : b > 7 ? 0.3 : 0
  const leo = leoO > 0.001 ? { o: leoO, n: leoN, phase: leoPhase, hi: b === 7 ? A.p('clear', 0.5) * (1 - A.p('rain', 0.5)) : 0 } : null
  const leoTagO = b < 6 ? 0 : b === 6 ? A.p('hundred', 0.4) : 1
  const leoWatch = b >= 6 && (b > 6 || A.on('drops')) ? { o: b === 6 ? A.p('drops', 0.4) : 1, text: b > 6 ? V.leo.time : typ(V.leo.time, tp(A, 'twentyfive', V.leo.time)), hi: b === 6 ? pulse(A, 'twentyfive', 1.2) : 0 } : null
  // the short LEO path (b6 «drops»): dish → a low satellite → ground station, with a request chip looping along it
  const leoPathO = b === 6 ? A.p('drops', 0.5) : b === 7 ? 1 - A.p('race', 0.5) : 0
  const leoPathP = b === 6 ? A.p('drops', 0.8, 0, easeInOut) : 1
  const leoMid = (() => {
    const x = (O.dish[0] + O.stAnchor[0]) / 2, rr = (O.leo[0] + O.leo[1]) / 2
    return [x, O.E.cy - Math.sqrt(rr * rr - (x - O.E.cx) ** 2)]
  })()
  const leoPts = [O.dish, leoMid, O.stAnchor]
  let leoChip = null
  if (leoPathO > 0.001 && !A.reduced) {
    const st = b === 6 ? A.since('drops') - 0.8 : A.t + 3
    if (Number.isFinite(st) && st > 0) {
      const q = (st / 1.4) % 1, seg = Math.floor(q * 4), k = q * 4 - seg
      const path = [leoPts[0], leoPts[1], leoPts[2], leoPts[1], leoPts[0]]
      leoChip = [mix(path[seg][0], path[seg + 1][0], k), mix(path[seg][1], path[seg + 1][1], k)]
    }
  }
  // dish turning (b7 «tracks»)
  const dishRot = b === 7 && A.on('tracks') && !A.reduced ? 18 * Math.sin(A.since('tracks') * 1.3) * (1 - A.p('roof', 0.6)) : 0
  // call window (b4–b6)
  const winO = b === 4 ? A.p('vet', 0.5) : b === 5 ? (P ? 1 - A.p('delay', 0.5) : 1) : b === 6 ? (P ? 0 : 1 - A.p('fix', 0.5)) : 0
  const chipO = P ? (b === 5 ? A.p('delay', 0.5, 0.3) : b === 6 ? 1 - A.p('fix', 0.5) : 0) : 0
  const [wx, wy, ww, wh] = G.win
  const talkK = b === 6 ? A.p('talking', 0.5) : 0
  // rain (b7)
  const rainO = b === 7 ? A.p('rain', 0.5) * (1 - A.p('town', 0.5)) : 0
  const vBars = b === 7 ? A.p('rain', 0.5) * (1 - A.p('town', 0.4)) : 0
  const p2 = b >= 3 ? 1 : 0
  return (
    <g>
      {/* ---------- part 2: orbit (under part 1's fade) ---------- */}
      {p2 > 0.001 && (
        <OrbitView P={P} t={t} draw={drawK} stars={{ o: starsO, dx: starsDx }} leo={leo} geo={geoO} geoTag={b === 3 ? A.p('kilometers', 0.4) : b > 3 ? 1 : 0} nts={geoO}
          station={stationO} legs={legs} legO={legO} legHi={legHi} dashed counter={counter} geoWatch={geoWatch} leoWatch={leoWatch} leoTag={leoTagO} />
      )}
      {altO > 0.001 && (
        <g opacity={altO} data-obj="altitude line">
          <line x1={O.van[0]} y1={G.altY[0]} x2={O.van[0]} y2={mix(G.altY[0], G.altY[1], altP)} stroke="var(--text-secondary)" strokeWidth="2.4" strokeDasharray="8 6" />
          {geoO > 0.001 && <g opacity={geoO} transform={`translate(${O.van[0]} ${G.altBreak})`}><rect x="-12" y="-14" width="24" height="28" fill="var(--background)" /><path d="M -10 -10 l 10 5 l -10 5 l 10 5 M 10 -10 l 0 0" fill="none" stroke="var(--text-secondary)" strokeWidth="2" /><path d="M -10 -12 L 10 -8 M -10 8 L 10 12" stroke="var(--text-secondary)" strokeWidth="2" /></g>}
        </g>
      )}
      {spotO > 0.001 && (
        <g opacity={spotO} data-obj="spot under GEO">
          <line x1={G.pin} y1={surf(G.pin) - 14} x2={G.pin} y2={O.geo[1] + 18} stroke="var(--purple-text)" strokeWidth="2" strokeDasharray="3 6" />
          <path d={`M ${G.pin} ${surf(G.pin)} l -8 -14 a 9 9 0 1 1 16 0 Z`} fill="var(--purple-text)" />
          <Txt x={G.turns[0]} y={G.turns[1]} s={19} w={800} anchor="middle">{typ(V.geo.turns, tp(A, 'spot', V.geo.turns))}</Txt>
        </g>
      )}
      <Txt x={G.fixed[0]} y={G.fixed[1]} s={19} w={800} o={fixedO}>{V.geo.fixed}</Txt>
      {b >= 3 && <Barn x={P ? G.farm[0] : G.farm[0]} y={surf(G.farm[0])} o={b === 3 ? A.p('farm', 0.5) : b === 7 ? 1 - 0.4 * A.p('town', 0.4) * (1 - A.p('roof', 0.4)) : 1} />}
      {b === 7 && <g>
        <Town x={G.town} y={surf(G.town)} o={A.p('town', 0.4) * (1 - A.p('roof', 0.5))} />
        <g opacity={A.p('town', 0.4) * (1 - A.p('roof', 0.5))}><SignalBars x={G.town - 14} y={surf(G.town) - 52} /><Txt x={G.town + 22} y={surf(G.town) - 54} s={19} w={900} anchor="start">5G</Txt></g>
      </g>}
      {leoPathO > 0.001 && (
        <g opacity={leoPathO} data-obj="leo path">
          <polyline points={[leoPts[0], [mix(leoPts[0][0], leoPts[1][0], clamp(leoPathP * 2)), mix(leoPts[0][1], leoPts[1][1], clamp(leoPathP * 2))], ...(leoPathP > 0.5 ? [[mix(leoPts[1][0], leoPts[2][0], clamp(leoPathP * 2 - 1)), mix(leoPts[1][1], leoPts[2][1], clamp(leoPathP * 2 - 1))]] : [])].map(q => q.join(',')).join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx={leoMid[0]} cy={leoMid[1]} r="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.6" />
          {leoChip && <circle cx={leoChip[0]} cy={leoChip[1]} r="6" fill="var(--text-primary)" />}
        </g>
      )}
      {chipPos && <circle cx={chipPos[0]} cy={chipPos[1]} r="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="4" data-obj="request" />}
      {/* "+ processing" under the GEO stopwatch, "≈ 0.3 s there / back" (desktop) */}
      <Txt x={G.proc[0]} y={G.proc[1]} s={19} w={700} fill="var(--text-secondary)" o={procO}>{V.stopwatch[2][0]}</Txt>
      {!P && b === 6 && V.legs.map((l, i) => <Txt key={i} x={600} y={214 + 30 * i} s={19} w={800} anchor="start" o={A.p('hears', 0.4, 0.6 + i * 0.8) * (1 - A.p('fix', 0.4))}>{l}</Txt>)}
      {/* the call window (b4–b6) */}
      {winO > 0.001 && (
        <g opacity={winO} data-obj="video call">
          <rect x={wx} y={wy} width={ww} height={wh} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
          <line x1={wx + ww / 2} y1={wy + 12} x2={wx + ww / 2} y2={wy + wh - 12} stroke="var(--border)" strokeWidth="2" opacity={A.p('consult', 0.4)} />
          <g opacity={A.p('consult', 0.4)}><Face x={wx + ww * 0.25} y={wy + wh * 0.42} s={P ? 1 : 1.1} /><Face x={wx + ww * 0.75} y={wy + wh * 0.42} s={P ? 1 : 1.1} /></g>
          <Bubble x={wx + ww * 0.25} y={wy + wh - 22} w={P ? 70 : 80} text={b === 6 && A.on('sentence') ? '.' : '…'} o={(b === 5 ? A.p('delay', 0.4) : b === 6 ? 1 - A.p('sentence', 0.5, 0.8) : 0) * (1 - talkK)} />
          <Bubble x={wx + ww * 0.75} y={wy + wh - 22} w={P ? 70 : 80} text="…" o={(b === 5 ? A.p('delay', 0.4) * 0.6 : b === 6 ? A.p('hears', 0.4, 1.4) : 0) * (1 - talkK)} />
          {talkK > 0.001 && <g opacity={talkK}><Bubble x={wx + ww * 0.36} y={wy + wh - 44} w={P ? 76 : 90} c={WARN} text="so…" /><Bubble x={wx + ww * 0.62} y={wy + wh - 20} w={P ? 76 : 90} c={WARN} text="and…" /></g>}
        </g>
      )}
      {!P && <Pill x={G.q2[0]} y={G.q2[1]} text={V.guess} s={20} c="var(--text-primary)" o={b === 4 ? A.p('notice', 0.35) : 0} />}
      {P && <Pill x={G.q2[0]} y={G.q2[1]} text={V.guess} s={20} c="var(--text-primary)" o={b === 4 ? A.p('notice', 0.35) : 0} />}
      {!P && <Tag x={G.talk[0]} y={G.talk[1]} text={V.call.talking} c={WARN} o={talkK * (1 - A.p('fix', 0.4))} p={b === 6 ? tp(A, 'talking', V.call.talking) : 1} />}
      {P && chipO > 0.001 && <Tag x={G.chip[0]} y={G.chip[1] + 6} text={talkK > 0.5 ? V.call.talking : V.call.chip} c={talkK > 0.5 ? WARN : 'var(--text-primary)'} o={chipO} />}
      {b === 6 && <Burst x={P ? 500 : 904} y={P ? 132 : 74} s={A.since('instinct')} r={18} reduced={A.reduced} />}
      {/* rain (b7) */}
      {rainO > 0.001 && <g opacity={rainO} data-obj="rain">{Array.from({ length: 14 }, (_, i) => {
        const ph = A.reduced ? (i / 14) : (t * 1.4 + i / 14) % 1
        const x = G.rainX - 70 + ((i * 37) % 140), y = surf(G.rainX) - 140 + ph * 90
        return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 12} stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" opacity={clamp(Math.min(ph, 1 - ph) * 6)} />
      })}</g>}
      {vBars > 0.001 && <SignalBars x={O.van[0] + 44} y={surf(O.van[0]) - 30} o={vBars} lit={A.on('rain') && A.p('rain', 0.6) > 0.5 ? 1 : 4} c={WARN} />}
      {b === 7 && <Txt x={G.fadeTag[0]} y={G.fadeTag[1]} s={19} w={800} anchor={G.fadeTag[2]} fill={WARN} o={A.p('fade', 0.4) * (1 - A.p('town', 0.4))}>{V.rainFade}</Txt>}
      {b === 7 && <Check x={G.check[0]} y={G.check[1]} o={A.p('roof', 0.4, 1.0)} />}
      {b === 8 && <Check x={G.check[0]} y={G.check[1]} />}
      {/* ---------- part 1: cellular ---------- */}
      {p1 > 0.001 && (
        <g opacity={p1}>
          <line x1={P ? 24 : 40} y1={G.ground} x2={P ? 516 : 920} y2={G.ground} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={b < 3 ? 1 : 1 - drawK} />
          {/* building + Wi-Fi bubble */}
          <circle cx={G.bubble[0]} cy={G.bubble[1]} r={G.bubble[2] * (1 + 0.05 * pulse(A, 'building', 1.2))} fill={tint('var(--accent-blue)', 12)} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" />
          <House x={G.house[0]} y={G.house[1]} w={P ? 70 : 100} h={P ? 44 : 60} />
          <g transform={`translate(${G.bubble[0]} ${G.bubble[1] - G.bubble[2] + 26}) scale(0.8)`}><Glyph kind="wifi" c="var(--text-primary)" /></g>
          {/* far-away site + router */}
          <g opacity={b === 0 ? A.p('site', 0.4) : 1}>
            <House x={G.site[0]} y={G.site[1]} w={P ? 100 : 120} h={P ? 56 : 70} label="site" door={false} />
            <Txt x={G.siteLbl[0]} y={G.siteLbl[1]} s={19} w={700} fill="var(--text-secondary)">far-away site</Txt>
            <Router x={G.router[0]} y={G.router[1]} o={b === 0 ? A.p('router', 0.4) : 1} />
            <SimCard x={mix(G.sim[0], G.simIn[0], simK)} y={G.router[1]} o={b === 0 ? A.p('sim', 0.3) * (1 - 0.6 * clamp((simK - 0.8) * 5)) : 0.4} />
            <ChipIcon x={G.esim[0]} y={G.esim[1]} o={b === 0 ? A.p('esim', 0.4) : 1} label={V.esim} />
            <SignalBars x={G.bars[0]} y={G.bars[1]} o={b === 2 ? A.p('signal', 0.4) : 0} />
          </g>
          <Pill x={G.q[0]} y={G.q[1]} text={V.guess} s={22} c="var(--text-primary)" o={qO} />
          {/* tower + its arcs, the phone */}
          {towerO > 0.001 && <g opacity={towerO}>
            <g transform={`translate(${G.tower[0]} ${G.tower[1]}) scale(${G.towerS})`}><Glyph kind="tower" c="var(--text-primary)" /></g>
            {!A.reduced && [0, 1].map(i => { const ph = (t * 0.5 + i / 2) % 1; return <circle key={i} cx={G.tower[0]} cy={G.tower[1] - 22} r={20 + ph * 60} fill="none" stroke="var(--text-secondary)" strokeWidth="2" opacity={0.5 * (1 - ph)} /> })}
          </g>}
          <PhoneIcon x={G.phone[0]} y={G.phone[1]} o={b === 0 ? A.p('phones', 0.4) : 1} />
          {/* b1: rows, mm-wave beam, tree, lower bands */}
          {b1O > 0.001 && <g opacity={b1O}>
            {V.cellRows.map((r, i) => {
              const y = G.rows[1 + i]
              const txt = r.text + r.adds.filter(([, k]) => A.on(k) || b > 1).map(([x]) => x).join('')
              return <Txt key={i} x={G.rows[0]} y={y} s={20} w={800} anchor="start" o={b === 1 ? A.p(r.cue, 0.35) : 1}>{txt}</Txt>
            })}
            {(() => {
              const k = b === 1 ? A.p('millimeter', 0.8) : 1
              const [[x0, y0], [x1, y1]] = G.beam
              const ex = mix(x0, x1, k), ey = mix(y0, y1, k)
              return <g opacity={b === 1 ? A.p('millimeter', 0.3) : 1}><path d={`M ${x0} ${y0} L ${ex} ${ey - 6} L ${ex} ${ey + 6} Z`} fill={tint('var(--accent-blue)', 40)} stroke="var(--text-primary)" strokeWidth="1.6" /></g>
            })()}
            <Tree x={G.tree[0]} y={G.tree[1]} o={b === 1 ? A.p('blocked', 0.4) : 1} />
            <XBadge x={G.tree[0]} y={G.tree[1]} s={0.8} tone="neutral" o={b === 1 ? A.p('blocked', 0.4, 0.3) : 1} />
            <circle cx={G.tower[0]} cy={G.tower[1]} r={G.ring * (b === 1 ? A.p('lower', 0.8) : 1)} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeDasharray="10 6" opacity={b === 1 ? A.p('lower', 0.4) : 1} />
            <Txt x={G.lowerLbl[0]} y={G.lowerLbl[1]} s={19} w={800} o={b === 1 ? A.p('lower', 0.4) : 1}>{typ(V.lower, b === 1 ? tp(A, 'lower', V.lower) : 1)}</Txt>
          </g>}
          {/* b2: tags, tent, gauge */}
          {b === 2 && <g>
            <Txt x={G.tags[0][0]} y={G.tags[0][1]} s={19} w={800} anchor={G.tags[0][2]} o={A.p('cables', 0.4)}>{typ(V.sharesNo, tp(A, 'cables', V.sharesNo))}</Txt>
            <Txt x={G.tags[1][0]} y={G.tags[1][1]} s={19} w={800} anchor={G.tags[1][2]} o={A.p('sameday', 0.4)}>{typ(V.sameDay, tp(A, 'sameday', V.sameDay))}</Txt>
            <Tent x={G.tent[0]} y={G.tent[1]} o={A.p('temporary', 0.4)} />
            <Gauge x={G.gauge[0]} y={G.gauge[1]} o={A.p('caps', 0.4)} k={0.85} />
          </g>}
        </g>
      )}
      {/* the van: drives in at b2, onto the arc at b3 */}
      <Van x={vanX} y={vanY} o={vanO} dish={dishO} dishRot={dishRot} />
      {/* the backup card docks (b2) */}
      {b === 2 && <Whiteboard P={P} o={A.p('backup', 0.3)} frameO={0} cards={[{ o: 0 }, { o: 0 }, { done: 1 }, { o: 0 }]}
        dock={{ card: 2, k: A.p('backup', 0.9, 0.4, easeInOut), text: A.on('picked') ? typ(V.board.cards[2].dockAlt, clamp(0.5 + 0.5 * tp(A, 'picked', ' · or: cellular ✓'))) : V.board.cards[2].dockDone, mark: 'done', hi: pulse(A, 'picked', 1.2) }} />}
      {b === 3 && <DockChip P={P} text={V.board.cards[2].dockAlt} mark="done" o={1 - A.p('sky0', 0.5)} />}
    </g>
  )
}


// ======================================================================================================================
// 21 · final — Dana's whiteboard, done (`media-final`)
// ======================================================================================================================

function EnvIcon({ kind, x, y, o = 1 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: 'var(--text-primary)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let body = null
  if (kind === 'bolt') body = <path d="M 3 -14 L -7 2 L 0 2 L -4 14 L 8 -3 L 1 -3 Z" fill="var(--text-primary)" />
  if (kind === 'ceiling') body = <g {...st}><line x1="-16" y1="-6" x2="16" y2="-6" /><path d="M -14 -6 L -14 4 M -2 -6 L -2 4 M 10 -6 L 10 4" strokeDasharray="2 3" /><path d="M -12 10 L 10 10 M 6 6 L 10 10 L 6 14" /></g>
  if (kind === 'line') body = <g {...st}><line x1="-16" y1="-5" x2="16" y2="-5" /><line x1="-16" y1="6" x2="16" y2="6" /></g>
  return <g opacity={o} transform={`translate(${x} ${y})`} data-obj={`env ${kind}`}>{body}</g>
}

// distance in meters for each ladder marker (log scale), in ladder order
const LADDER_M = { copper: 100, dac: 5, multimode: 300, sm3: 10000 }

function MediaFinal({ A, P, scene }) {
  const V = scene.visual
  const b = A.b, t = A.t
  const WG = wbGeo(P)
  const cardsV = V.board.cards
  const ans = V.answers
  // ---- card 1 (b0)
  const lit = i => (b === 0 ? pulse(A, 'loop', 0.8, i * 0.35) : 0)
  const doneAt = (key, beat, delay = 0) => (b < beat ? 0 : b === beat ? A.p(key, 0.5, delay) : 1)
  const typeAt = (key, beat, text, delay = 0) => (b < beat ? 0 : b === beat ? tp(A, key, text, delay) : 1)
  const popAll = b === 3 ? pulse(A, 'done', 0.6) : 0
  const c0 = {
    hi: lit(0) + (b === 0 ? io(A, 'four', '#1') : 0) + popAll,
    answer: ans.exam4.lines.map(l => l[0]), answerP: [typeAt('broken', 0, ans.exam4.lines[0][0]), typeAt('recabled', 0, ans.exam4.lines[1][0])],
    done: doneAt('gigabit', 0),
  }
  // ---- card 2 (b1): grows into the AnnexMap and back
  const grow = b === 1 ? A.p('annex', 0.7, 0, easeInOut) * (1 - A.p('ceiling', 0.5, 0, easeInOut)) : 0
  const c1 = {
    hi: lit(1) + popAll,
    answer: ans.annex.lines.map(l => l[0]), answerP: [typeAt('ceiling', 1, ans.annex.lines[0][0], 0.4), typeAt('ceiling', 1, ans.annex.lines[1][0], 0.55)],
    done: doneAt('ceiling', 1, 0.45),
    o: grow > 0.001 ? 0 : 1,
  }
  const c2 = {
    hi: lit(2) + (b === 2 ? io(A, 'backup', 'rooms') + 0.8 * pulse(A, 'cables', 1.0) : 0) + popAll,
    answer: ans.backup.lines.map(l => l[0]), answerP: [typeAt('rg6', 2, ans.backup.lines[0][0]), typeAt('modem', 2, ans.backup.lines[1][0])],
    done: doneAt('modem', 2, 0.3),
    icons: { cutLine: 1, stubs: { o: doneAt('company', 2), cut: doneAt('digger', 2, 0.2), ok: doneAt('digger', 2, 0.6) } },
  }
  const c3 = {
    hi: lit(3) + (b === 2 ? io(A, 'rooms', '#3') : 0) + popAll,
    answer: ans.wifi.lines.map(l => l[0]), answerP: [typeAt('6a', 2, ans.wifi.lines[0][0])],
    done: doneAt('6a', 2, 0.3),
  }
  const boardO = 1 - clamp(grow * 1.8)
  // the growing card 2
  const [gx, gy] = WG.cards[1]
  const W = P ? 540 : 960, H = P ? 675 : 540
  const sc = mix(1, (W - 40) / WG.cw, grow)
  const cx = mix(gx + WG.cw / 2, W / 2, grow), cy = mix(gy + WG.ch / 2, H / 2, grow)
  const growCardO = grow > 0.001 ? 1 - clamp((grow - 0.55) / 0.35) : 0
  const mapO = clamp((grow - 0.35) / 0.45)
  // ---- the AnnexMap labels (b1)
  const L = k => A.p(k, 0.4)
  const pr = A.on('plenumrated')
  const names = {
    ruler: '250 m',
    cable: P ? V.annex.cablePhone.l1 : (pr ? V.annex.cable[3] : V.annex.cable[2]),
    cable2: P ? (pr ? V.annex.cablePhone.l2[1] : V.annex.cablePhone.l2[0]) : undefined,
    clinicOptic: P ? V.annex.optic.p : V.annex.optic.d, annexOptic: P ? V.annex.optic.p : V.annex.optic.d,
    clinicPanel: 'LC', annexPanel: P ? V.annex.panel.p : V.annex.panel.d,
    ceiling: V.annex.ceiling, deskRun: V.annex.deskRun,
  }
  const lbl = { ruler: 1, cable: L('singlemode'), cable2: P ? A.p('singlemode', 0.4, 0.3) : 0, clinicPanel: L('lc'), annexPanel: A.p('lc', 0.4, 0.3), clinicOptic: L('10gbaselr'), annexOptic: A.p('10gbaselr', 0.4, 0.3), ceiling: L('plenumrated'), deskRun: A.p('plenumrated', 0.4, 0.5) }
  const mhi = {
    cable: pulse(A, 'singlemode', 1.2) + (P ? 0 : pulse(A, 'plenumrated', 1.2, 0.8)), cable2: P ? pulse(A, 'plenumrated', 1.2, 0.8) : 0,
    clinicPanel: pulse(A, 'lc', 1.2), annexPanel: pulse(A, 'lc', 1.2, 0.3), clinicOptic: pulse(A, '10gbaselr', 1.2), annexOptic: pulse(A, '10gbaselr', 1.2, 0.3),
    ceiling: pulse(A, 'plenumrated', 1.2), deskRun: pulse(A, 'plenumrated', 1.2, 0.5),
  }
  // ---- b3: FiveQs, fold, ladder, pills
  const qs = b === 3 ? A.p('notice', 0.5) : 0
  const fold = b === 3 ? A.p('distance', 0.8, 0, easeInOut) : 0
  const rows = V.fiveCues.map((k, n) => ({ o: A.p('notice', 0.4, n * 0.1), lit: b === 3 ? io(A, k, V.fiveCues[n + 1] || 'distance', 0.3) : 0 }))
  const ladder = V.ladder.map(m => ({ ...m, o: b === 3 ? A.p(m.cue, 0.4) : 0, p: b === 3 ? tp(A, m.cue, P ? m.phone || m.text : m.text) : 0 }))
  const ladO = b === 3 ? A.p('distance', 0.5, 0.3) : 0
  const matchO = b === 3 ? A.p('match', 0.4) * (P ? 1 - A.p('environment', 0.4) : 1) : 0
  const envO = b === 3 ? A.p('environment', 0.4) : 0
  // ordered by distance (bottom = shortest); spaced evenly enough that the labels never crowd
  const LADDER_Y = { dac: 336, copper: 278, multimode: 222, sm3: 152 }
  const pOrder = ['dac', 'copper', 'multimode', 'sm3']
  return (
    <g>
      <Whiteboard P={P} o={boardO} tab={V.board.tab} cards={[c0, c1, c2, c3]} />
      {growCardO > 0.001 && <g transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-WG.cw / 2} ${-WG.ch / 2})`} opacity={growCardO}>
        <WbCard P={P} x={0} y={0} card={{ ...cardsV[1], answer: [] }} contentO={1 - clamp(grow * 4)} />
      </g>}
      {mapO > 0.001 && <AnnexMap P={P} t={t} reduced={A.reduced} oAll={mapO} o={{ conduit: 1, fiber: 1, ruler: 1, deskRun: 1, plenum: 1, optics: 1 }} lbl={lbl} names={names} hi={mhi} />}
      {/* the done pop: every ✓ bursts */}
      {b === 3 && [0, 1, 2, 3].map(i => <Burst key={i} x={WG.cards[i][0] + WG.check[0]} y={WG.cards[i][1] + WG.check[1]} s={A.since('done')} r={16} reduced={A.reduced} />)}
      {/* b3: five questions → fold → the distance ladder */}
      {qs > 0.001 && <FiveQs P={P} o={qs} rows={rows} fold={fold} />}
      {ladO > 0.001 && (P ? (
        <g opacity={ladO} data-obj="distance ladder">
          {pOrder.map((k, i) => {
            const m = ladder.find(x => x.cue === k)
            const y = 452 + 38 * i
            const len = 20 + (Math.log10(LADDER_M[k]) / 4) * 200
            return (
              <g key={k} opacity={m.o}>
                <rect x={40} y={y - 14} width={len * clamp(m.o * 1.2)} height="16" rx="4" fill="var(--accent-blue)" opacity="0.7" />
                <Txt x={280} y={y} s={19} w={800} anchor="start">{typ(m.phone || m.text, m.p)}</Txt>
              </g>
            )
          })}
        </g>
      ) : (
        <g opacity={ladO} data-obj="distance ladder">
          <line x1={660} y1={366} x2={660} y2={130} stroke="var(--text-secondary)" strokeWidth="2.4" />
          <path d="M 653 138 L 660 126 L 667 138" fill="none" stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinejoin="round" />
          {ladder.map(m => {
            const y = LADDER_Y[m.cue]
            return (
              <g key={m.cue} opacity={m.o}>
                <circle cx={660} cy={y} r="6" fill="var(--text-primary)" />
                <line x1={668} y1={y} x2={682} y2={y} stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={690} y={y + 7} s={19} w={800} anchor="start">{typ(m.text, m.p)}</Txt>
              </g>
            )
          })}
        </g>
      ))}
      {matchO > 0.001 && <Tag x={P ? 270 : 780} y={P ? 616 : 410} text={V.match} o={matchO} p={tp(A, 'match', V.match)} />}
      {envO > 0.001 && <g opacity={envO}>
        <Tag x={P ? 270 : 780} y={P ? 606 : 450} text={V.environment} p={tp(A, 'environment', V.environment)} c="var(--purple-text)" />
        {V.envIcons.map((ic, i) => {
          const [x, y] = P ? [[60, 640], [300, 640], [360, 640]][i] : [[672, 490], [848, 490], [898, 490]][i]
          const o = A.p(ic.cue, 0.4)
          return (
            <g key={i}>
              <EnvIcon kind={ic.icon} x={x} y={y - 6} o={o} />
              {ic.caption && <Txt x={x + 20} y={y} s={19} w={800} anchor="start" o={o}>{typ(ic.caption, tp(A, ic.cue, ic.caption))}</Txt>}
            </g>
          )
        })}
      </g>}
    </g>
  )
}

registerAnims({ 'wifi-bands': WifiBands, 'wifi-table': WifiTable, 'sky-links': SkyLinks, 'media-final': MediaFinal })
