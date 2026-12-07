'use client'
import { useEffect, useState } from 'react'

// Video-lesson animation engine (Phase 201). Every frame is a pure function of (beat index, seconds into the beat), so
// seeking, pausing, speed changes and reduced motion all just work. Lessons name their timing with CUES: a beat's
// `cues: { key: 'word' | 'word#2' | seconds }` resolves to the moment that word is spoken (from the recorded word
// timings), and the scene's animation asks `A.p('key', dur)` for a 0→1 progress. '#k' = the start of beat k.
// Motion vocabulary (keep it the same in every chapter): a header slides in from the left and clicks on, a trailer from
// the right; data moves only along links or the PDU lane; a new name crossfades; "look inside" = zoom; failure = red +
// shake + buzz; a question = "?" popping over the suspect. Layer colours always come from `layerColor`.

export const LAYER_NAMES = { 7: 'Application', 6: 'Presentation', 5: 'Session', 4: 'Transport', 3: 'Network', 2: 'Data link', 1: 'Physical' }
export function layerColor(n) {
  if (n >= 5) return 'var(--warning)'
  if (n === 4) return 'var(--success)'
  if (n === 3) return 'var(--accent-purple)'
  if (n === 2) return 'var(--accent-blue)'
  return 'var(--text-secondary)'
}
const tint = (c, pct = 22) => `color-mix(in srgb, ${c} ${pct}%, var(--surface))`

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const mix = (a, b, p) => a + (b - a) * p
export const easeOut = x => 1 - (1 - x) ** 3
export const easeIn = x => x * x * x
export const easeInOut = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
export const backOut = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2 }
const bump = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
const shake = (s, amp = 5, dur = 0.45) => (s < 0 || s > dur ? 0 : amp * (1 - s / dur) * Math.sin(s * 55))

export const normWord = w => String(w).toLowerCase().replace(/[^a-z0-9]/g, '')

export function cueIndex(say, spec) {
  const [w, n] = String(spec).split('#')
  const target = normWord(w)
  let count = 0
  const words = say.split(/\s+/)
  for (let i = 0; i < words.length; i++) if (normWord(words[i]) === target && ++count === (Number(n) || 1)) return i
  return -1
}

// Silent "pin" beats (an exam tip, a page or lab card held on screen after the narration) last long enough to read.
export function pinSeconds(beat) {
  if (beat.hold) return beat.hold
  const words = String(beat.pin?.text || '').split(/\s+/).length
  return Math.max(4, Math.min(9, words / 2.8 + 1.8))
}

// timing(b) → { words: [start seconds per word], dur }
export function resolveCues(scene, timing) {
  const out = {}
  scene.beats.forEach((bt, b) => {
    const cues = bt.cues || {}
    if (!Object.keys(cues).length) return
    const tm = timing(b)
    for (const [key, spec] of Object.entries(cues)) {
      if (typeof spec === 'number') { out[key] = { b, t: spec }; continue }
      if (spec === 'end') { out[key] = { b, t: tm.dur }; continue }
      const i = bt.say ? cueIndex(bt.say, spec) : -1
      out[key] = { b, t: i >= 0 ? (tm.words[i] ?? 0) : 0, missing: i < 0 }
    }
  })
  return out
}

export function cueTime(scene, cues, b, key) {
  if (key[0] === '#') return Number(key.slice(1)) === b ? 0 : null
  const c = cues[key]
  return c && c.b === b ? c.t : null
}

const warned = new Set()
export function makeA({ cues, b, t, reduced }) {
  const since = key => {
    const c = key[0] === '#' ? { b: Number(key.slice(1)), t: 0 } : cues[key]
    if (!c) {
      if (!warned.has(key)) { warned.add(key); console.warn(`[lesson] animation cue "${key}" is not defined in this scene`) }
      return -Infinity
    }
    if (c.b < b) return Infinity
    if (c.b > b) return -Infinity
    return t - c.t
  }
  const p = (key, dur = 0.45, delay = 0, ease = easeOut) => {
    const s = since(key) - delay
    if (s === Infinity) return 1
    if (!(s >= 0)) return 0
    if (reduced) return 1
    return ease(clamp(s / dur))
  }
  return { b, t, since, p, on: (key, d = 0) => since(key) >= d, reduced }
}

// Subtitles show one short phrase at a time (never the whole paragraph).
export function phraseChunks(say, max = 11) {
  const words = String(say || '').split(/\s+/).filter(Boolean)
  const out = []
  let start = 0
  for (let i = 0; i < words.length; i++) {
    const len = i - start + 1
    const w = words[i]
    const hard = /[.?!:;]["”’)]*$/.test(w)
    const soft = /[,—–]["”’)]*$/.test(w) && len >= 5
    const next = words[i + 1]
    if (i === words.length - 1 || hard || soft || len >= max || (len >= max - 2 && next && /^(and|but|so|then|because|which|while|or)$/i.test(next))) {
      out.push({ start, end: i, text: words.slice(start, i + 1).join(' ') })
      start = i + 1
    }
  }
  return out
}

function along(pts, p) {
  const seg = []
  let total = 0
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d }
  let dist = clamp(p) * total
  for (let i = 0; i < seg.length; i++) {
    if (dist <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? clamp(dist / seg[i]) : 1
      return [mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]
    }
    dist -= seg[i]
  }
  return pts[pts.length - 1]
}

function wrapText(str, max) {
  const lines = []
  let cur = ''
  for (const w of String(str).split(/\s+/)) {
    if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w } else cur = cur ? `${cur} ${w}` : w
  }
  if (cur) lines.push(cur)
  return lines
}

function Txt({ x, y, s = 22, w = 700, fill = 'var(--text-primary)', anchor = 'middle', o = 1, mono, children }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined}>{children}</text>
}

// ---------- shared drawings ----------

const DEV_HH = { pc: 28, switch: 20, router: 30, server: 34, cloud: 30 }
function DevShape({ type, stroke = 'var(--text-secondary)', t = 0, reduced }) {
  if (type === 'pc') return (
    <g>
      <rect x="-32" y="-26" width="64" height="42" rx="5" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      <rect x="-26" y="-20" width="52" height="30" rx="2" fill="var(--accent-blue)" fillOpacity="0.2" />
      <line x1="0" y1="16" x2="0" y2="24" stroke={stroke} strokeWidth="3" />
      <line x1="-14" y1="26" x2="14" y2="26" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
  if (type === 'switch') return (
    <g>
      <rect x="-54" y="-20" width="108" height="40" rx="8" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      {[-36, -24, -12, 0, 12, 24, 36].map((dx, i) => <rect key={dx} x={dx - 3} y="6" width="6" height="4" rx="1" fill="var(--success)" opacity={reduced ? 0.8 : 0.35 + 0.6 * Math.abs(Math.sin(t * (2 + (i % 3)) + i))} />)}
      <line x1="-40" y1="-6" x2="40" y2="-6" stroke={stroke} strokeWidth="2" opacity="0.5" />
    </g>
  )
  if (type === 'router') return (
    <g>
      <circle r="28" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      {[[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy], i) => (
        <g key={i} stroke={stroke} strokeWidth="3" strokeLinecap="round" fill="none">
          <line x1={dx * 6} y1={dy * 6} x2={dx * 18} y2={dy * 18} />
          <path d={`M ${dx * 18 + dy * 5} ${dy * 18 - dx * 5} L ${dx * 22} ${dy * 22} L ${dx * 18 - dy * 5} ${dy * 18 + dx * 5}`} />
        </g>
      ))}
    </g>
  )
  if (type === 'server') return (
    <g>
      <rect x="-24" y="-34" width="48" height="68" rx="6" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      {[-22, -6, 10].map((dy, i) => (
        <g key={dy}>
          <rect x="-17" y={dy} width="34" height="10" rx="2" fill="var(--background)" stroke={stroke} strokeWidth="1.2" />
          <circle cx="11" cy={dy + 5} r="2.2" fill="var(--success)" opacity={reduced ? 1 : 0.3 + 0.7 * Math.abs(Math.sin(t * (1.5 + i * 0.7)))} />
        </g>
      ))}
    </g>
  )
  if (type === 'cloud') return <path d="M -40 24 Q -62 22 -56 2 Q -60 -22 -32 -20 Q -22 -40 2 -30 Q 24 -42 36 -18 Q 62 -14 56 8 Q 58 26 36 24 Z" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
  return null
}

function Device({ type, x, y, label, s = 1, glow = 0, glowColor = 'var(--warning)', stroke, fs = 22, o = 1, t, reduced, dx = 0 }) {
  const hh = DEV_HH[type] * s
  return (
    <g opacity={o}>
      {glow > 0 && <circle cx={x} cy={y} r={hh + 24} fill={glowColor} fillOpacity={0.12 * glow} stroke={glowColor} strokeWidth="4" opacity={glow} />}
      <g transform={`translate(${x + dx} ${y}) scale(${s})`}><DevShape type={type} stroke={stroke} t={t} reduced={reduced} /></g>
      {label && <Txt x={x} y={y + hh + fs + 6} s={fs}>{label}</Txt>}
    </g>
  )
}

