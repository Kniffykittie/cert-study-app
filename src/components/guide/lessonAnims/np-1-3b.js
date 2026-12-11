'use client'
// Chapter 1.3 video scenes: service models (`resp-stack`), deployment models (`deploy-models`) and NFV (`nfv-boxes`).
// Source of truth: docs/video-plans/network-plus-1-3.md (APPROVED v3), scenes 7–9; cue keys from ch-1-3-lesson.js.
// Shared drawings come from KIT (LessonAnims.js) and np-1-2.js's Glyph. No layer colours anywhere in this chapter:
// "You" = purple tint, "Provider" = grey hatch, amber = "this changes / trap", red only for a real fault (none here).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, DevShape, Device, Pill, Check, Arrow, Burst, Firewall, XBadge, tint, clamp, mix, bump, typed, along } = KIT

const tw = (text, s) => String(text).length * s * 0.56
const fadeOut = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)

// the points of a polyline up to progress p (for lines that draw themselves)
function partial(pts, p) {
  if (p >= 1) return pts
  const seg = []
  let total = 0
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d }
  let left = clamp(p) * total
  const out = [pts[0]]
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue }
    const k = seg[i] ? left / seg[i] : 0
    out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)])
    break
  }
  return out
}
const ptsAttr = pts => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

// ---------- small icons (no text inside, so they read on every theme) ----------