const PARCEL = {
  letter: { c: 'var(--warning)', w: 44, h: 30 },
  box: { c: 'var(--success)', w: 64, h: 52 },
  crate: { c: 'var(--accent-purple)', w: 88, h: 70 },
  ship: { c: 'var(--accent-blue)', w: 120, h: 84 },
}
function Parcel({ kind, x, y, s = 1, rot = 0, o = 1 }) {
  if (o <= 0.001) return null
  const { c, w, h } = PARCEL[kind]
  const fill = tint(c, 34)
  const x0 = -w / 2, y0 = -h / 2
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={x0} y={y0} width={w} height={h} rx={kind === 'letter' ? 3 : 4} fill={fill} stroke={c} strokeWidth="3" />
      {kind === 'letter' && <path d={`M ${x0} ${y0} L 0 3 L ${-x0} ${y0}`} fill="none" stroke={c} strokeWidth="2.5" />}
      {kind === 'box' && <><line x1={x0} y1={y0 + 14} x2={-x0} y2={y0 + 14} stroke={c} strokeWidth="2" /><rect x="-7" y={y0} width="14" height="14" fill={c} opacity="0.5" /></>}
      {kind === 'crate' && <>{[-22, 0, 22].map(d => <line key={d} x1={d} y1={y0} x2={d} y2={-y0} stroke={c} strokeWidth="2" opacity="0.7" />)}<line x1={x0} y1={y0 + 16} x2={-x0} y2={y0 + 16} stroke={c} strokeWidth="2.5" /><line x1={x0} y1={-y0 - 16} x2={-x0} y2={-y0 - 16} stroke={c} strokeWidth="2.5" /></>}
      {kind === 'ship' && <>{Array.from({ length: 11 }, (_, i) => x0 + 10 + i * 10).map(d => <line key={d} x1={d} y1={y0 + 6} x2={d} y2={-y0 - 6} stroke={c} strokeWidth="1.5" opacity="0.6" />)}<line x1={-x0 - 16} y1={y0 + 10} x2={-x0 - 16} y2={-y0 - 10} stroke={c} strokeWidth="3" /></>}
    </g>
  )
}

function Ticket({ x, y, s = 1, rot = 0, o = 1, P }) {
  if (o <= 0.001) return null
  const w = P ? 250 : 300, h = P ? 100 : 84
  const lines = P ? ['Front desk can’t', 'open patient records'] : ['Front desk can’t open patient records']
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x="4" y="5" width={w} height={h} rx="6" fill="var(--background)" opacity="0.5" />
      <rect width={w} height={h} rx="6" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
      <rect width="9" height={h} rx="3" fill="var(--warning)" />
      <Txt x={24} y={32} s={22} w={900} anchor="start" fill="var(--warning)">Ticket #1042</Txt>
      {lines.map((l, i) => <Txt key={l} x={24} y={60 + i * 24} s={19} w={600} anchor="start">{l}</Txt>)}
    </g>
  )
}

function Qmark({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001 || s <= 0.001) return null
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle r="22" fill={tint('var(--warning)', 40)} stroke="var(--warning)" strokeWidth="3" />
      <Txt x={0} y={10} s={30} w={900}>?</Txt>
    </g>
  )
}

function DanaBubble({ x, y, w, lines, s = 1, o = 1, P }) {
  if (o <= 0.001) return null
  const h = lines.length * 38 + 30
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="18" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="3" />
      <path d={`M ${-w / 2 + 40} ${h / 2 - 2} L ${-w / 2 + 30} ${h / 2 + 30} L ${-w / 2 + 70} ${h / 2 - 2} Z`} fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="3" strokeLinejoin="round" />
      <rect x={-w / 2 + 38} y={h / 2 - 5} width="34" height="6" fill="var(--surface)" />
      {lines.map((l, i) => <Txt key={l} x={0} y={-h / 2 + 46 + i * 38} s={P ? 28 : 32} w={800}>{l}</Txt>)}
      <g transform={`translate(${-w / 2 + 24} ${h / 2 + 62})`}>
        <circle r="26" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="3" />
        <Txt x={0} y={8} s={22} w={900}>D</Txt>
        <Txt x={38} y={8} s={20} w={700} anchor="start" fill="var(--text-secondary)">Dana asks</Txt>
      </g>
    </g>
  )
}

// ---------- the OSI stack (shared by several scenes) ----------

const STACK_LAYOUT = {
  center: { L: { x: 250, w: 460, y0: 46, h: 56, g: 8 }, P: { x: 40, w: 460, y0: 30, h: 66, g: 8 } },
  side: { L: { x: 24, w: 360, y0: 46, h: 56, g: 8 }, P: { x: 20, w: 500, y0: 14, h: 40, g: 6 } },
}
function rowRect(P, mode, n) {
  const l = STACK_LAYOUT[mode][P ? 'P' : 'L']
  return { x: l.x, y: l.y0 + (7 - n) * (l.h + l.g), w: l.w, h: l.h }
}
const mixRect = (a, b, p) => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), w: mix(a.w, b.w, p), h: mix(a.h, b.h, p) })

function StackRow({ r, n, text = 1, on = 0, o = 1, alert = 0, dx = 0 }) {
  const c = layerColor(n)
  const stroke = alert > 0 ? 'var(--error)' : on > 0.5 ? c : 'var(--border)'
  const fs = clamp(r.h * 0.4, 18, 25)
  const badge = Math.min(34, r.h - 10)
  return (
    <g opacity={o} transform={`translate(${dx} 0)`}>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="10" fill={alert > 0 ? tint('var(--error)', 20 + 30 * alert) : tint(c, 8 + 26 * on)} stroke={stroke} strokeWidth={on > 0.5 || alert > 0 ? 3 : 2} />
      <g opacity={text}>
        <rect x={r.x + 10} y={r.y + (r.h - badge) / 2} width={badge} height={badge} rx="8" fill="none" stroke={c} strokeWidth="2.5" />
        <Txt x={r.x + 10 + badge / 2} y={r.y + r.h / 2 + fs * 0.36} s={fs} w={900}>{n}</Txt>
        <Txt x={r.x + badge + 22} y={r.y + r.h / 2 + fs * 0.36} s={fs} w={800} anchor="start">{LAYER_NAMES[n]}</Txt>
      </g>
    </g>
  )
}

// small media / app icons drawn in a 60×44 box centred on 0,0
function MediaIcon({ kind, t = 0, reduced }) {
  if (kind === 'copper') return (
    <g fill="none" strokeWidth="4" strokeLinecap="round">
      <path d="M -28 0 C -18 -14, -8 14, 2 0 S 22 -14, 30 0" stroke="var(--warning)" />
      <path d="M -28 0 C -18 14, -8 -14, 2 0 S 22 14, 30 0" stroke="var(--text-secondary)" />
    </g>
  )
  if (kind === 'fiber') {
    const k = reduced ? 0.5 : (t * 0.9) % 1
    return (
      <g>
        <line x1="-30" y1="0" x2="30" y2="0" stroke="var(--accent-blue)" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
        <circle cx={mix(-28, 28, k)} cy="0" r="6" fill="var(--accent-blue)" />
        <circle cx={mix(-28, 28, k)} cy="0" r="12" fill="var(--accent-blue)" opacity="0.25" />
      </g>
    )
  }
  if (kind === 'radio') return (
    <g fill="none" stroke="var(--accent-purple)" strokeWidth="4" strokeLinecap="round">
      <circle cx="0" cy="12" r="4" fill="var(--accent-purple)" />
      {[12, 22, 32].map((r, i) => <path key={r} d={`M ${-r * 0.8} ${12 - r * 0.6} A ${r} ${r} 0 0 1 ${r * 0.8} ${12 - r * 0.6}`} opacity={reduced ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 - i * 0.7))} />)}
    </g>
  )
  if (kind === 'browser') {
    const k = reduced ? 0.7 : (t * 0.55) % 1
    return (
      <g>
        <rect x="-36" y="-24" width="72" height="48" rx="6" fill="var(--surface)" stroke="var(--warning)" strokeWidth="3" />
        <line x1="-36" y1="-12" x2="36" y2="-12" stroke="var(--warning)" strokeWidth="2" />
        {[-28, -21, -14].map(cx => <circle key={cx} cx={cx} cy="-18" r="2.4" fill="var(--warning)" />)}
        <rect x="-26" y="6" width="52" height="6" rx="3" fill="var(--border)" />
        <rect x="-26" y="6" width={52 * k} height="6" rx="3" fill="var(--success)" />
      </g>
    )
  }
  if (kind === 'coffee') return (
    <g>
      <path d="M -16 -6 L 16 -6 L 13 18 L -13 18 Z" fill={tint('var(--warning)', 40)} stroke="var(--text-secondary)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M 16 0 C 26 0, 26 12, 14 12" fill="none" stroke="var(--text-secondary)" strokeWidth="3" />
      {[-7, 3].map((x, i) => <path key={x} d={`M ${x} -12 c -5 -6, 5 -10, 0 -16`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinecap="round" opacity={reduced ? 0.7 : 0.3 + 0.6 * Math.abs(Math.sin(t * 1.8 + i))} transform={reduced ? undefined : `translate(0 ${-((t * 6 + i * 4) % 6)})`} />)}
    </g>
  )
  if (kind === 'unplugged') return (
    <g>
      <path d="M -34 10 C -20 10, -12 -6, 2 -6" fill="none" stroke="var(--text-secondary)" strokeWidth="5" strokeLinecap="round" />
      <rect x="2" y="-14" width="22" height="16" rx="3" fill="var(--surface)" stroke="var(--error)" strokeWidth="3" />
      <line x1="24" y1="-10" x2="30" y2="-10" stroke="var(--error)" strokeWidth="2" />
      <line x1="24" y1="-3" x2="30" y2="-3" stroke="var(--error)" strokeWidth="2" />
    </g>
  )
  return null
}

// ---------- scene animations ----------

function ClickOpen({ A, P }) {
  const L = P
    ? { PC: [90, 330], SW: [270, 330], R: [450, 330], NET: [450, 190], SRV: [270, 505], ST: [170, 175], TK: [16, 14], SWT: [430, 520], note: [230, 140] }
    : { PC: [120, 290], SW: [420, 290], R: [660, 290], NET: [850, 290], SRV: [420, 450], ST: [255, 140], TK: [24, 18], SWT: [580, 450], note: [335, 92] }
  const t = A.t
  const links = [['PC', 'SW'], ['SW', 'R'], ['R', 'NET'], ['SW', 'SRV']]
  const travel = A.p('go', 2.3, 0, easeInOut)
  const traveling = A.b === 2 && A.on('go') && !A.on('c1')
  const end = [L.SRV[0], L.SRV[1] - 74]
  const path = [L.ST, [L.ST[0], L.PC[1]], L.SW, end]
  const reqP = A.p('req', 0.7, 0, easeInOut)
  let [bx, by] = travel > 0 ? along(path, travel) : [mix(L.PC[0], L.ST[0], reqP), mix(L.PC[1] - 20, L.ST[1], reqP)]
  const bs = travel > 0 ? mix(1, 0.55, clamp(travel * 4)) : mix(0.4, 1, reqP)
  const shk = shake(A.since('ship'), 6)
  bx += shk
  const peel = k => A.p(k, 0.6, 0, easeOut)
  const p1 = peel('c1'), p2 = peel('c2'), p3 = peel('c3'), p4 = A.p('c4', 0.5, 0, easeIn)
  const srvGlow = bump(A.since('c4'), 1.4)
  const cursorP = A.p('#0', 1.1, 0.2, easeInOut)
  const showCursor = A.b === 0 || (A.b === 1 && A.since('#1') < 0.5)
  const clickS = A.since('click')
  const tk = A.p('ticket', 0.55, 0, backOut)
  const shrink = A.p('wrapup', 0.7, 0, easeInOut)
  const qFade = 1 - A.p('wrapup', 0.4)
  const broke = bump(A.since('broke'), 0.6)
  const qm = [
    { k: 'q1', at: [mix(L.SW[0], L.SRV[0], 0.5) + 30, mix(L.SW[1], L.SRV[1], 0.5)] },
    { k: 'q2', at: [L.SW[0] + 70, L.SW[1] - 46] },
    { k: 'q3', at: [L.SRV[0] + 62, L.SRV[1] - 10] },
  ]
  const msP = A.p('ms', 0.9, 0.15)
  const swO = A.p('ms', 0.3) * (1 - A.p('#3', 0.4))
  return (
    <g>
      {links.map(([a, b]) => {
        const used = traveling && ((a === 'PC' && b === 'SW') || (a === 'SW' && b === 'SRV'))
        return (
          <g key={a + b}>
            <line x1={L[a][0]} y1={L[a][1]} x2={L[b][0]} y2={L[b][1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.55" />
            {used && <line x1={L[a][0]} y1={L[a][1]} x2={L[b][0]} y2={L[b][1]} stroke="var(--warning)" strokeWidth="3" strokeDasharray="12 10" strokeDashoffset={-t * 50} />}
          </g>
        )
      })}
      <Device type="pc" x={L.PC[0]} y={L.PC[1]} label="Front desk" glow={bump(clickS, 0.8)} t={t} reduced={A.reduced} />
      <Device type="switch" x={L.SW[0]} y={L.SW[1]} label="Switch" t={t} reduced={A.reduced} />
      <Device type="router" x={L.R[0]} y={L.R[1]} label="Router" />
      <Device type="cloud" x={L.NET[0]} y={L.NET[1]} label="Internet" s={P ? 0.8 : 1} />
      <Device type="server" x={L.SRV[0]} y={L.SRV[1]} label="Records" glow={srvGlow} glowColor="var(--success)" t={t} reduced={A.reduced} />

      {A.on('req') && (
        <g>
          <Parcel kind="letter" x={bx} y={by + p4 * 50} s={bs} o={1 - p4} />
          <Parcel kind="box" x={bx + p3 * 80} y={by - mix(110, 0, A.p('box', 0.4, 0, backOut)) - p3 * 50} s={bs} rot={p3 * 25} o={A.on('box') ? 1 - p3 : 0} />
          <Parcel kind="crate" x={bx - mix(160, 0, A.p('crate', 0.45, 0, backOut)) - p2 * 90} y={by - p2 * 60} s={bs} rot={-p2 * 28} o={A.on('crate') ? 1 - p2 : 0} />
          <Parcel kind="ship" x={bx + p1 * 100} y={by - mix(190, 0, A.p('ship', 0.32, 0, easeIn)) - p1 * 70} s={bs} rot={p1 * 30} o={A.on('ship') ? 1 - p1 : 0} />
        </g>
      )}
      {A.b === 1 && (
        <Txt x={L.note[0]} y={L.note[1]} s={P ? 21 : 22} w={700} fill="var(--warning)" anchor="start" o={A.p('req', 0.3, 0.5) * (1 - A.p('box', 0.3))}>“show me this page”</Txt>
      )}
      {swO > 0 && (
        <g opacity={swO} transform={`translate(${L.SWT[0]} ${L.SWT[1]})`}>
          <circle r="30" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
          <rect x="-5" y="-40" width="10" height="8" rx="2" fill="var(--text-secondary)" />
          <line x1="0" y1="0" x2={22 * Math.sin(msP * Math.PI * 2 * 3)} y2={-22 * Math.cos(msP * Math.PI * 2 * 3)} stroke="var(--error)" strokeWidth="3" strokeLinecap="round" />
          <Txt x={44} y={9} s={24} w={800} anchor="start" mono>{`0.00${Math.round(mix(0, 3, msP))} s`}</Txt>
        </g>
      )}
      {qm.map(q => <Qmark key={q.k} x={q.at[0]} y={q.at[1]} s={A.p(q.k, 0.35, 0, backOut) * (1 + 0.3 * broke)} o={qFade} />)}
      <Ticket P={P} x={mix(-360, L.TK[0], tk) - shrink * 4} y={L.TK[1] - shrink * 4} rot={mix(-16, -3, tk)} s={mix(1, 0.62, shrink)} o={A.on('ticket') ? 1 : 0} />
      {showCursor && (
        <g transform={`translate(${mix(L.PC[0] - 150, L.PC[0] + 6, cursorP)} ${mix(L.PC[1] + 160, L.PC[1] - 6, cursorP)}) scale(${1 - 0.15 * bump(clickS, 0.25)})`}>
          <path d="M 0 0 L 0 30 L 8 22 L 14 36 L 20 33 L 14 20 L 25 20 Z" fill="var(--text-primary)" stroke="var(--background)" strokeWidth="2" strokeLinejoin="round" />
          {clickS > 0 && clickS < 0.7 && <circle r={10 + clickS * 50} fill="none" stroke="var(--warning)" strokeWidth="3" opacity={1 - clickS / 0.7} />}
        </g>
      )}
    </g>
  )
}

function TitleScene({ A, P, scene }) {
  const v = scene.visual
  const W = P ? 540 : 960, H = P ? 675 : 540
  const subLines = wrapText(v.sub || '', P ? 30 : 48)
  return (
    <g>
      {[1, 2, 3, 4, 5, 6, 7].map(n => {
        const r = rowRect(P, 'center', n)
        const k = A.p('#0', 0.6, 0.1 + (n - 1) * 0.09)
        return <rect key={n} x={r.x} y={r.y + 40 * (1 - k)} width={r.w} height={r.h} rx="10" fill={layerColor(n)} opacity={0.13 * k} />
      })}
      <Txt x={W / 2} y={H * 0.36} s={P ? 20 : 22} w={800} fill="var(--purple-text)" o={A.p('#0', 0.5, 0.2)}>{v.kicker}</Txt>
      <g transform={`translate(0 ${18 * (1 - A.p('#0', 0.7, 0.3))})`} opacity={A.p('#0', 0.6, 0.3)}>
        <Txt x={W / 2} y={H * 0.36 + (P ? 70 : 84)} s={P ? 54 : 72} w={900}>{v.title}</Txt>
      </g>
      {subLines.map((l, i) => <Txt key={l} x={W / 2} y={H * 0.36 + (P ? 125 : 140) + i * (P ? 32 : 34)} s={P ? 23 : 25} w={600} fill="var(--text-secondary)" o={A.p('#0', 0.6, 0.8)}>{l}</Txt>)}
    </g>
  )
}

function Ladder({ A, P, scene, ctx }) {
  const items = scene.visual.items
  const L = P
    ? { rx: [80, 180], ys: [560, 450, 340, 230], top: 120, lx: 212, tk: [270, 24] }
    : { rx: [300, 420], ys: [470, 380, 290, 200], top: 100, lx: 460, tk: [610, 30] }
  const mid = (L.rx[0] + L.rx[1]) / 2
  const draw = A.p('#0', 0.7, 0, easeOut)
  const keys = ['r1', 'r2', 'r3', 'r4']
  let dy = L.ys[0] + 60
  let hop = 0
  keys.forEach((k, i) => {
    const p = A.p(k, 0.4, 0, easeInOut)
    if (p > 0) { dy = mix(i === 0 ? L.ys[0] + 60 : L.ys[i - 1], L.ys[i], p); hop = bump(A.since(k), 0.4) }
  })
  const down = A.p('down', 1.1, 0, easeInOut), up = A.p('up', 1.0, 0, easeInOut)
  const ly = A.on('down') ? mix(mix(L.top - 10, L.ys[0] + 40, down), L.top - 10, up) : L.top - 10
  const why = A.p('why', 0.4, 0, backOut)
  return (
    <g>
      {L.rx.map(x => <line key={x} x1={x} y1={L.ys[0] + 70} x2={x} y2={mix(L.ys[0] + 70, L.top + 20, draw)} stroke="var(--text-secondary)" strokeWidth="6" strokeLinecap="round" />)}
      <line x1={L.rx[0]} y1={L.top + 20} x2={L.rx[0]} y2={L.top - 30} stroke="var(--text-secondary)" strokeWidth="6" strokeDasharray="4 10" opacity={draw * 0.6} />
      <line x1={L.rx[1]} y1={L.top + 20} x2={L.rx[1]} y2={L.top - 30} stroke="var(--text-secondary)" strokeWidth="6" strokeDasharray="4 10" opacity={draw * 0.6} />
      <Txt x={L.lx} y={L.top - 4} s={P ? 19 : 20} w={700} fill="var(--text-secondary)" anchor="start" o={draw * 0.8}>Layers 5–7 above</Txt>
      {items.map((it, i) => {
        const reached = A.p(keys[i], 0.35, 0.2)
        const c = layerColor(it.n)
        return (
          <g key={it.n}>
            <line x1={L.rx[0]} y1={L.ys[i]} x2={L.rx[1]} y2={L.ys[i]} stroke={reached > 0 ? c : 'var(--text-secondary)'} strokeWidth="6" strokeLinecap="round" opacity={draw} />
            <g opacity={reached} transform={`translate(${12 * (1 - reached)} 0)`}>
              <Txt x={L.lx} y={L.ys[i] + 2} s={P ? 24 : 28} w={800} anchor="start">{`Layer ${it.n} · ${it.label}`}</Txt>
              {ctx?.pageOf && <Txt x={L.lx} y={L.ys[i] + (P ? 30 : 32)} s={P ? 19 : 20} w={700} anchor="start" fill="var(--purple-text)">{`📖 page ${ctx.pageOf(it.page)}`}</Txt>}
            </g>
          </g>
        )
      })}
      {A.on('r1') && A.b === 0 && <circle cx={mid} cy={dy - 18 - 30 * hop} r="14" fill="var(--accent-purple)" stroke="var(--background)" strokeWidth="3" />}
      {A.b === 0 && why > 0 && (
        <g transform={`translate(${P ? mid + 110 : mid - 210} ${L.top - 26}) scale(${why})`} opacity={1 - A.p('r1', 0.3)}>
          <rect x="-80" y="-26" width="160" height="48" rx="24" fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="3" />
          <Txt x={0} y={7} s={22} w={800}>Why layers?</Txt>
        </g>
      )}
      {A.b === 1 && <Parcel kind="letter" x={mid} y={ly} s={1.2} />}
      <Ticket P={P} x={L.tk[0]} y={L.tk[1] - 20 * (1 - A.p('ticket', 0.4))} rot={-3} s={P ? 0.95 : 0.9} o={A.p('ticket', 0.4)} />
    </g>
  )
}

function Island({ x, y, rx, ry, name, glyph, o = 1, sh = 0, stamp = 0, P }) {
  if (o <= 0.001) return null
  const minis = [[-0.45, -0.15], [0, 0.3], [0.45, -0.15]]
  return (
    <g opacity={o} transform={`translate(${sh} 0)`}>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={tint('var(--text-secondary)', 14)} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="10 6" />
      {minis.map(([a, b], i) => (
        <g key={i}>
          {i > 0 && <line x1={x + minis[i - 1][0] * rx} y1={y + minis[i - 1][1] * ry} x2={x + a * rx} y2={y + b * ry} stroke="var(--text-secondary)" strokeWidth="2.5" />}
          <rect x={x + a * rx - 16} y={y + b * ry - 12} width="32" height="22" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Glyph kind={glyph} x={x + a * rx} y={y + b * ry + 18} s={0.5} />
        </g>
      ))}
      <Txt x={x} y={y - ry - 12} s={P ? 26 : 28} w={900}>{name}</Txt>
      {stamp > 0 && (
        <g opacity={stamp} transform={`translate(${x + (P ? 52 : 62)} ${y - ry - 34}) scale(${mix(1.6, 1, stamp)})`}>
          {[7, 6, 5, 4, 3, 2, 1].map((n, i) => <rect key={n} x="-11" y={i * 4.4 - 4} width="22" height="3.4" rx="1" fill={layerColor(n)} />)}
        </g>
      )}
    </g>
  )
}

function Glyph({ kind, x, y, s = 1, color = 'var(--text-primary)' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === 'square' && <rect x="-11" y="-11" width="22" height="22" rx="2" fill={color} />}
      {kind === 'circle' && <circle r="12" fill={color} />}
      {kind === 'tri' && <path d="M 0 -13 L 13 11 L -13 11 Z" fill={color} />}
    </g>
  )
}

function VendorIslands({ A, P }) {
  const L = P
    ? { IBM: [130, 150], DEC: [410, 150], XRX: [270, 520], rx: 100, ry: 58, tags: [240, 305, 370], tagX: 270, tagW: 260, bp: [270, 295], bw: 130, bh: 170, tl: { y: 628, x0: 50, k: 22 }, chip: [440, 265] }
    : { IBM: [180, 175], DEC: [780, 175], XRX: [480, 405], rx: 120, ry: 70, tags: [110, 182, 254], tagX: 480, tagW: 270, bp: [480, 185], bw: 150, bh: 190, tl: { y: 505, x0: 120, k: 36 }, chip: [665, 190] }
  const yr = y => L.tl.x0 + (y - 1970) * L.tl.k
  const fadeAll = 1 - A.p('map', 0.6)
  const conn = A.p('connect', 0.8, 0, easeInOut) * (1 - A.p('didnt', 0.35, 0.25, easeOut))
  const spark = A.since('didnt')
  const plugA = [L.IBM[0] + L.rx * 0.9, L.IBM[1]], plugB = [L.DEC[0] - L.rx * 0.9, L.DEC[1]]
  const tl = A.p('seventies', 0.6)
  const tags = [
    { k: 'cables', word: 'cables', a: <Glyph kind="square" x={-40} y={0} />, b: <Glyph kind="circle" x={40} y={0} /> },
    { k: 'addresses', word: 'addresses', a: <Txt x={-52} y={7} s={P ? 18 : 19} w={700} mono>A7-0042</Txt>, b: <Txt x={56} y={7} s={P ? 18 : 19} w={700} mono>1.1023</Txt> },
    { k: 'rules', word: 'rules', a: <g><rect x="-58" y="-14" width="30" height="28" rx="3" fill={tint('var(--error)', 50)} stroke="var(--error)" strokeWidth="2" /><rect x="-24" y="-14" width="30" height="28" rx="3" fill={tint('var(--error)', 30)} stroke="var(--error)" strokeWidth="2" /></g>, b: <g><rect x="22" y="-14" width="30" height="28" rx="3" fill={tint('var(--success)', 50)} stroke="var(--success)" strokeWidth="2" /><circle cx="68" cy="0" r="13" fill={tint('var(--success)', 30)} stroke="var(--success)" strokeWidth="2" /></g> },
  ]
  const tagFade = 1 - A.p('#3', 0.4)
  const bpU = A.p('model', 0.8, 0, easeOut)
  const morph = A.p('map', 1.2, 0.2, easeInOut)
  const stamp = A.p('osi', 0.5, 0, backOut)
  const chipIn = A.p('proto', 0.4, 0, backOut), chipLost = A.p('lost', 0.7, 0, easeIn)
  const flag = A.p('tcp', 0.45, 0, easeIn)
  const won = bump(A.since('won'), 1.1)
  return (
    <g>
      <g opacity={fadeAll}>
        <g opacity={tl}>
          <line x1={yr(1970)} y1={L.tl.y} x2={yr(1990)} y2={L.tl.y} stroke="var(--text-secondary)" strokeWidth="3" />
          <rect x={yr(1970)} y={L.tl.y - 7} width={yr(1980) - yr(1970)} height="14" rx="7" fill={tint('var(--warning)', 45)} opacity={tl} />
          <Txt x={(yr(1970) + yr(1980)) / 2} y={L.tl.y + 34} s={20} w={700} fill="var(--text-secondary)">the 1970s</Txt>
          {[1970, 1980, 1990].map(y => <line key={y} x1={yr(y)} y1={L.tl.y - 10} x2={yr(y)} y2={L.tl.y + 10} stroke="var(--text-secondary)" strokeWidth="3" />)}
          <g opacity={A.p('pub', 0.4)}>
            <circle cx={yr(1984)} cy={L.tl.y} r="9" fill="var(--accent-purple)" />
            <Txt x={yr(1984) + 6} y={L.tl.y + 34} s={20} w={800} anchor="start">1984 · OSI</Txt>
          </g>
          {flag > 0 && (
            <g transform={`translate(${yr(1983)} ${L.tl.y - mix(120, 0, flag)})`}>
              <line x1="0" y1="0" x2="0" y2="-58" stroke="var(--text-primary)" strokeWidth="3" />
              <path d="M 0 -58 L 86 -48 L 0 -36 Z" fill="var(--success)" />
              <Txt x={-8} y={-66} s={20} w={900} anchor="end">TCP/IP</Txt>
              <Txt x={-8} y={-42} s={18} w={700} anchor="end" fill="var(--text-secondary)" o={A.p('y83', 0.4)}>1983</Txt>
            </g>
          )}
        </g>
        <Island P={P} x={L.IBM[0]} y={L.IBM[1]} rx={L.rx} ry={L.ry} name="IBM" glyph="square" o={A.p('ibm', 0.5)} stamp={stamp} />
        <Island P={P} x={L.DEC[0]} y={L.DEC[1]} rx={L.rx} ry={L.ry} name="DEC" glyph="circle" o={A.p('dec', 0.5)} sh={shake(spark, 7)} stamp={stamp} />
        <Island P={P} x={L.XRX[0]} y={L.XRX[1]} rx={L.rx} ry={L.ry} name="Xerox" glyph="tri" o={A.p('xerox', 0.5)} stamp={stamp} />
        {conn > 0.01 && (
          <g>
            <line x1={plugA[0]} y1={plugA[1]} x2={mix(plugA[0], plugB[0] - 14, conn)} y2={plugA[1]} stroke="var(--text-primary)" strokeWidth="5" strokeLinecap="round" />
            <Glyph kind="square" x={mix(plugA[0], plugB[0] - 14, conn)} y={plugA[1]} s={0.9} />
          </g>
        )}
        {A.on('connect') && A.b === 1 && <circle cx={plugB[0]} cy={plugB[1]} r="12" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="3" />}
        {spark > 0 && spark < 0.6 && A.b === 1 && (
          <g transform={`translate(${plugB[0] - 8} ${plugB[1]})`} opacity={1 - spark / 0.6}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <line key={a} x1={Math.cos((a * Math.PI) / 180) * 10} y1={Math.sin((a * Math.PI) / 180) * 10} x2={Math.cos((a * Math.PI) / 180) * (18 + spark * 40)} y2={Math.sin((a * Math.PI) / 180) * (18 + spark * 40)} stroke="var(--error)" strokeWidth="4" strokeLinecap="round" />)}
          </g>
        )}
        {A.b >= 2 && tags.map((tg, i) => {
          const p = A.p(tg.k, 0.4, 0, backOut)
          if (p <= 0 || tagFade <= 0) return null
          return (
            <g key={tg.k} opacity={Math.min(1, p) * tagFade} transform={`translate(${L.tagX} ${L.tags[i]}) scale(1 ${Math.min(1, p)})`}>
              <rect x={-L.tagW / 2} y="-26" width={L.tagW} height="52" rx="12" fill="var(--surface)" stroke="var(--error)" strokeWidth="2" />
              {tg.a}{tg.b}
              <Txt x={0} y={9} s={26} w={900} fill="var(--error-text)">≠</Txt>
            </g>
          )
        })}
        {chipIn > 0 && (
          <g opacity={Math.min(1, chipIn) * (1 - chipLost)} transform={`translate(${L.chip[0]} ${L.chip[1] + chipLost * 80}) rotate(${chipLost * 14})`}>
            <rect x="-90" y="-24" width="180" height="48" rx="10" fill={tint(chipLost > 0 ? 'var(--text-secondary)' : 'var(--accent-purple)', 30)} stroke={chipLost > 0 ? 'var(--text-secondary)' : 'var(--accent-purple)'} strokeWidth="2.5" />
            <Txt x={0} y={7} s={P ? 19 : 20} w={800}>OSI protocols</Txt>
          </g>
        )}
      </g>
      {bpU > 0 && [7, 6, 5, 4, 3, 2, 1].map((n, i) => {
        const bh = L.bh * bpU
        const src = { x: L.bp[0] - L.bw / 2 + 12, y: L.bp[1] - L.bh / 2 + 16 + i * ((bh - 30) / 7), w: L.bw - 24, h: Math.max(2, (bh - 30) / 7 - 5) }
        const r = mixRect(src, rowRect(P, 'center', n), morph)
        return <rect key={n} x={r.x} y={r.y} width={r.w} height={r.h} rx={mix(3, 10, morph)} fill={tint(layerColor(n), mix(60, 10, morph))} stroke={layerColor(n)} strokeWidth={mix(1.5, 2, morph)} />
      })}
      {bpU > 0 && (
        <g opacity={1 - morph}>
          <rect x={L.bp[0] - L.bw / 2} y={L.bp[1] - L.bh / 2} width={L.bw} height={L.bh * bpU} rx="8" fill="none" stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="8 5" />
          <Txt x={L.bp[0]} y={L.bp[1] + L.bh / 2 + 30} s={P ? 22 : 24} w={900} o={stamp}>OSI model</Txt>
        </g>
      )}
      {won > 0 && <rect x={rowRect(P, 'center', 7).x - 12} y={rowRect(P, 'center', 7).y - 12} width={rowRect(P, 'center', 7).w + 24} height={rowRect(P, 'center', 1).y + rowRect(P, 'center', 1).h - rowRect(P, 'center', 7).y + 24} rx="18" fill="none" stroke="var(--success)" strokeWidth="5" opacity={won} />}
    </g>
  )
}