function Wrench({ x, y, s = 1, o = 1, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s}) rotate(40)`} data-obj="wrench">
      <rect x="-3" y="-3" width="6" height="20" rx="3" fill={c} />
      <path d="M -3 -2 C -10 -4 -11 -13 -5.5 -17 L -3 -10 L 3 -10 L 5.5 -17 C 11 -13 10 -4 3 -2 Z" fill={c} />
    </g>
  )
}
function Moon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="moon"><path d="M 4 -11 A 11 11 0 0 0 4 11 A 14 14 0 0 1 4 -11 Z" fill="var(--text-primary)" /></g>
}
function Hourglass({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="hourglass">
      <path d="M -8 -11 L 8 -11 L 1 0 L 8 11 L -8 11 L -1 0 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M -4.5 9 L 4.5 9 L 0 4 Z" fill="var(--text-primary)" />
    </g>
  )
}
function Bolt({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><polygon points="3,-15 -9,3 -1,3 -4,15 9,-4 1,-4" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinejoin="round" /></g>
}
function Clock({ x, y, s = 1, o = 1, t = 0 }) {
  if (o <= 0.001) return null
  const a = t * 4
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="clock">
      <circle r="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
      <line x1="0" y1="0" x2="0" y2="-10" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="0" x2={9 * Math.sin(a)} y2={-9 * Math.cos(a)} stroke="var(--warning)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}
function Truck({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  const st = { fill: 'var(--surface)', stroke: 'var(--text-primary)', strokeWidth: 3, strokeLinejoin: 'round' }
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="truck">
      <rect x="-36" y="-18" width="46" height="30" rx="3" {...st} />
      <path d="M 10 -8 L 24 -8 L 33 3 L 33 12 L 10 12 Z" {...st} />
      <circle cx="-22" cy="14" r="6" {...st} />
      <circle cx="22" cy="14" r="6" {...st} />
    </g>
  )
}
function Meter({ x, y, s = 1, o = 1, a = 0 }) {
  if (o <= 0.001) return null
  const ang = Math.PI * (1 - clamp(a))
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="meter">
      <rect x="-22" y="-20" width="44" height="32" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M -14 6 A 14 14 0 0 1 14 6" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <line x1="0" y1="6" x2={12 * Math.cos(ang)} y2={6 - 12 * Math.sin(ang)} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="6" r="2.5" fill="var(--text-primary)" />
    </g>
  )
}
function Hotel({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="hotel">
      <rect x="-21" y="-26" width="42" height="50" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={0} y={-4} s={19} w={900}>H</Txt>
      {[-12, 0, 12].map(dx => [8, 16].map(dy => <rect key={`${dx}${dy}`} x={dx - 3.5} y={dy - 3} width="7" height="5" rx="1" fill="var(--text-secondary)" />))}
    </g>
  )
}
function House({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="house">
      <path d="M -22 0 L 0 -22 L 22 0 L 22 22 L -22 22 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-5" y="8" width="10" height="14" rx="1.5" fill="var(--text-secondary)" />
    </g>
  )
}
function OrgBadge({ x, y, s = 1, o = 1, hospital = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="organization">
      <circle r="24" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <g opacity={1 - hospital}>
        <rect x="-10" y="-12" width="20" height="24" rx="2" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
        {[-5, 1, 7].map(dy => <line key={dy} x1="-5" y1={dy - 1} x2="5" y2={dy - 1} stroke="var(--text-secondary)" strokeWidth="2.5" />)}
      </g>
      <g opacity={hospital}>
        <rect x="-4" y="-13" width="8" height="26" rx="1.5" fill="var(--text-primary)" />
        <rect x="-13" y="-4" width="26" height="8" rx="1.5" fill="var(--text-primary)" />
      </g>
    </g>
  )
}
function SiteIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="booking site">
      <rect x="-26" y="-20" width="52" height="40" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <line x1="-26" y1="-10" x2="26" y2="-10" stroke="var(--text-primary)" strokeWidth="2" />
      {[-14, -2, 10].map(dx => [-2, 8].map(dy => <rect key={`${dx}${dy}`} x={dx - 4} y={dy - 2} width="8" height="6" rx="1" fill={dx === -2 && dy === 8 ? 'var(--accent-blue)' : 'var(--text-secondary)'} />))}
    </g>
  )
}
function Person({ x, y, s = 1, o = 1, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  const st = { stroke: c, strokeWidth: 3, strokeLinecap: 'round', fill: 'none' }
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="technician">
      <circle cx="-6" cy="-30" r="8" fill="var(--surface)" stroke={c} strokeWidth="3" />
      <path d="M -6 -21 L -6 6 M -6 6 L -15 28 M -6 6 L 3 28 M -6 -14 L 8 -8" {...st} />
      <rect x="4" y="-16" width="24" height="20" rx="2" fill="var(--surface)" stroke={c} strokeWidth="3" />
      <line x1="4" y1="-9" x2="28" y2="-9" stroke={c} strokeWidth="2" />
    </g>
  )
}
function ControlPanel({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="management">
      <rect x="-36" y="-24" width="72" height="48" rx="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {[-12, 0, 12].map((dy, i) => (
        <g key={dy}>
          <line x1="-24" y1={dy} x2="24" y2={dy} stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={[-10, 12, -2][i]} cy={dy} r="4.5" fill="var(--accent-blue)" />
        </g>
      ))}
    </g>
  )
}
// lock: closed = the shackle down, open = lifted to one side (amber = "this is the risk")
function Lock({ x, y, s = 1, o = 1, open = 0, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="lock">
      <path d={open ? 'M -7 -3 L -7 -16 A 7 7 0 0 1 7 -16 L 7 -11' : 'M -7 -3 L -7 -10 A 7 7 0 0 1 7 -10 L 7 -3'} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
      <rect x="-12" y="-3" width="24" height="18" rx="3" fill={c} />
    </g>
  )
}

// ---------- 7 · service-models: the responsibility grid with the amber staircase ----------

const RS_ROWS = [
  { cue: 'building', d: ['Building, servers,', 'storage, network'], m: 'Facilities' },
  { cue: 'virtualization', d: ['Virtualization'], m: 'Virtualization' },
  { cue: 'operating', d: ['Operating system', '+ runtime'], m: 'OS + runtime' },
  { cue: 'app', d: ['Application'], m: 'Application' },
  { cue: 'data', d: ['Your data +', 'who can access it'], m: 'Data + access' },
]
const RS_COLS = ['On-prem', 'IaaS', 'PaaS', 'SaaS']
const RS_HEAD = ['onpremises', 'iaas', 'paas', 'saas']
// who runs each row (bottom → top) per column, and the cue that fills the Provider / You cells
const RS_WHO = ['YYYYY', 'PPYYY', 'PPPYY', 'PPPPY']
const RS_CUE = [['every', 'every'], ['prov2', 'everything'], ['also', 'bring'], ['whole', 'only']]

function rsL(P) {
  return P
    ? { x: [180, 264, 348, 432], cw: 84, gap: 0, top: 150, rh: 58, lx: 26, hy: 136, hs: 20, right: 512 }
    : { x: [350, 490, 630, 770], cw: 126, gap: 14, top: 150, rh: 52, lx: 44, hy: 136, hs: 22, right: 896 }
}
const rowTop = (L, r) => L.top + (4 - r) * L.rh
const colMid = (L, c) => L.x[c] + L.cw / 2

function Cell({ L, c, r, who, p, glow = 0, pulse = 0, P }) {
  if (p <= 0.001) return null
  const x = L.x[c] + (P ? 4 : 5), y = rowTop(L, r) + 3, w = L.cw - (P ? 8 : 10), h = L.rh - 6
  const k = (0.88 + 0.12 * p) * (1 + 0.06 * pulse)
  const cx = x + w / 2, cy = y + h / 2
  const you = who === 'Y'
  return (
    <g opacity={clamp(p)} transform={`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`} data-obj={`${RS_COLS[c]} ${you ? 'you' : 'provider'}`}>
      {glow > 0 && <rect x={x - 7} y={y - 7} width={w + 14} height={h + 14} rx="12" fill="var(--accent-purple)" opacity={0.35 * glow} />}
      <rect x={x} y={y} width={w} height={h} rx="7" fill={you ? tint('var(--accent-purple)', 32) : tint('var(--text-secondary)', 12)} stroke={you ? 'var(--accent-purple)' : 'var(--text-secondary)'} strokeWidth="2" />
      {!you && <rect x={x} y={y} width={w} height={h} rx="7" fill="url(#rs-hatch)" />}
      <Txt x={cx} y={cy + 7} s={19} w={800}>{you ? 'You' : P ? 'Prov.' : 'Provider'}</Txt>
    </g>
  )
}

function PatchTag({ x, y, lx, ly, text, s = 19, o = 1 }) {
  if (o <= 0.001) return null
  const w = tw(text, s) + 52, h = s + 16
  return (
    <g opacity={o} data-obj="patch tag">
      <line x1={lx} y1={ly} x2={lx} y2={y - h / 2} stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <Moon x={x - w / 2 + 18} y={y} s={0.75} />
      <Txt x={x - w / 2 + 34} y={y + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

function DanaTag({ x, y, o = 1, vm = 0, wrench = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="dana tag">
      <rect x={x - 98} y={y - 22} width="198" height="44" rx="22" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
      <circle cx={x - 72} cy={y} r="15" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" />
      <Txt x={x - 72} y={y + 7} s={19} w={900}>D</Txt>
      <Txt x={x - 50} y={y + 7} s={20} w={800} anchor="start">Dana?</Txt>
      <g opacity={vm} transform={`translate(${x + 40} ${y}) scale(${0.7 + 0.3 * vm})`}><Glyph kind="vm" c="var(--text-primary)" /></g>
      <Wrench x={x + 80} y={y} s={0.85} o={wrench} />
    </g>
  )
}

// One caption at a time (phone): each item fades in on its cue and replaces the one before. Lines may type on later cues.
function captionNow(A, items) {
  let cur = -1
  items.forEach((it, i) => { if (A.since(it.k) - (it.d || 0) >= 0) cur = i })
  return cur
}
function CaptionBand({ A, items, y0 = 556, gap = 30, s = 21 }) {
  const cur = captionNow(A, items)
  const drawn = []
  const show = (i, o) => {
    const it = items[i]
    if (!it || o <= 0.001) return
    const s0 = A.since(it.k) - (it.d || 0)
    const end = it.dur ? 1 - clamp((s0 - it.dur) / 0.35) : 1
    const oo = o * end
    if (oo <= 0.001) return
    const lines = it.lines.map(l => (typeof l === 'string' ? { t: l } : l))
    const top = y0 - ((lines.length - 1) * gap) / 2
    drawn.push(
      <g key={i} opacity={oo} data-obj="caption">
        {it.box && <rect x={270 - it.box / 2} y={top - 30} width={it.box} height={(lines.length - 1) * gap + 46} rx="14" fill="var(--surface)" stroke={it.amber ? 'var(--warning)' : 'var(--text-secondary)'} strokeWidth="2.5" />}
        {it.icon === 'site' && <SiteIcon x={270 - tw(lines[0].t, s) / 2 - 40} y={top - 7} s={0.8} />}
        {it.icon === 'dana' && <g><circle cx={270 - tw(lines[0].t, s) / 2 - 28} cy={top - 7} r="15" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" /><Txt x={270 - tw(lines[0].t, s) / 2 - 28} y={top} s={19} w={900}>D</Txt></g>}
        {lines.map((l, j) => {
          const lp = l.k ? A.p(l.k, 0.5, l.d || 0) : clamp(s0 / 0.5)
          return lp > 0.001 && (
            <g key={j}>
              {l.amber && <rect x={270 - tw(l.t, s) / 2 - 14} y={top + j * gap - s - 2} width={tw(l.t, s) + 28} height={s + 14} rx={(s + 14) / 2} fill={tint('var(--warning)', 30)} stroke="var(--warning)" strokeWidth="2" opacity={lp} />}
              <Txt x={270} y={top + j * gap} s={s} w={800}>{typed(l.t, lp)}</Txt>
            </g>
          )
        })}
      </g>,
    )
  }
  // the old caption is gone before the new one is readable, so two never overlap
  if (cur >= 0) {
    const s0 = A.since(items[cur].k) - (items[cur].d || 0)
    if (cur > 0 && s0 < 0.2) show(cur - 1, 1 - clamp(s0 / 0.2))
    show(cur, clamp((s0 - 0.15) / 0.3))
  }
  return <g>{drawn}</g>
}

function RespStack({ A, P }) {
  const L = rsL(P)
  const b = A.b, t = A.t
  const bottom = L.top + 5 * L.rh
  const yI = L.top + 3 * L.rh, yPa = L.top + 2 * L.rh, ySa = L.top + L.rh
  const g2 = L.gap / 2
  const fs = 19

  // cells: provider cells and you cells fill bottom-up, each group on its own cue
  const cellP = (c, r) => {
    const who = RS_WHO[c][r]
    const group = [...RS_WHO[c]].map((w, i) => (w === who ? i : -1)).filter(i => i >= 0)
    return A.p(RS_CUE[c][who === 'P' ? 0 : 1], 0.45, group.indexOf(r) * 0.2, backOut)
  }
  const colIn = c => (c === 0 ? 1 : A.p(RS_HEAD[c], 0.6, 0, easeInOut))
  const topPulse = c => bump(A.since('single') - c * 0.35, 0.55)
  const onlyGlow = bump(A.since('only'), 1.4)

  // the amber staircase: IaaS step settles, then it rises for PaaS and SaaS
  const blink = bump(A.since('line'), 0.8)
  const stepO = 1 - 0.85 * blink
  const handGlow = i => bump(A.since('hand') - i * 0.45, 0.7) + (i === 0 ? bump(A.since('method'), 1.2) : 0)
  const sI = A.p('control', 0.5, 0, easeInOut)
  const stairs = [
    { pts: [[L.x[1], yI], [L.x[1] + L.cw + g2, yI]], p: 1, o: sI, dy: -26 * (1 - sI) },
    { pts: [[L.x[2] - g2, yI], [L.x[2] - g2, yPa], [L.x[2] + L.cw + g2, yPa]], p: A.p('patches', 0.9, 0, easeInOut), o: 1, dy: 0 },
    { pts: [[L.x[3] - g2, yPa], [L.x[3] - g2, ySa], [L.right, ySa]], p: A.p('access', 0.9, 0, easeInOut), o: 1, dy: 0 },
  ]

  // b0 definition chips (desktop: in their row for 2 s; phone: caption band)
  const chipO = k => A.p(k, 0.3) * (1 - A.p(k, 0.3, 2))
  const gridMid = (L.x[0] + L.right) / 2
  const chipX = 700

  // b5 ring over the top row, gone when Dana's question starts
  const ringP = A.p('top', 0.8, 0, easeInOut) * fadeOut(A, '#6')

  // b6 Dana's tag hovers over the headings; it gives way to the ✓ on «hers»
  const dX = P ? 348 : gridMid, dY = (P ? 92 : 66) + (A.reduced ? 0 : 3 * Math.sin(t * 2.2))
  const danaO = A.p('pick', 0.4) * fadeOut(A, 'hers', 0.25)
  // the 2 a.m. patch tag: under the IaaS column on «two» (b6) until «method»; again on «night» (b9)
  const tagB6 = A.p('two', 0.45, 0, backOut) * fadeOut(A, 'method', 0.35)
  const tagB9 = A.p('night', 0.45, 0, backOut)
  const tagPos = P ? { x: 300, y: 486, ly: 446 } : { x: 505, y: 448, ly: 416 }
  const osGlow = bump(A.since('two') - 0.2, 1.4) + bump(A.since('night'), 1.6)

  // desktop band under the grid (examples, Brightwater's pick, the three-ways chips)
  const BY = [440, 461, 482, 503]
  const exO = fadeOut(A, 'concrete')
  const b8O = fadeOut(A, 'job', 0.4)
  const bandLine = (x, text, k, row, d = 0, o = b8O) => {
    const lp = A.p(k, 0.5, d)
    return lp > 0.001 && o > 0.001 && <Txt key={`${x}-${row}`} x={x} y={BY[row]} s={fs} w={800} o={o}>{typed(text, lp)}</Txt>
  }
  const bwTag = A.p('build', 0.45) * fadeOut(A, 'concrete', 0.25)
  const bwPill = A.p('concrete', 0.45, 0.25) * fadeOut(A, 'remember')

  // phone captions (one at a time)
  const caps = [
    { k: 'hypervisor', lines: ['hypervisor = runs the VMs'], dur: 2 },
    { k: 'runtime', lines: ['runtime = what the code runs on'], dur: 2 },
    { k: 'database', lines: ['e.g. managed database', { t: 'you: the tables', k: 'tables' }, { t: 'provider: the server', k: 'underneath' }] },
    { k: 'email', lines: ['e.g. web email'] },
    { k: 'always', lines: ['Always yours', { t: 'exam trap', k: 'trap', amber: true }] },
    { k: '#6', lines: [] },
    { k: 'method', lines: ['find the line →', 'read the answer'], box: 300, amber: true },
    { k: 'build', lines: ['Brightwater: IaaS'], box: 280 },
    { k: 'site', lines: [] },
    { k: 'job', lines: ['Who patches?'] },
    { k: 'flaw', lines: ['new OS flaw!'], box: 220, amber: true },
    { k: 'night', lines: ['IaaS: you patch that night'] },
    { k: 'waits', lines: ['PaaS, SaaS: wait for the provider'] },
    { k: 'naas', lines: ['NaaS: network as a service', '(not on the objective)'], box: 400 },
  ]
  // phone b8: three one-liners under the grid, all visible together, cleared on «remember»
  const waysO = fadeOut(A, 'remember', 0.4)
  const ways = [
    { c: 1, parts: [['IaaS: you patch the OS', 'installs'], [' monthly', 'month']] },
    { c: 2, parts: [['PaaS: upload code', 'uploads'], [' + DB', 'managed']] },
    { c: 3, parts: [['SaaS: subscribe', 'subscribes'], [', set hours', 'hours'], [' + logins', 'logins']] },
  ]
  let capCol
  ways.forEach(wy => { if (A.since(wy.parts[0][1]) >= 0) capCol = wy.c })
  const capColO = capCol !== undefined ? clamp(A.since(ways[capCol - 1].parts[0][1]) / 0.3) * waysO : 0

  return (
    <g>
      <defs>
        <pattern id="rs-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--text-secondary)" strokeWidth="2" opacity="0.3" />
        </pattern>
      </defs>

      {/* phone legend (whole scene) */}
      {P && (
        <g data-obj="legend">
          <rect x="128" y="36" width="30" height="22" rx="5" fill={tint('var(--accent-purple)', 32)} stroke="var(--accent-purple)" strokeWidth="2" />
          <Txt x={168} y={54} s={20} w={800} anchor="start">You</Txt>
          <rect x="248" y="36" width="30" height="22" rx="5" fill={tint('var(--text-secondary)', 12)} stroke="var(--text-secondary)" strokeWidth="2" />
          <rect x="248" y="36" width="30" height="22" rx="5" fill="url(#rs-hatch)" />
          <Txt x={288} y={54} s={20} w={800} anchor="start">Provider</Txt>
        </g>
      )}

      {/* the On-prem column is the set; IaaS, PaaS and SaaS draw themselves in when each is named */}
      {L.x.map((x, c) => colIn(c) > 0.001 && (
        <rect key={c} x={x + (P ? 1 : 0)} y={L.top - 4} width={L.cw - (P ? 2 : 0)} height={5 * L.rh + 8} rx="10" fill="none" stroke="var(--text-secondary)" strokeOpacity="0.55" strokeWidth="2" pathLength="100" strokeDasharray={colIn(c) < 1 ? '100' : undefined} strokeDashoffset={colIn(c) < 1 ? 100 * (1 - colIn(c)) : undefined} data-obj={`${RS_COLS[c]} column`} />
      ))}
      {P && capColO > 0.001 && <rect x={L.x[capCol] + 1} y={L.top - 4} width={L.cw - 2} height={5 * L.rh + 8} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={capColO} />}

      {/* rows: label + empty slots, bottom-up on their words */}
      {RS_ROWS.map((row, r) => {
        const rp = A.p(row.cue, 0.5)
        if (rp <= 0.001) return null
        const y = rowTop(L, r), cy = y + L.rh / 2
        const lines = P ? [row.m] : row.d
        return (
          <g key={r} opacity={rp} data-obj={`row ${row.m}`}>
            {lines.map((l, i) => <Txt key={i} x={L.lx} y={8 * (1 - rp) + (lines.length === 1 ? cy + 7 : cy - 4 + i * 22)} s={fs} w={800} anchor="start">{l}</Txt>)}
            {L.x.map((x, c) => colIn(c) > 0.001 && <rect key={c} x={x + (P ? 4 : 5)} y={y + 3} width={L.cw - (P ? 8 : 10)} height={L.rh - 6} rx="7" fill="none" stroke="var(--text-secondary)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 5" opacity={clamp(colIn(c) * 1.5 - 0.5)} />)}
          </g>
        )
      })}

      {/* cells */}
      {RS_WHO.map((col, c) => [...col].map((who, r) => (
        <Cell key={`${c}-${r}`} L={L} c={c} r={r} who={who} P={P} p={cellP(c, r)} pulse={r === 4 ? topPulse(c) : 0} glow={c === 3 && r === 4 ? onlyGlow : c === 1 && r === 2 ? osGlow : 0} />
      )))}

      {/* headings */}
      {RS_COLS.map((name, c) => {
        const hp = A.p(RS_HEAD[c], 0.4)
        if (hp <= 0.001) return null
        const glow = c > 0 ? bump(A.since(['infrastructure', 'platform', 'software'][c - 1]), 1.0) : 0
        return (
          <g key={name} opacity={hp} data-obj={`${name} heading`}>
            {glow > 0 && <rect x={colMid(L, c) - 40} y={L.hy - 24} width="80" height="34" rx="10" fill="var(--warning)" opacity={0.4 * glow} />}
            <Txt x={colMid(L, c)} y={L.hy + 8 * (1 - hp)} s={L.hs} w={900}>{name}</Txt>
          </g>
        )
      })}

      {/* the staircase: "provider stops here" */}
      <g data-obj="provider boundary">
        {stairs.map((st, i) => {
          if (st.p <= 0.001 || st.o <= 0.001) return null
          const pts = partial(st.pts, st.p).map(([x, y]) => [x, y + st.dy])
          const hg = handGlow(i)
          return (
            <g key={i} opacity={st.o * stepO}>
              {hg > 0 && <polyline points={ptsAttr(pts)} fill="none" stroke="var(--warning)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 * hg} />}
              <polyline points={ptsAttr(pts)} fill="none" stroke="var(--warning)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )
        })}
        {sI * fadeOut(A, 'paas', 0.4) > 0.001 && (
          <g opacity={sI * stepO * fadeOut(A, 'paas', 0.4)} data-obj="boundary label">
            {P ? (
              <g>
                <Txt x={L.x[1] + L.cw + 12} y={yI - 6} s={20} w={800} anchor="start">provider</Txt>
                <Txt x={L.x[1] + L.cw + 12} y={yI + 19} s={20} w={800} anchor="start">stops here</Txt>
              </g>
            ) : (
              <Txt x={L.x[1] + L.cw + g2 + 12} y={yI + 7} s={fs} w={800} anchor="start">provider stops here</Txt>
            )}
          </g>
        )}
      </g>

      {/* b0 definitions (desktop) */}
      {!P && <Pill x={chipX} y={rowTop(L, 1) + L.rh / 2 + 4} text="hypervisor = runs the VMs" s={20} c="var(--text-primary)" o={chipO('hypervisor')} />}
      {!P && <Pill x={chipX} y={rowTop(L, 2) + L.rh / 2 + 4} text="runtime = what the code runs on" s={20} c="var(--text-primary)" o={chipO('runtime')} />}

      {/* b1 on-prem: you patch it */}
      <Wrench x={P ? 222 : 478} y={P ? 106 : 126} s={P ? 0.8 : 0.7} o={A.p('patch', 0.4)} />

      {/* b5: the top row is always yours */}
      {ringP > 0.001 && (
        <rect x={L.x[0] - 4} y={L.top - 6} width={L.right - L.x[0] + 8} height={L.rh + 6} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="3.5" pathLength="100" strokeDasharray="100" strokeDashoffset={100 * (1 - ringP)} data-obj="top row ring" />
      )}
      {!P && <Pill x={560} y={70} text="Always yours" s={21} c="var(--text-primary)" o={A.p('always', 0.4) * fadeOut(A, '#6')} />}
      {!P && <Pill x={745} y={70} text="exam trap" s={20} c="var(--warning)" fill={tint('var(--warning)', 30)} o={A.p('trap', 0.4, 0, backOut) * fadeOut(A, '#6')} />}

      {/* b6 Dana's question, the 2 a.m. moon on the OS row */}
      <DanaTag x={dX} y={dY} o={danaO} vm={A.p('rents', 0.45, 0, backOut)} wrench={A.p('herself', 0.45)} />
      <PatchTag x={tagPos.x} y={tagPos.y} lx={colMid(L, 1)} ly={tagPos.ly} text="2:00 a.m. patch" s={P ? 20 : 19} o={tagB6} />
      {!P && <PatchTag x={tagPos.x} y={tagPos.y} lx={colMid(L, 1)} ly={tagPos.ly} text="patch that night" o={tagB9} />}

      {/* b7 the answer: a ✓ on IaaS */}
      <Check x={P ? 306 : 600} y={P ? 106 : 128} s={P ? 0.7 : 0.9} o={A.p('hers', 0.4, 0.25, backOut)} />
      {b === 7 && <Burst x={P ? 306 : 600} y={P ? 106 : 128} s={A.since('hers') - 0.25} r={P ? 14 : 18} reduced={A.reduced} />}

      {!P && <Pill x={gridMid} y={64} text="find the line → read the answer" s={20} c="var(--warning)" fill={tint('var(--warning)', 22)} o={A.p('method', 0.4, 0, backOut) * fadeOut(A, 'build', 0.35)} />}

      {/* desktop band: b3/b4 examples, b7 Brightwater's tag, b8 the three ways */}
      {!P && (
        <g data-obj="example band">
          {bandLine(colMid(L, 2), 'e.g. managed', 'database', 0, 0, exO)}
          {bandLine(colMid(L, 2), 'database', 'database', 1, 0.3, exO)}
          {bandLine(colMid(L, 2), 'you: the tables', 'tables', 2, 0, exO * fadeOut(A, '#4'))}
          {bandLine(colMid(L, 2), 'provider: the server', 'underneath', 3, 0, exO * fadeOut(A, '#4'))}
          {bandLine(colMid(L, 3), 'e.g. web', 'email', 0, 0, exO)}
          {bandLine(colMid(L, 3), 'email', 'email', 1, 0.25, exO)}
          {bwTag > 0.001 && (
            <g opacity={bwTag} transform={`translate(0 ${-10 * A.p('concrete', 0.35)})`}>
              <rect x={colMid(L, 1) - 66} y={422} width="132" height="50" rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
              <Txt x={colMid(L, 1)} y={442} s={fs} w={800}>Brightwater:</Txt>
              <Txt x={colMid(L, 1)} y={464} s={fs} w={900}>IaaS</Txt>
            </g>
          )}
          {A.p('concrete', 0.8) > 0.001 && (
            <rect x={340} y={420} width={566} height={93} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" opacity={A.p('concrete', 0.3, 0.25) * b8O} />
          )}
          {bandLine(colMid(L, 1), 'Installs OS,', 'installs', 0)}
          {bandLine(colMid(L, 1), 'web, DB', 'installs', 1, 0.35)}
          {bandLine(colMid(L, 1), '+ patches', 'month', 2)}
          {bandLine(colMid(L, 1), 'monthly', 'month', 3, 0.3)}
          {bandLine(colMid(L, 2), 'Uploads code', 'uploads', 0)}
          {bandLine(colMid(L, 2), '+ managed DB', 'managed', 1)}
          {bandLine(colMid(L, 3), 'Subscribes', 'subscribes', 0)}
          {bandLine(colMid(L, 3), 'Sets hours', 'hours', 1)}
          {bandLine(colMid(L, 3), '+ staff', 'logins', 2)}
          {bandLine(colMid(L, 3), 'logins', 'logins', 3, 0.3)}
          <SiteIcon x={78} y={462} o={A.p('site', 0.4, 0, backOut) * b8O} />
          <Txt x={116} y={469} s={20} w={900} anchor="start" o={A.p('site', 0.4, 0.2) * b8O}>{typed('1 site × 3 ways', A.p('site', 0.7, 0.2))}</Txt>
          <Pill x={colMid(L, 1)} y={102} text="Brightwater: IaaS" s={19} c="var(--accent-blue)" o={bwPill} />
          {bwPill > 0.001 && (
            <g opacity={A.p('danas', 0.4, 0, backOut) * fadeOut(A, 'remember')}>
              <circle cx={428} cy={97} r="15" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" />
              <Txt x={428} y={104} s={19} w={900}>D</Txt>
            </g>
          )}
        </g>
      )}

      {/* b9 I → P → S */}
      <Arrow x1={P ? 282 : 505} y1={P ? 84 : 114} x2={P ? 506 : 890} y2={P ? 84 : 114} p={A.p('remember', 0.9, 0, easeInOut)} c="var(--text-primary)" w={3} />
      {P ? (
        <g opacity={A.p('less', 0.45)}>
          <Txt x={colMid(L, 1)} y={466} s={fs} w={800}>more</Txt>
          <Txt x={colMid(L, 1)} y={488} s={fs} w={800}>control</Txt>
          <Txt x={colMid(L, 3)} y={466} s={fs} w={800} o={A.p('less', 0.45, 0.4)}>less</Txt>
          <Txt x={colMid(L, 3)} y={488} s={fs} w={800} o={A.p('less', 0.45, 0.4)}>work</Txt>
        </g>
      ) : (
        <g>
          <Txt x={colMid(L, 1)} y={90} s={fs} w={800} o={A.p('less', 0.45)}>more control</Txt>
          <Txt x={colMid(L, 3)} y={90} s={fs} w={800} o={A.p('less', 0.45, 0.4)}>less work</Txt>
          <Pill x={190} y={70} text="Who patches?" s={20} c="var(--text-primary)" o={A.p('job', 0.4) * fadeOut(A, 'naas', 0.3)} />
          <Pill x={693} y={52} text="new OS flaw!" s={19} c="var(--warning)" fill={tint('var(--warning)', 30)} o={A.p('flaw', 0.4, 0, backOut) * fadeOut(A, 'naas', 0.3)} />
          <Pill x={470} y={52} text="NaaS: network as a service (not on the objective)" s={19} c="var(--text-secondary)" o={A.p('naas', 0.45, 0.3)} />
        </g>
      )}
      {/* b8 "the provider patches the operating systems" (PaaS): no cue key on that word, so timed 2.1 s after «managed» */}
      <Wrench x={P ? colMid(L, 2) + 31 : colMid(L, 2) + 49} y={rowTop(L, 2) + (P ? 12 : 14)} s={P ? 0.42 : 0.5} o={A.p('managed', 0.4, 2.1, backOut)} />
      <Wrench x={colMid(L, 1) + (P ? 31 : 40)} y={rowTop(L, 2) + (P ? 12 : L.rh / 2)} s={P ? 0.42 : 0.55} o={A.p('night', 0.4, 0.25, backOut)} />
      {[2, 3].map((c, i) => <Hourglass key={c} x={P ? colMid(L, c) + 34 : colMid(L, c) + 42} y={P ? 130 : 128} s={P ? 0.7 : 0.85} o={A.p('waits', 0.4, i * 0.3, backOut)} />)}

      {/* phone b8: the site, Dana's pick, and the three ways together */}
      {P && waysO > 0.001 && A.p('site', 0.4) > 0.001 && (
        <g opacity={waysO} data-obj="three ways">
          <SiteIcon x={140} y={486} s={0.75} o={A.p('site', 0.4, 0, backOut)} />
          <Txt x={172} y={494} s={21} w={900} anchor="start" o={A.p('site', 0.4, 0.2)}>{typed('1 site × 3 ways', A.p('site', 0.7, 0.2))}</Txt>
          {ways.map((wy, i) => {
            let text = ''
            wy.parts.forEach(([pt, k]) => { text += typed(pt, A.p(k, 0.6)) })
            return text && (
              <g key={i}>
                <rect x={40} y={522 + i * 38} width="8" height="28" rx="3" fill={capCol === wy.c ? 'var(--text-primary)' : 'var(--text-secondary)'} />
                <Txt x={60} y={543 + i * 38} s={20} w={800} anchor="start">{text}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {P && (
        <g opacity={A.p('danas', 0.4, 0, backOut) * fadeOut(A, 'remember')} data-obj="dana pick">
          <circle cx={266} cy={106} r="15" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" />
          <Txt x={266} y={113} s={19} w={900}>D</Txt>
        </g>
      )}

      {/* phone caption band */}
      {P && <CaptionBand A={A} items={caps} />}
    </g>
  )
}

// ---------- 8 · deployment: public, private, hybrid ----------

// A building with `floors` floors (bottom-up index), floor fills and highlights per floor
function Building({ x, y, w, h, floors, o = 1, walls = 1, hi = 0, fill = () => null, roof = true }) {
  if (o <= 0.001) return null
  const fh = h / floors
  return (
    <g opacity={o} data-obj="building">
      {roof && <path d={`M ${x - 6} ${y} L ${x + w / 2} ${y - 16} L ${x + w + 6} ${y}`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" />}
      <rect x={x} y={y} width={w} height={h} rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
      {hi > 0.001 && Array.from({ length: floors }, (_, i) => <rect key={i} x={x + 5} y={y + i * fh + 4} width={w - 10} height={fh - 8} rx="4" fill={tint('var(--accent-blue)', 45)} opacity={hi} />)}
      {walls > 0.001 && Array.from({ length: floors - 1 }, (_, i) => {
        const yy = y + (i + 1) * fh
        return <line key={i} x1={x} y1={yy} x2={x + w * walls} y2={yy} stroke="var(--text-secondary)" strokeWidth="2" />
      })}
      {Array.from({ length: floors }, (_, i) => <g key={`f${i}`}>{fill(floors - 1 - i, y + i * fh + fh / 2)}</g>)}
    </g>
  )
}
function MiniTile({ x, y, kind, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj={kind}>
      <rect x="-22" y="-22" width="44" height="44" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {kind === 'self' && <g><rect x="-13" y="-6" width="26" height="12" rx="4" fill={tint('var(--accent-blue)', 45)} stroke="var(--accent-blue)" strokeWidth="2" /><path d="M 3 2 L 3 14 L 6 11 L 9 16 L 11 15 L 8 10 L 12 10 Z" fill="var(--text-primary)" /></g>}
      {kind === 'elastic' && <g stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M -12 0 L 12 0 M -12 0 L -7 -5 M -12 0 L -7 5 M 12 0 L 7 -5 M 12 0 L 7 5" /><path d="M 0 -12 L 0 12 M 0 -12 L -5 -7 M 0 -12 L 5 -7 M 0 12 L -5 7 M 0 12 L 5 7" /></g>}
    </g>
  )
}
function Cloud({ x, y, s = 1, o = 1, stroke }) {
  if (o <= 0.001) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="cloud"><DevShape type="cloud" stroke={stroke || 'var(--text-primary)'} /></g>
}
function Block({ x, y, w, h, o = 1 }) {
  if (o <= 0.001) return null
  return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="7" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" opacity={o} />
}

function deployL(P) {
  if (P) {
    const box = { x: 24, y: 150, w: 492, h: 410 }
    return {
      box,
      // public
      pub: { bx: 60, by: 196, bw: 220, bh: 196, mid: 170, slab: [40, 404, 260], pool: [170, 448], meter: [400, 384] },
      priv: { org: [150, 177], bx: 80, by: 230, bw: 140, bh: 160, tiles: [[300, 222], [356, 222]], hx: 300, hy: 345, hw: 90, hh: 78, ded: [345, 310], db: [450, 505], why: [44, 498], whyBox: [32, 472, 380, 64] },
      hyb: { b: [140, 300], cloud: [380, 295], cs: 1.2, link: [176, 312, 309], lblY: 380, house: [130, 500], hotel: [400, 500], icon: 1.8, path: [180, 352, 508], linkLbl: [266, 482] },
      corner: [420, 495], iconS: 1.8, caps: { x: 500, y: [244, 272, 300], anchor: 'end' },
    }
  }
  return { panels: [40, 340, 640], top: 118, h: 382, w: 280 }
}

function DeployModels({ A, P }) {
  const b = A.b, t = A.t
  const D = deployL(P)
  const fs = P ? 19 : 19

  // panels leave at the start of b5
  const away = A.p('#5', 0.6, 0, easeInOut)
  const panelsO = 1 - away
  // b5 hybrid picture, then b6 bursting, then b7 trap cards
  const picO = A.p('#5', 0.6, 0.35) * fadeOut(A, '#6', 0.5)
  const burstO = A.p('#6', 0.5, 0.3) * fadeOut(A, '#7', 0.5)
  const cardsO = A.p('#7', 0.5, 0.3)

  // ----- headings (b0) -----
  const hd = A.p('deployment', 0.6, 0, easeInOut)
  const headO = P ? fadeOut(A, 'public', 0.4) : fadeOut(A, 'stay', 0.4)
  const heads = P ? (
    <g opacity={headO}>
      <Txt x={270} y={mix(76, 46, hd)} s={21} w={800} o={1 - 0.45 * hd}>{typed('Service models: how much do I rent?', A.p('rent', 1.0))}</Txt>
      <Txt x={270} y={88} s={21} w={900}>{typed('Deployment models: whose cloud is it?', A.p('whose', 1.0))}</Txt>
      <Txt x={270} y={116} s={21} w={900}>{typed('Who else uses it?', A.p('whose', 0.5, 1.0))}</Txt>
    </g>
  ) : (
    <g opacity={headO}>
      <Txt x={480} y={mix(76, 48, hd)} s={24} w={800} o={1 - 0.45 * hd}>{typed('Service models: how much do I rent?', A.p('rent', 1.0))}</Txt>
      <Txt x={480} y={88} s={24} w={900}>{typed('Deployment models: whose cloud is it? Who else uses it?', A.p('whose', 1.6))}</Txt>
    </g>
  )
  const stayO = A.p('stay', 0.5, 0.35) * (1 - away)
  // b0: the two questions get their answers as chips (callback to the service models, then a preview of the three
  // deployment models), so the opening isn't two lines of text on an empty frame
  const b0chips = (labels, cue, y, endCue) => labels.map((l, i) => {
    const op = (A.b === 0 ? A.p(cue, 0.4, 0.25 * i) : 0) * (endCue ? 1 - A.p(endCue, 0.4) : 1)
    if (op <= 0.001) return null
    const w = P ? 130 : 150, gap = P ? 14 : 24, x = (P ? 270 : 480) + (i - 1) * (w + gap)
    return <Pill key={l} x={x} y={y} text={l} s={P ? 19 : 20} w={w} c="var(--text-primary)" o={op} />
  })
  const b0Chips = A.b === 0 && (
    <g>
      {b0chips(['IaaS', 'PaaS', 'SaaS'], 'rent', P ? 250 : 220, 'deployment')}
      {b0chips(['Public', 'Private', 'Hybrid'], 'whose', P ? 250 : 220)}
    </g>
  )

  // ----- panel contents (shared by desktop columns and the phone's one-at-a-time panel) -----
  const isDesk = !P
  const corner = (i, x0) => (isDesk ? [x0 + 246, 150] : D.corner)
  const capPos = (j, x0) => (isDesk ? { x: x0 + 20, y: [432, 458, 484][j], anchor: 'start' } : { x: D.caps.x, y: D.caps.y[j], anchor: 'end' })
  const capTxt = (j, x0, text, k) => {
    const c = capPos(j, x0)
    const p = A.p(k, 0.5)
    return p > 0.001 && <Txt key={k} x={c.x} y={c.y} s={fs} w={800} anchor={c.anchor}>{typed(text, p)}</Txt>
  }
  const b2Fade = fadeOut(A, 'stay', 0.4)
  const iconS = isDesk ? 0.8 : D.iconS
  const bigIcon = (k, settleK, settleD, center, bigS, small) => {
    const rise = A.p(k, 0.5, 0, backOut), settle = A.p(settleK, 0.7, settleD, easeInOut)
    return {
      x: mix(center[0], small[0], settle), y: mix(center[1], small[1], settle),
      s: mix(bigS * (0.6 + 0.4 * rise), iconS, settle), o: clamp(rise), dim: 1 - 0.75 * clamp(rise) * (1 - settle),
    }
  }

  const publicPanel = (x0, y0) => {
    const L = isDesk
      ? { bx: x0 + 50, by: y0 + 70, bw: 180, bh: 152, mid: x0 + 140, slab: [x0 + 28, y0 + 232, 224], pool: [x0 + 140, y0 + 270], meter: [x0 + 256, y0 + 180] }
      : D.pub
    const hot = bigIcon('hotel', 'night', 0.6, [L.bx + L.bw / 2, L.by + L.bh / 2], isDesk ? 2.6 : 3.2, corner(0, x0))
    const many = A.p('many', 0.4) * hot.dim
    const tenants = ['A', 'B', 'Brightwater', 'C']
    const pay = A.p('pay', 0.4, 0, backOut)
    return (
      <g data-obj="public panel">
        {isDesk && <Txt x={x0 + 20} y={y0 + 34} s={24} w={900} anchor="start" o={A.p('public', 0.4)}>Public</Txt>}
        <Building x={L.bx} y={L.by} w={L.bw} h={L.bh} floors={4} o={many} walls={A.p('separate', 0.6, 0, easeInOut)} fill={(i, cy) => {
          const bp = A.p('many', 0.35, 0.25 + i * 0.3, backOut)
          return <Pill x={L.mid} y={cy + 7} text={tenants[3 - i]} s={fs} c={tenants[3 - i] === 'Brightwater' ? 'var(--accent-blue)' : 'var(--text-secondary)'} fill={tenants[3 - i] === 'Brightwater' ? tint('var(--accent-blue)', 30) : 'var(--surface)'} o={bp} />
        }} />
        {A.p('pool', 0.5) > 0.001 && (
          <g opacity={A.p('pool', 0.5)} data-obj="shared pool">
            <rect x={L.slab[0]} y={L.slab[1]} width={L.slab[2] * A.p('pool', 0.6, 0, easeInOut)} height="12" rx="5" fill={tint('var(--text-secondary)', 50)} stroke="var(--text-secondary)" strokeWidth="2" />
            <Txt x={L.pool[0]} y={L.pool[1]} s={fs} w={800}>shared hardware</Txt>
          </g>
        )}
        <Meter x={L.meter[0]} y={L.meter[1]} s={P ? 1.6 : 0.9} o={pay} a={0.2 + 0.6 * clamp(A.since('pay') / 2.5)} />
        <Hotel x={hot.x} y={hot.y} s={hot.s} o={hot.o} />
        {capTxt(0, x0, 'anyone books', 'anyone')}
        {capTxt(1, x0, 'maintained for you', 'maintained')}
        {capTxt(2, x0, 'pay per night', 'night')}
      </g>
    )
  }

  const privatePanel = (x0, y0) => {
    const L = isDesk
      ? { org: [x0 + 90, y0 + 70], bx: x0 + 30, by: y0 + 112, bw: 120, bh: 128, tiles: [[x0 + 188, y0 + 32], [x0 + 240, y0 + 32]], hx: x0 + 180, hy: y0 + 170, hw: 80, hh: 70, ded: [x0 + 216, y0 + 136], db: [x0 + 216, y0 + 270], why: [x0 + 24, y0 + 316], whyBox: [x0 + 12, y0 + 292, 258, 62] }
      : D.priv
    const only = bump(A.since('only'), 0.9)
    const allHi = A.p('all', 0.5) * (1 - 0.4 * A.p('all', 0.6, 1.2))
    const whyQ = A.p('why', 0.4) * fadeOut(A, 'rules', 0.3)
    const whyR = A.p('rules', 0.4, 0.15)
    const whyBoxO = A.p('why', 0.4) * b2Fade
    const hs = bigIcon('house', 'every', 1.0, [L.bx + L.bw / 2, L.by + L.bh / 2], isDesk ? 2.4 : 2.8, corner(1, x0))
    return (
      <g data-obj="private panel">
        {isDesk && <Txt x={x0 + 20} y={y0 + 34} s={24} w={900} anchor="start" o={A.p('private', 0.4)}>Private</Txt>}
        <Building x={L.bx} y={L.by} w={L.bw} h={L.bh} floors={4} o={A.p('organization', 0.4) * hs.dim} hi={allHi} fill={(i, cy) => i < 2 && <rect x={L.bx + 14} y={cy - 9} width={L.bw * 0.45} height="18" rx="4" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2" />} />
        <g transform={`translate(${L.org[0]} ${L.org[1]}) scale(${1 + 0.12 * only}) translate(${-L.org[0]} ${-L.org[1]})`}>
          <Pill x={L.org[0]} y={L.org[1] + 7 - 16 * (1 - A.p('organization', 0.5, 0, backOut))} text="One org" s={fs} c="var(--accent-blue)" fill={tint('var(--accent-blue)', 30)} o={A.p('organization', 0.4) * hs.dim} />
        </g>
        {L.tiles.map(([x, y], i) => <MiniTile key={i} x={x + 40 * (1 - A.p('selfservice', 0.5, i * 0.2, easeInOut))} y={y} kind={i ? 'elastic' : 'self'} s={P ? 1 : 0.9} o={A.p('selfservice', 0.4, i * 0.2) * b2Fade} />)}
        <Building x={L.hx} y={L.hy} w={L.hw} h={L.hh} floors={3} o={A.p('hosted', 0.45)} />
        <Pill x={L.ded[0]} y={L.ded[1]} text="dedicated" s={fs} w={112} c="var(--text-primary)" o={A.p('dedicated', 0.4, 0, backOut)} />
        {whyBoxO > 0.001 && (
          <g opacity={whyBoxO} data-obj="why private">
            <rect x={L.whyBox[0]} y={L.whyBox[1]} width={L.whyBox[2]} height={L.whyBox[3]} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <Txt x={L.why[0]} y={L.why[1] - 2} s={fs} w={800} anchor="start" o={whyQ}>Why choose it?</Txt>
            <Txt x={L.why[0]} y={L.why[1] - 2} s={fs} w={800} anchor="start" o={whyR}>{typed('Why: strict data rules', whyR)}</Txt>
            <Txt x={L.why[0]} y={L.why[1] + 24} s={fs} w={800} anchor="start" o={A.p('maximum', 0.4)}>{typed('· max control', A.p('maximum', 0.6))}</Txt>
          </g>
        )}
        <g opacity={A.p('kept', 0.4, 0, backOut) * b2Fade}>
          <g transform={`translate(${L.db[0]} ${L.db[1]}) scale(0.5)`}><DevShape type="db" stroke="var(--text-primary)" /></g>
          <Lock x={L.db[0] + 18} y={L.db[1] + 10} s={0.7} />
        </g>
        <House x={hs.x} y={hs.y} s={hs.s} o={hs.o} />
        {capTxt(0, x0, 'all yours', 'yours')}
        {capTxt(1, x0, 'pay for every room', 'every')}
      </g>
    )
  }

  const hybridPanel = (x0, y0) => {
    const L = isDesk
      ? { b: [x0 + 65, y0 + 147], cloud: [x0 + 200, y0 + 145], cs: 0.9, link: [x0 + 96, y0 + 152, x0 + 150], lblY: y0 + 212, house: [x0 + 60, y0 + 330], hotel: [x0 + 220, y0 + 330], path: [x0 + 86, x0 + 196, y0 + 340], linkLbl: [x0 + 140, y0 + 316] }
      : D.hyb
    const lk = A.p('connected', 0.8, 0, easeInOut)
    const walk = A.p('dinner', 0.9, 0, easeInOut)
    const [px0, px1, py] = L.path
    return (
      <g data-obj="hybrid panel">
        {isDesk && <Txt x={x0 + 20} y={y0 + 34} s={24} w={900} anchor="start" o={A.p('hybrid', 0.4)}>Hybrid</Txt>}
        <Cloud x={L.cloud[0]} y={L.cloud[1]} s={L.cs} o={A.p('hybrid', 0.45)} />
        <Txt x={L.cloud[0]} y={L.lblY} s={fs} w={800} o={A.p('hybrid', 0.45, 0.2)}>Public cloud</Txt>
        <Building x={L.b[0] - 30} y={L.b[1] - 38} w={60} h={78} floors={2} o={A.p('onprem', 0.45)} />
        <Txt x={L.b[0]} y={L.lblY} s={fs} w={800} o={A.p('onprem', 0.45, 0.2)}>On-prem</Txt>
        {lk > 0.001 && <line x1={L.link[0]} y1={L.link[1]} x2={mix(L.link[0], L.link[2], lk)} y2={L.link[1]} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" data-obj="hybrid link" />}
        <House x={L.house[0]} y={L.house[1]} s={L.icon || 0.8} o={A.p('own2', 0.4, 0, backOut)} />
        <Hotel x={L.hotel[0]} y={L.hotel[1]} s={L.icon || 0.8} o={A.p('holidays', 0.4, 0, backOut)} />
        {walk > 0.001 && (
          <g data-obj="the link">
            <line x1={px0} y1={py} x2={mix(px0, px1, walk)} y2={py} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round" />
            <Txt x={L.linkLbl[0]} y={L.linkLbl[1]} s={fs} w={800} o={A.p('dinner', 0.4, 0.5)}>the link</Txt>
          </g>
        )}
      </g>
    )
  }
  const panelFns = [publicPanel, privatePanel, hybridPanel]

  // phone: which panel is showing (crossfades on «public», «private», «hybrid», then «hotel», «house», «own2»)
  const phoneW = [0, 0, 0]
  if (P) {
    let cur = 0, prev = 0, mp = Infinity
    for (const [k, i] of [['public', 0], ['private', 1], ['hybrid', 2], ['hotel', 0], ['house', 1], ['own2', 2]]) {
      if (A.since(k) >= 0) { prev = cur; cur = i; mp = A.since(k) }
    }
    // the old panel is gone before the new one is readable (their labels share the same places)
    phoneW[cur] += A.reduced ? 1 : easeInOut(clamp((mp - 0.2) / 0.35))
    if (prev !== cur && !A.reduced) phoneW[prev] += 1 - clamp(mp / 0.25)
  }
  const TAB = ['Public', 'Private', 'Hybrid']
  const TABK = ['public', 'private', 'hybrid']

  // ----- b5 Brightwater's hybrid picture -----
  const H = P
    ? { cloud: [270, 200], cs: 1.7, cl: [270, 112], srv: [270, 176], site: [270, 224], cust: [[80, 132], [462, 122], [466, 282]], spring: [92, 276], box: [120, 440, 300, 182], clinic: [270, 466], r1: [200, 528], rec: [340, 528], link: [[270, 248], [270, 438]], lock: [270, 340], title: [270, 52] }
    : { cloud: [780, 300], cs: 2.0, cl: [780, 200], srv: [780, 266], site: [780, 322], cust: [[662, 144], [900, 154], [900, 432]], spring: [590, 236], box: [30, 230, 180, 230], clinic: [120, 218], r1: [120, 306], rec: [120, 392], link: [[210, 330], [662, 330]], lock: [436, 330], title: [480, 80] }
  const linkP = A.p('link', 0.9, 0, easeInOut)
  const lp0 = H.link[0], lp1 = H.link[1]
  const sinceCheck = A.since('check')
  const goP = easeInOut(clamp(sinceCheck / 1.1)), backP = easeInOut(clamp((sinceCheck - 1.3) / 1.1))
  const pulse = bump(A.since('con5'), 0.8)
  const pkt = (p, from, to) => [mix(from[0], to[0], p), mix(from[1], to[1], p)]
  // packets ride the link between the clinic box and the cloud, never over either outline
  const vacc = sinceCheck >= 0 && sinceCheck < 1.25 && b === 5 ? pkt(goP, lp1, lp0) : null
  const yes = sinceCheck >= 1.3 && sinceCheck < 2.6 && b === 5 ? pkt(backP, lp0, lp1) : null
  const onLink = (pos, w) => (P ? [270, clamp(pos[1], lp0[1] + 26, lp1[1] - 26)] : [clamp(pos[0], lp0[0] + w / 2 + 8, lp1[0] - w / 2 - 6), pos[1] - 40])

  // ----- b6 cloud bursting -----
  const B = P
    ? { priv: [60, 375, 420, 235], pub: [60, 95, 420, 195], privL: [270, 636], pubL: [270, 82], title: [270, 54], cols: [150, 270, 390], bw: 110, bh: 54, rows: [544, 476, 408], pubRow: 224, arrow: [[270, 370], [270, 300]], ts: 26 }
    : { priv: [90, 150, 320, 300], pub: [550, 150, 320, 300], privL: [250, 136], pubL: [710, 136], title: [480, 72], cols: [160, 250, 340], bw: 80, bh: 54, rows: [402, 336, 270, 204], pubRow: 402, arrow: [[416, 300], [544, 300]], ts: 28 }
  const nBlocks = B.cols.length * B.rows.length
  const full = A.p('room', 0.4) * fadeOut(A, 'while', 0.6, 0.6)
  const pubCols = P ? B.cols : B.cols.map(x => x + 460)
  const spill = i => {
    const s0 = A.since('overflow') - 0.4 - i * 0.35
    const back = A.since('while') - i * 0.15
    const start = P ? [270, 368] : [418, 300]
    const mid = P ? [270, 300] : [548, 300]
    const slot = [pubCols[i], B.pubRow]
    const inP = easeInOut(clamp(s0 / 1.0))
    const outP = easeInOut(clamp(back / 0.8))
    if (!(s0 >= 0)) return null
    const pts = [start, mid, slot]
    const pos = outP > 0 ? along([slot, mid, start], outP) : along(pts, inP)
    return { pos, o: clamp(s0 / 0.25) * (1 - outP) }
  }

  // ----- b7 trap cards -----
  const C = P
    ? { c1: [24, 30, 492, 300], c2: [24, 345, 492, 300], l1: [270, 74], l2: [270, 104], pubC: [150, 196], prvC: [390, 196], cs: 0.9, cLbl: 280, chk: [200, 152], h2: [270, 390], cc: [270, 445], badges: [190, 270, 350], badgeY: 528, tag: [270, 590], pill: [270, 627] }
    : { c1: [40, 105, 425, 390], c2: [495, 105, 425, 390], l1: [252, 158], l2: [252, 192], pubC: [150, 300], prvC: [355, 300], cs: 1.0, cLbl: 384, chk: [204, 252], h2: [707, 160], cc: [707, 252], badges: [627, 707, 787], badgeY: 345, tag: [707, 420], pill: [707, 462] }

  return (
    <g>
      {heads}
      {b0Chips}
      {!P && <Txt x={480} y={80} s={26} w={900} o={stayO}>{typed('Where to stay?', A.p('stay', 0.7, 0.35))}</Txt>}
      {P && <Txt x={270} y={78} s={22} w={900} o={stayO}>{typed('Where to stay?', A.p('stay', 0.7, 0.35))}</Txt>}

      {/* the three panels */}
      {panelsO > 0.001 && (
        <g opacity={panelsO} transform={`translate(0 ${60 * away})`}>
          {!P && D.panels.map((x0, i) => (
            <g key={i}>
              {/* each panel draws itself in when its name is first spoken (b1–b3); b0 is carried by the two header lines */}
              {A.p(TABK[i], 0.8) > 0.001 && <rect x={x0} y={D.top} width={D.w} height={D.h} rx="16" fill="none" stroke="var(--text-secondary)" strokeWidth="2" pathLength="100" strokeDasharray={A.p(TABK[i], 0.8, 0, easeInOut) < 1 ? '100' : undefined} strokeDashoffset={100 * (1 - A.p(TABK[i], 0.8, 0, easeInOut))} data-obj={`${TAB[i]} panel outline`} />}
              {panelFns[i](x0, D.top)}
            </g>
          ))}
          {P && (
            <g>
              {TAB.map((name, i) => {
                const x = 24 + i * 166, act = phoneW[i]
                const named = A.p(TABK[i], 0.4)
                return (
                  <g key={name} data-obj={`${name} tab`} opacity={A.p('public', 0.4, 0.3)}>
                    <rect x={x} y={102} width={160} height={48} rx="12" fill={act > 0.5 ? 'var(--surface)' : 'none'} stroke={act > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={act > 0.5 ? 2.5 : 2} strokeDasharray={named > 0.5 ? undefined : '6 5'} />
                    <Txt x={x + 80} y={133} s={20} w={900} o={named} fill={act > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{name}</Txt>
                  </g>
                )
              })}
              {A.p('public', 0.8) > 0.001 && <rect x={D.box.x} y={D.box.y + 4} width={D.box.w} height={D.box.h - 4} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" pathLength="100" strokeDasharray={A.p('public', 0.8, 0, easeInOut) < 1 ? '100' : undefined} strokeDashoffset={100 * (1 - A.p('public', 0.8, 0, easeInOut))} />}
              {[0, 1, 2].map(i => phoneW[i] > 0.001 && <g key={i} opacity={phoneW[i]}>{panelFns[i](0, 0)}</g>)}
            </g>
          )}
        </g>
      )}

      {/* b5 Brightwater goes hybrid */}
      {picO > 0.001 && (
        <g opacity={picO} transform={`translate(0 ${20 * (1 - A.p('#5', 0.6, 0.35, easeInOut))})`}>
          <rect x={H.box[0]} y={H.box[1]} width={H.box[2]} height={H.box[3]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" data-obj="clinic" />
          <Txt x={H.clinic[0]} y={H.clinic[1]} s={fs} w={800} fill="var(--text-secondary)">Clinic (on-prem)</Txt>
          <Device type="router" x={H.r1[0]} y={H.r1[1]} s={P ? 0.65 : 0.75} label="R1" fs={fs} />
          <Device type="server" x={H.rec[0]} y={H.rec[1]} s={P ? 0.6 : 0.7} t={t} reduced={A.reduced} />
          <Txt x={H.rec[0]} y={H.rec[1] + (P ? 54 : 48)} s={fs} w={800} o={A.p('records', 0.4)}>Records</Txt>
          <Cloud x={H.cloud[0]} y={H.cloud[1]} s={H.cs} />
          <Txt x={H.cl[0]} y={H.cl[1]} s={fs} w={800} fill="var(--text-secondary)">Public cloud</Txt>
          <Device type="server" x={H.srv[0]} y={H.srv[1]} s={0.55} t={t} reduced={A.reduced} o={A.p('website', 0.4)} />
          <Txt x={H.site[0]} y={H.site[1]} s={fs} w={800} o={A.p('website', 0.4, 0.15)}>Booking site</Txt>
          {H.cust.map(([x, y], i) => <Device key={i} type="pc" x={x} y={y} s={0.55} o={A.p('anywhere', 0.35, i * 0.25, backOut)} />)}
          {A.p('spring', 0.4) > 0.001 && (
            <g opacity={A.p('spring', 0.4)} data-obj="spring spike">
              {[0, 1, 2, 3].map(i => {
                const h = i === 2 ? 36 * A.p('spring', 0.6, 0.1, backOut) + 12 : 12 + (i % 2) * 3
                return <rect key={i} x={H.spring[0] - 28 + i * 13} y={H.spring[1] + 18 - h} width="9" height={h} rx="2" fill={i === 2 ? 'var(--warning)' : tint('var(--accent-blue)', 70)} />
              })}
              <Txt x={H.spring[0] + 34} y={H.spring[1] + 14} s={22} w={900} anchor="start">×3</Txt>
            </g>
          )}
          {linkP > 0.001 && (
            <g data-obj="secure link">
              <line x1={lp0[0]} y1={lp0[1]} x2={mix(lp0[0], lp1[0], linkP)} y2={mix(lp0[1], lp1[1], linkP)} stroke="var(--text-primary)" strokeWidth={4 + 4 * pulse} strokeLinecap="round" />
              <g opacity={A.p('link', 0.4, 0.6)}>
                <circle cx={H.lock[0]} cy={H.lock[1]} r="20" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Lock x={H.lock[0]} y={H.lock[1] - 2} s={0.75} />
              </g>
            </g>
          )}
          {vacc && <Pill x={onLink(vacc, 150)[0]} y={onLink(vacc, 150)[1] + 7} text="Vaccinated?" s={19} w={150} c="var(--accent-blue)" fill={tint('var(--accent-blue)', 30)} />}
          {yes && <Pill x={onLink(yes, 96)[0]} y={onLink(yes, 96)[1] + 7} text="✓ Yes" s={19} w={96} c="var(--success)" fill={tint('var(--success)', 30)} />}
          <Txt x={H.title[0]} y={H.title[1]} s={P ? 28 : 30} w={900} o={A.p('hyb5', 0.5, 0, backOut)}>Hybrid cloud</Txt>
        </g>
      )}

      {/* b6 cloud bursting */}
      {burstO > 0.001 && (
        <g opacity={burstO}>
          <Txt x={B.title[0]} y={B.title[1]} s={B.ts} w={900} o={A.p('bursting', 0.45)}>Cloud bursting</Txt>
          <rect x={B.priv[0]} y={B.priv[1]} width={B.priv[2]} height={B.priv[3]} rx="16" fill="none" stroke={full > 0.5 ? 'var(--warning)' : 'var(--text-primary)'} strokeWidth={2.5 + 2 * full} data-obj="private cloud" />
          <rect x={B.pub[0]} y={B.pub[1]} width={B.pub[2]} height={B.pub[3]} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" data-obj="public cloud" />
          <Txt x={B.privL[0]} y={B.privL[1]} s={fs} w={800}>Private cloud</Txt>
          <Txt x={B.pubL[0]} y={B.pubL[1]} s={fs} w={800}>Public cloud</Txt>
          {B.rows.map((y, r) => B.cols.map((x, c) => {
            const i = r * B.cols.length + c
            return <Block key={`${r}-${c}`} x={x} y={y} w={B.bw} h={B.bh} o={A.p('workloads', 0.3, (i / nBlocks) * 1.6)} />
          }))}
          <Arrow x1={B.arrow[0][0]} y1={B.arrow[0][1]} x2={B.arrow[1][0]} y2={B.arrow[1][1]} p={A.p('overflow', 0.4, 0, easeInOut)} c="var(--warning)" w={4} />
          {[0, 1, 2].map(i => {
            const sp = spill(i)
            return sp && <Block key={i} x={sp.pos[0]} y={sp.pos[1]} w={B.bw} h={B.bh} o={sp.o} />
          })}
        </g>
      )}

      {/* b7 two traps */}
      {cardsO > 0.001 && (
        <g opacity={cardsO}>
          {[C.c1, C.c2].map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="16" fill="none" stroke="var(--warning)" strokeWidth="3" data-obj={`trap card ${i + 1}`} />)}
          <Txt x={C.l1[0]} y={C.l1[1]} s={P ? 20 : 21} w={900}>{typed('Private = who shares the hardware', A.p('hardware', 0.9))}</Txt>
          <Txt x={C.l2[0]} y={C.l2[1]} s={P ? 20 : 21} w={800}>{typed('…not how secure', A.p('security', 0.6))}</Txt>
          <Cloud x={C.pubC[0]} y={C.pubC[1]} s={C.cs} o={A.p('locked', 0.4)} />
          <Lock x={C.pubC[0]} y={C.pubC[1] - 2} s={0.9} o={A.p('locked', 0.4, 0.2)} />
          <Check x={C.chk[0]} y={C.chk[1]} s={0.85} o={A.p('locked', 0.4, 0.5, backOut)} />
          <Txt x={C.pubC[0]} y={C.cLbl} s={fs} w={800} o={A.p('locked', 0.4)}>Public</Txt>
          <Cloud x={C.prvC[0]} y={C.prvC[1]} s={C.cs} o={A.p('badly', 0.4)} stroke="var(--warning)" />
          <Lock x={C.prvC[0]} y={C.prvC[1] - 2} s={0.9} open={1} c="var(--warning)" o={A.p('badly', 0.4, 0.2)} />
          <Txt x={C.prvC[0]} y={C.cLbl} s={fs} w={800} o={A.p('badly', 0.4)}>Private</Txt>
          <Txt x={C.h2[0]} y={C.h2[1]} s={24} w={900} o={A.p('community', 0.4)}>Community cloud</Txt>
          <Cloud x={C.cc[0]} y={C.cc[1]} s={P ? 0.9 : 1} o={A.p('several', 0.4)} />
          {C.badges.map((x, i) => {
            const bo = A.p('several', 0.35, 0.2 + i * 0.25, backOut)
            return (
              <g key={i} opacity={clamp(bo)}>
                <line x1={x} y1={C.badgeY - 26} x2={mix(x, C.cc[0], 0.55)} y2={C.cc[1] + 30 * (P ? 0.9 : 1)} stroke="var(--text-secondary)" strokeWidth="2" />
                <OrgBadge x={x} y={C.badgeY} s={P ? 1 : 1} hospital={A.p('hospitals', 0.5, i * 0.15)} />
              </g>
            )
          })}
          <Pill x={C.tag[0]} y={C.tag[1]} text="not on the objective list" s={fs} c="var(--text-secondary)" o={A.p('objective', 0.4)} />
          <Pill x={C.pill[0]} y={C.pill[1]} text="common distractor" s={fs} c="var(--warning)" fill={tint('var(--warning)', 30)} o={A.p('distractor', 0.4, 0, backOut)} />
        </g>
      )}
    </g>
  )
}

// ---------- 9 · nfv: network functions as software ----------

function JobGlyph({ kind, s = 1 }) {
  if (kind === 'router') return <g transform={`scale(${0.55 * s})`}><DevShape type="router" stroke="var(--text-primary)" /></g>
  if (kind === 'firewall') return (
    <g transform={`scale(${s})`} stroke="var(--text-primary)" strokeWidth="2.5" fill="none">
      <rect x="-16" y="-12" width="32" height="24" rx="3" fill="var(--surface)" />
      <line x1="-16" y1="-4" x2="16" y2="-4" /><line x1="-16" y1="4" x2="16" y2="4" />
      <line x1="-5" y1="-12" x2="-5" y2="-4" /><line x1="7" y1="-12" x2="7" y2="-4" /><line x1="1" y1="-4" x2="1" y2="4" /><line x1="-9" y1="4" x2="-9" y2="12" /><line x1="9" y1="4" x2="9" y2="12" />
    </g>
  )
  return <g transform={`scale(${s})`}><Glyph kind={kind} c="var(--text-primary)" /></g>
}

// A job box: a rack-mounted appliance (solid, a power LED) or a VM tile (dashed border, VM tag); vm 0..1 morphs between.
function JobBox({ x, y, w, h, kind, o = 1, vm = 0, glyph = 1, led = 0, name, nameO = 1, pill = 0, hi = 0, glow = 0, s = 1, vmTag = 0, vmBorder = 0, vmOut = 6 }) {
  if (o <= 0.001) return null
  const x0 = x - w / 2, y0 = y - h / 2
  return (
    <g opacity={o} transform={s !== 1 ? `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})` : undefined} data-obj={`${kind} ${vm > 0.5 ? 'vnf' : 'box'}`}>
      {glow > 0 && <rect x={x0 - 8} y={y0 - 8} width={w + 16} height={h + 16} rx="14" fill="var(--warning)" opacity={0.35 * glow} />}
      <rect x={x0} y={y0} width={w} height={h} rx="9" fill={vm > 0.5 ? tint('var(--accent-purple)', 22) : 'var(--surface)'} stroke={hi > 0 ? 'var(--text-primary)' : vm > 0.5 ? 'var(--accent-purple)' : 'var(--text-secondary)'} strokeWidth={3 + 2 * hi} strokeDasharray={vm > 0.5 ? '7 5' : undefined} />
      {vmBorder > 0.001 && <rect x={x0 - vmOut} y={y0 - vmOut} width={w + 2 * vmOut} height={h + 2 * vmOut} rx="13" fill="none" stroke="var(--accent-purple)" strokeWidth="2.5" strokeDasharray="6 5" opacity={vmBorder} />}
      <g opacity={glyph} transform={`translate(${x0 + 30} ${y})`}><JobGlyph kind={kind} /></g>
      {led > 0 && <circle cx={x0 + w - 16} cy={y} r="5" fill="var(--success)" opacity={0.35 + 0.65 * led} />}
      {name && nameO > 0.001 && <Txt x={x0 + 54} y={y + 7} s={19} w={800} anchor="start" o={nameO}>{name}</Txt>}
      {vmTag > 0.001 && <g opacity={vmTag} transform={`translate(${x0 + w - 30} ${y})`}><Glyph kind="vm" c="var(--accent-purple)" /></g>}
      {pill > 0.001 && <Pill x={x0 + w - 34} y={y + 7} text="VNF" s={19} w={54} c="var(--accent-purple)" fill={tint('var(--accent-purple)', 30)} o={pill} />}
    </g>
  )
}

function NfvBoxes({ A, P }) {
  const b = A.b, t = A.t
  const fs = 19

  // ----- b0: from one virtual appliance to a whole network -----
  const L0 = P
    ? { fw: [165, 290], rt: [375, 290], vy: 190, tw: 130, th: 56, lblY: 244, row: [[120, 440], [270, 440], [420, 440]], rw: 110 }
    : { fw: [380, 300], rt: [600, 300], vy: 190, tw: 130, th: 56, lblY: 244, row: [[300, 420], [490, 420], [680, 420]], rw: 120 }
  const b0O = fadeOut(A, '#1', 0.4)
  const drop = (k, d = 0) => A.p(k, 0.5, d, backOut)
  const fwMorph = A.p('virtual', 0.7, 0, easeInOut)
  const rtMorph = A.p('router', 0.7, 0.7, easeInOut)
  // phone: b0 is drawn 1.1× and centred in the frame; b3–b4 zoom the server 1.3× once b2's comparison has gone
  const zoom0 = P ? 'translate(270 372) scale(1.1) translate(-270 -315)' : undefined

  // ----- b1: the old way, three boxes in a branch rack -----
  const L1 = P
    ? { branch: [24, 120, 492, 520], bl: [44, 150], rack: [96, 168, 188, 254], boxX: 190, boxW: 160, ys: [220, 295, 370], lblX: 296, sites: [[110, 545], [430, 545]], wan: [270, 533], truck: [150, 600], x3: [200, 610], wrench: [410, 600] }
    : { branch: [60, 120, 480, 370], bl: [80, 150], rack: [146, 172, 168, 270], boxX: 230, boxW: 140, ys: [228, 303, 378], lblX: 330, sites: [[640, 196], [880, 196]], wan: [760, 184], truck: [690, 330], x3: [748, 340], wrench: [870, 330] }
  const b1O = A.p('branch', 0.5) * fadeOut(A, '#2', 0.4)
  const BOX = [['router', 'rtr1', 'Router'], ['firewall', 'fw1', 'Firewall'], ['compress', 'opt1', 'WAN optimizer']]

  // ----- b2–b4: one server, three VNFs -----
  const S = P
    ? { srv: [40, 130, 316, 220], lane: 58, tx: 211, tw: 270, th: 60, ys: [170, 240, 310], srvLbl: [198, 375], mix: [130, 470], app: [130, 530], appW: 130, appLbl: [130, 592], pool: [300, 385, 470], poolY: 512, poolW: 76, poolLbl: [385, 622], mg: [385, 466], chainLbl: [198, 402], clone: [441, 240], cloneW: 146, head: [440, 146], arrow: [[400, 164], [348, 226]], tick: [247, 240], clock: [80, 450], mins: [106, 457], weeks: [250, 457] }
    : { srv: [100, 150, 280, 270], lane: 118, tx: 252, tw: 232, th: 64, ys: [197, 285, 373], srvLbl: [240, 448], mix: [560, 150], app: [515, 270], appW: 130, appLbl: [515, 330], pool: [690, 785, 880], poolY: 300, poolW: 80, poolLbl: [785, 408], mg: [785, 196], chainLbl: [398, 292], clone: [536, 285], cloneW: 232, head: [480, 124], arrow: [[466, 142], [372, 266]], tick: [289, 285], clock: [480, 400], mins: [506, 407], weeks: [630, 407] }
  const one = A.p('one', 0.8, 0, easeInOut)
  const srvO = A.p('one', 0.5) * fadeOut(A, '#5', 0.5)
  const jobs = A.p('jobs', 0.5)
  const right = fadeOut(A, '#3', 0.5)
  // b3: a packet down the lane, visiting each function in order
  const visit = ['rtr3', 'fw3', 'opt3'].map(k => A.p(k, 0.6, -0.2, easeInOut))
  const sSt = A.since('steered')
  // stops: above the server, inside its top edge, then each function's row, then out at the bottom
  const top0 = [S.lane, S.srv[1] - (P ? 12 : 24)], top1 = [S.lane, S.srv[1] + 8]
  const stops = [top1, ...S.ys.map(y => [S.lane, y]), [S.lane, S.srv[1] + S.srv[3] + 18]]
  let pk = null
  if (b === 3 && sSt >= 0) {
    let pos = along([top0, top1], easeInOut(clamp(sSt / 0.6)))
    visit.forEach((v, i) => { if (v > 0) pos = along([stops[i], stops[i + 1]], v) })
    const exit = A.p('opt3', 0.7, 0.9, easeInOut)
    if (exit > 0) pos = along([stops[3], stops[4]], exit)
    pk = { pos, o: clamp(sSt / 0.3) * (1 - A.p('opt3', 0.3, 1.5)) }
  }
  const visitGlow = i => bump(A.since(['rtr3', 'fw3', 'opt3'][i]) - 0.3, 0.9)
  const chain = A.p('chaining', 0.9, 0, easeInOut) * fadeOut(A, '#5', 0.5)

  // phone: the rack (b1) and the server (b2–b4) are drawn in base coordinates and zoomed to fill the frame:
  // b1 1.3× around the rack, b2 1.2× (room below for the comparison), b3–b4 1.3× once that comparison has gone.
  // Each zoom is [origin x, origin y, screen x, screen y, scale]; they blend on «one» and at the start of b3.
  const zp = P ? A.p('#3', 0.8, 0, easeInOut) : 0
  let zoomS
  if (P) {
    const T1 = [190, 295, 180, 330, 1.3], T2 = [198, 240, 270, 262, 1.2], T3 = [198, 240, 250, 300, 1.3]
    const T = T1.map((v, i) => mix(mix(v, T2[i], one), T3[i], zp))
    zoomS = `translate(${T[2]} ${T[3]}) scale(${T[4]}) translate(${-T[0]} ${-T[1]})`
  }
  // phone b4 pieces sit in screen space below the zoomed server
  const S4 = P
    ? { clone: [250, 500], cloneW: 260, pill: 1, clock: [100, 594], mins: [126, 601], weeks: [270, 601], head: [440, 138], arrow: [[488, 152], [455, 298]] }
    : { clone: [S.clone[0], S.ys[1]], cloneW: S.cloneW, pill: 1, clock: S.clock, mins: S.mins, weeks: S.weeks, head: S.head, arrow: S.arrow }

  // b4: copies and updates
  const second = A.p('second', 0.4) * fadeOut(A, 'shut', 0.5)
  const cloneP = A.p('copy', 0.45, 0, backOut) * fadeOut(A, 'shut', 0.7)
  const b4O = fadeOut(A, '#5', 0.5)

  // ----- b5: cloud networking feels instant -----
  const C5 = P
    ? { bolt: [176, 148], inst: [250, 156], con: [40, 176, 290, 154], btn: [185, 282], person: [430, 262], rack: [60, 370, 420, 156], rackLbl: [270, 360], rows: [412, 482], tiles: [120, 220, 320, 420], gw: 3, nfv: [270, 572], sdn: [270, 620], full: true }
    : { bolt: [96, 128], inst: [170, 136], con: [60, 170, 320, 200], btn: [220, 296], person: [490, 290], rack: [600, 170, 310, 240], rackLbl: [755, 156], rows: [222, 300, 378], tiles: [660, 755, 850], gw: 2, nfv: [290, 478], sdn: [690, 478], full: false }
  const halfO = A.p('half', 0.5, 0, easeInOut)
  const b5O = A.p('#5', 0.5, 0.3) * (1 - 0.9 * halfO)
  // the four named items are timed by word position between «half» (word 0) and «onedesign» (word 24)
  const span = A.since('half') - A.since('onedesign')
  const wordAt = i => (Number.isFinite(span) && span > 0 ? span : 9) * i / 24
  const HALF = [['What the cloud is', 4], ['Who\'s responsible', 8], ['Service + deployment models', 13], ['NFV', 18]]
  const H5 = P
    ? { card: [24, 128, 492, 512], head: [270, 188], hs: 24, x: 74, tx: 100, ys: [248, 296, 344, 392], ls: 21, next: [[270, 462], [270, 492]], vpc: [190, 520, 160, 76] }
    : { card: [50, 112, 860, 398], head: [480, 168], hs: 26, x: 232, tx: 262, ys: [222, 266, 310, 354], ls: 22, next: [[480, 446]], vpc: [628, 232, 120, 110] }
  const click = A.p('create', 0.5, 0.3, easeInOut)
  const pressed = bump(A.since('create') - 0.8, 0.5)

  return (
    <g>
      {/* the title area (the set) */}
      {A.p('nfv', 0.3) > 0.001 && <rect x={P ? 32 : 150} y={P ? 28 : 30} width={P ? 476 : 660} height={P ? 82 : 62} rx="14" fill="none" stroke="var(--border)" strokeWidth="2" opacity={A.p('nfv', 0.3)} data-obj="title" />}
      {P ? (
        <g>
          <Txt x={270} y={62} s={25} w={900}>{typed('Network functions', A.p('nfv', 0.7))}</Txt>
          <Txt x={270} y={94} s={25} w={900}>{typed('virtualization (NFV)', A.p('nfv', 0.7, 0.6))}</Txt>
        </g>
      ) : (
        <Txt x={480} y={71} s={28} w={900}>{typed('Network functions virtualization (NFV)', A.p('nfv', 1.2))}</Txt>
      )}

      {/* b0 */}
      {b0O > 0.001 && (
        <g opacity={b0O} transform={zoom0}>
          {/* firewall: the 1.2 appliance, then the same job as a VM tile (the 1.2 tag moves with it) */}
          <g opacity={drop('idea')} transform={`translate(0 ${-40 * (1 - drop('idea'))})`}>
            <Firewall x={L0.fw[0]} y={L0.fw[1]} label="Firewall" o={1 - clamp(fwMorph * 2)} />
          </g>
          <Pill x={L0.fw[0] + mix(70, 0, fwMorph)} y={mix(L0.fw[1] + 30, L0.vy - 40, fwMorph)} text="1.2" s={19} c="var(--text-primary)" o={A.p('chapter', 0.4, 0, backOut) * drop('idea')} />
          <JobBox x={L0.fw[0]} y={mix(L0.fw[1], L0.vy, fwMorph)} w={L0.tw} h={L0.th} kind="firewall" vm={1} vmTag={1} o={fwMorph} />
          <Txt x={L0.fw[0]} y={L0.lblY} s={fs} w={800} o={A.p('virtual', 0.4, 0.5)}>Firewall (software)</Txt>
          {/* router: the same */}
          <g opacity={drop('router') * (1 - rtMorph)} transform={`translate(0 ${-40 * (1 - drop('router'))})`}>
            <rect x={L0.rt[0] - 34} y={L0.rt[1] - 24} width="68" height="48" rx="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" data-obj="router appliance" />
            <g transform={`translate(${L0.rt[0]} ${L0.rt[1]})`}><JobGlyph kind="router" s={0.95} /></g>
            <Txt x={L0.rt[0]} y={L0.rt[1] - 36} s={20}>Router</Txt>
          </g>
          <JobBox x={L0.rt[0]} y={mix(L0.rt[1], L0.vy, rtMorph)} w={L0.tw} h={L0.th} kind="router" vm={1} vmTag={1} o={rtMorph} />
          <Txt x={L0.rt[0]} y={L0.lblY} s={fs} w={800} o={A.p('router', 0.4, 1.2)}>Router (software)</Txt>
          {/* the whole network: three more appliances turning into VM tiles */}
          {L0.row.map(([x, y], i) => {
            const ap = A.p('whole', 0.3, i * 0.12, backOut)
            const mv = A.p('whole', 0.35, 0.3 + i * 0.12, easeInOut)
            return <JobBox key={i} x={x} y={y} w={L0.rw} h={56} kind={['fork', 'compress', 'lock'][i]} vm={mv} vmTag={mv} o={clamp(ap)} />
          })}
        </g>
      )}

      {/* b1 */}
      {b1O > 0.001 && (
        <g opacity={b1O}>
          <rect x={L1.branch[0]} y={L1.branch[1]} width={L1.branch[2]} height={L1.branch[3]} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" pathLength="100" strokeDasharray="100" strokeDashoffset={100 * (1 - A.p('branch', 0.9, 0, easeInOut))} data-obj="branch office" />
          <Txt x={L1.bl[0]} y={L1.bl[1]} s={fs} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('branch', 0.4, 0.4)}>New branch</Txt>
        </g>
      )}
      <g transform={zoomS}>
      {/* the rack (b1) becomes one server (b2) */}
      {A.p('branch', 0.5) * fadeOut(A, 'one', 0.5) > 0.001 && (
        <g opacity={A.p('branch', 0.5, 0.3) * fadeOut(A, 'one', 0.5)} data-obj="rack">
          <rect x={L1.rack[0]} y={L1.rack[1]} width={L1.rack[2]} height={L1.rack[3]} rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="3" />
          {[0, 1].map(i => <line key={i} x1={L1.rack[0] + 8 + i * (L1.rack[2] - 16)} y1={L1.rack[1] + 6} x2={L1.rack[0] + 8 + i * (L1.rack[2] - 16)} y2={L1.rack[1] + L1.rack[3] - 6} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="2 6" />)}
        </g>
      )}
      {srvO > 0.001 && (
        <g opacity={srvO} data-obj="standard server">
          <rect x={S.srv[0]} y={S.srv[1]} width={S.srv[2]} height={S.srv[3]} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
          <Txt x={S.srvLbl[0]} y={S.srvLbl[1]} s={fs} w={800} o={A.p('one', 0.4, 0.5) * fadeOut(A, '#3', 0.4)}>One standard server</Txt>
        </g>
      )}
      {/* the three jobs: rack boxes in b1, VNF tiles from b2 */}
      {BOX.map(([kind, cue, name], i) => {
        const inO = A.p(cue, 0.5, 0, backOut)
        if (inO <= 0.001) return null
        const x = mix(L1.boxX, S.tx, one), y = mix(L1.ys[i], S.ys[i], one) - 50 * (1 - clamp(inO))
        const w = mix(L1.boxW, S.tw, one), h = mix(56, S.th, one)
        const led = b === 1 ? (A.reduced ? 1 : 0.5 + 0.5 * Math.cos(clamp(A.since('rack') - i * 0.35, 0, 1.2) * Math.PI * 4)) : b < 1 ? 0 : 1 - one
        const isFw = i === 1
        const fwHi = isFw ? second * b4O : 0
        return (
          <g key={kind} opacity={fadeOut(A, '#5', 0.5)}>
            <JobBox x={x} y={y} w={w} h={h} kind={kind} o={clamp(inO)} glyph={i === 2 ? clamp(A.p('compresses', 0.4) + jobs) : 1} led={led}
              vmBorder={A.p('machine', 0.5)} vmOut={P ? 4 : 6}
              name={['router', 'firewall', 'optimizer'][i]} nameO={jobs} pill={A.p('vnf', 0.4, i * 0.2, backOut)} hi={fwHi} glow={visitGlow(i)} />
            {b === 1 && <Txt x={L1.lblX} y={L1.ys[i] + 7} s={fs} w={800} anchor="start" o={A.p(cue, 0.4, 0.2) * fadeOut(A, 'one', 0.4)}>{name}</Txt>}
          </g>
        )
      })}
      </g>
      {b >= 1 && b <= 2 && (
        <g opacity={fadeOut(A, '#2', 0.4)}>
          {/* b1 sites, the truck, the wrench */}
          {A.p('sites', 0.4) > 0.001 && (
            <g opacity={A.p('sites', 0.4)} data-obj="wan">
              <line x1={L1.sites[0][0]} y1={L1.sites[0][1]} x2={mix(L1.sites[0][0], L1.sites[1][0], A.p('sites', 0.8, 0.2, easeInOut))} y2={L1.sites[1][1]} stroke="var(--text-primary)" strokeWidth="3" />
              {L1.sites.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.5" />)}
              <Txt x={L1.wan[0]} y={L1.wan[1]} s={fs} w={900} o={A.p('sites', 0.4, 0.5)}>WAN</Txt>
            </g>
          )}
          <Truck x={L1.truck[0] + 30 * (1 - A.p('ship', 0.6, 0, easeInOut))} y={L1.truck[1]} o={A.p('ship', 0.4)} />
          <Txt x={L1.x3[0]} y={L1.x3[1]} s={24} w={900} anchor="start" o={A.p('ship', 0.4, 0.4)}>×3</Txt>
          <Wrench x={L1.wrench[0]} y={L1.wrench[1]} s={1.3} o={A.p('running', 0.4, 0, backOut)} />
        </g>
      )}

      {/* b2 right zone: virtual appliance vs the NFV system */}
      {b >= 2 && b <= 3 && right > 0.001 && (
        <g>
          <Pill x={S.mix[0]} y={S.mix[1]} text="mix-up" s={fs} c="var(--warning)" fill={tint('var(--warning)', 30)} o={A.p('mix', 0.4, 0, backOut)} />
          <JobBox x={S.app[0]} y={S.app[1]} w={S.appW} h={56} kind="firewall" vm={1} vmTag={1} o={A.p('appliance', 0.45)} />
          <Txt x={S.appLbl[0]} y={S.appLbl[1]} s={fs} w={800} o={A.p('appliance', 0.4, 0.3)}>virtual appliance</Txt>
          {S.pool.map((x, i) => {
            const po = A.p('system', 0.4, i * 0.2, backOut)
            const n = i === 0 ? 2 + A.p('scales', 0.4, 0, backOut) : 2
            return (
              <g key={i} opacity={clamp(po)} data-obj="pool server">
                <rect x={x - S.poolW / 2} y={S.poolY} width={S.poolW} height={80} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                {[0, 1, 2].map(j => {
                  const to = j < 2 ? 1 : clamp(n - 2)
                  return to > 0.001 && <rect key={j} x={x - S.poolW / 2 + 9} y={S.poolY + 9 + j * 22} width={S.poolW - 18} height="17" rx="4" fill={tint('var(--accent-purple)', 30)} stroke="var(--accent-purple)" strokeWidth="2" strokeDasharray="5 4" opacity={to} />
                })}
                {i === 0 && <Burst x={x} y={S.poolY + 62} s={A.since('scales')} r={14} reduced={A.reduced} />}
              </g>
            )
          })}
          <Txt x={S.poolLbl[0]} y={S.poolLbl[1]} s={fs} w={800} o={A.p('system', 0.4, 0.5)}>pool</Txt>
          {A.p('management', 0.4) > 0.001 && (
            <g opacity={A.p('management', 0.4)}>
              {S.pool.map((x, i) => {
                const lp = A.p('management', 0.6, 0.3 + i * 0.15, easeInOut)
                const y0 = S.mg[1] + 24
                return <line key={i} x1={S.mg[0]} y1={y0} x2={mix(S.mg[0], x, lp)} y2={mix(y0, S.poolY, lp)} stroke="var(--text-secondary)" strokeWidth="2.5" />
              })}
              <ControlPanel x={S.mg[0]} y={S.mg[1]} />
            </g>
          )}
        </g>
      )}

      <g transform={zoomS}>
      {/* b3 service chaining */}
      {pk && <circle cx={pk.pos[0]} cy={pk.pos[1]} r="9" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="2" opacity={pk.o} data-obj="packet" />}
      {chain > 0.001 && (
        <g opacity={clamp(chain * 2)} data-obj="service chain">
          {[0, 1].map(i => {
            const y1 = S.ys[i] + S.th / 2 - 6, y2 = S.ys[i + 1] - S.th / 2 + 6
            const x1 = S.tx - S.tw / 2 - 2
            const p = clamp(chain * 2 - i)
            if (p <= 0.001) return null
            const bx = S.lane - 10
            const pts = Array.from({ length: 13 }, (_, k) => {
              const u = (k / 12) * p
              return [mix(x1, bx, Math.sin(Math.PI * u)), mix(y1, y2, u)]
            })
            const [ex, ey] = pts[pts.length - 1], [qx, qy] = pts[pts.length - 2]
            const a = Math.atan2(ey - qy, ex - qx)
            return (
              <g key={i}>
                <polyline points={ptsAttr(pts)} fill="none" stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" />
                {p > 0.95 && <path d={`M ${ex + 6 * Math.cos(a)} ${ey + 6 * Math.sin(a)} L ${ex - 8 * Math.cos(a) - 6 * Math.sin(a)} ${ey - 8 * Math.sin(a) + 6 * Math.cos(a)} L ${ex - 8 * Math.cos(a) + 6 * Math.sin(a)} ${ey - 8 * Math.sin(a) - 6 * Math.cos(a)} Z`} fill="var(--warning)" />}
              </g>
            )
          })}
          <Txt x={S.chainLbl[0]} y={S.chainLbl[1]} s={20} w={900} anchor={P ? 'middle' : 'start'} o={A.p('chaining', 0.4, 0.5) * fadeOut(A, '#4', 0.4)}>service chaining</Txt>
        </g>
      )}
      {b >= 4 && <Check x={S.tick[0]} y={S.tick[1]} s={0.8} o={A.p('pushed', 0.4, 0, backOut) * b4O} />}
      </g>

      {/* b4 a second firewall in minutes, updates pushed, copies shut */}
      {b >= 4 && b4O > 0.001 && (
        <g opacity={b4O}>
          <JobBox x={S4.clone[0]} y={S4.clone[1]} w={S4.cloneW} h={S.th} kind="firewall" vm={1} name="firewall" pill={S4.pill} o={clamp(cloneP)} s={0.8 + 0.2 * clamp(A.p('copy', 0.45, 0, backOut))} />
          <Burst x={S4.clone[0]} y={S4.clone[1]} s={A.since('copy')} r={30} reduced={A.reduced} />
          <Clock x={S4.clock[0]} y={S4.clock[1]} o={A.p('minutes', 0.4)} t={A.reduced ? 0 : clamp(A.since('minutes'), 0, 30)} />
          <Txt x={S4.mins[0]} y={S4.mins[1]} s={20} w={900} anchor="start" o={A.p('minutes', 0.4, 0.15)}>minutes</Txt>
          {A.p('minutes', 0.4, 0.5) > 0.001 && (
            <g opacity={A.p('minutes', 0.4, 0.5)}>
              <Txt x={S4.weeks[0]} y={S4.weeks[1]} s={20} w={800} anchor="start" fill="var(--text-secondary)">weeks</Txt>
              <line x1={S4.weeks[0] - 4} y1={S4.weeks[1] - 7} x2={S4.weeks[0] - 4 + (tw('weeks', 20) + 8) * A.p('minutes', 0.5, 0.8)} y2={S4.weeks[1] - 7} stroke="var(--text-primary)" strokeWidth="3" />
            </g>
          )}
          <Pill x={S4.head[0]} y={S4.head[1]} text="Head office" s={fs} c="var(--text-primary)" o={A.p('update', 0.4)} />
          <Arrow x1={S4.arrow[0][0]} y1={S4.arrow[0][1]} x2={S4.arrow[1][0]} y2={S4.arrow[1][1]} p={A.p('update', 0.8, 0.3, easeInOut)} c="var(--accent-blue)" w={3.5} />
        </g>
      )}

      {/* b5 instant cloud networking */}
      {b5O > 0.001 && (
        <g opacity={b5O}>
          <Bolt x={C5.bolt[0]} y={C5.bolt[1]} s={1.1} o={A.p('instant', 0.4, 0, backOut)} />
          <Pill x={C5.inst[0]} y={C5.inst[1]} text="instant" s={20} c="var(--warning)" fill={tint('var(--warning)', 30)} o={A.p('instant', 0.4, 0.1)} />
          {A.p('create', 0.4) > 0.001 && (
            <g opacity={A.p('create', 0.4)} data-obj="cloud console">
              <rect x={C5.con[0]} y={C5.con[1]} width={C5.con[2]} height={C5.con[3]} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              <line x1={C5.con[0]} y1={C5.con[1] + 34} x2={C5.con[0] + C5.con[2]} y2={C5.con[1] + 34} stroke="var(--text-secondary)" strokeWidth="2" />
              {[0, 1, 2].map(i => <circle key={i} cx={C5.con[0] + 18 + i * 16} cy={C5.con[1] + 17} r="5" fill="var(--text-secondary)" />)}
              <Txt x={C5.con[0] + 74} y={C5.con[1] + 24} s={fs} w={800} anchor="start" fill="var(--text-secondary)">Cloud console</Txt>
              <rect x={C5.btn[0] - 100} y={C5.btn[1] - 24} width="200" height="48" rx="10" fill={tint('var(--accent-blue)', 25 + 40 * pressed)} stroke="var(--accent-blue)" strokeWidth="2.5" transform={`translate(${C5.btn[0]} ${C5.btn[1]}) scale(${1 - 0.05 * pressed}) translate(${-C5.btn[0]} ${-C5.btn[1]})`} />
              <Txt x={C5.btn[0]} y={C5.btn[1] + 7} s={20} w={900}>Create gateway</Txt>
              <path d="M 0 0 L 0 22 L 6 16 L 10 25 L 14 23 L 10 14 L 18 14 Z" fill="var(--text-primary)" stroke="var(--surface)" strokeWidth="1.5" transform={`translate(${mix(C5.con[0] + C5.con[2] - 40, C5.btn[0] + 40, click)} ${mix(C5.con[1] + C5.con[3] - 30, C5.btn[1] + 8, click)})`} />
            </g>
          )}
          <Person x={C5.person[0]} y={C5.person[1]} s={1.1} o={A.p('nobody', 0.3) * (1 - 0.8 * A.p('nobody', 0.5, 0.5))} />
          <XBadge x={C5.person[0] + 6} y={C5.person[1] - 4} s={1.2} tone="neutral" o={A.p('nobody', 0.35, 0.6, backOut)} />
          {A.p('starts', 0.4) > 0.001 && (
            <g opacity={A.p('starts', 0.4)} data-obj="shared rack">
              <Txt x={C5.rackLbl[0]} y={C5.rackLbl[1]} s={fs} w={800}>Provider&apos;s shared servers</Txt>
              <rect x={C5.rack[0]} y={C5.rack[1]} width={C5.rack[2]} height={C5.rack[3]} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
              {C5.rows.map((y, r) => C5.tiles.map((x, c) => {
                // the gateway's slot (and, on phones, the slot under its label) stays free
                if (c === C5.gw && (r === 0 || (P && r === 1))) return null
                return <rect key={`${r}-${c}`} x={x - 40} y={y - 22} width="80" height="44" rx="7" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" />
              }))}
            </g>
          )}
          {A.p('starts', 0.45, 0.5, backOut) > 0.001 && (
            <g opacity={clamp(A.p('starts', 0.45, 0.5, backOut))} data-obj="gateway vnf">
              <rect x={C5.tiles[C5.gw] - 40} y={C5.rows[0] - 22} width="80" height="44" rx="7" fill={tint('var(--accent-purple)', 30)} stroke="var(--accent-purple)" strokeWidth="2.5" />
              <g transform={`translate(${C5.tiles[C5.gw]} ${C5.rows[0]}) scale(0.8)`}><Glyph kind="door" c="var(--text-primary)" /></g>
              <Txt x={C5.tiles[C5.gw]} y={C5.rows[0] + 44} s={fs} w={800}>Gateway</Txt>
              <Burst x={C5.tiles[C5.gw]} y={C5.rows[0]} s={A.since('starts') - 0.5} r={26} reduced={A.reduced} />
            </g>
          )}
          <Pill x={C5.nfv[0]} y={C5.nfv[1]} text="NFV = functions as software" s={20} c="var(--text-primary)" w={C5.full ? 470 : undefined} o={A.p('sdn', 0.4)} />
          <Pill x={C5.sdn[0]} y={C5.sdn[1]} text={A.on('chap18') ? 'SDN = central control (1.8)' : 'SDN = central control'} s={20} c="var(--accent-blue)" w={C5.full ? 470 : undefined} o={A.p('centrally', 0.4)} />
        </g>
      )}

      {/* b5 half time: what today covered so far, then what comes next */}
      {halfO > 0.001 && (
        <g opacity={halfO} transform={`translate(0 ${14 * (1 - halfO)})`} data-obj="half-time card">
          <rect x={H5.card[0]} y={H5.card[1]} width={H5.card[2]} height={H5.card[3]} rx="18" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Txt x={H5.head[0]} y={H5.head[1]} s={H5.hs} w={900}>{typed('First half: done', A.p('half', 0.7, 0.2))}</Txt>
          {HALF.map(([text, i], k) => {
            const lp = A.p('half', 0.6, wordAt(i))
            return lp > 0.001 && (
              <g key={k}>
                <Check x={H5.x} y={H5.ys[k] - 7} s={0.85} o={A.p('half', 0.35, wordAt(i) + 0.3, backOut)} />
                <Txt x={H5.tx} y={H5.ys[k]} s={H5.ls} w={800} anchor="start">{typed(text, lp)}</Txt>
              </g>
            )
          })}
          {A.p('onedesign', 0.4) > 0.001 && (
            <g data-obj="next">
              <line x1={H5.card[0] + 30} y1={H5.next[0][1] - 40} x2={H5.card[0] + H5.card[2] - 30} y2={H5.next[0][1] - 40} stroke="var(--border)" strokeWidth="2" opacity={A.p('onedesign', 0.4)} />
              {(P ? ['Next: one design,', 'built step by step'] : ['Next: one design, built step by step']).map((l, k) => (
                <Txt key={k} x={H5.next[k][0]} y={H5.next[k][1]} s={22} w={900} fill="var(--accent-blue)">{typed(l, A.p('onedesign', 0.8, k * 0.6))}</Txt>
              ))}
              <rect x={H5.vpc[0]} y={H5.vpc[1]} width={H5.vpc[2]} height={H5.vpc[3]} rx="12" fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" strokeDasharray="7 5" pathLength="100" opacity={A.p('onedesign', 0.4, 0.3)} />
              {[0, 1].map(k => (
                <rect key={k} x={H5.vpc[0] + 12 + k * (H5.vpc[2] - 24) / 2} y={H5.vpc[1] + 14} width={(H5.vpc[2] - 36) / 2} height={H5.vpc[3] - 28} rx="7" fill={tint('var(--accent-blue)', 20)} stroke="var(--accent-blue)" strokeWidth="2" opacity={A.p('onedesign', 0.4, 0.8 + k * 0.35, backOut)} />
              ))}
            </g>
          )}
        </g>
      )}
    </g>
  )
}

registerAnims({
  'resp-stack': RespStack,
  'deploy-models': DeployModels,
  'nfv-boxes': NfvBoxes,
})