function OsiStack({ A, P }) {
  const t = A.t
  const act = {}
  if (A.b === 1) act[1] = A.p('l1', 0.4)
  if (A.b === 2) { act[7] = A.p('l7', 0.4); act[1] = 1 - 0.6 * A.p('l7', 0.4) }
  if (A.b === 3) { act[7] = 0.4; act[1] = 0.4 }
  if (A.b === 4) { act[7] = 1; act[1] = 1 }
  if (A.b >= 5) [1, 2, 3, 4, 7].forEach((n, i) => { act[n] = A.p('main', 0.4, i * 0.18) })
  const quiet = A.b >= 5 ? A.p('quiet', 0.5) : 0
  const stackO = A.b === 3 ? 1 - 0.72 * A.p('ask', 0.5) : A.b === 4 ? mix(0.28, 1, A.p('#4', 0.5)) : 1
  const alert = A.b >= 6 ? A.p('one', 0.3) * (A.b === 6 ? 1 : 0) : 0
  const sh = A.b === 6 ? shake(A.since('one'), 6) : 0
  const slot = n => { const r = rowRect(P, 'center', n); return [r.x + r.w - (P ? 56 : 60), r.y + r.h / 2] }
  const trioO = A.b >= 1 && A.b <= 3 ? 1 : A.b === 4 ? 1 - A.p('#4', 0.3) : 0
  const trio = [['copper', 'cu'], ['fiber', 'li'], ['radio', 'ra']]
  const cyc = [['radio', 'wifi'], ['copper', 'cu2'], ['fiber', 'fi']]
  const bubble = A.b === 3 ? A.p('q', 0.45, 0, backOut) : A.b === 4 ? 1 - A.p('#4', 0.3) : 0
  const s1 = slot(1), s7 = slot(7)
  return (
    <g>
      <g opacity={stackO}>
        {[7, 6, 5, 4, 3, 2, 1].map(n => {
          const r = rowRect(P, 'center', n)
          const on = act[n] || 0
          const dim = A.b >= 1 && on < 0.5 ? (n === 5 || n === 6 ? mix(0.55, 0.25, quiet) : 0.55) : 1
          return <StackRow key={n} r={r} n={n} text={A.p('build', 0.35, (n - 1) * 0.16, backOut)} on={on} o={dim} alert={n === 1 ? alert : 0} dx={n === 1 ? sh : 0} />
        })}
        {trioO > 0 && trio.map(([k, cue], i) => {
          const p = A.p(cue, 0.35, 0, backOut)
          return p > 0 && <g key={k} opacity={trioO} transform={`translate(${s1[0] - (2 - i) * (P ? 66 : 74)} ${s1[1]}) scale(${p * (P ? 0.78 : 0.8)})`}><MediaIcon kind={k} t={t} reduced={A.reduced} /></g>
        })}
        {A.b >= 4 && cyc.map(([k, cue], i) => {
          const enter = A.p(cue, 0.35, 0, easeOut)
          const exit = i < 2 ? A.p(cyc[i + 1][1], 0.3, 0, easeIn) : (A.b === 6 ? A.p('cable', 0.3) : 0)
          if (enter <= 0 || exit >= 1) return null
          return <g key={k} opacity={enter * (1 - exit)} transform={`translate(${s1[0] + 50 * (1 - enter) - 60 * exit} ${s1[1]}) scale(${P ? 0.85 : 0.9})`}><MediaIcon kind={k} t={t} reduced={A.reduced} /></g>
        })}
        {A.b === 6 && A.on('cable') && <g transform={`translate(${s1[0]} ${s1[1]}) rotate(${A.reduced ? 0 : 7 * Math.sin(t * 9)})`} opacity={A.p('cable', 0.3)}><MediaIcon kind="unplugged" /></g>}
        {A.b >= 2 && A.on('web') && <g transform={`translate(${s7[0]} ${s7[1]}) scale(${A.p('web', 0.35, 0, backOut) * (P ? 0.8 : 0.85)})`}><MediaIcon kind="browser" t={A.b === 4 ? t : 0} reduced={A.reduced || A.b !== 4} /></g>}
        {A.b >= 4 && A.on('calm') && <g transform={`translate(${s7[0] - (P ? 64 : 72)} ${s7[1] + 2}) scale(${A.p('calm', 0.4, 0, backOut) * 0.85})`}><MediaIcon kind="coffee" t={t} reduced={A.reduced} /></g>}
      </g>
      <DanaBubble P={P} x={P ? 270 : 480} y={P ? 300 : 230} w={P ? 440 : 560} lines={P ? ['Why seven layers', 'at all?'] : ['Why seven layers at all?']} s={bubble} o={Math.min(1, bubble)} />
    </g>
  )
}

const SEG = {
  L: { eth: { t: 'Ethernet', w: 104 }, ip: { t: 'IP', more: ' .11→.10', w: 124 }, tcp: { t: 'TCP', more: ' :80', w: 94 }, data: { t: 'GET /records', w: 144 }, fcs: { t: 'FCS', w: 56 } },
  P: { eth: { t: 'Eth', w: 60 }, ip: { t: 'IP', w: 56 }, tcp: { t: 'TCP', w: 62 }, data: { t: 'GET /records', w: 156 }, fcs: { t: 'FCS', w: 60 } },
}
const SEG_LAYER = { eth: 2, ip: 3, tcp: 4, data: 7, fcs: 2 }
const SEG_KEY = { data: 'req', tcp: 'hdr4', ip: 'hdr3', eth: 'hdr2', fcs: 'fcs' }

function EncapLane({ A, P }) {
  const mode = A.p('#0', 0.8, 0, easeInOut)
  const row = n => mixRect(rowRect(P, 'center', n), rowRect(P, 'side', n), mode)
  const cur = A.b === 0 ? (A.on('l7') ? 7 : 0) : A.b === 1 ? (A.on('l4') ? 4 : A.on('pass') ? 5 : 7) : A.b === 2 ? 4 : A.b === 3 ? 3 : A.b === 4 ? 2 : 1
  const rowY = n => { const r = row(n); return r.y + r.h / 2 }
  let pduY = rowY(7)
  ;[['pass', 5, 0.9], ['l4', 4, 0.5], ['l3', 3, 0.5], ['l2', 2, 0.5], ['l1', 1, 0.5]].forEach(([k, n, d]) => { pduY = mix(pduY, rowY(n), A.p(k, d, 0, easeInOut)) })
  if (P) pduY = 470
  const S = SEG[P ? 'P' : 'L']
  const order = ['eth', 'ip', 'tcp', 'data', 'fcs']
  const grow = Object.fromEntries(order.map(k => [k, A.p(SEG_KEY[k], 0.5, 0, easeInOut)]))
  const gap = 4
  const total = order.reduce((s, k) => s + (S[k].w + gap) * grow[k], 0) - gap
  const right = P ? 270 + total / 2 : 944
  let cursor = right - total
  const pos = {}
  order.forEach(k => { pos[k] = cursor; cursor += (S[k].w + gap) * grow[k] })
  const segH = P ? 60 : 56
  const bits = A.p('bits', 0.6)
  const names = [['req', 'Data'], ['nseg', 'Segment'], ['npkt', 'Packet'], ['nfrm', 'Frame'], ['nbits', 'Bits']]
  const nameX = P ? 270 : 680
  const nameY = P ? 418 : pduY - segH / 2 - 22
  const detail = [
    { k: 'p80', text: 'TCP: to port 80 (web)', c: 4 },
    { k: 'a10', text: 'IP: from .11 to .10', c: 3 },
    { k: 'hdr2', text: 'Ethernet: MAC addresses + FCS', c: 2 },
  ]
  return (
    <g>
      {[7, 6, 5, 4, 3, 2, 1].map(n => {
        const on = n === cur ? 1 : 0
        const passed = cur && n > cur
        return <StackRow key={n} r={row(n)} n={n} on={on} o={!cur ? 1 : on ? 1 : passed && (n === 5 || n === 6) ? 0.35 : 0.6} />
      })}
      {names.map(([k, label], i) => {
        const o = A.p(k, 0.35) * (i < names.length - 1 ? 1 - A.p(names[i + 1][0], 0.3) : 1)
        return o > 0 && <Txt key={k} x={nameX} y={nameY + 8 * (1 - A.p(k, 0.35))} s={P ? 30 : 32} w={900} o={o}>{label}</Txt>
      })}
      <g transform={`translate(0 ${pduY}) scale(1 ${1 - 0.72 * bits}) translate(0 ${-pduY})`} opacity={1 - 0.55 * bits}>
        {order.map(k => {
          const g = A.p(SEG_KEY[k], 0.55, 0, easeInOut)
          if (g <= 0) return null
          const c = SEG_LAYER[k] === 7 ? 'var(--warning)' : layerColor(SEG_LAYER[k])
          let x = pos[k], y = pduY
          if (k !== 'data' && k !== 'fcs') {
            const from = row(SEG_LAYER[k])
            if (P) { x = mix(from.x + from.w * 0.6, pos[k], g); y = mix(from.y + from.h / 2, pduY, g) } else x = mix(from.x + from.w + 10, pos[k], g)
          }
          if (k === 'fcs') x = mix(P ? 540 : 960, pos[k], g)
          const s = S[k]
          const more = s.more && !P ? s.more.slice(0, Math.round(s.more.length * (k === 'tcp' ? A.p('p80', 0.4) : A.p('a11', 0.3) * 0.45 + A.p('a10', 0.3) * 0.55))) : ''
          return (
            <g key={k} opacity={k === 'data' ? g : 1}>
              <rect x={x} y={y - segH / 2} width={s.w} height={segH} rx="8" fill={tint(c, 34)} stroke={c} strokeWidth="3" />
              <Txt x={x + s.w / 2} y={y + 7} s={P ? 19 : 18} w={800} mono={k === 'data'}>{s.t + more}</Txt>
            </g>
          )
        })}
      </g>
      {bits > 0 && (() => {
        const wy = P ? 520 : pduY + segH / 2 + 28
        const x0 = P ? 0 : 400, x1 = P ? 540 : 960
        const str = '1011001011100100110101100010'
        const sp = A.since('bits')
        return (
          <g opacity={bits}>
            <line x1={x0} y1={wy} x2={x1} y2={wy} stroke="var(--text-secondary)" strokeWidth="3" />
            {str.split('').map((ch, i) => {
              const x = x0 + ((i * 22 + (A.reduced ? 0 : sp * 170)) % (x1 - x0))
              return <Txt key={i} x={x} y={wy - 8} s={P ? 20 : 20} w={800} mono fill={ch === '1' ? 'var(--accent-blue)' : 'var(--text-secondary)'}>{ch}</Txt>
            })}
          </g>
        )
      })()}
      {P && detail.map((d, i) => <Txt key={d.k} x={270} y={570 + i * 30} s={20} w={700} fill={layerColor(d.c)} o={A.p(d.k, 0.4)}>{d.text}</Txt>)}
      {A.b === 2 && <Txt x={P ? 270 : 680} y={P ? 660 : pduY + 92} s={P ? 30 : 36} w={900} fill="var(--purple-text)" o={A.p('enc', 0.5)}>Encapsulation</Txt>}
      {A.b >= 5 && (() => {
        const [nx, ny] = P ? [455, 395] : [680, 190]
        const sc = P ? 0.6 : 1.05
        return (
          <g>
            <Parcel kind="letter" x={nx} y={ny} s={sc} o={A.p('e1', 0.3)} />
            <Parcel kind="box" x={nx} y={ny - 40 * (1 - A.p('e1', 0.35, 0.1, backOut))} s={sc} o={A.on('e1', 0.1) ? 0.95 : 0} />
            <Parcel kind="crate" x={nx - 60 * (1 - A.p('e2', 0.35, 0, backOut))} y={ny} s={sc} o={A.on('e2') ? 0.95 : 0} />
            <Parcel kind="ship" x={nx} y={ny - 60 * (1 - A.p('e3', 0.3, 0, easeIn))} s={sc} o={A.on('e3') ? 0.95 : 0} />
          </g>
        )
      })()}
    </g>
  )
}

const HEX = ['00', '0c', '85', '9e', '22', '0a', '00', '0c', '85', '4a', '11', '0b', '08', '00']
function typed(text, p) { return text.slice(0, Math.round(text.length * p)) }

function FrameXray({ A, P }) {
  const t = A.t
  const L = P
    ? { net: { PC: [70, 64], SW: [270, 64], SRV: [470, 64], y: 64 }, bar: { x: 20, y: 150, h: 60 }, widths: { eth: 100, ip: 86, tcp: 86, data: 160, fcs: 56 }, hex: { x: 32, y: 250, w: 34 }, panel: { x: 16, y: 300, w: 508, h: 360 } }
    : { net: { PC: [110, 68], SW: [420, 68], SRV: [730, 68], y: 68 }, bar: { x: 70, y: 150, h: 64 }, widths: { eth: 170, ip: 150, tcp: 150, data: 290, fcs: 60 }, hex: { x: 70, y: 244, w: 44 }, panel: { x: 70, y: 300, w: 820, h: 220 } }
  const n = L.net
  const freezeS = A.since('freeze')
  const loopK = s => ((s * 0.55) % 1)
  const frozenAt = A.on('freeze') ? (Number.isFinite(freezeS) ? loopK(t - freezeS) : 0.55) : loopK(t)
  const fx = mix(n.PC[0] + 40, n.SW[0] - 62, frozenAt), fy = n.y
  const zoom = A.p('inside', 0.8, 0, easeInOut)
  const order = ['eth', 'ip', 'tcp', 'data', 'fcs']
  const labels = P ? { eth: ['Eth', '14'], ip: ['IP', '20'], tcp: ['TCP', '20'], data: ['HTTP', ''], fcs: ['FCS', '4'] } : { eth: ['Ethernet', '14 bytes'], ip: ['IP', '20 bytes'], tcp: ['TCP', '20 bytes'], data: ['HTTP request', ''], fcs: ['FCS', '4 bytes'] }
  const segLayer = { eth: 2, ip: 3, tcp: 4, data: 7, fcs: 2 }
  const hiLayer = A.b >= 5 ? 4 : A.b === 4 ? 3 : A.b >= 1 ? 2 : 0
  let bx = L.bar.x
  const bars = order.map(k => { const r = { k, x: bx, w: L.widths[k] }; bx += L.widths[k] + 2; return r })
  const barW = bx - 2 - L.bar.x
  const fr = { x: mix(fx - 22, L.bar.x, zoom), y: mix(fy - 13, L.bar.y, zoom), w: mix(44, barW, zoom), h: mix(26, L.bar.h, zoom) }
  const hexIn = A.p('hex', 0.5)
  const lit = i => (i < 6 ? A.p('six', 0.3) : i < 12 ? A.p('src', 0.3) : A.p('typ', 0.3))
  const ethOpen = A.b < 4 || !A.on('pkt')
  const ipOpen = A.b === 4 && A.on('pkt') || (A.b === 5 && !A.on('seg'))
  const tcpOpen = A.b >= 5 && A.on('seg')
  const groups = [
    { key: 'eth', layer: 2, title: 'Ethernet II · layer 2', open: ethOpen, rows: [
      { f: 'Destination MAC', v: '00:0c:85:9e:22:0a', k: 'dst', note: '← the records server', nk: 'note' },
      { f: 'Source MAC', v: '00:0c:85:4a:11:0b', k: 'src', note: '← the front desk PC', nk: 'src' },
      { f: 'Type', v: 'IPv4', k: 'v4' },
    ] },
    { key: 'ip', layer: 3, title: 'Internet Protocol · layer 3', show: A.b >= 4 && A.on('pkt'), open: ipOpen, rows: [
      { f: 'Source IP', v: '192.168.10.11', k: 'a11' },
      { f: 'Destination IP', v: '192.168.10.10', k: 'a10' },
    ] },
    { key: 'tcp', layer: 4, title: 'TCP · layer 4', show: A.b >= 5 && A.on('seg'), open: tcpOpen, rows: [
      { f: 'Destination port', v: '80 (web)', k: 'p80' },
    ] },
  ]
  const pane = L.panel
  let y = pane.y + 34
  const rowsOut = []
  const lineH = P ? 56 : 34
  groups.forEach(g => {
    if (g.show === false) return
    rowsOut.push(<Txt key={g.key} x={pane.x + 18} y={y} s={P ? 20 : 20} w={800} anchor="start" fill={layerColor(g.layer)}>{`${g.open ? '▾' : '▸'} ${g.title}`}</Txt>)
    y += P ? 34 : 32
    if (!g.open) return
    g.rows.forEach(r => {
      const p = A.p(r.k, 0.6, 0, x => x)
      if (p <= 0) { y += lineH; return }
      const note = r.note && A.p(r.nk, 0.4)
      if (P) {
        rowsOut.push(<Txt key={r.f} x={pane.x + 34} y={y} s={18} w={600} anchor="start" fill="var(--text-secondary)">{r.f}</Txt>)
        rowsOut.push(<Txt key={r.f + 'v'} x={pane.x + 34} y={y + 24} s={20} w={800} anchor="start" mono>{typed(r.v, p)}</Txt>)
        if (note) rowsOut.push(<Txt key={r.f + 'n'} x={pane.x + 250} y={y + 24} s={18} w={700} anchor="start" fill="var(--purple-text)" o={note}>{r.note}</Txt>)
      } else {
        rowsOut.push(<Txt key={r.f} x={pane.x + 40} y={y} s={19} w={600} anchor="start" fill="var(--text-secondary)">{r.f}</Txt>)
        rowsOut.push(<Txt key={r.f + 'v'} x={pane.x + 240} y={y} s={20} w={800} anchor="start" mono>{typed(r.v, p)}</Txt>)
        if (note) rowsOut.push(<Txt key={r.f + 'n'} x={pane.x + 480} y={y} s={19} w={700} anchor="start" fill="var(--purple-text)" o={note}>{r.note}</Txt>)
      }
      y += lineH
    })
  })
  const dim = A.p('freeze', 0.4)
  return (
    <g>
      <g opacity={1 - 0.45 * dim}>
        <line x1={n.PC[0]} y1={n.y} x2={n.SW[0]} y2={n.y} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
        <line x1={n.SW[0]} y1={n.y} x2={n.SRV[0]} y2={n.y} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
        <Device type="pc" x={n.PC[0]} y={n.y} label="Front desk" s={0.8} fs={P ? 18 : 19} glow={bump(A.since('src'), 1.2)} t={A.on('freeze') ? 0 : t} reduced />
        <Device type="switch" x={n.SW[0]} y={n.y} label="Switch" s={0.8} fs={P ? 18 : 19} t={0} reduced />
        <Device type="server" x={n.SRV[0]} y={n.y} label="Records" s={0.75} fs={P ? 18 : 19} glow={bump(A.since('note'), 1.2)} glowColor="var(--success)" t={0} reduced />
      </g>
      {A.on('freeze') && freezeS < 0.5 && <rect x="0" y="0" width={P ? 540 : 960} height={P ? 130 : 130} fill="var(--text-primary)" opacity={0.12 * (1 - freezeS / 0.5)} />}
      <rect x={fr.x} y={fr.y} width={fr.w} height={fr.h} rx={mix(5, 10, zoom)} fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="3" opacity={zoom > 0.98 ? 0 : 1} />
      {zoom > 0.6 && bars.map(b => {
        const hi = segLayer[b.k] === hiLayer && b.k !== 'fcs' || (b.k === 'fcs' && hiLayer === 2)
        const c = segLayer[b.k] === 7 ? 'var(--warning)' : layerColor(segLayer[b.k])
        const [l1, l2] = labels[b.k]
        return (
          <g key={b.k} opacity={clamp((zoom - 0.6) / 0.4)}>
            <rect x={b.x} y={L.bar.y} width={b.w} height={L.bar.h} rx="6" fill={tint(c, hi ? 55 : 22)} stroke={hi ? c : 'var(--border)'} strokeWidth={hi ? 3 : 1.5} />
            <Txt x={b.x + b.w / 2} y={L.bar.y + (l2 ? L.bar.h / 2 - 2 : L.bar.h / 2 + 7)} s={P ? 19 : 20} w={800}>{l1}</Txt>
            {l2 && <Txt x={b.x + b.w / 2} y={L.bar.y + L.bar.h / 2 + 22} s={P ? 18 : 17} w={600} fill="var(--text-secondary)">{l2}</Txt>}
          </g>
        )
      })}
      {P && zoom > 0.9 && <Txt x={270} y={L.bar.y + L.bar.h + 26} s={18} w={600} fill="var(--text-secondary)">numbers = size in bytes</Txt>}
      {hexIn > 0 && A.b <= 3 && HEX.map((h, i) => {
        const on = lit(i)
        return (
          <g key={i} opacity={hexIn}>
            <rect x={L.hex.x + i * L.hex.w} y={L.hex.y} width={L.hex.w - 3} height="34" rx="4" fill={on ? tint('var(--accent-blue)', 20 + 40 * on) : 'var(--surface)'} stroke={on > 0.5 ? 'var(--accent-blue)' : 'var(--border)'} strokeWidth="2" />
            <Txt x={L.hex.x + i * L.hex.w + (L.hex.w - 3) / 2} y={L.hex.y + 24} s={18} w={700} mono>{h}</Txt>
          </g>
        )
      })}
      {A.b >= 1 && (
        <g opacity={A.p('hex', 0.4)}>
          <rect x={pane.x} y={pane.y} width={pane.w} height={pane.h} rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          {rowsOut}
        </g>
      )}
    </g>
  )
}

function MacHop({ A, P }) {
  const L = P
    ? { zA: [20, 20, 500, 205], zB: [20, 300, 500, 205], PC: [270, 110], R: [270, 252], SRV: [270, 410], panel: [16, 520, 508, 145], cols: [26, 230, 390], rows: [552, 598, 640], tk: [290, 18] }
    : { zA: [20, 40, 450, 290], zB: [490, 40, 450, 290], PC: [130, 190], R: [480, 190], SRV: [830, 190], panel: [40, 360, 880, 160], cols: [70, 430, 690], rows: [398, 448, 494], tk: [655, 20] }
  const t = A.t
  const zoneB = A.p('other', 0.5), rtr = A.p('rtr', 0.4, 0, backOut)
  const leg1 = A.p('go', 1.3, 0, easeInOut), leg2 = A.p('hop', 1.2, 0, easeInOut)
  const start = P ? [L.PC[0], L.PC[1] + 52] : [L.PC[0] + 56, L.PC[1]]
  const atR = P ? [L.R[0], L.R[1] - 50] : [L.R[0] - 66, L.R[1]]
  const atR2 = P ? [L.R[0], L.R[1] + 50] : [L.R[0] + 66, L.R[1]]
  const end = P ? [L.SRV[0], L.SRV[1] - 58] : [L.SRV[0] - 64, L.SRV[1]]
  let [fx, fy] = A.b >= 3 ? along([atR2, end], leg2) : A.b === 2 ? along([atR, atR2], A.p('on', 0.8, 0.5, easeInOut)) : A.on('go') ? along([start, atR], leg1) : start
  const off = A.p('off', 0.6, 0, easeOut), on = A.p('on', 0.45, 0, backOut)
  const frameO = A.b >= 1 ? A.p('go', 0.3) : 0
  const oldMac = A.b < 2 || !A.on('off')
  const ring = k => A.p(k, 0.4)
  const panelO = A.b >= 1 ? A.p('go', 0.4) : 0
  const [px, py, pw, ph] = L.panel
  const cell = (col, row, text, key, color) => {
    const o = A.p(key, 0.35)
    return o > 0 && <Txt key={`${col}-${row}`} x={L.cols[col]} y={L.rows[row]} s={P ? 21 : 22} w={800} anchor="start" fill={color || 'var(--text-primary)'} o={o}>{text}</Txt>
  }
  const macRing = ring('mac'), ipRing = ring('ipsame')
  const zone = (z, label, o, c) => (
    <g opacity={o}>
      <rect x={z[0]} y={z[1]} width={z[2]} height={z[3]} rx="18" fill={tint(c, 10)} stroke={c} strokeWidth="2" strokeDasharray="8 6" />
      <Txt x={z[0] + 16} y={z[1] + 30} s={P ? 19 : 20} w={800} anchor="start" fill="var(--text-secondary)">{label}</Txt>
    </g>
  )
  return (
    <g>
      {zone(L.zA, 'Front desk’s network', A.p('#0', 0.5), 'var(--accent-blue)')}
      {zone(L.zB, 'Another network', zoneB, 'var(--accent-purple)')}
      <line x1={L.PC[0]} y1={L.PC[1]} x2={L.R[0]} y2={L.R[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity={0.55 * rtr} />
      <line x1={L.R[0]} y1={L.R[1]} x2={L.SRV[0]} y2={L.SRV[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity={0.55 * Math.min(rtr, zoneB)} />
      <Device type="pc" x={L.PC[0] - (P ? 0 : 0)} y={L.PC[1]} label={P ? undefined : 'Front desk PC'} o={A.p('#0', 0.5)} t={t} reduced={A.reduced} />
      {P && <Txt x={L.PC[0] + 46} y={L.PC[1] + 8} s={20} w={700} anchor="start" o={A.p('#0', 0.5)}>Front desk PC</Txt>}
      <Device type="server" x={L.SRV[0]} y={L.SRV[1]} label={P ? undefined : 'Records server'} o={zoneB} t={t} reduced={A.reduced} glow={bump(A.since('hop'), 2.2) * (A.p('hop', 1.2) > 0.95 ? 1 : 0)} glowColor="var(--success)" />
      {P && <Txt x={L.SRV[0] + 40} y={L.SRV[1] + 8} s={20} w={700} anchor="start" o={zoneB}>Records server</Txt>}
      {rtr > 0 && <g transform={`translate(${L.R[0]} ${L.R[1]}) scale(${rtr}) translate(${-L.R[0]} ${-L.R[1]})`}><Device type="router" x={L.R[0]} y={L.R[1]} /></g>}
      {rtr > 0 && <Txt x={P ? L.R[0] + 44 : L.R[0]} y={P ? L.R[1] + 8 : L.R[1] + 62} s={20} w={800} anchor={P ? 'start' : 'middle'} o={Math.min(1, rtr)}>Router</Txt>}
      {frameO > 0 && (
        <g opacity={frameO} transform={`translate(${fx} ${fy})`}>
          <rect x="-8" y="-16" width="30" height="32" rx="4" fill={tint('var(--accent-purple)', 45)} stroke="var(--accent-purple)" strokeWidth="2.5" opacity={0.6 + 0.4 * Math.max(bump(A.since('ip'), 1.2), bump(A.since('ipsame'), 1.6))} />
          <rect x="24" y="-16" width="22" height="32" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          {oldMac && <rect x="-42" y="-16" width="32" height="32" rx="4" fill={tint('var(--accent-blue)', 50)} stroke="var(--accent-blue)" strokeWidth="2.5" />}
          {!oldMac && off < 1 && <rect x="-42" y={-16 - 60 * off} width="32" height="32" rx="4" fill={tint('var(--accent-blue)', 50)} stroke="var(--accent-blue)" strokeWidth="2.5" opacity={1 - off} transform={`rotate(${-30 * off} -26 0)`} />}
          {A.b >= 2 && A.on('on') && <rect x={-42 - 50 * (1 - on)} y="-16" width="32" height="32" rx="4" fill={tint('var(--accent-blue)', 50)} stroke="var(--success)" strokeWidth="3" />}
        </g>
      )}
      {panelO > 0 && (
        <g opacity={panelO}>
          <rect x={px} y={py} width={pw} height={ph} rx="14" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <Txt x={L.cols[1]} y={L.rows[0] - (P ? 0 : 6)} s={P ? 19 : 20} w={800} anchor="start" fill="var(--text-secondary)">{P ? 'Hop 1' : 'Hop 1: PC → router'}</Txt>
          <Txt x={L.cols[2]} y={L.rows[0] - (P ? 0 : 6)} s={P ? 19 : 20} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('on', 0.4)}>{P ? 'Hop 2' : 'Hop 2: router → server'}</Txt>
          <Txt x={L.cols[0]} y={L.rows[1]} s={P ? 19 : 21} w={800} anchor="start" fill="var(--accent-blue)">{P ? 'MAC to' : 'Ethernet, MAC to:'}</Txt>
          <Txt x={L.cols[0]} y={L.rows[2]} s={P ? 19 : 21} w={800} anchor="start" fill="var(--purple-text)" o={A.p('ip', 0.4)}>{P ? 'IP to' : 'IP, deliver to:'}</Txt>
          {cell(1, 1, 'Router', 'go')}
          {cell(1, 2, 'Server .10', 'ip')}
          {cell(2, 1, 'Server', 'on')}
          {cell(2, 2, 'Server .10', 'on')}
          {macRing > 0 && [1, 2].map(c => <rect key={c} x={L.cols[c] - 10} y={L.rows[1] - (P ? 24 : 26)} width={P ? 132 : 150} height={P ? 34 : 36} rx="8" fill="none" stroke="var(--error)" strokeWidth="3" opacity={macRing} />)}
          {ipRing > 0 && [1, 2].map(c => <rect key={c} x={L.cols[c] - 10} y={L.rows[2] - (P ? 24 : 26)} width={P ? 132 : 150} height={P ? 34 : 36} rx="8" fill="none" stroke="var(--success)" strokeWidth="3" opacity={ipRing} />)}
          {macRing > 0 && <Txt x={P ? L.cols[2] - 24 : L.cols[2] - 50} y={L.rows[1]} s={24} w={900} fill="var(--error-text)" o={macRing}>≠</Txt>}
          {ipRing > 0 && <Txt x={P ? L.cols[2] - 24 : L.cols[2] - 50} y={L.rows[2]} s={24} w={900} fill="var(--success)" o={ipRing}>=</Txt>}
        </g>
      )}
      <Ticket P={P} x={L.tk[0]} y={L.tk[1]} rot={-3} s={P ? 0.8 : 0.85} o={A.p('ticket', 0.5)} />
    </g>
  )
}

export const LESSON_ANIMS = {
  'click-open': ClickOpen,
  title: TitleScene,
  ladder: Ladder,
  'vendor-islands': VendorIslands,
  'osi-stack': OsiStack,
  'encap-lane': EncapLane,
  'frame-xray': FrameXray,
  'mac-hop': MacHop,
}

// Renders one animated scene at 60 fps while playing (reads the playback clock each frame) or frozen at `frozenT`.
export function AnimScreen({ scene, sceneNo, b, cues, clockRef, frozenT, playing, beatKey, portrait, reduced, ctx }) {
  const [live, setLive] = useState({ k: '', t: 0 })
  useEffect(() => {
    if (!playing) return
    let id
    const loop = () => {
      const c = clockRef.current
      if (c && c.k === beatKey) setLive({ k: beatKey, t: c.f() })
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [playing, beatKey, clockRef])
  const t = playing && live.k === beatKey ? live.t : frozenT
  const A = makeA({ cues, b, t, reduced })
  const Comp = LESSON_ANIMS[scene.visual.name]
  const W = portrait ? 540 : 960, H = portrait ? 675 : 540
  const lower = b === 0 && !scene.noIntro ? A.p('#0', 0.4) * (1 - A.p('#0', 0.5, 2.6)) : 0
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Animation: ${scene.title}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}>
      {Comp ? <Comp A={A} P={portrait} scene={scene} ctx={ctx} /> : <Txt x={W / 2} y={H / 2} s={24}>{scene.title}</Txt>}
      {lower > 0 && (
        <g opacity={lower} transform={`translate(${-20 * (1 - lower)} 0)`}>
          <rect x={portrait ? 12 : 16} y={portrait ? H - 58 : H - 62} width={Math.min(W - 32, 70 + scene.title.length * 12.5)} height="44" rx="22" fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="2" />
          <Txt x={(portrait ? 12 : 16) + 22} y={portrait ? H - 29 : H - 33} s={20} w={900} anchor="start" fill="var(--purple-text)">{sceneNo}</Txt>
          <Txt x={(portrait ? 12 : 16) + 58} y={portrait ? H - 29 : H - 33} s={20} w={800} anchor="start">{scene.title}</Txt>
        </g>
      )}
    </svg>
  )
}
