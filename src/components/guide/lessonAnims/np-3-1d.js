'use client'
// Chapter 3.1 Part 2, scene file d: open, eol, retire, kinds, steps, hash, rollout.
// Source of truth: docs/video-plans/network-plus-3-1b.md (v2, APPROVED), the scenes' said → shown tables and Boxes tables,
// plus Part 1's shared conventions (docs/video-plans/network-plus-3-1.md). Cue keys come from ch-3-1b-lesson.js.
// Registered: dark-morning, product-dates, retire-switch, software-layers, update-path, hash-check, update-rollout.
// EXPORTED for the other Part 2 files: OneLineCard, StickyNote (the covered line: C2, no command text before window b2),
// OpenSlots (the open's three slots, replayed in final), EightRail, RailSlim, railAt, UPDATE_STEPS, FlashDrawer, ImageCard, P2_SLOTS.
// Colours: red only for the dark second floor and its stopped request (open b1–b4); amber = a what-if, a trap; neutral ✕ =
// ruled out. Updates are round stones on a path, never square stamps. Never scale text: ≥ 20 desktop / ≥ 19 phone units.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Lt, StoryGlyph, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { Laptop, textW } from '@/components/guide/lessonAnims/np-1-8'
import { OkDot, PersonGlyph, Pill } from '@/components/guide/lessonAnims/np-2-3e'
import { OnPill, ShopGlyph, buildingGeo, runPts } from '@/components/guide/lessonAnims/np-2-4'
import { BinderTracker, ConfigCard, DocIcon, DocSheet, GoldStar, HqNight, Ticket, hqGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)', PURPLE = 'var(--purple-text)', BLUE = 'var(--accent-blue)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const LAMP = 'color-mix(in srgb, var(--warning) 32%, var(--text-primary))'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.03
const fsOf = P => (P ? 19 : 20)
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// 16 characters or fewer appear complete on their cue; a longer label types in at most 0.6 s
const tp = (A, key, text, delay = 0) => { const n = String(text || '').length; return n <= 16 ? (A.p(key, 0.01, delay) > 0 ? 1 : 0) : A.p(key, Math.min(0.6, n / 48), delay, lin) }
const fi = (A, key, dur = 0.35, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.3, delay = 0) => 1 - A.p(key, dur, delay)
const lerp = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const mixBox = (a, b, k) => a.map((v, i) => mix(v, b[i], k))
const mid = b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]
const blink = (t, f = 1.6, ph = 0) => (Number.isFinite(t) ? (Math.sin(2 * Math.PI * (t * f + ph)) > -0.35 ? 1 : 0.35) : 1)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

export const P2_SLOTS = ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?']
const Tracker = props => <BinderTracker slots={P2_SLOTS} noun="topics" {...props} />

// ====================================================================================================================
// small local pieces
// ====================================================================================================================
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const q = clamp(k), e = pad + 0.02 * Math.min(w, 200) * q
  return (
    <g opacity={q}>
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill={c} opacity="0.2" />
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// a label with the background halo; y = its baseline
function Cap({ x, y, text, P, s, w = 700, anchor = 'middle', o = 1, p = 1, fill = PRI, hi = 0, mono, wk = 0.985 }) {
  if (!(o > 0.001) || !text || !(p > 0.001)) return null
  const fs = s || fsOf(P), W = mono ? String(text).length * fs * 0.6 : boldW(text, fs) * wk
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  return <g opacity={o}>{glowR(x0 - 2, y - fs * 0.86, W + 4, fs * 1.14, hi, 6, WARN, 3)}<Lt x={x} y={y} s={fs} w={w} anchor={anchor} fill={fill} mono={mono}>{typ(text, p)}</Lt></g>
}
// a secret: a key on a small plate, so the switch's own line never runs through it
const KeyGl = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="key"><rect x="-23" y="-11" width="46" height="21" rx="4" fill={SURF} /><ShopGlyph kind="key" c={WARN} /></g> : null)
// a switch whose lights can go out without a red dot (red = a fault only); `box` = its whole footprint; crack / patch 0..1
const SW_DX = [-36, -24, -12, 0, 12, 24, 36]
function Sw({ x, y, s = 1.45, o = 1, t = 0, reduced, led = 1, dark = 0, hi = 0, crack = 0, ring = 0, pad = 0, crash = 0 }) {
  if (!(o > 0.001)) return null
  const off = Math.max(1 - clamp(led), clamp(dark))
  return (
    <g opacity={o} data-obj="switch">
      {glowR(x - 54 * s, y - 20 * s, 108 * s, 40 * s, hi, 10, WARN, 3)}
      <g opacity={mix(1, 0.42, clamp(dark))}>
        <Dev type="switch" x={x} y={y} s={s} t={t} reduced={reduced} stroke={PRI} />
        {off > 0.001 && <g opacity={off} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-41" y="4" width="82" height="8" rx="1" fill={SURF} />{SW_DX.map(dx => <circle key={dx} cx={dx} cy="8" r="1.7" fill={SEC} />)}</g>}
        {crash > 0.001 && <g opacity={clamp(crash)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="stuttering lights"><rect x="-41" y="4" width="82" height="8" rx="1" fill={SURF} />{SW_DX.map((dx, i) => <rect key={dx} x={dx - 3} y="6" width="6" height="4" rx="1" fill={WARN} opacity={reduced ? (i % 2 ? 1 : 0.2) : Math.sin(t * 21 + i * 2.1) + Math.sin(t * 13 + i) > 0.1 ? 1 : 0.15} />)}</g>}
        {crack > 0.001 && <Crack x={x + 22 * s} y={y - 8 * s} s={s * 0.8} o={clamp(crack)} />}
        {ring > 0.001 && <circle cx={x + 22 * s} cy={y - 7 * s} r={15 * s} fill="none" stroke={WARN} strokeWidth="2.8" opacity={clamp(ring)} />}
        {pad > 0.001 && <KeyGl x={x} y={y - 6 * s} o={pad} />}
      </g>
    </g>
  )
}
const Crack = ({ x, y, s = 1, o = 1, c = WARN }) => (o > 0.001 ? <path transform={`translate(${x} ${y}) scale(${s})`} d="M -9 -13 L -2 -5 L -7 1 L 2 5 L -2 13" fill="none" stroke={c} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" opacity={o} data-obj="crack" /> : null)
// a downloaded file: a page with a folded corner and an up arrow. torn 0..1 = missing pixels; bug 0..1 = a small hidden insect; crack
function FileCard({ box, name, nameO = 1, P, o = 1, hi = 0, torn = 0, bug = 0, crack = 0, arrow = 1, open = 0, dash = 0, rot = 0, warn = 0, tag, tagO = 1, children }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0, cf = Math.min(26, w * 0.24)
  const cx = (x0 + x1) / 2, ay = name && nameO > 0.5 ? y0 + h * 0.42 : (y0 + y1) / 2, k = Math.min(w, h) / 60
  const d = `M ${x0 + 6} ${y0} L ${x1 - cf} ${y0} L ${x1} ${y0 + cf} L ${x1} ${y1 - 6} Q ${x1} ${y1} ${x1 - 6} ${y1} L ${x0 + 6} ${y1} Q ${x0} ${y1} ${x0} ${y1 - 6} L ${x0} ${y0 + 6} Q ${x0} ${y0} ${x0 + 6} ${y0} Z`
  const holes = [[0.66, 0.36], [0.76, 0.44], [0.58, 0.46], [0.86, 0.52], [0.7, 0.56], [0.8, 0.3], [0.9, 0.38]]
  return (
    <g opacity={o} transform={rot ? `rotate(${rot} ${cx} ${(y0 + y1) / 2})` : undefined} data-obj="file">
      {glowR(x0, y0, w, h, hi, 6)}
      <path d={d} fill={dash > 0.5 ? 'none' : SURF} stroke={warn > 0.5 ? WARN : dash > 0.5 ? SEC : PRI} strokeWidth="2.4" strokeLinejoin="round" strokeDasharray={dash > 0.5 ? '7 6' : undefined} />
      <path d={`M ${x1 - cf} ${y0} L ${x1 - cf} ${y0 + cf} L ${x1} ${y0 + cf}`} fill="none" stroke={warn > 0.5 ? WARN : dash > 0.5 ? SEC : PRI} strokeWidth="2" strokeLinejoin="round" />
      {arrow > 0.001 && !(dash > 0.5) && <path d={`M ${cx} ${ay + 11 * k} L ${cx} ${ay - 7 * k} M ${cx - 7 * k} ${ay - k} L ${cx} ${ay - 9 * k} L ${cx + 7 * k} ${ay - k}`} fill="none" stroke={SEC} strokeWidth={Math.max(2.4, 2.4 * k)} strokeLinecap="round" strokeLinejoin="round" opacity={arrow * (1 - 0.6 * open)} />}
      {torn > 0.001 && <g opacity={torn}>{holes.map(([a, b], i) => <rect key={i} x={x0 + a * w - w * 0.055 + (i % 3) * 5 * torn} y={y0 + b * h} width={w * 0.1} height={w * 0.1} fill={BG} stroke={WARN} strokeWidth="1.8" />)}</g>}
      {bug > 0.001 && <Insect x={x0 + w * 0.74} y={y0 + h * (name ? 0.4 : 0.66)} s={Math.max(0.8, k * 0.55)} o={bug} />}
      {crack > 0.001 && <Crack x={cx} y={(y0 + y1) / 2} s={k * 0.6} o={crack} />}
      {name && <Txt x={cx} y={y1 - 14} s={fsOf(P)} w={800} o={nameO}>{name}</Txt>}
      {tag && tagO > 0.001 && <OnPill x={cx} y={y1 - 10} text={tag} s={19} w={800} stroke={OK} o={tagO} />}
      {children}
    </g>
  )
}
const Insect = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" data-obj="insect">
    <path d="M -7 -3 L -14 -8 M -8 3 L -15 3 M -7 8 L -13 13 M 7 -3 L 14 -8 M 8 3 L 15 3 M 7 8 L 13 13 M -3 -9 L -6 -14 M 3 -9 L 6 -14" />
    <ellipse cx="0" cy="3" rx="8" ry="10" fill={tint(WARN, 45)} /><circle cx="0" cy="-8" r="4.5" fill={WARN} />
  </g>
) : null)
function Magnify({ x, y, s = 1, o = 1 }) { return <StoryGlyph kind="magnifier" x={x} y={y} s={s} o={o} /> }
// a person standing with a small prop; y = the centre
function Person({ x, y, s = 1.7, o = 1, prop, q = 0, warn = 0, propAt }) {
  if (!(o > 0.001)) return null
  const [px, py] = propAt || [x + 15 * s, y + 6 * s]
  return (
    <g opacity={o} data-obj="person">
      <PersonGlyph x={x} y={y} s={s} c={warn > 0.5 ? WARN : PRI} />
      {prop === 'flashlight' && <g transform={`translate(${px} ${py})`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round"><path d="M -14 -4 L 4 -4 L 12 -9 L 12 9 L 4 4 L -14 4 Z" /></g>}
      {prop === 'magnifier' && <Magnify x={px} y={py} s={1.5} />}
      {q > 0.001 && <g opacity={q}><circle cx={x} cy={y - 16 * s - 15} r="13" fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={x} y={y - 16 * s - 8} s={19} w={900}>?</Txt></g>}
    </g>
  )
}
// a plain rounded card with one line of text (choices, questions, a row of a list)
function Card({ box, text, P, s, w = 800, o = 1, p = 1, hi = 0, ok = 0, warn = 0, dash = 0, dim = 0, dimO = 0.4, x, anchor = 'middle', children }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, fs = s || fsOf(P)
  return (
    <g opacity={o * mix(1, dimO, clamp(dim))} data-obj="card">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 10, WARN, 3)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={dash > 0.5 ? 'none' : SURF} stroke={warn > 0.5 ? WARN : ok > 0.5 ? OK : dash > 0.5 ? SEC : PRI} strokeWidth="2.2" strokeDasharray={dash > 0.5 ? '7 6' : undefined} />
      {text && <Txt x={x ?? (anchor === 'start' ? x0 + 16 : (x0 + x1) / 2)} y={(y0 + y1) / 2 + fs * 0.35} s={fs} w={w} anchor={anchor}>{typ(text, p)}</Txt>}
      {ok > 0.001 && <OkDot x={x1 - 6} y={y0 + 4} r={11} o={ok} />}
      {children}
    </g>
  )
}
// gray bars for facts nobody has given; x = the left end, y = the text baseline of the line they stand on
const Bar = ({ x, y, w = 60, o = 1, h = 14, c }) => (o > 0.001 && w > 1 ? <rect x={x} y={y - h} width={w} height={h} rx="3" fill={c || tint(SEC, 48)} opacity={o} /> : null)
function ArrowLine({ pts, p = 1, o = 1, c = PRI, w = 3, dash, head = 9 }) {
  if (!(o > 0.001) || !(p > 0.02)) return null
  const q = partialPts(pts, p), e = q[q.length - 1], b = q[q.length - 2] || pts[0], a = Math.atan2(e[1] - b[1], e[0] - b[0])
  const f = (r, d) => `${(e[0] + r * Math.cos(a + d)).toFixed(1)} ${(e[1] + r * Math.sin(a + d)).toFixed(1)}`
  return <g opacity={o} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={dOf(q)} strokeDasharray={dash ? '8 7' : undefined} /><path d={`M ${f(head * 1.5, Math.PI - 0.5)} L ${e[0].toFixed(1)} ${e[1].toFixed(1)} L ${f(head * 1.5, Math.PI + 0.5)}`} /></g>
}

// ====================================================================================================================
// the covered line (C2): a command card whose text never shows, and the sticky note over it
// ====================================================================================================================
// StickyNote({ box, P, o, hi, label = 'one line', labelO, q (0..1 a "?"), clip (0..1 the paper clip), open (0..1 its fold lifts) }): the note grows and shrinks with
// its box; its two words stand on one line when the box is wider than 130, else on two.
export function StickyNote({ box, P, o = 1, hi = 0, label = 'one line', labelO = 1, q = 0, clip = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0, cf = Math.min(20, h * 0.3), fs = fsOf(P), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const [a, b] = label.split(' '), one = clamp((w - 128) / 14), two = clamp((126 - w) / 14)
  return (
    <g opacity={o} data-obj="sticky note">
      {glowR(x0, y0, w, h, hi, 4)}
      <path d={`M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1 - cf} L ${x1 - cf} ${y1} L ${x0} ${y1} Z`} fill={`color-mix(in srgb, ${WARN} 24%, ${SURF})`} stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M ${x1} ${y1 - cf} L ${x1 - cf} ${y1 - cf} L ${x1 - cf} ${y1}`} fill={`color-mix(in srgb, ${WARN} 45%, ${SURF})`} stroke={WARN} strokeWidth="1.8" strokeLinejoin="round" />
      <g opacity={labelO * (1 - q)}>
        <Txt x={cx} y={cy + fs * 0.35} s={fs} w={800} o={one}>{label}</Txt>
        <g opacity={two}><Txt x={cx - (w < 80 ? 4 : 0)} y={cy - (w < 80 ? 9 : 6)} s={fs} w={800}>{a}</Txt><Txt x={cx - (w < 80 ? 4 : 0)} y={cy + (w < 80 ? 13 : 19)} s={fs} w={800}>{b || ''}</Txt></g>
      </g>
      {q > 0.001 && <Txt x={cx} y={cy + 12} s={36} w={900} o={q}>?</Txt>}
      {clip > 0.001 && <g opacity={clamp(clip * 2)} transform={`translate(${x0 + 18} ${y0 + 4 - 22 * (1 - clip)})`}><path d="M -4 16 L -4 -6 A 6 6 0 0 1 8 -6 L 8 20 A 9 9 0 0 1 -10 20 L -10 -2" fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /></g>}
    </g>
  )
}
// OneLineCard({ P, box, prompt = 'CoreSW ›', text, p (types `text`), typed (0..1: unreadable gray bars type instead), cursor (0..1), hi, o, fill }): one mono line with its
// prompt at the left (desktop) or on the line above (phones, boxes ≥ 60 high). lineX / lineY for a note: oneLineGeo(P, box, prompt).
export const oneLineGeo = (P, box, prompt = 'CoreSW ›') => { const fs = fsOf(P), [x0, y0, x1, y1] = box, pw = prompt.length * fs * 0.6; return P ? { px: x0 + 16, py: y0 + 25, tx: x0 + 16, ty: y1 - 14, cw: fs * 0.6, note: [x0 + 10, y0 + 32, x1 - 10, y1 - 6] } : { px: x0 + 18, py: (y0 + y1) / 2 + 7, tx: x0 + 18 + pw + 12, ty: (y0 + y1) / 2 + 7, cw: fs * 0.6, note: [x0 + 18 + pw + 4, y0 + 10, x1 - 12, y1 - 10] } }
export function OneLineCard({ P, box, prompt = 'CoreSW ›', text, p = 1, typed = 0, cursor = 0, hi = 0, o = 1, t = 0, fill = PRI, warn = 0, children }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), [x0, y0, x1, y1] = box, G = oneLineGeo(P, box, prompt)
  const words = [96, 54, 78, 66, 30], total = words.reduce((a, b) => a + b, 0), shown = total * clamp(typed)
  let at = 0
  const end = text ? G.tx + typ(text, p).length * G.cw : G.tx + Math.min(shown + 8 * words.filter((_, i) => words.slice(0, i + 1).reduce((a, b) => a + b, 0) <= shown).length, total + 32)
  return (
    <g opacity={o} data-obj="one line card">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 10)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={SURF} stroke={warn > 0.5 ? WARN : SEC} strokeWidth="2.2" />
      <text x={G.px} y={G.py} fontSize={fs} fontWeight="700" fontFamily={MONO} fill={SEC}>{prompt}</text>
      {text && <text x={G.tx} y={G.ty} fontSize={fs} fontWeight="700" fontFamily={MONO} fill={fill} xmlSpace="preserve">{typ(text, p)}</text>}
      {!text && words.map((w, i) => { const a = at; at += w; const k = clamp((shown - a) / w); return k > 0.01 ? <rect key={i} x={G.tx + a + 8 * i} y={G.ty - 15} width={w * k} height="15" rx="3" fill={tint(SEC, 50)} /> : null })}
      {cursor > 0.001 && <rect x={end + 3} y={G.ty - 16} width="10" height="20" fill={PRI} opacity={cursor * (blink(t, 1.1) > 0.5 ? 0.9 : 0.15)} />}
      {children}
    </g>
  )
}
// OpenSlots({ P, o, items [{ p, done (0..1 fills it), text, doneText }], dots (0..1: they shrink into three dots), light [3] }) — "reviewed?" · "tested?" · "a way back?"
export const openSlotBox = (P, i) => (P ? [28, 502 + 48 * i, 512, 542 + 48 * i] : [60 + 290 * i, 444, 320 + 290 * i, 508])
export const OPEN_SLOTS = ['reviewed?', 'tested?', 'a way back?']
export function OpenSlots({ P, o = 1, items = [], dots = 0, light = [] }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="three slots">
      {OPEN_SLOTS.map((text, i) => {
        const q = items[i] || {}, p = clamp(dflt(q.p, 1)), dn = clamp(dflt(q.done, 0)), k = clamp(dots)
        if (!(p > 0.001)) return null
        const dot = P ? [234 + 36 * i, 510] : [76 + 34 * i, 478]
        const b = mixBox(openSlotBox(P, i), [dot[0] - 9, dot[1] - 9, dot[0] + 9, dot[1] + 9], k)
        return (
          <g key={i} opacity={p}>
            <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} rx={Math.min(10, (b[3] - b[1]) / 2)} fill={clamp(dflt(light[i], 0)) > 0.5 ? tint(WARN, 60) : dn > 0.5 ? tint(OK, 14) : SURF} stroke={dn > 0.5 ? OK : clamp(dflt(light[i], 0)) > 0.5 ? WARN : PRI} strokeWidth="2.2" strokeDasharray={dn > 0.5 || k > 0.6 ? undefined : '8 6'} />
            {k < 0.3 && <Txt x={(b[0] + b[2]) / 2} y={(b[1] + b[3]) / 2 + 7} s={fsOf(P)} w={800} o={1 - k * 3.3}>{dn > 0.5 ? q.doneText || text.replace('?', '') : text}</Txt>}
            {dn > 0.001 && <OkDot x={b[2] - 22} y={(b[1] + b[3]) / 2} r={11} o={dn} />}
          </g>
        )
      })}
    </g>
  )
}
// the backbone's last stretch inside the MDF, as two thin lines (the shared building stops it at the ceiling): 'face' enters CoreSW's side, 'top' its roof
export function LastCable({ G, at = 'top', o = 1 }) {
  if (!(o > 0.001)) return null
  const [mx, my] = G.bb[G.bb.length - 1], c = G.slots.core, d = 4
  const line = k => (at === 'face' ? [[mx + k * d, my + 6], [mx + k * d, c.y + k * d], [c.x + (c.x < 200 ? 36 : 42), c.y + k * d]] : [[mx + k * d, my + 6], [mx + k * d, c.y - 38 + k * d], [c.x - k * d, c.y - 38 + k * d], [c.x - k * d, c.y - 16]])
  return <g opacity={o} data-obj="backbone cable">{[1, -1].map(k => <path key={k} d={dOf(line(k))} fill="none" stroke={PRI} strokeWidth="1.8" strokeLinejoin="round" opacity="0.8" />)}</g>
}
// the whole last stretch for the scenes with the Tuesday building: the cable into CoreSW's face, with the light pulses of the shared backbone carried on along it
// (same speed and phase, so a dot that reaches the MDF's ceiling goes on to the switch); flow 0..1 = the pulses, 0 while the floor is cut off
export function CoreCable({ G, t = 0, reduced, o = 1, flow = 1 }) {
  if (!(o > 0.001)) return null
  const [mx, my] = G.bb[G.bb.length - 1], c = G.slots.core, pts = [[mx, my], [mx, c.y], [c.x + (c.x < 200 ? 36 : 42), c.y]]
  return (
    <g opacity={o}>
      <LastCable G={G} at="face" />
      {flow > 0.001 && (reduced ? [0.5] : [0, 0.5].map(k => (Math.max(0, t) * 0.42 + k) % 1)).map((q, i) => { const e = pointAlong(pts, q); return <g key={i} opacity={clamp(flow) * clamp(q * 12) * clamp((1 - q) * 12)} data-obj="light pulse"><circle cx={e[0]} cy={e[1]} r="8" fill={PRI} opacity="0.25" /><circle cx={e[0]} cy={e[1]} r="4" fill={PRI} /></g> })}
    </g>
  )
}
// where the backbone is marked as cut (a red ✕ on the riser)
export const cutAt = P => (P ? [212, 312] : [384, 252])
export const WhatIf = ({ o = 1, hi = 0 }) => (o > 0.001 ? <g opacity={o}><Pill x={40} y={46} text="what if" p={0} w={boldW('what if') * 0.97} anchor="start" tone="warn" hi={hi} /><Txt x={52 + (boldW('what if') * 0.97) / 2} y={53} s={19} w={800}>what if</Txt></g> : null)

// ====================================================================================================================
// 1 · open: dark-morning
// ====================================================================================================================
function DarkMorning({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k)
  const G = hqGeo(P), B = buildingGeo(P)
  const dark = A.p('second1', 0.4), dead = fi(A, 'second1', 0.3)
  const cross = cutAt(P)
  // the clock: 9:58, 10:00, then it runs to 10:25
  const run = A.p('time2', 0.5, 0, lin), clockT = !on('ten1') ? '9:58' : `10:${String(Math.round(25 * run)).padStart(2, '0')}`
  // the card, the note, and where the note goes
  const box = P ? [28, 508, 512, 576] : [60, 440, 600, 512]
  const cardIn = A.p('types0', 0.45, 0, easeInOut), typing = A.p('types0', 1.5, 0.45, lin), cover = A.p('error0', 0.35, 0, backOut)
  const NB = { cover: oneLineGeo(P, box).note, small: P ? [28, 512, 92, 576] : [60, 448, 124, 512], big: P ? [200, 508, 340, 620] : [420, 440, 540, 512], clip: P ? [220, 526, 320, 606] : [400, 440, 500, 512] }
  let nb = mixBox(NB.cover, NB.small, A.p('hardware2', 0.5, 0, easeInOut))
  if (P) nb = mixBox(nb, [28, 506, 92, 566], A.p('question3', 0.3))
  nb = mixBox(nb, NB.big, A.p('change4', 0.45, 0, easeInOut))
  if (on('covered5')) nb = NB.clip
  const noteO = A.p('error0', 0.12) * (on('covered5') ? fi(A, 'covered5', 0.35, 0.2) : fo(A, 'reviewed4', 0.25))
  const cardO = cardIn * fo(A, 'hardware2', 0.35)
  // requests from room 214 (the first room): up to IDF-2, down the backbone, and stop at the ✕
  const pc = P ? [G.rooms[0].cx, 226] : [G.rooms[0].cx, 200]
  const up = runPts(P, 0).slice().reverse(), stop = P ? [212, 300] : [384, 240]
  const req = [[pc[0], pc[1] - 14], ...up, [B.idf.cx, B.idf.box[1] + 4], [B.bb[0][0], B.bb[0][1]], [B.bb[1][0], B.bb[1][1]], stop]
  const dot = (key, i) => {
    const s = A.since(key); if (!(s >= 0) || !Number.isFinite(s)) return null
    const e = pointAlong(req, A.p(key, 1, 0, easeInOut)), o = fo(A, 'quiet1', 0.4) * clamp(s * 8)
    return o > 0.01 ? <g key={i} opacity={o} data-obj="request"><circle cx={e[0]} cy={e[1]} r="12" fill={FAULT} opacity="0.25" /><circle cx={e[0]} cy={e[1]} r="6.5" fill={FAULT} stroke={BG} strokeWidth="2" /></g> : null
  }
  // the helper who runs upstairs
  const from = P ? [60, 440] : [700, 394], to = G.person.closet
  // they leave at the end of the building and come out upstairs: never through the ceiling or up the cable riser
  const runP = A.p('hardware2', 2, 0.1, lin), stairs = P ? [60, 440] : [812, 394], landing = P ? [60, 272] : [812, 222], upst = runP > 0.38
  const at2 = upst ? lerp(landing, to, easeInOut(clamp((runP - 0.42) / 0.58))) : lerp(from, stairs, easeInOut(clamp(runP / 0.34)))
  const personO = fi(A, 'hardware2', 0.2) * fo(A, 'question3', 0.3) * (upst ? clamp((runP - 0.42) / 0.07) : 1 - clamp((runP - 0.31) / 0.06))
  // IDF2SW's own front, always at full strength: the switch is healthy, only its way out is cut
  const re = A.since('restart2'), ledOff = Number.isFinite(re) && re > 0.15 && re < 1.5 ? 1 : 0, starting = Number.isFinite(re) && re >= 1.5 && re < 2.4
  const sy = B.idf.bars[1], sx = B.idf.cx - B.idf.barW / 2
  const names = Math.min(1, fo(A, 'hardware2', 0.3) + fi(A, 'broken4', 0.3))
  const deskphone = P ? [60, 416] : [736, 394], ring = A.since('rings1'), ringing = Number.isFinite(ring) && ring > 0 && ring < 1.6
  const shakeX = ringing ? 3 * Math.sin(ring * 46) : 0
  const l2 = P ? [28, 608, 640] : [624, 470, 504]
  const chips = [['cable', 'cable2', P ? [120, 522, 240, 566] : [180, 456, 300, 500]], ['switch', 'restart2', P ? [256, 522, 376, 566] : [320, 456, 440, 500]]]
  const people = P ? [[110, 624], [200, 624], [290, 624]] : [[456, 492], [530, 492], [604, 492]]
  const walk = A.p('site3', 1.5, 0, lin), walker = lerp(P ? [120, 612] : [460, 482], P ? [486, 612] : [890, 482], walk)
  const cells = [['change log', 'nothing', 'written3', P ? [28, 580, 262, 644] : [400, 444, 640, 510]], ['old settings', 'no backup', 'backup3', P ? [278, 580, 512, 644] : [660, 444, 900, 510]]]
  const cellDim = mix(1, 0.45, A.p('back3', 0.3)) * fo(A, 'broken4', 0.3)
  const upPhones = P ? [1, 6] : [1, 6]
  return (
    <g>
      {glowR(B.x0, B.f2.y0, B.x1 - B.x0, B.ground - B.f2.y0, pk(A, 'headquarters0', 1.6), 4)}
      <HqNight P={P} t={T} reduced={R} day={1} floor2={dark} clock={clockT} clockHi={Math.max(pk(A, 'ten0', 1.3), pk(A, 'ten1', 1.1), pk(A, 'time2', 0.9))} tagsO={0} cut={dark}
        slots={{ core: { o: 1, hi: Math.max(pk(A, 'backbone0', 1.4), 0) } }} bb={{ o: 1, p: 1, lights: 1, pulse: 1, hi: Math.max(pk(A, 'backbone0', 1.4), 0.9 * A.p('cable2', 0.3) * fo(A, 'restart2', 0.4)) }}
        names={{ idf: names }} printer={{ room: 7, solid: 0, o: fi(A, 'printer0', 0.2), hi: pk(A, 'printer0', 1.3, 0.5), at: [G.roomAt(7)[0], G.roomAt(7)[1] - 60 * (1 - A.p('printer0', 0.6, 0, backOut))] }}
        person={personO > 0.01 ? { at: at2, o: personO } : null}>
        {/* the PC in room 214 */}
        <Dev type="pc" x={pc[0]} y={pc[1]} s={P ? 0.55 : 0.72} t={T} reduced={R} stroke={PRI} o={mix(mix(1, 0.4, dark), 1, A.p('gateway1', 0.3))} hi={pk(A, 'gateway1', 1.2)} />
        {upPhones.map(i => <g key={i} opacity={fi(A, 'quiet1', 0.3, i ? 0.1 : 0) * fo(A, 'broken4', 0.5) * 0.9} transform={`translate(${G.rooms[i].cx} ${P ? 226 : 200}) scale(${P ? 0.8 : 0.95})`} data-obj="desk phone"><Glyph kind="deskphone" c={PRI} /></g>)}
        <CoreCable G={G} t={T} reduced={R} flow={1 - dark} />
        {upPhones.map(i => <XBadge key={`x${i}`} x={G.rooms[i].cx} y={P ? 254 : 226} s={0.58} o={fi(A, 'quiet1', 0.25, 0.35) * fo(A, 'hardware2', 0.4)} tone="neutral" />)}
        {/* IDF2SW's lights */}
        <g data-obj="IDF2SW" opacity={dark}>
          {glowR(sx, sy - B.idf.barH / 2, B.idf.barW, B.idf.barH, Math.max(pk(A, 'lights1', 1.3), pk(A, 'restart2', 1.4)), 4, WARN, 3)}
          <rect x={sx} y={sy - B.idf.barH / 2} width={B.idf.barW} height={B.idf.barH} rx="3" fill={SURF} stroke={PRI} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={sx + 9 + i * (B.idf.barW - 18) / 5} cy={sy} r="3.4" fill={ledOff ? SEC : starting ? WARN : OK} opacity={ledOff ? 0.4 : R ? 1 : blink(T, 1.3, i * 0.17)} />)}
        </g>
        <OkDot x={sx + B.idf.barW + 6} y={sy - 10} r={11} o={fi(A, 'broken4', 0.25)} />
        {['gateway1', 'records1'].map(dot)}
        {dead > 0.001 && <g data-obj="the backbone is cut">{pk(A, 'dark2', 1.2) > 0 && <circle cx={cross[0]} cy={cross[1]} r={26} fill={FAULT} opacity={0.4 * pk(A, 'dark2', 1.2)} />}<XBadge x={cross[0]} y={cross[1]} s={0.95 + 0.25 * pk(A, 'dark2', 1.2)} o={dead} /></g>}
        {/* the phone that rings, downstairs */}
        <g opacity={fi(A, 'rings1', 0.15) * fo(A, 'question3', 0.4)} transform={`translate(${deskphone[0] + shakeX} ${deskphone[1]})`} data-obj="ringing phone">
          <Glyph kind="deskphone" c={PRI} />
          {ringing && <path d="M -26 -14 Q -32 -4 -27 6 M 26 -14 Q 32 -4 27 6" fill="none" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" />}
        </g>
      </HqNight>
      <WhatIf />
      <g opacity={fi(A, 'gateway1', 0.2) * fo(A, 'broken4', 0.4)}>
        <path d={`M ${pc[0] - (P ? 17 : 22)} ${P ? 98 : 90} L ${pc[0] - (P ? 17 : 22)} ${pc[1] - (P ? 24 : 26)} L ${pc[0] - (P ? 8 : 10)} ${pc[1] - (P ? 15 : 17)}`} fill="none" stroke={PRI} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <Cap P={P} x={P ? 28 : 60} y={P ? 92 : 84} text="Floor2PC" anchor="start" w={800} />
      </g>
      <g opacity={fi(A, 'lights1', 0.2) * fo(A, 'question3', 0.3)}>
        <line x1={B.idf.cx} y1={P ? 98 : 90} x2={B.idf.cx} y2={B.idf.box[1] - 2} stroke={OK} strokeWidth="2.4" />
        <Cap P={P} x={B.idf.cx} y={P ? 92 : 84} text="all lights on" w={800} />
      </g>
      {/* the lower lane */}
      <OneLineCard P={P} box={[box[0], box[1] + 40 * (1 - cardIn), box[2], box[3] + 40 * (1 - cardIn)]} o={cardO} typed={typing} cursor={fo(A, 'error0', 0.2)} t={T} />
      <g opacity={fi(A, 'error0', 0.2, 0.25) * fo(A, 'ten1', 0.25)}>
        <Cap P={P} x={P ? 28 : 624} y={P ? 614 : 484} text="no error" anchor="start" w={800} />
        <g opacity={fi(A, 'fine0', 0.2)} transform={`translate(${P ? 144 : 730} ${P ? 608 : 478})`}><circle r="13" fill={SURF} stroke={SEC} strokeWidth="2.2" /><path d="M -5.5 0 L -1.2 4.6 L 6 -4.6" fill="none" stroke={SEC} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
      <g opacity={fo(A, 'hardware2', 0.3)}>
        <Cap P={P} x={l2[0]} y={l2[1]} text={on('records1') ? 'no gateway · no records' : 'no gateway'} anchor="start" w={800} o={fi(A, 'gateway1', 0.2, 0.7)} />
        <Cap P={P} x={l2[0]} y={l2[2]} text="phones: no service" anchor="start" w={800} o={fi(A, 'quiet1', 0.2)} />
      </g>
      <StickyNote P={P} box={nb} o={noteO} hi={Math.max(pk(A, 'typed3', 1.4), 0.9 * A.p('change4', 0.3, 0.3), pk(A, 'covered5', 1.2, 0.3))} q={fi(A, 'guess5', 0.2)} clip={A.p('hold5', 0.4, 0, backOut)} />
      {chips.map(([text, k, b]) => <g key={text} opacity={fo(A, 'question3', 0.25)}><Card P={P} box={b} text={text} o={fi(A, k, 0.2)} dim={A.p('dark2', 0.3)} dimO={0.62} /><OkDot x={b[2] - 2} y={b[1] + 2} r={13} o={fi(A, 'fine2', 0.25)} /></g>)}
      <Card P={P} box={P ? [110, 508, 348, 564] : [150, 452, 362, 508]} text="What changed?" o={fi(A, 'question3', 0.35) * fo(A, 'broken4', 0.3)} hi={Math.max(pk(A, 'question3', 1.4, 0.4), pk(A, 'back3', 1))} />
      {people.map(([x, y], i) => <Person key={i} x={x} y={y} s={1.1} o={fi(A, 'nobody3b', 0.2, i * 0.12) * fo(A, 'typed3', 0.3)} q={fi(A, 'nobody3b', 0.2, 0.3 + i * 0.15)} />)}
      <Person x={walker[0]} y={walker[1] - (walk > 0 && walk < 1 && !R ? Math.abs(3 * Math.sin(walk * 34)) : 0)} s={1.3} o={fi(A, 'typed3', 0.25, 0.3) * (1 - A.p('site3', 0.4, 1.1)) * fo(A, 'written3', 0.15)} />
      {cells.map(([k, v, cue, b]) => <g key={k} opacity={cellDim}><Card P={P} box={b} dash={1} o={fi(A, cue, 0.2)}><Txt x={(b[0] + b[2]) / 2} y={b[1] + 27} s={fsOf(P)} w={600} fill={SEC}>{k}</Txt><Txt x={(b[0] + b[2]) / 2} y={b[1] + 53} s={fsOf(P)} w={800} o={fi(A, cue, 0.15, 0.35)}>{v}</Txt></Card></g>)}
      <OpenSlots P={P} items={['reviewed4', 'tested4', 'way4b'].map(k => ({ p: fi(A, k, 0.25) }))} dots={A.p('covered5', 0.45, 0, easeInOut)} light={[0, 1, 2].map(i => A.p('same5', 0.01, i * 0.3))} />
      <Pill x={P ? 28 : 520} y={P ? 567 : 476} text="chapter 2.2" w={boldW('chapter 2.2') * 0.97} anchor="start" tone="sec" o={fi(A, 'two5b', 0.2)} />
      <g opacity={fi(A, 'caught5', 0.2)}>
        <StoryGlyph kind="stopwatch" x={P ? 362 : 724} y={P ? 568 : 474} s={P ? 1.4 : 1.55} rot={R ? 0 : 5 * pk(A, 'caught5', 0.5) * Math.sin(T * 40)} />
        <Cap P={P} x={P ? 394 : 764} y={P ? 574 : 482} text="≈ 1 minute" anchor="start" w={800} o={fi(A, 'minute5', 0.2)} />
      </g>
    </g>
  )
}

// ====================================================================================================================
// 2 · eol: product-dates
// ====================================================================================================================
// an update is a round stone (a change is a square stamp)
// one small drawing per update step, 40 × 40 around (0, 0); any other kind = the plain up arrow
const STEP_ART = {
  track: 'M -11 0 Q 0 -11 11 0 Q 0 11 -11 0 Z M -3 0 A 3 3 0 1 0 3 0 A 3 3 0 1 0 -3 0',
  assess: 'M -11 6 A 11 11 0 0 1 11 6 M 0 6 L 5 -2 M -11 6 L 11 6',
  read: 'M -8 -10 L 8 -10 L 8 10 L -8 10 Z M -4 -4 L 4 -4 M -4 1 L 4 1 M -4 6 L 1 6',
  verify: 'M 0 -11 L 9 -7 L 9 0 Q 8 8 0 11 Q -8 8 -9 0 L -9 -7 Z M -4 0 L -1 4 L 5 -4',
  test: 'M -4 -10 L 4 -10 M -3 -10 L -3 -3 L -9 9 L 9 9 L 3 -3 L 3 -10 M -6 3 L 6 3',
  plan: 'M -9 -7 L 9 -7 L 9 9 L -9 9 Z M -9 -2 L 9 -2 M -4 -11 L -4 -5 M 4 -11 L 4 -5',
  document: 'M -9 9 L -7 3 L 5 -9 L 9 -5 L -3 7 Z M 2 -6 L 6 -2',
}
function Stone({ x, y, r = 20, o = 1, c = PRI, hi = 0, kind = 'update', n, done = 0, cur = 0, off = 0, dash = 0 }) {
  if (!(o > 0.001)) return null
  const k = r / 20, col = off > 0.5 ? SEC : done > 0.5 ? OK : c
  return (
    <g opacity={o} data-obj="stone">
      {hi > 0.001 && <circle cx={x} cy={y} r={r + 7} fill={WARN} opacity={0.38 * clamp(hi)} />}
      <circle cx={x} cy={y} r={r} fill={done > 0.5 ? tint(OK, 16) : cur > 0.5 ? tint(WARN, 22) : SURF} stroke={cur > 0.5 && !(done > 0.5) ? WARN : col} strokeWidth="2.6" strokeDasharray={dash > 0.5 ? '6 5' : undefined} />
      {n != null
        ? <Txt x={x} y={y + 7} s={20} w={900} fill={off > 0.5 ? SEC : PRI}>{String(n)}</Txt>
        : STEP_ART[kind] ? <path d={STEP_ART[kind]} transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={col} strokeWidth={2.2 / k} strokeLinecap="round" strokeLinejoin="round" />
        : <path d={`M ${x} ${y + 10 * k} L ${x} ${y - 7 * k} M ${x - 7 * k} ${y - k} L ${x} ${y - 9 * k} L ${x + 7 * k} ${y - k}`} fill="none" stroke={col} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}
// a shop with an awning; its sign reads `sign`
function Shop({ box, o = 1, sign = 'closed', signO = 1, hi = 0, P }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, w = x1 - x0, n = 6, aw = (w - 8) / n
  return (
    <g opacity={o} data-obj="shop">
      {glowR(x0, y0, w, y1 - y0, hi, 6)}
      <rect x={x0 + 8} y={y0 + 22} width={w - 16} height={y1 - y0 - 22} fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${x0 + 4 + i * aw} ${y0} L ${x0 + 4 + (i + 1) * aw} ${y0} L ${x0 + 4 + (i + 1) * aw} ${y0 + 22} A ${aw / 2} 8 0 0 1 ${x0 + 4 + i * aw} ${y0 + 22} Z`} fill={i % 2 ? SURF : tint(BLUE, 34)} stroke={PRI} strokeWidth="2" strokeLinejoin="round" />)}
      <g opacity={signO}><rect x={(x0 + x1) / 2 - 42} y={y0 + 44} width="84" height="32" rx="5" fill={BG} stroke={SEC} strokeWidth="2" /><Txt x={(x0 + x1) / 2} y={y0 + 67} s={fsOf(P)} w={800}>{sign}</Txt></g>
    </g>
  )
}
const SERVICES = ['Sold', 'Fixes and patches', 'Technical support', 'Replacement parts']
// ServiceBars: four services on one time arrow. ends[i] = how far each bar has run (x); caps[i] 0..1; marks at m1 / m2
// k 0..1 = the exam card's tight rows (phones); r 0..1 = the roomy rows of b0–b2, when the bars are the only picture
const barsGeo = (P, k = 0, r = 0) => (P
  ? { x0: 28, x1: 512, m: [230, 412], label: i => [28, mix(mix(152 + 58 * i, 142 + 40 * i, k), 184 + 96 * i, r)], bar: i => [mix(mix(160 + 58 * i, 148 + 40 * i, k), 195 + 96 * i, r), mix(mix(20, 12, k), 34, r)], axis: mix(387, 578, r), flagY: [mix(98, 108, r), mix(124, 136, r)], markY: [mix(132, 146, r), mix(mix(387, 284, k), 578, r)], sw: mix(0.62, 1, r) }
  : { x0: 262, x1: 880, m: [470, 730], label: i => [56, mix(150 + 46 * i, 186 + 70 * i, r)], bar: i => [mix(132 + 46 * i, 162 + 70 * i, r), mix(24, 36, r)], axis: mix(318, 462, r), flagY: [mix(86, 104, r), mix(114, 134, r)], markY: [mix(122, 144, r), mix(mix(318, 300, k), 462, r)], sw: mix(0.78, 1.15, r) })
function ServiceBars({ P, G, labelO = 1, ends, caps = [], hatch = 0, hatch0 = 0, barHi = [], markO = [1, 1], markHi = [0, 0], flags, axisO = 1, ticks = [], coin = 0 }) {
  const fs = fsOf(P)
  return (
    <g data-obj="service bars">
      {Math.max(hatch, hatch0) > 0.001 && (
        <g data-obj="past its date">
          {[0, 1, 2, 3].map(i => { const [y, h] = G.bar(i), xs = []; for (let x = G.m[i ? 1 : 0] + 10; x < G.x1 - 4; x += 16) xs.push(x); return <g key={i} opacity={0.5 * (i ? hatch : hatch0)}>{xs.map(x => <line key={x} x1={x} y1={y + h - 2} x2={Math.min(x + 10, G.x1 - 2)} y2={y + 2} stroke={SEC} strokeWidth="2" />)}</g> })}
        </g>
      )}
      {[0, 1].map(i => (markO[i] > 0.001 ? (
        <g key={i} opacity={markO[i]} data-obj="date mark">
          {markHi[i] > 0.001 && <line x1={G.m[i]} y1={G.markY[0]} x2={G.m[i]} y2={G.markY[1]} stroke={WARN} strokeWidth="12" strokeLinecap="round" opacity={0.4 * markHi[i]} />}
          <line x1={G.m[i]} y1={G.markY[0]} x2={G.m[i]} y2={G.markY[1]} stroke={PURPLE} strokeWidth="2.6" strokeDasharray="7 6" />
        </g>
      ) : null))}
      {SERVICES.map((text, i) => {
        const [y, h] = G.bar(i), e = ends[i], c = clamp(dflt(caps[i], 0))
        return (
          <g key={text}>
            <Txt x={G.label(i)[0]} y={G.label(i)[1]} s={fs} w={800} anchor="start" o={labelO}>{text}</Txt>
            <rect x={G.x0} y={y} width={G.x1 - G.x0} height={h} rx="5" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="3 6" opacity="0.6" />
            {glowR(G.x0, y, Math.max(0, e - G.x0), h, clamp(dflt(barHi[i], 0)), 5, WARN, P ? -1 : 3)}
            {e > G.x0 + 2 && <rect x={G.x0} y={y} width={e - G.x0} height={h} rx="4" fill={`color-mix(in srgb, ${BLUE} 55%, ${SURF})`} stroke={BLUE} strokeWidth="2" />}
            {c > 0.001 && <line x1={e} y1={y - 5} x2={e} y2={y + h + 5} stroke={PRI} strokeWidth="6" strokeLinecap="round" opacity={c} />}
          </g>
        )
      })}
      {flags}
      {axisO > 0.001 && (
        <g opacity={axisO}>
          <ArrowLine pts={[[P ? 28 : 56, G.axis], [P ? 512 : 900, G.axis]]} c={SEC} w={3} />
          {ticks.map((o, i) => (o > 0.001 ? <line key={i} x1={mix(G.m[0], G.m[1], (i + 1) / 4)} y1={G.axis - 9} x2={mix(G.m[0], G.m[1], (i + 1) / 4)} y2={G.axis + 9} stroke={PRI} strokeWidth="2.8" strokeLinecap="round" opacity={o} /> : null))}
          {coin > 0.001 && <StoryGlyph kind="coin" x={mix(G.m[0], G.m[1], 0.625)} y={G.axis - 34 * (1 - coin)} s={0.95} o={clamp(coin * 2)} />}
        </g>
      )}
    </g>
  )
}
function ProductDates({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k)
  const k8 = A.p('#8', 0.4, 0, easeInOut)
  const G = barsGeo(P, k8, 1 - A.p('#3', 0.6, 0, easeInOut)), [m1, m2] = G.m
  // the icon rides the time arrow
  const stops = P ? { a: 62, b: 104, c: 456, d: 478 } : { a: 98, b: 150, c: 790, d: 846 }
  let ix = mix(stops.a, stops.b, A.p('older0', 1.2, 0, easeInOut))
  ix = mix(ix, m1, A.p('selling1', 0.8, 0, easeInOut)); ix = mix(ix, m2, A.p('later2', 1, 0, easeInOut)); ix = mix(ix, stops.c, A.p('month4', 0.7, 0, easeInOut)); ix = mix(ix, stops.d, A.p('keep4', 0.9, 0, easeInOut)); ix = mix(ix, m1, A.p('selling6', 0.7, 0, easeInOut))
  const g1 = A.p('selling1', 0.8, 0, easeInOut), g2 = A.p('continue1', 0.9), g3 = A.p('later2', 1, 0, easeInOut)
  const e1 = mix(G.x0, m1, g1), e2 = mix(mix(e1, mix(m1, m2, 0.45), g2), m2, g3)
  // the warning: read the words, not the letters
  const wordsK = A.p('words3', 0.3) * fo(A, 'second4', 0.3), lettersK = A.p('words3', 0.35, 0.5) * fo(A, 'second4', 0.3)
  const flag = (i, words, k, full, big) => {
    const o = fi(A, 'mix0', 0.3, 0.5 * i), x = G.m[i], W = boldW(words, fsOf(P)) * 0.97, done = on(k), eo = boldW('end of ', fsOf(P)) * 0.97
    return (
      <g key={i} opacity={o}>
        {glowR(x - W / 2 - 4, G.flagY[1] - 17, W + 8, 23, Math.max(pk(A, k, 1.1), i ? wordsK : 0), 6, WARN, 2)}
        <Txt x={x - W / 2} y={G.flagY[1]} s={fsOf(P)} w={800} anchor="start">{done ? words : 'end of'}</Txt>
        {!done && <Bar x={x - W / 2 + eo} y={G.flagY[1]} w={W - eo} />}
        <Txt x={x} y={G.flagY[0]} s={22} w={900} o={fi(A, big, 0.2) * (i ? mix(1, 0.35, lettersK) : 1)} mono>{full}</Txt>
      </g>
    )
  }
  const b3 = fo(A, 'second4', 0.35)
  // memory aid
  const shopBox = P ? mixBox([180, 446, 360, 556], [40, 446, 220, 556], A.p('phone3', 0.4, 0, easeInOut)) : [400, 372, 540, 470]
  const ph = P ? [410, 500] : [730, 420], ring = A.since('phone3') - 0.3, ringing = Number.isFinite(ring) && ring > 0 && ring < 1.8 && b3 > 0
  // on the warning the phone steps aside: the vendor's own names for the FIRST date stand beside the shop
  const aid = fo(A, 'vendors3', 0.3), vc = P ? [248, 446, 512, 556] : [580, 376, 880, 466]
  // the enlarged switch
  const sw = P ? [270, 519] : [480, 418], swO = fi(A, 'second4', 0.35, 0.35) * fo(A, 'paper5', 0.35)
  const swDark = A.p('breaks4', 0.5), out4 = fo(A, 'breaks4', 0.3)
  const pf = P ? [48, 180] : [172, 372], py = sw[1], pStop = mix(pf[0], pf[1] - 38, A.p('fix4', 1, 0, easeInOut))
  const whatif = fi(A, 'second4', 0.25) * fo(A, 'selling6', 0.3)
  const rep = fo(A, 'selling6', 0.35)
  const aud = P ? [28, 424, 512, 582] : [500, 346, 900, 512]
  const audX = (1 - A.p('paper5', 0.45, 0.25, easeInOut)) * (P ? 0 : 60)
  const cards = [['replace it now', 'replace6'], ['plan it', 'plan6'], ['wait until it fails', 'leave6']]
  const cb = i => (P ? [28, 450 + 60 * i, 512, 500 + 60 * i] : [[60, 390, 330, 450], [350, 390, 620, 450], [640, 390, 900, 450]][i])
  const cardsO = fo(A, 'inventory7', 0.3), row = P ? [28, 496, 512, 586] : [60, 396, 900, 452]
  const end8 = 1 - k8
  const rowO = fi(A, 'inventory7', 0.35, 0.3) * end8, wsw = P ? [270, 618] : [260, 423]
  const years = (fi(A, 'four6', 0.2)) * end8, fs = fsOf(P)
  return (
    <g>
      <Tracker P={P} fill={[0]} teaching={0} o={1} />
      <ServiceBars
        P={P} G={G} labelO={mix(0.45, 1, A.p('cycle0', 0.4))} ends={[e1, e2, e2, e2]} caps={[A.p('selling1', 0.2, 0.75), A.p('fixes2', 0.25), A.p('technical2', 0.25), A.p('replacement2', 0.25)]}
        hatch={A.p('replacement2', 0.35, 0.1)} hatch0={A.p('selling1', 0.4, 0.9)} barHi={[Math.max(pk(A, 'selling1', 1.2, 0.5), pk(A, 'life8', 1.6, 0.6)), Math.max(pk(A, 'fixes2', 1), pk(A, 'patches7', 1.6), pk(A, 'patches8', 1)), Math.max(pk(A, 'technical2', 1), pk(A, 'technical8', 1)), Math.max(pk(A, 'replacement2', 1), pk(A, 'replacements8', 1))]}
        markO={[fi(A, 'dates0', 0.3), fi(A, 'dates0', 0.3, 0.25)]} markHi={[Math.max(pk(A, 'eol1', 1.3), pk(A, 'this6b', 1.2), pk(A, 'which7', 1.6), pk(A, 'life8', 1.3)), Math.max(pk(A, 'stops2', 1.3), pk(A, 'second4', 1.4), pk(A, 'support8', 1.3), pk(A, 'date8', 1.4))]}
        flags={[flag(0, 'end of life', 'life0b', 'EOL', 'eol1'), flag(1, 'end of support', 'support0', 'EOS', 'eos2')]}
        axisO={end8} ticks={[0, 1, 2].map(i => A.p('four6', 0.2, i * 0.18))} coin={A.p('budget7', 0.45, 0, backOut)}
      />
      <g opacity={end8}>
        <Sw x={ix} y={G.axis} s={G.sw} t={T} reduced={R} hi={Math.max(pk(A, 'older0', 1.2), pk(A, 'working1', 1.3))} />
        <OkDot x={ix + 40 * G.sw} y={G.axis - 15} r={11} o={fi(A, 'working1', 0.2) * fo(A, 'eos2', 0.3)} />
        <g opacity={fi(A, 'final1', 0.2) * fo(A, 'working1', 0.15)}><circle cx={ix + 40 * G.sw} cy={G.axis - 15} r="13" fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={ix + 40 * G.sw} y={G.axis - 8} s={19} w={900}>?</Txt></g>
      </g>
      {/* the store first, the help last */}
      <g opacity={b3}>
        <Shop P={P} box={shopBox} o={fi(A, 'store3', 0.35)} signO={fi(A, 'store3', 0.2, 0.4)} />
        <g opacity={aid}>
          <Cap P={P} x={(shopBox[0] + shopBox[2]) / 2} y={P ? 586 : 500} text="1 · store" w={800} o={fi(A, 'store3', 0.2, 0.3)} hi={pk(A, 'last3', 1.4)} />
          <g opacity={fi(A, 'phone3', 0.3)}>
            <g transform={`translate(${ph[0] + (ringing && !R ? 3 * Math.sin(ring * 46) : 0)} ${ph[1]}) scale(2.3)`}><Glyph kind="deskphone" c={PRI} /></g>
            {ringing && <path d={`M ${ph[0] - 56} ${ph[1] - 34} q -12 22 0 44 M ${ph[0] + 56} ${ph[1] - 34} q 12 22 0 44`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
            <XBadge x={ph[0] + 44} y={ph[1] - 34} s={0.85} o={fi(A, 'phone3', 0.25, 1.4)} tone="neutral" />
            <Cap P={P} x={ph[0]} y={P ? 586 : 500} text="2 · help" w={800} o={fi(A, 'phone3', 0.2, 0.3)} hi={pk(A, 'last3', 1.4)} />
          </g>
          <ArrowLine pts={P ? [[232, 503], [308, 503]] : [[556, 420], [644, 420]]} p={A.p('first3', 0.3)} o={fi(A, 'first3', 0.1)} />
        </g>
        {/* the shop is the first date: the two names mean the same day */}
        <path d={dOf(partialPts(P ? [[m1, 394], [m1, 422], [130, 422], [130, 444]] : [[m1, 328], [m1, 370]], Math.max(0.01, A.p('sale3', 0.5))))} fill="none" stroke={PURPLE} strokeWidth="2.6" strokeDasharray="7 6" opacity={fi(A, 'sale3', 0.1)} />
        <Card P={P} box={vc} warn={1} o={fi(A, 'vendors3', 0.3, 0.25)}>
          <Txt x={vc[0] + 20} y={vc[1] + (P ? 34 : 33)} s={fs} w={700} fill={SEC} anchor="start">some vendors</Txt>
          {glowR(vc[0] + 16, vc[1] + (P ? 64 : 54), boldW('end of sale', 22) + 8, 26, Math.max(pk(A, 'sale3', 1.1), wordsK), 6, WARN, 2)}
          <Txt x={vc[0] + 20} y={vc[1] + (P ? 84 : 74)} s={22} w={800} anchor="start" o={fi(A, 'sale3', 0.2)}>end of sale</Txt>
          <Txt x={vc[2] - 20} y={vc[1] + (P ? 84 : 74)} s={24} w={900} mono anchor="end" fill={WARN} o={fi(A, 'eos3', 0.2) * mix(1, 0.35, lettersK)}>EOS</Txt>
        </Card>
      </g>
      {/* why the second date matters */}
      <WhatIf o={whatif} />
      <Sw x={sw[0]} y={sw[1]} s={P ? 1.3 : 1.45} o={swO} t={T} reduced={R} dark={swDark} crack={A.p('vulnerability4', 0.3)} />
      <Cap P={P} x={sw[0]} y={P ? 580 : 480} text="CoreSW" w={800} o={swO} />
      <Cap P={P} x={P ? 440 : 800} y={P ? 434 : 362} text="+ 1 month" w={800} o={fi(A, 'month4', 0.2) * fo(A, 'keep4', 0.25)} />
      <g opacity={fi(A, 'fix4', 0.2) * out4}>
        <line x1={pf[0]} y1={py} x2={pf[1]} y2={py} stroke={SEC} strokeWidth="2.6" strokeDasharray="7 6" />
        <Stone x={pStop} y={py} r={20} />
        <XBadge x={pf[1] - 6} y={py} s={0.75} o={A.p('fix4', 0.25, 0.95)} tone="neutral" />
      </g>
      <g opacity={fi(A, 'open4', 0.2) * out4}>
        <ArrowLine pts={P ? [[402, 518], [350, 518]] : [[632, 418], [572, 418]]} p={A.p('open4', 0.3)} c={WARN} />
        <Cap P={P} x={P ? 408 : 640} y={P ? 524 : 424} text="attackers" anchor="start" w={800} />
      </g>
      <g opacity={fi(A, 'replacement4', 0.3) * fo(A, 'paper5', 0.35)}>
        <Card P={P} box={P ? [170, 594, 370, 640] : [660, 384, 860, 452]} text="no replacement" dash={1} />
        <XBadge x={P ? 368 : 858} y={P ? 597 : 387} s={0.85} tone="neutral" />
      </g>
      {/* the paper cost */}
      <DocSheet P={P} o={fi(A, 'paper5', 0.35, 0.25) * rep} box={[aud[0] + audX, aud[1], aud[2] + audX, aud[3]]} kind="blank" title="Audit report" dense keyW={P ? 150 : 104}
        rows={[{ k: 'item', v: 'core switch', p: tp(A, 'unsupported5', 'core switch') }, { k: 'support', v: 'ended', p: tp(A, 'unsupported5', 'ended', 0.5) }, { k: 'fix by', bars: 1, p: A.p('fix5', 0.3) }]}>
        <g opacity={fi(A, 'finding5', 0.12)} transform={`translate(${aud[2] + audX - (P ? 96 : 92)} ${aud[1] + 84}) rotate(-5) scale(${mix(1.3, 1, A.p('finding5', 0.25))})`} data-obj="finding stamp"><rect x="-50" y="-19" width="100" height="38" rx="5" fill={tint(WARN, 18)} stroke={WARN} strokeWidth="3" /><Txt x={0} y={7} s={20} w={900}>finding</Txt></g>
      </DocSheet>
      <Sw x={wsw[0]} y={wsw[1]} s={P ? 1.2 : 1.35} t={T} reduced={R} o={fi(A, 'broken5', 0.3) * rep} />
      <OkDot x={wsw[0] + (P ? 66 : 74)} y={wsw[1] - 22} r={12} o={fi(A, 'broken5', 0.3) * rep} />
      {/* you decide */}
      <Cap P={P} x={m1} y={P ? 434 : 362} text="this year" w={800} o={fi(A, 'selling6', 0.2, 0.4) * end8} hi={pk(A, 'this6b', 1.2)} />
      <Cap P={P} x={m2} y={P ? 434 : 362} text="+ 4 years" w={800} o={years} />
      {cards.map(([text, k], i) => <Card key={k} P={P} box={cb(i)} text={text} o={fi(A, k, 0.25) * cardsO} ok={i === 1 ? A.p('plan7', 0.25) : 0} dim={i === 1 ? 0 : A.p('plan7', 0.35)} />)}
      <g opacity={rowO} data-obj="inventory row">
        {glowR(row[0], row[1], row[2] - row[0], row[3] - row[1], pk(A, 'inventory7', 1.2, 0.3), 10)}
        <rect x={row[0]} y={row[1]} width={row[2] - row[0]} height={row[3] - row[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <DocIcon kind="inventory" x={row[0] + 32} y={(row[1] + row[3]) / 2} s={0.9} />
        {P
          ? <><Txt x={88} y={530} s={fs} w={800} anchor="start">CoreSW</Txt>{[['EOL', 88], ['EOS', 268]].map(([a, x]) => <g key={a}><Txt x={x} y={566} s={fs} w={700} anchor="start" fill={SEC}>{a}</Txt><Txt x={x + 50} y={566} s={fs} w={800} anchor="start" o={fi(A, 'inventory7', 0.2, a === 'EOL' ? 0.6 : 1)}>{a === 'EOL' ? 'this year' : '+ 4 years'}</Txt></g>)}</>
          : <><Txt x={128} y={431} s={fs} w={800} anchor="start">CoreSW</Txt>{[['EOL', 330], ['EOS', 560]].map(([a, x]) => <g key={a}><Txt x={x} y={431} s={fs} w={700} anchor="start" fill={SEC}>{a}</Txt><Txt x={x + 54} y={431} s={fs} w={800} anchor="start" o={fi(A, 'inventory7', 0.2, a === 'EOL' ? 0.6 : 1)}>{a === 'EOL' ? 'this year' : '+ 4 years'}</Txt></g>)}</>}
        <OkDot x={row[2] - 30} y={(row[1] + row[3]) / 2} r={12} o={A.p('method7', 0.25)} />
      </g>
      <g opacity={fi(A, 'budget7', 0.2, 0.3) * end8}>
        {P && <line x1={mix(m1, m2, 0.625)} y1={402} x2={mix(m1, m2, 0.625)} y2={450} stroke={PRI} strokeWidth="2.2" />}
        <Cap P={P} x={P ? 344 : 620} y={P ? 470 : 362} text="order here" w={800} />
      </g>
    </g>
  )
}

// ====================================================================================================================
// 3 · retire: retire-switch
// ====================================================================================================================
const RecycleMark = ({ x, y, s = 1, c = PRI, o = 1 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" data-obj="recycle mark">
    {[0, 120, 240].map(a => <path key={a} transform={`rotate(${a})`} d="M -9 -8 L 0 -20 L 9 -7 M 10 -15 L 9.5 -6 L 1 -8" />)}
  </g>
) : null)
function Cart({ box, o = 1 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2
  return <g opacity={o} data-obj="recycling cart"><path d={`M ${x0 + 4} ${y0 + 10} L ${x1 - 4} ${y0 + 10} L ${x1 - 16} ${y1 - 10} L ${x0 + 16} ${y1 - 10} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><path d={`M ${x0} ${y0 + 5} L ${x1} ${y0 + 5}`} stroke={PRI} strokeWidth="5" strokeLinecap="round" />{[x0 + 26, x1 - 26].map(x => <circle key={x} cx={x} cy={y1 - 6} r="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />)}<RecycleMark x={cx} y={(y0 + y1) / 2 + 2} s={0.95} c={OK} /></g>
}
function Truck({ box, o = 1 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, w = x1 - x0, cx = x0 + w * 0.66, by = y1 - 20
  return (
    <g opacity={o} data-obj="recycler truck">
      <rect x={x0} y={y0} width={w * 0.64} height={by - y0} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <path d={`M ${cx} ${y0 + 40} L ${x1 - 34} ${y0 + 40} L ${x1} ${y0 + 78} L ${x1} ${by} L ${cx} ${by} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={`M ${cx + 12} ${y0 + 52} L ${x1 - 38} ${y0 + 52} L ${x1 - 16} ${y0 + 78} L ${cx + 12} ${y0 + 78} Z`} fill={tint(BLUE, 24)} stroke={SEC} strokeWidth="2" strokeLinejoin="round" />
      {[x0 + w * 0.2, x0 + w * 0.82].map(x => <g key={x}><circle cx={x} cy={by} r="18" fill={SURF} stroke={PRI} strokeWidth="3" /><circle cx={x} cy={by} r="6" fill={SEC} /></g>)}
      <RecycleMark x={x0 + w * 0.32} y={(y0 + by) / 2} s={1.5} c={OK} />
    </g>
  )
}
// a wall-calendar page: the month's name under a bar with two rings
function MonthPage({ box, text, P, o = 1, turn = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2
  return (
    <g opacity={o} data-obj="calendar page">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 8)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <path d={`M ${x0} ${y0 + 26} L ${x1} ${y0 + 26}`} stroke={PRI} strokeWidth="2.2" />
      {[x0 + 28, x1 - 28].map(x => <path key={x} d={`M ${x} ${y0 - 6} L ${x} ${y0 + 12}`} stroke={PRI} strokeWidth="4" strokeLinecap="round" />)}
      <Txt x={cx} y={y0 + 56} s={fsOf(P)} w={900} o={clamp(turn * 2 - 1)}>{text}</Txt>
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={x0 + 18 + i * (x1 - x0 - 48) / 4} y={y1 - 20} width="11" height="8" rx="2" fill={SEC} opacity="0.55" />)}
    </g>
  )
}
// StepWords: five numbered circles; `rise` 0..1 carries them to the middle, where each word is written large
export const RETIRE_WORDS = ['ticket', 'copy', 'erase', 'remove', 'recycle']
function StepWords({ P, words = [], cur, hi = [], rise = 0, big = [], o = 1 }) {
  if (!(o > 0.001)) return null
  const k = clamp(rise)
  return (
    <g opacity={o} data-obj="five steps">
      {RETIRE_WORDS.map((w, i) => {
        const a = P ? [61 + 104.5 * i, 603] : [138 + 146 * i, 481], b = P ? [158, 199 + 56 * i] : [160 + 160 * i, 212], c = lerp(a, b, k)
        const on = cur === i, wp = clamp(dflt(words[i], 0)), bg = clamp(dflt(big[i], 0)), r = mix(P ? 15 : 18, P ? 20 : 25, k)
        return (
          <g key={w}>
            {dflt(hi[i], 0) > 0.001 && <circle cx={c[0]} cy={c[1]} r={r + 8} fill={WARN} opacity={0.4 * clamp(hi[i])} />}
            <circle cx={c[0]} cy={c[1]} r={r} fill={on && k < 0.5 ? tint(PURPLE, 26) : wp > 0.5 || k > 0.5 ? tint(PURPLE, 13) : SURF} stroke={on || wp > 0.5 || k > 0.5 ? PURPLE : SEC} strokeWidth={on ? 3 : 2.2} />
            <Txt x={c[0]} y={c[1] + 7 + k} s={mix(fsOf(P), P ? 22 : 26, k)} w={900} fill={on || wp > 0.5 || k > 0.5 ? PRI : SEC}>{String(i + 1)}</Txt>
            {!P && <Txt x={c[0] + 26} y={c[1] + 7} s={20} w={800} anchor="start" o={wp * clamp(1 - k * 4)}>{w}</Txt>}
            {P && <Txt x={c[0]} y={642} s={19} w={on ? 800 : 700} fill={on ? PRI : SEC} o={wp * clamp(1 - k * 4)}>{w}</Txt>}
            {bg > 0.001 && k > 0.9 && (P ? <Lt x={b[0] + 38} y={b[1] + 9} s={27} w={900} anchor="start" o={bg}>{w}</Lt> : <Lt x={b[0]} y={274} s={31} w={900} o={bg}>{w}</Lt>)}
          </g>
        )
      })}
    </g>
  )
}
// RecordWall: the seven records that still name the switch. cards[i] = { name (0..1), fall (0..1: its SW1 line drops), hi, o, done, extra }
const WALL = [['Monitoring', 'blank'], ['Backup job', 'backup'], ['Firewall · DNS', 'config'], ['Diagrams', 'logical'], ['Licenses', 'sla'], ['IPAM', 'ipam'], ['Inventory', 'inventory']]
const wallBox = (P, i) => { const c = i % 2, r = (i - c) / 2; return P ? [28 + 250 * c, 230 + 76 * r, 262 + 250 * c, 296 + 76 * r] : [470 + 226 * c, 104 + 84 * r, 682 + 226 * c, 176 + 84 * r] }
function RecIcon({ i, ...q }) {
  const w = { fill: 'none', stroke: PRI, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (i !== 0 && i !== 4) return <DocIcon kind={WALL[i][1]} {...q} />
  return <g><DocIcon kind="blank" {...q} />{dflt(q.o) > 0.001 && <g opacity={dflt(q.o)} transform={`translate(${q.x} ${q.y}) scale(${dflt(q.s)})`}>{i ? <><path d="M -5 9 L -7 17 L 0 14 L 7 17 L 5 9" {...w} /><circle cx="0" cy="3" r="7" {...w} /></> : <path d="M -14 5 L -7 5 L -3 -5 L 3 14 L 7 5 L 14 5" {...w} />}</g>}</g>
}
function RecordWall({ P, o = 1, cards = [], fold = 0, to = [0, 0], lineHi = 0 }) {
  if (!(o > 0.001)) return null
  const k = clamp(fold), fs = fsOf(P)
  return (
    <g data-obj="record wall">
      {WALL.map(([name], i) => {
        const c = cards[i] || {}, b = wallBox(P, i), m = mid(b), oo = o * clamp(dflt(c.o, 1)) * (1 - clamp(k * 1.5 - 0.3))
        if (!(oo > 0.001)) return null
        const f = clamp(dflt(c.fall, 0)), nm = clamp(dflt(c.name, 0)), h = b[3] - b[1], y1 = b[1] + h / 2 - 7, y2 = b[1] + h / 2 + 21, tx = b[0] + 54
        return (
          <g key={name} opacity={oo} transform={k > 0 ? `translate(${(k * (to[0] - m[0])).toFixed(1)} ${(k * (to[1] - m[1])).toFixed(1)})` : undefined}>
            {glowR(b[0], b[1], b[2] - b[0], h, clamp(dflt(c.hi, 0)), 9, WARN, 2)}
            <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={h} rx="9" fill={SURF} stroke={f > 0.9 ? OK : PRI} strokeWidth="2.2" />
            <RecIcon i={i} x={b[0] + 29} y={b[1] + h / 2} s={0.82} />
            <Bar x={tx} y={y1} w={104 * (1 - nm)} o={1 - nm} />
            <Txt x={tx} y={y1} s={fs} w={800} anchor="start" o={nm}>{name}</Txt>
            {f < 0.99 && (
              <g opacity={1 - f} transform={f > 0 ? `translate(0 ${(26 * f * f).toFixed(1)}) rotate(${(10 * f).toFixed(1)} ${tx} ${y2})` : undefined}>
                {lineHi > 0.001 && glowR(tx - 3, y2 - 17, 46, 22, lineHi, 5, WARN, 1)}
                <Txt x={tx} y={y2} s={fs} w={700} anchor="start">SW1</Txt>
                {f > 0.02 && <line x1={tx - 3} y1={y2 - 7} x2={tx + 42} y2={y2 - 7} stroke={PRI} strokeWidth="2.4" />}
              </g>
            )}
            {c.extra}
          </g>
        )
      })}
    </g>
  )
}
// a server's disk; mode data / zeros / blank / shred on 0..1 each
function Disk({ box, P, o = 1, zeros = 0, blank = 0, shred = 0, chip = 0, wave = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, w = x1 - x0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = w * 0.38
  const body = (
    <g>
      <rect x={x0} y={y0} width={w} height={y1 - y0} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <circle cx={cx} cy={cy} r={r} fill={blank > 0.5 ? BG : tint(SEC, 12)} stroke={SEC} strokeWidth="2.2" />
      {[0.86, 0.66, 0.46].map((k, j) => <circle key={k} cx={cx} cy={cy} r={r * k} fill="none" stroke={SEC} strokeWidth="6" strokeDasharray={['16 7 30 9', '11 6 22 8', '14 7'][j]} opacity={0.8 * (1 - Math.max(zeros, blank))} />)}
      <circle cx={cx} cy={cy} r={r * 0.16} fill={SURF} stroke={SEC} strokeWidth="2" opacity={1 - zeros} />
    </g>
  )
  const n = 6, sw = w / n
  return (
    <g opacity={o} data-obj="disk">
      {glowR(x0, y0, w, y1 - y0, hi, 12)}
      {shred > 0.001
        ? Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`translate(${((i - 2.5) * 3 * shred).toFixed(1)} ${((i % 2 ? 9 : -5) * shred).toFixed(1)})`}>
            <rect x={x0 + i * sw} y={y0} width={sw - 2.4 * shred} height={y1 - y0} rx="2" fill={SURF} stroke={PRI} strokeWidth="2.2" />
            {[0.24, 0.42, 0.6, 0.76].map((k, j) => (Math.abs(i - 2.5) < 2.4 - Math.abs(j - 1.5) * 0.5 ? <rect key={k} x={x0 + i * sw + 4} y={y0 + k * (y1 - y0) + (i * 5) % 9} width={sw - 10} height="6" rx="2" fill={SEC} opacity="0.6" /> : null))}
          </g>
        ))
        : body}
      {zeros > 0.001 && [-1, 0, 1].flatMap(a => [-1, 0, 1].map(b => { const i = (b + 1) * 3 + a + 1; return zeros * 9 > i ? <Txt key={`${a}${b}`} x={cx + a * r * 0.52} y={cy + b * r * 0.5 + 7} s={fsOf(P)} w={800} mono>0</Txt> : null }))}
      {wave > 0.001 && wave < 0.999 && <circle cx={cx} cy={cy} r={r * wave} fill="none" stroke={BLUE} strokeWidth="5" opacity={1 - wave * 0.5} />}
      {chip > 0.001 && <g opacity={chip} data-obj="built-in erase chip"><rect x={cx - 13} y={cy - 13} width="26" height="26" rx="4" fill={SURF} stroke={BLUE} strokeWidth="3" />{[-7, 0, 7].map(d => <path key={d} d={`M ${cx + d} ${cy - 20} L ${cx + d} ${cy - 15} M ${cx + d} ${cy + 15} L ${cx + d} ${cy + 20}`} stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />)}</g>}
    </g>
  )
}
const Microscope = ({ box, o = 1 }) => {
  if (!(o > 0.001)) return null
  const cx = (box[0] + box[2]) / 2, k = (box[3] - box[1]) / 100
  return <g opacity={o} transform={`translate(${cx} ${(box[1] + box[3]) / 2}) scale(${Math.min(1.2, k)})`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" data-obj="microscope"><path d="M -24 42 L 24 42" strokeWidth="6" /><path d="M 8 40 Q 34 14 12 -12" fill="none" strokeWidth="4" /><path d="M -22 22 L 6 22" strokeWidth="4" /><g transform="rotate(-24)"><rect x="-9" y="-46" width="18" height="44" rx="3" /><rect x="-6" y="-56" width="12" height="10" rx="2" /><rect x="-5" y="-2" width="10" height="12" rx="2" /></g></g>
}
const Seal = ({ x, y, o = 1, strike = 0 }) => (o > 0.001 ? <g opacity={o} data-obj="seal"><path d={`M ${x - 6} ${y + 8} L ${x - 9} ${y + 22} L ${x} ${y + 17} L ${x + 9} ${y + 22} L ${x + 6} ${y + 8}`} fill={SURF} stroke={PURPLE} strokeWidth="2.2" strokeLinejoin="round" /><circle cx={x} cy={y} r="11" fill={tint(PURPLE, 24)} stroke={PURPLE} strokeWidth="2.4" />{strike > 0.001 && <line x1={x - 16} y1={y + 16} x2={mix(x - 16, x + 16, strike)} y2={mix(y + 16, y - 14, strike)} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />}</g> : null)
const CONF_LINES = ['enable secret ▮▮▮▮', 'key ▮▮▮▮', 'snmp-server community ▮▮▮▮', 'VPN secret ▮▮▮▮', 'password 7 ▮▮▮▮']
function RetireSwitch({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k), fs = fsOf(P)
  // SW1's place in each part
  const S = P ? { b0: [260, 141], b1: [270, 141], b2: [108, 136], b3: [270, 141], b6: [270, 141], end: [270, 250] } : { b0: [210, 218], b1: [210, 218], b2: [200, 228], b3: [140, 182], b6: [210, 162], end: [560, 200] }
  let sp = lerp(S.b0, S.b1, A.p('decommissioning1', 0.4, 0, easeInOut)); sp = lerp(sp, S.b2, A.p('one2', 0.45, 0, easeInOut)); sp = lerp(sp, S.b3, A.p('three3', 0.45, 0, easeInOut)); if (on('four6')) sp = S.b6
  const ride = A.p('recycler9', 1, 0.45, easeInOut); sp = lerp(sp, S.end, ride)
  const sO = fo(A, 'two4', 0.3) + fi(A, 'four6', 0.35, 0.3) * (1 - A.p('recycler9', 0.25, 1.3))
  const labY = P ? (on('one2') && !on('three3') ? 60 : 57) : on('four6') ? 60 : 62
  const b0o = fo(A, 'decommissioning1', 0.35), b2o = fo(A, 'three3', 0.3), b3o = fo(A, 'two4', 0.3), b4o = fo(A, 'disk5', 0.3), b5o = fo(A, 'four6', 0.3)
  const cal = P ? [28, 100, 148, 190] : [460, 130, 580, 240], nb = P ? [180, 256, 340, 326] : [640, 180, 800, 250], cart = P ? [210, 488, 330, 576] : [760, 360, 860, 444]
  const path = P ? [[270, 372], [270, 480]] : [[210, 330], [210, 412], [752, 412]]
  const hand = P ? [378, 146] : [330, 222]
  // the wall
  const pillAt = P ? [270, 537] : [777, 94]
  const wallO = on('four6') ? (P ? fi(A, 'four6', 0.35, 0.3) * (1 - A.p('copy6', 0.3) + A.p('firewall7', 0.35, 0.25)) : fi(A, 'four6', 0.35, 0.3)) : fi(A, 'records1', 0.3) * fo(A, 'three3', 0.3)
  const fall = k => A.p(k, 0.5, 0.25, lin), nm = k => fi(A, k, 0.2), wb = i => wallBox(P, i), out5 = fo(A, 'two8', 0.35)
  const alarm = A.since('alarm6'), ringing = Number.isFinite(alarm) && alarm > 0 && alarm < 0.9
  const c1 = wb(0), c4 = wb(3), c5 = wb(4)
  const wall = [
    { name: nm('monitoring6'), fall: fall('monitoring6'), hi: Math.max(pk(A, 'monitoring6', 1), pk(A, 'alarm6', 1)), extra: <g transform={`translate(${c1[2] - 24} ${c1[1] + (P ? 44 : 46)}) rotate(${ringing && !R ? 14 * Math.sin(alarm * 40) : 0}) scale(0.72)`} opacity={fi(A, 'alarm6', 0.15) * mix(1, 0.45, A.p('alarm6', 0.3, 0.95))}><Glyph kind="bell" c={ringing ? WARN : PRI} /></g> },
    { name: nm('skips6'), fall: fall('skips6'), hi: pk(A, 'skips6', 1) },
    { name: nm('firewall7'), fall: fall('firewall7'), hi: pk(A, 'firewall7', 1.2, 0.2) },
    { name: nm('diagrams7'), fall: fall('diagrams7'), hi: pk(A, 'diagrams7', 1), extra: <g opacity={fi(A, 'diagrams7', 0.15)} data-obj="mini diagram">{[[0, 0], [1, 0], [0.5, 1]].map(([a, b], i) => { const x = c4[2] - 50 + a * 32, y = c4[1] + (P ? 33 : 38) + b * 20; const g = i === 1 ? 1 - A.p('diagrams7', 0.4, 0.5) : 1; return <g key={i} opacity={g}>{i === 1 && <line x1={x - 11} y1={y} x2={x - 24} y2={y} stroke={SEC} strokeWidth="2" />}<rect x={x - 10} y={y - 6} width="20" height="12" rx="2.5" fill={SURF} stroke={PRI} strokeWidth="2" /></g> })}</g> },
    { name: nm('licenses7'), fall: fall('licenses7'), hi: Math.max(pk(A, 'licenses7', 1), pk(A, 'certificates7', 1)), extra: <g><g opacity={fi(A, 'licenses7', 0.15) * fo(A, 'certificates7', 0.2)} transform={`translate(${c5[2] - 66 + 34 * A.p('licenses7', 0.6, 0.4, easeInOut)} ${c5[1] + (P ? 44 : 48)})`} data-obj="license tag"><path d="M -14 -8 L 6 -8 L 14 0 L 6 8 L -14 8 Z" fill={tint(PURPLE, 20)} stroke={PURPLE} strokeWidth="2.2" strokeLinejoin="round" /><circle cx="6" cy="0" r="2" fill={PURPLE} /></g><Seal x={c5[2] - 26} y={c5[1] + (P ? 24 : 26)} o={fi(A, 'certificates7', 0.15)} strike={A.p('certificates7', 0.3, 0.4)} /><Txt x={c5[0] + 54} y={c5[1] + (P ? 54 : 57)} s={fs} w={700} anchor="start" o={fi(A, 'certificates7', 0.2)}>certificate</Txt><line x1={c5[0] + 50} y1={c5[1] + (P ? 47 : 50)} x2={c5[0] + 50 + 104 * A.p('certificates7', 0.3, 0.4)} y2={c5[1] + (P ? 47 : 50)} stroke={PRI} strokeWidth="2.4" opacity={A.p('certificates7', 0.05, 0.4)} /></g> },
    { o: 1 }, { o: 1 },
  ].map((c, i) => ({ ...c, o: i < 5 ? out5 : fo(A, 'two8', 0.3) }))
  const wordsOn = ['ticket2', 'backup2', 'three3', 'four6', 'recycler9'], steps = ['one2', 'two2', 'three3', 'four6', 'recycler9']
  const cur = steps.reduce((a, k, i) => (on(k) ? i : a), -1), rise = A.p('five9c', 0.55, 0.15, easeInOut)
  // the backup copy
  const cpA = [sp[0] - 60, sp[1] - 40], cpB = P ? [48, 344] : [140, 306], cpk = A.p('backup2', 0.7, 0, easeInOut), cp = lerp(cpA, cpB, cpk), srv = P ? [330, 398] : [420, 358]
  const NS = P ? [410, 136] : [520, 228], nsIn = A.p('goes2', 0.5, 0, easeInOut), cab = A.p('moves2', 0.9, 0, easeInOut)
  // b3
  const st = P ? [72, 156] : [98, 362], sheet = P ? [28, 222, 512, 504] : [330, 96, 900, 440], pitch = P ? 48 : 60, dg = i => sheet[1] + 72 + pitch * i
  const lit = ['passwords3', 'keys3', 'community3', 'vpn3', 'scrambled3']
  // b4
  const K1 = P ? [28, 110, 234, 230] : [120, 130, 300, 240], K2 = P ? [278, 110, 234, 230] : [480, 130, 300, 240]
  const lose1 = i => clamp((A.since('miss4') - i * 0.06) / 0.35), lose2 = i => clamp((A.since('both5') - i * 0.12) / 0.5)
  const tabs = [K1, K2].map((K, i) => { const o = fi(A, i ? 'separate4' : 'saved4', 0.2) * b4o, tx = on('blank5') ? 'Switch' : 'SW1', w = boldW(tx, fs) + 20; return <g key={i} opacity={o} data-obj="tab"><path d={`M ${K[0] + 12} ${K[1]} L ${K[0] + 12} ${K[1] - 20} Q ${K[0] + 12} ${K[1] - 26} ${K[0] + 18} ${K[1] - 26} L ${K[0] + 6 + w} ${K[1] - 26} Q ${K[0] + 12 + w} ${K[1] - 26} ${K[0] + 12 + w} ${K[1] - 20} L ${K[0] + 12 + w} ${K[1]}`} fill={on('blank5') ? tint(OK, 14) : SURF} stroke={PRI} strokeWidth="2" /><Txt x={K[0] + 12 + w / 2} y={K[1] - 6} s={fs} w={800}>{tx}</Txt></g> })
  const thief = P ? [400, 440] : [856, 316]
  // b5
  const db = i => (P ? [28 + 172 * i, 130, 168 + 172 * i, 270] : [120 + 290 * i, 134, 280 + 290 * i, 294]), disksO = fi(A, 'disk5', 0.35, 0.25) * b5o
  // b6 safe
  const sf = P ? [130, 230, 410, 500] : [100, 256, 320, 440], sm = mid(sf), safeO = fo(A, 'firewall7', 0.3), door = A.p('locked6', 0.6, 0.7, easeInOut)
  const cw = P ? 110 : 92, ch = P ? 100 : 84
  // b8
  const grow = A.p('two8', 0.5, 0.1, easeInOut), out8 = fo(A, 'recycler9', 0.35)
  const ip = mixBox(wallBox(P, 5), P ? [28, 220, 512, 384] : [420, 104, 900, 254], grow), iv = mixBox(wallBox(P, 6), P ? [28, 400, 512, 568] : [420, 274, 900, 440], grow)
  const big = grow > 0.95 ? 1 : 0
  const er = P ? [440, 478] : [820, 352]
  const askAt = P ? lerp([440, 540], [392, 540], A.p('ask8', 0.4)) : lerp([350, 355], [366, 355], A.p('ask8', 0.4))
  // b9–b10
  const lab = P ? undefined : 40, wordsHi = i => (on('five9c') ? pk(A, ['ticket9', 'copy9', 'erase9', 'remove9', 'recycle9'][i], 0.7) : 0) + (i === 2 ? pk(A, 'erase10', 1.2) : 0) + pk(A, steps[i], 1)
  const old = P ? [270, 501] : [480, 343], oldBars = clamp((A.since('erase10') - 0.1) / 0.6)
  return (
    <g>
      <Tracker P={P} fill={[A.p('record10', 0.35)]} teaching={0} />
      {/* b0: the mistake */}
      <g opacity={b0o}>
        <Cap P={P} x={P ? 270 : 210} y={P ? 98 : 170} text="support ends: May" w={800} o={fi(A, 'may0', 0.2)} hi={pk(A, 'may0', 1)} />
        <Cap P={P} x={P ? 270 : 210} y={P ? 224 : 308} text="the original switch" w={600} fill={SEC} />
        <MonthPage P={P} box={cal} text={on('march0') ? 'March' : 'January'} o={fi(A, 'january0', 0.3)} turn={on('march0') ? A.p('march0', 0.35) : 1} hi={pk(A, 'march0', 1)} />
        <g opacity={fi(A, 'january0', 0.3, 0.3)}>
          <rect x={nb[0]} y={nb[1]} width={nb[2] - nb[0]} height={nb[3] - nb[1]} rx="8" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" opacity={1 - A.p('march0', 0.3, 0.2)} />
          <Cap P={P} x={(nb[0] + nb[2]) / 2} y={P ? 354 : 280} text={on('march0') ? 'it’s here' : 'ordered'} w={800} />
        </g>
        <Sw x={(nb[0] + nb[2]) / 2} y={mix(mid(nb)[1] - 26, mid(nb)[1], A.p('march0', 0.45, 0.2, backOut))} s={1.42} o={fi(A, 'march0', 0.3, 0.2)} led={0} />
        <path d={P ? `M 340 150 Q 356 152 366 148` : `M 290 224 Q 302 230 314 224`} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" opacity={fi(A, 'plug0', 0.2)} />
        <g opacity={fi(A, 'plug0', 0.25)} transform={`translate(${hand[0] + 8 * pk(A, 'plug0', 1, 0.3)} ${hand[1]}) scale(-1.35 1.35)`}><ShopGlyph kind="hand" c={WARN} /></g>
        <Cart box={cart} o={fi(A, 'recycling0', 0.25)} />
        <ArrowLine pts={path} p={A.p('recycling0', 0.35)} o={fi(A, 'recycling0', 0.1)} c={WARN} dash />
        <XBadge x={P ? 270 : 480} y={P ? 420 : 412} s={1.15} o={fi(A, 'mistake0', 0.2)} tone="neutral" />
      </g>
      {/* SW1 */}
      <Sw x={sp[0]} y={sp[1]} s={P ? 1.42 : 1.48} o={clamp(sO)} t={T} reduced={R} led={on('four6') ? 0 : 1 - A.p('backup2', 0.4, 1.7)} dark={on('four6') ? 0.75 * fo(A, 'recycler9', 0.3) : 0} pad={fi(A, 'secrets1', 0.25) * fo(A, 'one2', 0.3)} hi={Math.max(pk(A, 'sw10', 1.2), pk(A, 'two1', 1.2), pk(A, 'secrets1', 1.1))} />
      <Cap P={P} x={sp[0]} y={sp[1] + labY} text="SW1" w={800} o={clamp(sO) * fo(A, 'recycler9', 0.3)} hi={pk(A, 'sw10', 1.2)} />
      <Cap P={P} x={P ? 270 : 210} y={P ? 98 : 130} text="decommissioning" s={P ? 22 : 24} w={900} p={A.p('decommissioning1', 0.6, 0.3, lin)} o={on('decommissioning1') ? fo(A, 'one2', 0.3) : 0} />
      {!on('records1') && (() => { const a = wallBox(P, 0), z = wallBox(P, 5), k = pk(A, 'two1', 1.4, 0.2); return k > 0.001 ? <rect x={a[0]} y={a[1]} width={z[2] - a[0]} height={z[3] - a[1] + (P ? 76 : 84)} rx="14" fill={tint(WARN, 6)} stroke={WARN} strokeWidth="2.4" strokeDasharray="9 7" opacity={k} /> : null })()}
      <RecordWall P={P} o={wallO} cards={on('four6') ? wall : WALL.map((_, i) => ({ o: fi(A, 'records1', 0.2, i * 0.09) }))} fold={on('four6') ? 0 : A.p('one2', 0.55, 0, easeInOut)} to={pillAt} lineHi={A.p('exists1', 0.3) * (on('one2') ? 0 : 1)} />
      <Pill x={pillAt[0]} y={pillAt[1]} text="7 records still say SW1" w={boldW('7 records still say SW1') * 0.88} o={fi(A, 'one2', 0.3, 0.35) * b2o} />
      {/* b2 */}
      <g opacity={b2o}>
        <Ticket P={P} o={fi(A, 'ticket2', 0.3)} form="card" box={P ? [28, 222, 512, 322] : [616, 122, 906, 222]} no="Replace SW1" keyW={P ? 80 : 60} hi={pk(A, 'together2', 1.4)} rows={[{ k: 'when', v: 'a Sunday in March', p: tp(A, 'sunday2', 'a Sunday in March'), kP: on('when2') ? 1 : 0, hi: pk(A, 'when2', 1) }]} />
        <Sw x={NS[0]} y={NS[1]} s={P ? 1.42 : 1.48} o={nsIn} t={T} reduced={R} led={cab} />
        <Cap P={P} x={NS[0]} y={NS[1] + (P ? 60 : 62)} text="new switch" w={800} o={nsIn} />
        <g opacity={fi(A, 'one2', 0.3, 0.4)} data-obj="three cables">
          {[-30, 0, 30].map((dx, i) => { const k = clamp(A.p('moves2', 0.6, i * 0.2, easeInOut)), x = mix(sp[0], NS[0], k) + dx, y = sp[1] - (P ? 28 : 30), lift = 12 * Math.sin(Math.PI * k), top = P ? 72 : 138; return <g key={dx}><line x1={x} y1={top} x2={x} y2={y - 6 - lift} stroke={BLUE} strokeWidth="4" strokeLinecap="round" /><rect x={x - 5.5} y={y - 10 - lift} width="11" height="12" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" /></g> })}
        </g>
        <Dev type="server" x={srv[0]} y={srv[1]} s={1.3} t={T} reduced={R} o={fi(A, 'backup2', 0.3)} />
        <ConfigCard P={P} x={cp[0]} y={cp[1]} w={mix(90, P ? 130 : 120, cpk)} h={mix(72, P ? 102 : 98, cpk)} n={3} mini o={fi(A, 'backup2', 0.15)} />
        <Cap P={P} x={P ? 113 : 200} y={P ? 472 : 430} text="SW1 config" w={800} o={fi(A, 'backup2', 0.2, 0.45)} />
        <ArrowLine pts={P ? [[190, 396], [290, 396]] : [[272, 356], [380, 356]]} p={A.p('backup2', 0.4, 0.8)} o={fi(A, 'backup2', 0.1, 0.7)} w={2.6} head={7} />
      </g>
      {/* b3: what the configuration holds */}
      <g opacity={b3o}>
        {on('configuration3') && <path d={P ? `M 112 172 L 196 222 L 128 222 L 104 184 Z` : `M 152 370 L 330 292 L 330 432 L 152 384 Z`} fill={LAMP} opacity={0.3 * fi(A, 'configuration3', 0.4)} />}
        <Person x={st[0]} y={st[1]} s={P ? 1.9 : 2.5} o={fi(A, 'three3', 0.3, 0.25)} prop="flashlight" propAt={P ? [104, 170] : [146, 377]} />
        <DocSheet P={P} o={fi(A, 'configuration3', 0.35)} box={sheet} kind="config" title="SW1 configuration" pitch={pitch}
          rows={CONF_LINES.map((v, i) => (on(lit[i]) ? { v, mono: true, hi: pk(A, lit[i], 1.1), warn: i === 4 ? 1 : 0, warnMark: 0 } : { v: ['enable secret 0000', 'key 00000000', 'snmp-server community 00', 'VPN secret 000000', 'password 7 000'][i], mono: true, bars: 1, p: clamp(A.p('configuration3', 0.7, 0.15 + i * 0.1)), o: 0.6 }))}>
          <g opacity={fi(A, 'tools3', 0.2)} transform={`translate(${sheet[2] - 56} ${dg(2) - 4})`}><circle r="17" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d="M -10 4 A 10.5 10.5 0 0 1 10 4" fill="none" stroke={SEC} strokeWidth="2.4" /><line x1="0" y1="4" x2={7 * Math.cos(-2.4 + 1.6 * A.p('tools3', 0.8))} y2={4 + 11 * Math.sin(-2.4 + 1.6 * A.p('tools3', 0.8))} stroke={PRI} strokeWidth="2.8" strokeLinecap="round" /></g>
          <Dev type="router" x={sheet[2] - 60} y={dg(3) - 6} s={0.62} t={T} reduced={R} o={fi(A, 'vpn3', 0.2)} />
          <g opacity={fi(A, 'seconds3', 0.25)}>
            <StoryGlyph kind="padlock-open" x={P ? 300 : 650} y={dg(4) - 7} s={0.85} c={WARN} />
            <StoryGlyph kind="stopwatch" x={P ? 346 : 704} y={dg(4) - 7} s={0.85} />
            <Txt x={P ? 376 : 738} y={dg(4)} s={fs} w={800} anchor="start">readable</Txt>
          </g>
        </DocSheet>
      </g>
      {/* b4: two things to erase */}
      <g opacity={b4o}>
        {[K1, K2].map((K, i) => <rect key={i} x={K[0]} y={K[1]} width={K[2]} height={K[3]} rx="9" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="8 7" opacity={fi(A, 'two4', 0.3, 0.2 + i * 0.15) * fo(A, i ? 'separate4' : 'saved4', 0.2)} />)}
        <ConfigCard P={P} x={K1[0]} y={K1[1]} w={K1[2]} h={K1[3]} name="startup-config" n={5} bars={[1, 1, 1, 1, 1]} lose={[0, 1, 2, 3, 4].map(lose1)} o={fi(A, 'saved4', 0.25)} />
        <Txt x={K1[0] + K1[2] / 2} y={K1[1] + K1[3] / 2 + 22} s={22} w={900} o={fi(A, 'miss4', 0.2, 0.4)}>erased</Txt>
        <ConfigCard P={P} x={K2[0]} y={K2[1]} w={K2[2]} h={K2[3]} name="vlan.dat" o={fi(A, 'separate4', 0.25)} n={1} bars={[0]} hi={Math.max(A.p('miss4', 0.3) * (1 - A.p('both5', 0.3)), 0)}>
          {[0, 1, 2].map(i => { const f = lose2(i), y = K2[1] + 78 + 46 * i, x = K2[0] + (P ? 18 : 28); return f < 1 ? <g key={i} opacity={fi(A, 'dat4', 0.2, i * 0.15) * (1 - f)} transform={f > 0 ? `translate(0 ${30 * f * f}) rotate(${6 * f * (i % 2 ? -1 : 1)} ${x} ${y})` : undefined}>{glowR(x - 5, y - 19, K2[2] - (P ? 26 : 46), 26, Math.max(pk(A, 'list4', 0.7, i * 0.12), pk(A, 'divided4', 0.7, i * 0.12)), 5, WARN, 1)}<Txt x={x} y={y} s={fs} w={800} anchor="start" mono>VLAN</Txt><Bar x={x + 56} y={y} w={24} /><Txt x={x + 91} y={y} s={fs} w={800}>·</Txt><Bar x={x + 102} y={y} w={[78, 60, 88][i]} /></g> : null })}
        </ConfigCard>
        <Txt x={K2[0] + K2[2] / 2} y={K2[1] + K2[3] / 2 + 22} s={22} w={900} o={fi(A, 'both5', 0.25, 0.7)}>erased</Txt>
        {tabs}
        {[[K1, 'write erase'], [K2, 'delete vlan.dat']].map(([K, c], i) => <Cap key={c} P={P} x={K[0] + K[2] / 2} y={K[1] + K[3] + (P ? 32 : 34)} text={c} mono w={800} o={on('both5') ? 1 : 0} p={A.p('both5', 0.4, 0.1 + i * 0.25, lin)} />)}
        {[K1, K2].map((K, i) => <OkDot key={i} x={K[0] + K[2] - 4} y={K[1] + 4} r={13} o={fi(A, 'both5', 0.25, 0.7)} />)}
        <Person x={thief[0]} y={thief[1]} s={P ? 2.1 : 2.5} o={fi(A, 'next4', 0.3) * fo(A, 'both5', 0.3)} prop="magnifier" propAt={P ? [356, 384] : [800, 292]} />
      </g>
      {/* b5: three levels for a disk */}
      <g opacity={disksO}>
        <Disk P={P} box={db(0)} zeros={A.p('clear5', 0.8, 0.1, lin)} hi={pk(A, 'clear5', 1.1)} />
        <Disk P={P} box={db(1)} blank={A.p('purge5', 0.5, 0.3)} hi={pk(A, 'purge5', 1.1)} chip={fi(A, 'command5', 0.25)} wave={A.p('purge5', 0.7, 0.1)} />
        <Disk P={P} box={db(2)} shred={A.p('destroy5', 0.5, 0, backOut)} hi={pk(A, 'destroy5', 1)} />
        {['clear', 'purge', 'destroy'].map((w, i) => <Cap key={w} P={P} x={(db(i)[0] + db(i)[2]) / 2} y={P ? 302 : 326} text={on(`${w}5`) ? `${i + 1} ${w}` : String(i + 1)} w={800} o={fi(A, 'three5', 0.2, i * 0.15)} />)}
        <Cap P={P} x={P ? 270 : 480} y={P ? 108 : 112} text="sanitizing" s={P ? 22 : 24} w={900} o={fi(A, 'sanitizing5', 0.25)} hi={pk(A, 'sanitizing5', 1)} />
        <Cap P={P} x={(db(1)[0] + db(1)[2]) / 2} y={P ? 328 : 353} text="built-in erase" w={700} fill={SEC} o={fi(A, 'command5', 0.25)} />
        {/* the lab's microscope finds nothing */}
        <Microscope box={P ? [230, 344, 310, 434] : [596, 166, 672, 262]} o={fi(A, 'lab5', 0.3)} />
        <XBadge x={P ? 312 : 662} y={P ? 360 : 170} s={0.9} o={fi(A, 'back5', 0.2)} tone="neutral" />
        <ArrowLine pts={P ? [[60, 462], [480, 462]] : [[120, 384], [860, 384]]} p={A.p('private5', 0.6)} o={fi(A, 'private5', 0.1)} />
        <Cap P={P} x={P ? 270 : 480} y={P ? 506 : 428} text="more private" w={800} o={fi(A, 'private5', 0.2, 0.2)} />
      </g>
      {/* b6: the last copy, locked away */}
      <g opacity={fi(A, 'copy6', 0.35) * safeO}>
        <g opacity={fi(A, 'locked6', 0.3)}><rect x={sf[0]} y={sf[1]} width={sf[2] - sf[0]} height={sf[3] - sf[1] - 8} rx="10" fill={BG} stroke={PRI} strokeWidth="5" />{[sf[0] + 34, sf[2] - 34].map(x => <rect key={x} x={x - 14} y={sf[3] - 8} width="28" height="8" rx="2" fill={PRI} />)}</g>
        {[2, 1].map(k => <ConfigCard key={k} P={P} mini x={sm[0] - cw / 2 + 14 * k} y={sm[1] - ch / 2 - 13 * k + 2} w={cw} h={ch} n={3} o={fi(A, 'locked6', 0.25)} />)}
        <ConfigCard P={P} mini x={sm[0] - cw / 2 - 8} y={sm[1] - ch / 2 + 6} w={cw} h={ch} n={3} hi={pk(A, 'copy6', 1.3)} />
        {door > 0.001 && (
          <g data-obj="safe door">
            <rect x={mix(sf[2] - 12, sf[0] + 12, door)} y={sf[1] + 12} width={(sf[2] - sf[0] - 24) * door} height={sf[3] - sf[1] - 32} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            <g opacity={clamp(door * 3 - 2)}>{A.p('secrets6', 0.3) > 0 && <circle cx={sm[0]} cy={sm[1] - 4} r="34" fill={WARN} opacity={0.4 * A.p('secrets6', 0.3)} />}<StoryGlyph kind="padlock" x={sm[0]} y={sm[1] - 4} s={P ? 1.7 : 1.5} /></g>
          </g>
        )}
      </g>
      {/* b7: the impostor */}
      <g opacity={fi(A, 'pretend7', 0.3) * out5} data-obj="impostor">
        <Sw x={P ? 446 : 210} y={P ? 141 : 362} s={P ? 1.05 : 1.3} led={0} />
        <Cap P={P} x={P ? 430 : 196} y={P ? 192 : 418} text="SW1" w={800} />
        <Seal x={P ? 478 : 244} y={P ? 182 : 407} strike={1} />
        <XBadge x={P ? 498 : 276} y={P ? 122 : 336} s={0.9} tone="neutral" />
      </g>
      {/* b8: two records with care */}
      <g opacity={out8}>
        <DocSheet P={P} o={fi(A, 'two8', 0.3)} box={ip} kind="ipam" title="IPAM" titleP={on('ipam8') ? 1 : 0} dense keyW={150} hi={pk(A, 'ipam8', 1.1)}
          rows={big ? [{ k: 'address', v: '▮▮▮▮▮', kP: on('ipam8') ? 1 : 0, p: on('ipam8') ? 1 : 0, hi: pk(A, 'ipam8', 1.4) }, { k: 'used by', v: on('another8') ? 'another device' : on('release8') ? 'free' : 'SW1', kP: on('ipam8') ? 1 : 0, p: on('ipam8') ? 1 : 0, hi: Math.max(pk(A, 'release8', 1.1), pk(A, 'another8', 1)) }] : []}>
          <Dev type="pc" x={ip[2] - 54} y={ip[1] + (P ? 96 : 92)} s={0.95} t={T} reduced={R} o={fi(A, 'another8', 0.3) * big} />
        </DocSheet>
        <DocSheet P={P} o={fi(A, 'two8', 0.3)} box={iv} kind="inventory" title="Inventory" titleP={on('delete8') ? 1 : 0} dense keyW={150} dim={fo(A, 'delete8', 0.25)} hi={pk(A, 'delete8', 1.1)}
          rows={big ? [{ k: 'SW1', kc: PRI, v: on('retired8') ? 'retired' : 'in use', kP: on('delete8') ? 1 : 0, p: on('delete8') ? 1 : 0, hi: pk(A, 'retired8', 1.3), ok: P ? undefined : fi(A, 'ask8', 0.2, 0.4) }, { k: 'since', v: '▮▮▮▮', kP: on('retired8') ? 1 : 0, p: on('retired8') ? 1 : 0 }] : []}>
          <g opacity={fi(A, 'delete8', 0.2) * fo(A, 'retired8', 0.25)} transform={`translate(${mix(er[0] + 30, er[0] - 20, A.p('delete8', 0.6))} ${er[1]})`} data-obj="eraser"><g transform="rotate(-28)"><rect x="-26" y="-12" width="52" height="24" rx="5" fill={SURF} stroke={WARN} strokeWidth="2.6" /><path d="M -8 -12 L -8 12" stroke={WARN} strokeWidth="2.4" /></g><XBadge x={24} y={-20} s={0.78} o={fi(A, 'delete8', 0.2, 0.6)} tone="neutral" /></g>
          {P && <OkDot x={iv[2] - 26} y={iv[1] + 60} r={11} o={fi(A, 'ask8', 0.2, 0.4)} />}
        </DocSheet>
        <g opacity={fi(A, 'ask8', 0.2)} data-obj="question bubble"><path d={P ? `M ${askAt[0] - 26} ${askAt[1] - 40} L ${askAt[0] + 26} ${askAt[1] - 40} Q ${askAt[0] + 34} ${askAt[1] - 40} ${askAt[0] + 34} ${askAt[1] - 32} L ${askAt[0] + 34} ${askAt[1] + 2} Q ${askAt[0] + 34} ${askAt[1] + 10} ${askAt[0] + 26} ${askAt[1] + 10} L ${askAt[0] - 26} ${askAt[1] + 10} L ${askAt[0] - 44} ${askAt[1] - 8} L ${askAt[0] - 34} ${askAt[1] - 14} L ${askAt[0] - 34} ${askAt[1] - 32} Q ${askAt[0] - 34} ${askAt[1] - 40} ${askAt[0] - 26} ${askAt[1] - 40} Z` : `M ${askAt[0] - 26} ${askAt[1] - 28} L ${askAt[0] + 18} ${askAt[1] - 28} Q ${askAt[0] + 26} ${askAt[1] - 28} ${askAt[0] + 26} ${askAt[1] - 20} L ${askAt[0] + 26} ${askAt[1] - 8} L ${askAt[0] + 40} ${askAt[1]} L ${askAt[0] + 26} ${askAt[1] + 8} L ${askAt[0] + 26} ${askAt[1] + 20} Q ${askAt[0] + 26} ${askAt[1] + 28} ${askAt[0] + 18} ${askAt[1] + 28} L ${askAt[0] - 26} ${askAt[1] + 28} Q ${askAt[0] - 34} ${askAt[1] + 28} ${askAt[0] - 34} ${askAt[1] + 20} L ${askAt[0] - 34} ${askAt[1] - 20} Q ${askAt[0] - 34} ${askAt[1] - 28} ${askAt[0] - 26} ${askAt[1] - 28} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /><Txt x={askAt[0] - (P ? 0 : 4)} y={askAt[1] + (P ? -6 : 9)} s={26} w={900}>?</Txt></g>
      </g>
      {/* b9: the recycler */}
      <g opacity={fo(A, 'five9c', 0.3)}>
        <Truck box={P ? [150, 232, 390, 390] : [610, 120, 830, 260]} o={fi(A, 'recycler9', 0.35, 0.3)} />
        {[['serial no.', 'serial9', P ? [28, 416, 512, 470] : [130, 290, 430, 346]], ['destroyed: certificate', 'certificate9', P ? [28, 486, 512, 540] : [130, 362, 470, 418]]].map(([text, k, b], i) => <Card key={k} P={P} box={b} o={fi(A, k, 0.25)} text={text} anchor="start" hi={pk(A, k, 1)}>{i ? <Seal x={b[2] - 34} y={(b[1] + b[3]) / 2 - 5} /> : <Bar x={b[0] + 118} y={(b[1] + b[3]) / 2 + 7} w={96} />}</Card>)}
      </g>
      <StepWords P={P} words={wordsOn.map((k, i) => (on('five9c') ? 0 : i === 4 ? fi(A, k, 0.2) : fi(A, k, 0.2)))} cur={rise > 0 ? -1 : cur} rise={rise} big={['ticket9', 'copy9', 'erase9', 'remove9', 'recycle9'].map(k => fi(A, k, 0.15))} hi={RETIRE_WORDS.map((_, i) => wordsHi(i))} />
      {/* b10: Lab 40 */}
      <LabStrip P={P} x={lab} y={P ? 592 : 452} lab="40" text="add OldSW, then erase it" o={fi(A, 'forty10', 0.3)} />
      <g opacity={fi(A, 'oldsw10', 0.35)} data-obj="OldSW">
        <Sw x={old[0]} y={old[1]} s={P ? 1.42 : 1.48} led={0} />
        {[0, 1, 2].map(i => <rect key={i} x={old[0] - 54 + 38 * i} y={old[1] - 14} width="30" height="8" rx="2" fill={PRI} opacity={0.7 * (1 - clamp(oldBars * 1.5 - i * 0.25)) * fi(A, 'secrets10', 0.2, i * 0.12)} transform={`translate(0 ${26 * clamp(oldBars * 1.5 - i * 0.25) - 22 * (1 - A.p('secrets10', 0.35, i * 0.12))})`} />)}
        <g opacity={fi(A, 'secrets10', 0.25) * (1 - oldBars)}><Cap P={P} x={old[0] + (P ? 92 : 98)} y={old[1] + 7} text="old secrets" anchor="start" w={800} /></g>
        {[[-66, -34], [-40, -38], [-8, -35], [24, -39], [58, -35], [74, -30], [-78, -26]].map(([dx, dy], i) => <circle key={i} cx={old[0] + dx} cy={old[1] + dy} r={2.4 + (i % 3)} fill={SEC} opacity="0.55" />)}
        <Cap P={P} x={old[0]} y={old[1] + (P ? 59 : 63)} text="OldSW" w={800} />
      </g>
      {WALL.map((_, i) => <RecIcon key={i} i={i} x={P ? 74 + 65.3 * i : 264 + 72 * i} y={P ? 126 : 136} s={0.95} o={mix(0.4, 1, A.p('record10', 0.01, i * 0.04)) * fi(A, 'record10', 0.15)} hi={pk(A, 'record10', 0.5, i * 0.06)} />)}
    </g>
  )
}

// ====================================================================================================================
// 4 · kinds: software-layers (DeviceLayers, FlashDrawer)
// ====================================================================================================================
// a chip with pins; `fresh` 0..1 = its software has just been replaced (a ring runs round it)
function ChipIc({ x, y, r = 24, o = 1, hi = 0, fresh = 0 }) {
  if (!(o > 0.001)) return null
  const pins = [-0.55, 0, 0.55]
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x - r, y - r, 2 * r, 2 * r, hi, 5, WARN, 8)}
      <path d={pins.map(k => `M ${x + k * r} ${y - r - 6} L ${x + k * r} ${y - r} M ${x + k * r} ${y + r} L ${x + k * r} ${y + r + 6} M ${x - r - 6} ${y + k * r} L ${x - r} ${y + k * r} M ${x + r} ${y + k * r} L ${x + r + 6} ${y + k * r}`).join(' ')} stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />
      <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx="4" fill={tint(PURPLE, 18)} stroke={PURPLE} strokeWidth="2.4" />
      {[0, 1, 2].map(i => <line key={i} x1={x - r * 0.55} y1={y + (i - 1) * r * 0.42} x2={x + r * [0.5, 0.2, 0.4][i]} y2={y + (i - 1) * r * 0.42} stroke={PRI} strokeWidth="2.4" strokeLinecap="round" opacity={fresh > 0 ? clamp(fresh * 3 - i * 0.6) : 1} />)}
    </g>
  )
}
// one software image as a wide file card
export function ImageCard({ box, text, P, o = 1, hi = 0, warn = 0, dim = 0, dash = 0, rot = 0, textO = 1, tag, tagO = 1, children }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cf = 18, c = warn > 0.5 ? WARN : PRI
  return (
    <g opacity={o * mix(1, 0.4, clamp(dim))} transform={rot ? `rotate(${rot} ${(x0 + x1) / 2} ${(y0 + y1) / 2})` : undefined} data-obj="image file">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 5, WARN, 3)}
      <path d={`M ${x0} ${y0} L ${x1 - cf} ${y0} L ${x1} ${y0 + cf} L ${x1} ${y1} L ${x0} ${y1} Z`} fill={SURF} stroke={c} strokeWidth="2.4" strokeLinejoin="round" strokeDasharray={dash > 0.5 ? '7 6' : undefined} />
      <path d={`M ${x1 - cf} ${y0} L ${x1 - cf} ${y0 + cf} L ${x1} ${y0 + cf}`} fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round" />
      {text && <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + (tag ? -4 : 7)} s={fsOf(P)} w={800} o={textO}>{text}</Txt>}
      {tag && <OnPill x={(x0 + x1) / 2} y={y1 - 14} text={tag} s={19} w={800} stroke={OK} o={tagO} />}
      {children}
    </g>
  )
}
// FlashDrawer({ P, box, o, hi, label, open 0..1, children }): the switch's built-in storage as a drawer; image cards go between y0 + 40 and y1 − 60
export function FlashDrawer({ P, box, o = 1, hi = 0, label = 'flash', open = 1, children }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, fh = P ? 44 : 56, fy = y1 - fh, top = mix(fy, y0, clamp(open))
  return (
    <g opacity={o} data-obj="flash drawer">
      {glowR(x0, fy, x1 - x0, fh, hi, 8)}
      <path d={`M ${x0 + 8} ${fy} L ${x0 + 8} ${top + 8} Q ${x0 + 8} ${top} ${x0 + 16} ${top} L ${x1 - 16} ${top} Q ${x1 - 8} ${top} ${x1 - 8} ${top + 8} L ${x1 - 8} ${fy}`} fill={tint(SEC, 10)} stroke={SEC} strokeWidth="2.2" />
      {children}
      <rect x={x0} y={fy} width={x1 - x0} height={fh} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <Txt x={x0 + 22} y={fy + fh / 2 + 7} s={fsOf(P)} w={800} anchor="start">{label}</Txt>
      <rect x={(x0 + x1) / 2 - 34} y={fy + fh / 2 - 6} width="68" height="12" rx="6" fill="none" stroke={PRI} strokeWidth="2.4" />
    </g>
  )
}
// the one flaw (a jagged hole) and the piece that fits it
const holeD = (x, y, k = 1) => [[-17, -11], [-4, -17], [5, -9], [17, -12], [13, 3], [18, 13], [2, 16], [-7, 9], [-18, 11], [-12, -1]].map(([a, b], i) => `${i ? 'L' : 'M'} ${(x + a * k).toFixed(1)} ${(y + b * k).toFixed(1)}`).join(' ') + ' Z'
const FixPiece = ({ x, y, k = 1, o = 1, hi = 0 }) => (o > 0.001 ? <g opacity={o} data-obj="patch piece">{hi > 0.001 && <circle cx={x} cy={y} r={27 * k} fill={WARN} opacity={0.3 * hi} />}<path d={holeD(x, y, k)} fill={tint(OK, 40)} stroke={OK} strokeWidth="2.4" strokeLinejoin="round" /></g> : null)
// a switch cut open: its face with the lights, the operating system shelf, the hardware block with its chip
const layersGeo = P => {
  const B = P ? [90, 96, 450, 390] : [80, 104, 420, 440]
  const os = P ? [104, 148, 436, 254] : [96, 158, 404, 278], hw = P ? [104, 268, 436, 376] : [96, 294, 404, 424]
  return { B, os, hw, slot: [os[0] + 12, os[1] + (P ? 34 : 38), os[2] - 12, os[3] - 12], hole: [os[2] - 46, (os[1] + (P ? 34 : 38) + os[3] - 12) / 2], chip: [hw[0] + 56, hw[1] + (P ? 66 : 80)] }
}
function DeviceLayers({ P, o = 1, t = 0, reduced, hi = 0, name = 1, osHi = 0, hwHi = 0, osSolid = 0, osName = 0, hwName = 0, chipO = 0, chipHi = 0, fw = 0, boot = 0, bootHi = 0, crash = 0, children }) {
  const { B, os, hw, chip } = layersGeo(P), fs = fsOf(P), r = P ? 22 : 25
  return (
    <g opacity={o} data-obj="cut-away switch">
      {glowR(B[0], B[1], B[2] - B[0], B[3] - B[1], hi, 14)}
      <rect x={B[0]} y={B[1]} width={B[2] - B[0]} height={B[3] - B[1]} rx="14" fill={BG} stroke={PRI} strokeWidth="3" />
      <Txt x={B[0] + 20} y={B[1] + (P ? 32 : 36)} s={fs} w={900} anchor="start" o={name}>CoreSW</Txt>
      {SW_DX.map((dx, i) => {
        const f = crash > 0 && !reduced ? (Math.sin(t * 21 + i * 2.1) + Math.sin(t * 13 + i) > 0.1 ? 1 : 0.15) : blink(reduced ? NaN : t, 0.9, i * 0.31)
        return <rect key={dx} x={B[2] - 150 + i * 19} y={B[1] + (P ? 21 : 25)} width="11" height="8" rx="2" fill={crash > 0 ? WARN : OK} opacity={f} />
      })}
      {[[os, osHi, osSolid], [hw, hwHi, 1]].map(([b, h, solid], i) => (
        <g key={i}>
          {glowR(b[0], b[1], b[2] - b[0], b[3] - b[1], h, 8, WARN, 2)}
          <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} rx="8" fill={solid ? SURF : 'none'} stroke={solid ? PRI : SEC} strokeWidth="2.2" strokeDasharray={solid ? undefined : '7 6'} />
        </g>
      ))}
      <Txt x={os[0] + 14} y={os[1] + 25} s={fs} w={800} anchor="start" o={osName}>operating system</Txt>
      <Txt x={hw[0] + 14} y={hw[1] + 25} s={fs} w={800} anchor="start" o={hwName}>hardware</Txt>
      <path d={`M ${hw[2] - 100} ${chip[1] + r + 8} L ${hw[2] - 60} ${chip[1] + r + 8} L ${hw[2] - 40} ${chip[1] + r - 10} L ${hw[2] - 40} ${hw[1] + 22} M ${hw[2] - 24} ${hw[1] + 22} L ${hw[2] - 24} ${hw[3] - 18}`} fill="none" stroke={SEC} strokeWidth="2" opacity="0.5" />
      <ChipIc x={chip[0]} y={chip[1]} r={r} o={mix(0.45, 1, chipO)} hi={chipHi} />
      <Cap P={P} x={chip[0] + 46} y={chip[1] + (P ? -2 : 0)} text="firmware" w={800} anchor="start" o={fw} />
      <Cap P={P} x={chip[0] + 46} y={chip[1] + (P ? 24 : 26)} text="boot code" anchor="start" o={boot} hi={bootHi} />
      {children}
    </g>
  )
}
// a name tag: a dashed empty capsule that fills with its word
function NameTag({ box, text, P, o = 1, fill = 0, hi = 0, dy = 0, dx = 0, ok = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box
  return (
    <g opacity={o} transform={`translate(${dx} ${dy})`} data-obj="name tag">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 18, WARN, 2)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="18" fill={fill > 0 ? tint(PURPLE, 16) : 'none'} stroke={fill > 0 ? PURPLE : SEC} strokeWidth="2.2" strokeDasharray={fill > 0 ? undefined : '6 5'} />
      <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + 7} s={fsOf(P)} w={800} o={fill}>{text}</Txt>
      <OkDot x={x1 - 4} y={y0 + 2} r={10} o={ok} />
    </g>
  )
}
function UpsUnit({ x, y, o = 1 }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} transform={`translate(${x} ${y})`} data-obj="ups"><rect x="-46" y="-26" width="92" height="52" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" /><rect x="-34" y="-12" width="40" height="24" rx="4" fill="none" stroke={PRI} strokeWidth="2.4" /><rect x="6" y="-5" width="5" height="10" fill={PRI} />{[0, 1, 2].map(i => <rect key={i} x={-29 + 11 * i} y="-7" width="8" height="14" fill={OK} />)}<circle cx="30" cy="-10" r="4.5" fill={OK} /><line x1="22" y1="10" x2="38" y2="10" stroke={SEC} strokeWidth="2.6" strokeLinecap="round" /></g>
}
function SoftwareLayers({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k), L = layersGeo(P), { os, slot, hole } = L, fs = fsOf(P)
  // b0: a pointer runs up the open switch, one part after the other
  const pt = A.p('part0', 1.8, 0, easeInOut), pO = fi(A, 'part0', 0.2) * fo(A, 'small0', 0.3), big0 = P ? 1 - A.p('#1', 0.6, 0, easeInOut) : 0, zk = 1 + 0.18 * big0, px = P ? 474 + 26 * big0 : 446, py0 = mix(P ? 330 : 370, (os[1] + os[3]) / 2, pt), py = 96 + (py0 - 96) * zk
  // b1: the example area
  const c1 = fo(A, 'operating2', 0.3), apY = P ? 510 : 190, capY = P ? 470 : 140
  const ap1 = P ? [96, 154] : [546, 612], ap2 = P ? [444, 386] : [836, 770]
  const walk = on('fix1') ? A.p('fix1', 0.9, 0, easeInOut) : A.p('drop1', 2.6, 0.5, easeInOut), lx = mix(P ? 110 : 560, P ? 430 : 822, walk), ly = P ? 604 : 336
  const half = walk > 0.5, broken = !on('fix1') && !on('new1') && walk > 0.42 && walk < 1, lost = !on('fix1') && walk > 0.42
  const lapO = fi(A, 'drop1', 0.3, 0.35) * c1, tgt = on('fix1') ? (half ? ap2[0] : ap1[0]) : ap1[0]
  const fr = A.p('new1', 0.9, 0.1, lin), frO = on('new1') ? 1 - A.p('new1', 0.3, 1) : 0
  // b2: the drawer
  const c2 = fo(A, '#3', 0.3), D = P ? [28, 466, 512, 636] : [500, 150, 880, 380]
  const C1 = P ? [48, 500, 260, 574] : [524, 200, 680, 290], C2 = P ? [280, 500, 492, 574] : [700, 200, 856, 290]
  const lift = A.p('starts2', 0.45), sw = A.p('swaps2', 0.45, 0.3)
  // b3
  const crash = on('crash3') && !on('repair3') ? 1 : 0, piece = P ? [150, 540] : [740, 226], fit = A.p('repair3', 0.6, 0, easeInOut), pc = lerp(piece, hole, fit)
  const c3 = fo(A, 'loosely4', 0.3), only = A.p('one3', 0.3) * fo(A, 'crash3', 0.3), big = P ? [140, 462, 400, 640] : [560, 132, 820, 372], bm = [(big[0] + big[2]) / 2, big[1] + (P ? 88 : 116)]
  // b4
  // the two labels trade places: apart first, then across, then back in line, so neither ever covers the other
  const drift = A.p('loosely4', 1.1, 0.05, lin) * (1 - A.p('job4', 0.9, 0.2, lin)), part = clamp(Math.min(drift, 1 - drift) * 4), cross = easeInOut(clamp((drift - 0.25) * 2))
  const tags = P ? [[28, 404, 150, 440], [162, 404, 374, 440], [386, 404, 512, 440]] : [[470, 402, 596, 440], [608, 402, 804, 440], [816, 402, 906, 440]]
  const d1 = tags[1][2] - tags[0][2], d2 = tags[0][0] - tags[1][0]
  const page = P ? [70, 466, 470, 630] : [500, 130, 880, 370], pgO = fi(A, 'label4', 0.3) * fo(A, 'job4', 0.3)
  return (
    <g>
      <Tracker P={P} fill={[1]} teaching={1} o={1} />
      <g transform={zk > 1 ? `translate(${(270 * (1 - zk)).toFixed(2)} ${(96 * (1 - zk)).toFixed(2)}) scale(${zk.toFixed(4)})` : undefined}>
      <DeviceLayers P={P} t={T} reduced={R} hi={pk(A, 'keeping0', 1.4)} name={fi(A, 'keeping0', 0.2)} osHi={Math.max(pk(A, 'software0', 0.8, 0.5), pk(A, 'operating2', 1.2), pO * clamp(pt * 4 - 2.4))} hwHi={Math.max(pk(A, 'software0', 0.8), pk(A, 'hardware1', 1.6), pO * clamp(1.6 - pt * 3))}
        osSolid={on('operating2') ? 1 : 0} osName={fi(A, 'operating2', 0.2)} hwName={fi(A, 'hardware1', 0.2)} chipO={A.p('firmware1', 0.3)} chipHi={pk(A, 'firmware1', 1.3)} fw={fi(A, 'firmware1', 0.2)} boot={fi(A, 'boot1', 0.2)} bootHi={pk(A, 'boot1', 1.2)} crash={crash}>
        {/* the image that is running */}
        <ImageCard P={P} box={[slot[0], slot[1] + 26 * (1 - lift), slot[2], slot[3]]} text={A.b < 3 ? 'IOS image' : 'newer version'} o={fi(A, 'starts2', 0.3) * (on('swaps2') && A.b < 3 ? 1 - A.p('swaps2', 0.3) : 1)} />
        {A.b < 3 && <ImageCard P={P} box={[slot[0], slot[1] + 26 * (1 - sw), slot[2], slot[3]]} text="newer version" o={fi(A, 'swaps2', 0.3, 0.3)} hi={pk(A, 'swaps2', 1.2, 0.3)} />}
        {A.b >= 3 && (
          <g>
            <g opacity={fi(A, 'patch3', 0.25)} data-obj="flaw">{only > 0.001 && <circle cx={hole[0]} cy={hole[1]} r="28" fill={WARN} opacity={0.4 * only * (0.7 + 0.3 * Math.sin((R ? 0 : T) * 4))} />}<path d={holeD(hole[0], hole[1])} fill={BG} stroke={WARN} strokeWidth="2.4" strokeLinejoin="round" opacity={1 - A.p('repair3', 0.2, 0.5)} /></g>
          </g>
        )}
        <g opacity={fi(A, 'features2', 0.2) * c2}><circle cx={slot[2] - 4} cy={slot[1] + 2} r="15" fill={OK} /><path d={`M ${slot[2] - 12} ${slot[1] + 2} L ${slot[2] + 4} ${slot[1] + 2} M ${slot[2] - 4} ${slot[1] - 6} L ${slot[2] - 4} ${slot[1] + 10}`} stroke={BG} strokeWidth="3.4" strokeLinecap="round" /></g>
      </DeviceLayers>
      </g>
      {/* the third kind: told apart by its size, not its place */}
      <FixPiece x={P ? 449 : 861} y={P ? 540 : 362} k={0.75} o={fi(A, 'small0', 0.25) * fo(A, '#1', 0.25)} hi={pk(A, 'small0', 1.4, 0.1)} />
      {pO > 0.001 && <path d={`M ${px - 14} ${py} L ${px + 10} ${py - 14} L ${px + 10} ${py + 14} Z`} fill={WARN} opacity={pO} data-obj="pointer" />}
      {/* b1: the same kind of chip in other boxes */}
      <g opacity={c1}>
        <g opacity={fi(A, 'access1', 0.3)}><Dev type="ap" x={ap1[0]} y={apY} s={P ? 0.95 : 1.1} stroke={PRI} /><ChipIc x={ap1[1]} y={apY} r={17} fresh={fr} /><Cap P={P} x={(ap1[0] + ap1[1]) / 2} y={capY} text="access point" w={800} /></g>
        <g opacity={fi(A, 'ups1', 0.3) * fo(A, 'drop1', 0.25)}><UpsUnit x={P ? 340 : 760} y={apY} /><ChipIc x={P ? 420 : 844} y={apY} r={17} /><Cap P={P} x={P ? 370 : 794} y={capY} text="UPS" w={800} /></g>
        <g opacity={fi(A, 'drop1', 0.3, 0.3)}><Dev type="ap" x={ap2[0]} y={apY} s={P ? 0.95 : 1.1} stroke={PRI} /><ChipIc x={ap2[1]} y={apY} r={17} fresh={fr} /><Cap P={P} x={(ap2[0] + ap2[1]) / 2} y={capY} text="access point" w={800} /></g>
        {on('new1') && [ap1[1], ap2[1]].map(x => <g key={x} opacity={frO}><circle cx={x} cy={apY} r="29" fill="none" stroke={OK} strokeWidth="3.4" strokeDasharray={`${182 * fr} 190`} transform={`rotate(-90 ${x} ${apY})`} /></g>)}
        {lapO > 0.001 && (!lost || on('fix1')) && <line x1={lx} y1={ly - 26} x2={tgt} y2={apY + (P ? 34 : 40)} stroke={OK} strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={R ? 0 : -T * 30} opacity={lapO} />}
        <Laptop x={lx} y={ly} s={P ? 1.1 : 1.3} o={lapO} />
        {(broken || (lost && !on('fix1'))) && <XBadge x={lx + 32} y={ly - 24} s={0.85} o={lapO * fo(A, 'fix1', 0.1)} tone="neutral" />}
        <OkDot x={lx + 34} y={ly - 24} r={11} o={A.p('fix1', 0.15, 0.75) * lapO} />
      </g>
      {/* b2: one file, in flash */}
      <g opacity={c2}>
        <FlashDrawer P={P} box={D} o={fi(A, 'flash2', 0.35)} open={A.p('flash2', 0.5, 0, easeInOut)} hi={pk(A, 'flash2', 1.3, 0.2)} />
        <ImageCard P={P} box={C1} text="IOS image" o={fi(A, 'file2', 0.3)} hi={Math.max(pk(A, 'file2', 1.2), pk(A, 'starts2', 0.8))} dim={sw} />
        <ImageCard P={P} box={C2} text="newer version" o={fi(A, 'upgrade2', 0.25)} hi={Math.max(pk(A, 'upgrade2', 1.1), pk(A, 'swaps2', 0.8))} />
        {!P && <ArrowLine pts={[[518, 176], [430, 218]]} p={A.p('starts2', 0.35)} o={fi(A, 'starts2', 0.1) * fo(A, 'upgrade2', 0.25)} />}
        {!P && <ArrowLine pts={[[518, 176], [430, 218]]} p={A.p('swaps2', 0.35)} o={fi(A, 'swaps2', 0.1) * fo(A, 'features2', 0.25)} />}
      </g>
      {/* b3: one problem, one piece */}
      <g opacity={fo(A, 'inside3', 0.3)}>
        <FixPiece x={pc[0]} y={pc[1]} k={mix(1.5, 1, fit)} o={fi(A, 'patch3', 0.25, 0.25)} hi={pk(A, 'patch3', 1.3, 0.3)} />
        <Cap P={P} x={piece[0]} y={piece[1] + 58} text="or: bug fix" w={800} o={fi(A, 'patch3', 0.2, 0.7) * fo(A, 'repair3', 0.25)} />
      </g>
      {on('inside3') && <FixPiece x={hole[0]} y={hole[1]} o={c3} />}
      <OkDot x={hole[0] + 24} y={hole[1] - 18} r={11} o={A.p('repair3', 0.2, 0.6) * c3} />
      <Cap P={P} x={P ? 428 : 500} y={P ? os[1] + 25 : 260} text="1 problem" w={800} o={fi(A, 'one3', 0.2) * fo(A, 'crash3', 0.25)} anchor={P ? 'end' : 'start'} />
      {!P && <ArrowLine pts={[[492, 252], [420, hole[1] + 4]]} p={A.p('one3', 0.3)} o={fi(A, 'one3', 0.1) * fo(A, 'crash3', 0.25)} w={2.6} />}
      <g opacity={fi(A, 'crash3', 0.2, 0.2) * fo(A, 'repair3', 0.25)}>
        {P ? <><Cap P={P} x={428} y={os[1] + 25} text="attacker" anchor="end" w={800} /><ArrowLine pts={[[hole[0], os[1] + 30], [hole[0], hole[1] - 20]]} p={A.p('crash3', 0.3, 0.2)} c={WARN} head={7} /></>
          : <><Cap P={P} x={534} y={hole[1] + 7} text="attacker" anchor="start" w={800} /><ArrowLine pts={[[526, hole[1]], [hole[0] + 24, hole[1]]]} p={A.p('crash3', 0.3, 0.2)} c={WARN} /></>}
      </g>
      <g opacity={fi(A, 'inside3', 0.35, 0.2) * c3} data-obj="whole image">
        <ImageCard P={P} box={big} />
        <Txt x={bm[0]} y={big[1] + (P ? 36 : 48)} s={fs} w={800}>new image</Txt>
        <FixPiece x={bm[0]} y={bm[1]} k={1.5} hi={pk(A, 'inside3', 1.4, 0.4)} />
        <line x1={big[0] + 20} y1={big[3] - (P ? 48 : 66)} x2={big[2] - 20} y2={big[3] - (P ? 48 : 66)} stroke={SEC} strokeWidth="2" opacity={fi(A, 'read3', 0.2)} />
        <Cap P={P} x={bm[0]} y={big[3] - (P ? 18 : 26)} text="fixes: 1 flaw" w={800} o={fi(A, 'read3', 0.2)} hi={pk(A, 'read3', 1.2)} />
      </g>
      {/* the three name tags */}
      {[['firmware', 'firmware1'], ['operating system', 'operating2'], ['patch', 'patch3']].map(([text, k], i) => (
        <NameTag key={text} P={P} box={tags[i]} text={text} o={fi(A, 'three0', 0.3, i * 0.18)} fill={fi(A, k, 0.2)} hi={Math.max(pk(A, k, 1.2), pk(A, 'job4', 0.8, 0.5 + i * 0.15), i < 2 ? pk(A, 'part0', 1.3, i * 0.9) : pk(A, 'small0', 1.3))} dx={i === 0 ? d1 * cross : i === 1 ? d2 * cross : 0} dy={(i === 0 ? (P ? 43 : 23) * part : i === 1 ? (P ? 0 : -23) * part : 0) + 64 * big0} />
      ))}
      {/* b4: the label, then the job */}
      <g opacity={pgO} data-obj="download page">
        <rect x={page[0]} y={page[1]} width={page[2] - page[0]} height={page[3] - page[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        <line x1={page[0]} y1={page[1] + 34} x2={page[2]} y2={page[1] + 34} stroke={PRI} strokeWidth="2" />
        {[0, 1, 2].map(i => <circle key={i} cx={page[0] + 20 + 18 * i} cy={page[1] + 17} r="5" fill={SEC} />)}
        <rect x={page[0] + 78} y={page[1] + 9} width={page[2] - page[0] - 98} height="16" rx="8" fill={BG} stroke={SEC} strokeWidth="1.6" />
        <Txt x={(page[0] + page[2]) / 2} y={page[1] + (P ? 80 : 104)} s={fs} w={800}>firmware / OS image</Txt>
        <path d={(([cx, cy]) => `M ${cx} ${cy - 20} L ${cx} ${cy + 12} M ${cx - 13} ${cy} L ${cx} ${cy + 13} L ${cx + 13} ${cy} M ${cx - 24} ${cy + 24} L ${cx + 24} ${cy + 24}`)([(page[0] + page[2]) / 2, page[1] + (P ? 124 : 170)])} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {['tracked', 'tested', 'updated'].map((text, i) => {
        const o = fi(A, 'tracked4', 0.15, i * 0.3), y = P ? 500 + 52 * i : 190 + 62 * i
        return <g key={text} opacity={o}><OkDot x={P ? 200 : 632} y={y - 7} r={15} o={1} /><Cap P={P} x={P ? 228 : 662} y={y} text={text} s={24} w={800} anchor="start" /></g>
      })}
    </g>
  )
}

// ====================================================================================================================
// 5 · steps: update-path (EightRail)
// ====================================================================================================================
export const UPDATE_STEPS = ['track', 'assess', 'read', 'verify', 'test', 'plan', 'deploy', 'document']
export const railAt = (P, i) => (P ? [70 + 130 * (i % 4), i < 4 ? 98 : 194] : [110 + 106 * i, 110])
// EightRail({ P, o, on [8 × 0..1] (reached), names [8 × 0..1], done [8] (green), hi [8] (amber glow), ring [8] (amber ring that stays), wave (seconds since the eight light up),
//   gate (0..1), shut (0..1), before (0..1 "not on any switch yet"), arrows (0..1) }): eight ROUND stones, no numbers; phone: two rows of four, the gate between them
export function EightRail({ P, o = 1, on = [], names = [], done = [], hi = [], ring = [], wave, gate = 1, gateHi = 0, shut = 0, before = 0, arrows = 0, arrowHi = 0 }) {
  if (!(o > 0.001)) return null
  const r = P ? 14 : 16, v = a => clamp(dflt(a, 0))
  const seg = i => { const [ax, ay] = railAt(P, i), [bx] = railAt(P, i + 1); return [[ax + r + 6, ay], [bx - r - 6, ay]] }
  const segs = P ? [0, 1, 2, 4, 5, 6].map(seg) : [0, 1, 2, 3, 4, 5, 6].map(seg)
  return (
    <g opacity={o} data-obj="eight steps">
      {segs.map((s, i) => {
        const k = clamp(arrows * segs.length - i)
        return <g key={i}><line x1={s[0][0]} y1={s[0][1]} x2={s[1][0]} y2={s[1][1]} stroke={SEC} strokeWidth="2.4" strokeDasharray="4 7" opacity={0.6 * (1 - k)} /><ArrowLine pts={s} p={k} o={k > 0 ? 1 : 0} c={arrowHi > 0.3 ? WARN : PRI} w={2.8} head={7} /></g>
      })}
      {P && arrows > 0.5 && <g><ArrowLine pts={[[482, 98], [508, 98]]} w={2.8} head={7} /><ArrowLine pts={[[28, 194], [50, 194]]} w={2.8} head={7} /></g>}
      {UPDATE_STEPS.map((name, i) => {
        const [x, y] = railAt(P, i), w = Number.isFinite(wave) ? bumpK(wave - i * 0.13, 0.7) : 0, a = v(on[i])
        return (
          <g key={name}>
            {ring[i] > 0.001 && <circle cx={x} cy={y} r={r + 6} fill="none" stroke={WARN} strokeWidth="3" opacity={v(ring[i])} />}
            <circle cx={x} cy={y} r={r} fill={BG} stroke={SEC} strokeWidth="2.2" opacity={1 - a} />
            {w > 0.001 && <circle cx={x} cy={y} r={r} fill={WARN} opacity={0.75 * w} />}
            <Stone x={x} y={y} r={r} o={a} kind={name} done={v(done[i])} hi={v(hi[i])} />
            <Txt x={x} y={P ? y + 34 : 152} s={fsOf(P)} w={800} o={v(names[i])}>{name}</Txt>
          </g>
        )
      })}
      {gate > 0.001 && (
        <g opacity={gate} data-obj="gate">
          {gateHi > 0.001 && <line x1={P ? 28 : 481} y1={P ? 147 : 88} x2={P ? 512 : 481} y2={P ? 147 : 166} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={0.4 * gateHi} />}
          <line x1={P ? 28 : 481} y1={P ? 147 : 88} x2={P ? 512 : 481} y2={P ? 147 : 166} stroke={PURPLE} strokeWidth="3" strokeDasharray="6 6" />
          {shut > 0.001 && (P
            ? <path d={`M 28 147 L ${mix(28, 270, shut)} 147 M 512 147 L ${mix(512, 270, shut)} 147`} stroke={PURPLE} strokeWidth="6" strokeLinecap="round" />
            : <path d={`M 481 88 L 481 ${mix(88, 127, shut)} M 481 166 L 481 ${mix(166, 127, shut)}`} stroke={PURPLE} strokeWidth="7" strokeLinecap="round" />)}
        </g>
      )}
      <g opacity={before}>{!P && <path d="M 80 160 L 80 166 L 458 166 L 458 160" fill="none" stroke={SEC} strokeWidth="2" />}{P && <ArrowLine pts={[[160, 173], [160, 157]]} w={2.6} head={6} />}<Cap P={P} x={P ? 278 : 269} y={P ? 172 : 188} text="not on any switch yet" w={800} /></g>
    </g>
  )
}
const Moon = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? <path transform={`translate(${x} ${y}) scale(${s})`} d="M 4 -15 A 15 15 0 1 0 14 8 A 12 12 0 0 1 4 -15 Z" fill={LAMP} stroke={PRI} strokeWidth="2" strokeLinejoin="round" opacity={o} data-obj="moon" /> : null)
const Sun = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} stroke={WARN} strokeWidth="2.6" strokeLinecap="round" data-obj="sun"><circle r="6.5" fill={LAMP} />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <line key={a} x1="0" y1="-10.5" x2="0" y2="-14" transform={`rotate(${a})`} />)}</g> : null)
function UpdatePath({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k), fs = fsOf(P)
  const got = ['track1', 'assess2', 'three3', 'verify4']
  const lit = got.map(k => fi(A, k, 0.25))
  // b0–b1: the advisory meets the inventory
  const sh = fo(A, 'score2', 0.3), adv = P ? [28, 246, 512, 362] : [60, 210, 470, 330], inv = P ? [28, 378, 512, 430] : [60, 350, 470, 410], iy = (inv[1] + inv[3]) / 2
  const slideX = (1 - A.p('advisory0', 0.4, 0, easeInOut)) * -40
  const F0 = P ? [100, 448, 190, 548] : [560, 220, 650, 320], drop = A.p('download0', 0.6, 0, easeInOut), drift = A.p('download0', 2.6, 0.5, lin)
  const fx = (P ? 60 : 34) * drift, fy = -34 * (1 - drop), fileO = fi(A, 'download0', 0.3) * fo(A, 'slow1', 0.35, 0.5)
  const mv = A.p('score2', 0.6, 0.15, easeInOut), C = lerp(P ? [380, 505] : [800, 275], P ? [380, 438] : [820, 325], mv)
  const cO = fi(A, 'coresw0', 0.3) * fo(A, 'three3', 0.3)
  const tag0 = P ? [145, 580] : [605, 352], tag2 = P ? [380, 568] : [690, 331]
  const tag = on('score2') ? tag2 : tag0
  const link = A.p('models1', 0.45), linkHi = Math.max(pk(A, 'models1', 1.2), pk(A, 'knew1', 0.9))
  // b2: the score
  const c2 = fi(A, 'score2', 0.3, 0.35) * fo(A, 'three3', 0.3), S = P ? [40, 314, 500, 334] : [80, 248, 560, 288], xv = v => mix(S[0], S[2], v / 10), grow = A.p('score2', 0.7, 0.35, easeInOut)
  const mk = A.p('mark2', 0.45, 0, backOut), my = P ? 338 : 292, ask = P ? [28, 404, 262, 464] : [690, 206, 910, 270]
  // b3: the release notes
  const c3 = fo(A, 'verify4', 0.3), rn = P ? [28, 246, 512, 440] : [240, 214, 660, 404], ds = P ? [270, 526] : [790, 290]
  // b4: the file
  const g4 = A.p('understand4', 0.35), F4 = mixBox(P ? [220, 280, 320, 400] : [430, 230, 530, 350], P ? [180, 250, 360, 440] : [380, 206, 580, 410], g4), land = A.p('downloaded4', 0.45, 0, backOut)
  return (
    <g>
      <Tracker P={P} fill={[1]} teaching={1} o={1} />
      <EightRail P={P} o={mix(1, 0.45, A.p('short4', 0.4))} on={lit} names={lit} done={lit.map((_, i) => (i < 3 ? A.p(got[i + 1], 0.3) : 0))} hi={got.map(k => pk(A, k, 1.3))}
        wave={A.since('eight1')} gate={mix(0.55, 1, A.p('four1', 0.3))} gateHi={Math.max(pk(A, 'four1', 1.4), pk(A, 'downloaded4', 1))} shut={A.p('spare1', 0.4, 0, easeInOut)} before={fi(A, 'four1', 0.25, 0.3)} arrows={A.p('order1', 0.9)} arrowHi={pk(A, 'order1', 1.3)} />
      <g opacity={sh}>
        <g transform={`translate(${slideX} 0)`}>
          <DocSheet P={P} o={fi(A, 'advisory0', 0.35)} box={adv} kind="blank" title="Vendor advisory" keyW={P ? 86 : 84}
            rows={[{ k: 'affects', v: '3560 · older than 12.2(55)', p: tp(A, 'vulnerability0', '3560 · older than 12.2(55)'), hi: Math.max(pk(A, 'vulnerability0', 1.4), linkHi) }]} />
        </g>
        <g opacity={fi(A, 'inventory0', 0.3)} transform={`translate(${-30 * (1 - A.p('inventory0', 0.35))} 0)`} data-obj="inventory row">
          {glowR(inv[0], inv[1], inv[2] - inv[0], inv[3] - inv[1], Math.max(on('coresw0') && !on('slow1') ? 0.85 : pk(A, 'coresw0', 1), linkHi), 10, WARN, 2)}
          <rect x={inv[0]} y={inv[1]} width={inv[2] - inv[0]} height={inv[3] - inv[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <DocIcon kind="inventory" x={inv[0] + 32} y={iy} s={0.86} />
          <Txt x={inv[0] + 66} y={iy + 7} s={fs} w={800} anchor="start">CoreSW · 3560</Txt>
        </g>
        {link > 0.001 && (P
          ? <g><line x1={456} y1={336} x2={456} y2={336 + 68 * link} stroke={WARN} strokeWidth="3.4" /><circle cx={456} cy={336} r="6" fill={WARN} /><circle cx={456} cy={404} r="6" fill={WARN} opacity={link > 0.95 ? 1 : 0} /></g>
          : <ArrowLine pts={[[474, 284], [500, 284], [500, 380], [478, 380]]} p={link} c={WARN} w={3.4} />)}
      </g>
      {/* the instinct: tonight */}
      <g opacity={fileO}>
        <ArrowLine pts={P ? [[256, 498], [292, 498]] : [[690, 275], [714, 275]]} o={fi(A, 'download0', 0.2, 0.8) * fo(A, 'slow1', 0.1)} />
        <FileCard P={P} box={[F0[0] + fx, F0[1] + fy, F0[2] + fx, F0[3] + fy]} hi={pk(A, 'slow1', 0.7)} />
      </g>
      <Sw x={C[0]} y={C[1]} s={1.45} o={cO} t={T} reduced={R} crack={A.p('broken2', 0.3)} ring={A.p('broken2', 0.35, 0.2) * (0.75 + 0.25 * pk(A, 'broken2', 1.4))} hi={pk(A, 'coresw0', 1.2)} />
      <Cap P={P} x={C[0]} y={C[1] + (P ? 63 : 64)} text="CoreSW" w={800} o={cO} />
      <OnPill x={tag[0]} y={tag[1]} text={on('soon2') ? 'soon' : 'tonight?'} s={fs} w={800} pad={12} stroke={on('soon2') ? OK : WARN} o={on('score2') ? fi(A, 'soon2', 0.2) * fo(A, 'three3', 0.3) : fi(A, 'tonight0', 0.2) * fo(A, 'slow1', 0.35, 0.5)} hi={Math.max(pk(A, 'tonight0', 0.9), pk(A, 'soon2', 0.9))} />
      {/* b2: how bad is it? */}
      <g opacity={c2}>
        <Cap P={P} x={S[0]} y={P ? 276 : 232} text="CVSS score" w={800} anchor="start" />
        <rect x={S[0]} y={S[1]} width={(S[2] - S[0]) * grow} height={S[3] - S[1]} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        {[[7, 9, 'high2', 34], [9, 10, 'critical2', 72]].map(([a, b, k, q]) => <rect key={k} x={xv(a)} y={S[1] + 2} width={(xv(b) - xv(a)) * A.p(k, 0.35) - 1.5 > 0 ? (xv(b) - xv(a)) * A.p(k, 0.35) - 1.5 : 0} height={S[3] - S[1] - 4} fill={`color-mix(in srgb, ${WARN} ${q}%, ${SURF})`} />)}
        {grow > 0.95 && [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <line key={i} x1={xv(i)} y1={S[3] - (P ? 7 : 12)} x2={xv(i)} y2={S[3] - 2} stroke={PRI} strokeWidth="1.8" opacity="0.7" />)}
        <Cap P={P} x={S[0]} y={P ? 360 : 316} text="0" w={800} o={fi(A, 'ten2', 0.2)} />
        <Cap P={P} x={S[2] - (P ? 4 : 0)} y={P ? 360 : 316} text="10" w={800} o={fi(A, 'ten2', 0.2)} />
        <Cap P={P} x={P ? 512 : 512} y={P ? 276 : 232} text="critical 9.0–10" w={800} wk={0.83} anchor={P ? 'end' : 'start'} o={fi(A, 'critical2', 0.2)} hi={pk(A, 'critical2', 1.2)} />
        <Cap P={P} x={P ? 405 : 500} y={P ? 304 : 232} text="high 7.0–8.9" w={800} anchor={P ? 'middle' : 'end'} o={fi(A, 'high2', 0.2)} hi={pk(A, 'high2', 1.2)} />
        {/* the number to remember */}
        <g opacity={fi(A, 'rem2', 0.2)} data-obj="nine"><circle cx={xv(9)} cy={(S[1] + S[3]) / 2} r={P ? 14 : 25} fill="none" stroke={WARN} strokeWidth={3.4 + 2.4 * pk(A, 'rem2', 1.2)} /><Cap P={P} x={xv(9)} y={P ? 360 : 323} text="9" s={P ? 22 : 24} w={900} hi={pk(A, 'rem2', 1.3)} /></g>
        <g opacity={clamp(mk * 3)} transform={`translate(0 ${-16 * (1 - mk)})`}><path d={`M ${xv(8)} ${my} L ${xv(8) + 10} ${my + (P ? 18 : 24)} L ${xv(8) - 10} ${my + (P ? 18 : 24)} Z`} fill={WARN} /><Cap P={P} x={xv(8)} y={P ? 382 : 346} text="say 8.0" w={800} /></g>
        <Card P={P} box={ask} text="Do we use it?" o={fi(A, 'broken2', 0.25, 0.4)} hi={pk(A, 'broken2', 1.3, 0.5)} />
        <g opacity={fi(A, 'do2b', 0.2)}><OkDot x={(P ? 380 : 820) - 44} y={P ? 523 : 411} r={12} /><Cap P={P} x={(P ? 380 : 820) - 24} y={P ? 530 : 418} text="in use" w={800} anchor="start" hi={pk(A, 'do2b', 1)} /></g>
      </g>
      {/* b3: learn it from a page */}
      <g opacity={c3}>
        <DocSheet P={P} o={fi(A, 'notes3', 0.35)} box={rn} kind="blank" title="Release notes · 12.2(55)" keyW={P ? 150 : 156} hi={pk(A, 'page3', 1.4)}
          rows={[{ k: 'fixes', v: 'this flaw', kP: tp(A, 'fix3', 'fixes'), p: tp(A, 'fix3', 'this flaw'), ok: fi(A, 'fix3', 0.2, 0.3) }, { k: 'needs', v: on('memory3') ? 'more memory' : 'memory', kP: tp(A, 'need3', 'needs'), p: on('need3') ? 1 : 0, hi: on('memory3') ? mix(0.6, 1, pk(A, 'memory3', 1.4)) : 0 }, { k: 'known issues', bars: 2, kP: tp(A, 'still3', 'known issues'), p: A.p('still3', 0.4) }]} />
        <Sun x={rn[2] - (P ? 58 : 58)} y={rn[1] + 21} s={0.95} o={fi(A, 'page3', 0.3)} />
        <Sw x={ds[0]} y={ds[1]} s={1.45} led={0} dark={0.55} o={fi(A, 'midnight3', 0.3)} />
        <Moon x={ds[0] + 62} y={ds[1] - 50} s={0.95} o={fi(A, 'midnight3', 0.3)} />
        <Cap P={P} x={ds[0]} y={ds[1] + 60} text="won't start" w={800} o={fi(A, 'midnight3', 0.2, 0.4)} />
      </g>
      {/* b4: the file */}
      <FileCard P={P} box={[F4[0], F4[1] - 40 * (1 - land), F4[2], F4[3] - 40 * (1 - land)]} name="new image" nameO={fi(A, 'understand4', 0.2, 0.1)} o={fi(A, 'downloaded4', 0.2)} hi={Math.max(pk(A, 'downloaded4', 1.2), pk(A, 'understand4', 1.1))} />
    </g>
  )
}

// ====================================================================================================================
// 6 · hash: hash-check (HashTool)
// ====================================================================================================================
// real SHA-256 values of a one-line example text and of the same text with one bit changed (12 of 64 characters)
const HASH_A = '37cc 3ca7 b9ff …', HASH_B = 'ccbc ae80 c2c7 …'
const CW = 24 * 0.6
// one code, 24 mono, left end at x; marks 0..1 = an amber bar under every character that differs from `than`; group = the amber glow of group 0 | 1 | 2
function Code({ x, y, text, p = 1, o = 1, marks = 0, than, groups = [], hi = 0 }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const m = than ? text.split('').map((c, i) => c !== than[i] && c !== ' ' && c !== '…') : [], n = Math.max(1, m.filter(Boolean).length)
  let k = -1
  return (
    <g opacity={o} data-obj="hash code">
      {glowR(x - 2, y - 21, 16.1 * CW, 28, hi, 6, WARN, 3)}
      {[0, 1, 2].map(g => <g key={g}>{glowR(x + g * 5 * CW - 1, y - 20, 4 * CW + 2, 27, clamp(dflt(groups[g], 0)), 5, OK, 2)}</g>)}
      <Txt x={x} y={y} s={24} w={700} anchor="start" mono>{typ(text, p)}</Txt>
      {marks > 0.001 && m.map((d, i) => { if (d) k += 1; return d ? <rect key={i} x={x + i * CW + 1.5} y={y + 7} width={CW - 3} height="5" rx="2" fill={WARN} opacity={clamp(marks * n * 1.2 - k)} /> : null })}
    </g>
  )
}
// the chip that names the current step, its left end at x = 40
const StepChip = ({ P, text, hi = 0 }) => <OnPill x={40 + (boldW(text, fsOf(P)) * 0.98 + 24) / 2} y={54} text={text} s={fsOf(P)} w={800} pad={12} stroke={PURPLE} hi={hi} />
function HashTool({ box, P, o = 1, print = 0, hi = 0, run = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2
  return (
    <g opacity={o} data-obj="hash tool">
      {glowR(x0, y0, x1 - x0, y1 - y0, Math.max(hi, run * 0.8), 14)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill={SURF} stroke={PURPLE} strokeWidth="3" />
      <Txt x={P ? x0 + 26 : cx} y={P ? (y0 + y1) / 2 + 8 : y0 + 40} s={22} w={900} anchor={P ? 'start' : 'middle'}>SHA-256</Txt>
      {print > 0.001 && <g opacity={print} transform={`translate(${P ? x1 - 54 : cx} ${P ? (y0 + y1) / 2 : (y0 + 40 + y1) / 2}) scale(${P ? 2.2 : 3})`}><Glyph kind="fingerprint" c={PRI} /></g>}
    </g>
  )
}
function Trash({ box, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box
  return <g opacity={o} data-obj="trash">{glowR(x0, y0, x1 - x0, y1 - y0, hi, 8)}<path d={`M ${x0 + 8} ${y0 + 20} L ${x1 - 8} ${y0 + 20} L ${x1 - 18} ${y1} L ${x0 + 18} ${y1} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><path d={`M ${x0} ${y0 + 14} L ${x1} ${y0 + 14} M ${(x0 + x1) / 2 - 14} ${y0 + 12} L ${(x0 + x1) / 2 - 14} ${y0 + 3} L ${(x0 + x1) / 2 + 14} ${y0 + 3} L ${(x0 + x1) / 2 + 14} ${y0 + 12}`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />{[0.34, 0.5, 0.66].map(k => <line key={k} x1={mix(x0, x1, k)} y1={y0 + 36} x2={mix(x0, x1, mix(k, 0.5, 0.2))} y2={y1 - 14} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" />)}</g>
}
function HashCheck({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k), fs = fsOf(P)
  const file = P ? [165, 100, 375, 290] : [80, 160, 270, 400], tool = P ? [130, 316, 410, 430] : [370, 186, 550, 386]
  // b0
  const core = P ? [270, 420] : [720, 286], two = fo(A, 'two0', 0.3), coreO = fi(A, 'core0', 0.3) * two
  const slots = P ? [[28, 322, 262, 586], [278, 322, 512, 586]] : [[340, 136, 600, 440], [630, 136, 890, 440]]
  const inS = i => (P ? [slots[i][0] + (i ? 18 : 51), slots[i][1] + 24, slots[i][0] + (i ? 150 : 183), slots[i][1] + 196] : [slots[i][0] + (i ? 24 : 55), slots[i][1] + 26, slots[i][0] + (i ? 174 : 205), slots[i][1] + 226])
  const plain = A.p('same1', 0.35), slotsO = fo(A, 'tool1', 0.3)
  // b1: a small file, then a huge one
  const s = A.since('any1'), any = Number.isFinite(s) && s >= 0 && !R ? s : -1
  const size = any < 0 ? 1 : any < 0.3 ? mix(1, 0.34, any / 0.3) : any < 0.95 ? 0.34 : any < 1.25 ? mix(0.34, 1.12, (any - 0.95) / 0.3) : any < 1.9 ? 1.12 : mix(1.12, 1, clamp((any - 1.9) / 0.3))
  const goes = any >= 0.3 && any < 0.95 ? (any - 0.3) / 0.65 : any >= 1.25 && any < 1.9 ? (any - 1.25) / 0.65 : -1
  const s2 = A.since('same2'), twice = Number.isFinite(s2) && s2 >= 0 && s2 < 1.7 && !R ? (s2 < 0.7 ? s2 / 0.7 : s2 >= 1 ? (s2 - 1) / 0.7 : -1) : -1
  const sc = A.since('comes2'), third = Number.isFinite(sc) && sc >= 0 && sc < 0.5 && !R ? sc / 0.5 : -1
  const go = goes >= 0 ? goes : twice >= 0 ? twice : third
  const [fcx, fcy] = mid(file), [tcx, tcy] = mid(tool), bx = k => [fcx - ((file[2] - file[0]) / 2) * k, fcy - ((file[3] - file[1]) / 2) * k, fcx + ((file[2] - file[0]) / 2) * k, fcy + ((file[3] - file[1]) / 2) * k]
  const ghost = go >= 0 ? (() => { const e = easeInOut(clamp(go)), b = bx(size * mix(1, 0.55, e)), dx = (tcx - fcx) * e, dy = (tcy - fcy) * e; return [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy] })() : null
  // the codes of b1 and b2
  const cx = P ? 155 : 635, k2 = P ? 0 : A.p('same2', 0.4, 0, easeInOut), y1 = P ? 506 : mix(280, 250, k2), y2 = P ? 572 : 324
  const c12 = fo(A, 'vendor3', 0.3), clear = fo(A, 'bit2', 0.25), bit = P ? [390, 204] : [116, 438], one = !on('zero2')
  // b3: the published code
  const b3 = fi(A, 'vendor3', 0.35, 0.3), page = P ? [28, 84, 512, 184] : [440, 110, 900, 230], hx = P ? 176 : 598, vy = P ? 162 : 200, my = P ? 222 : 276
  const cmp = A.since('compare3'), grp = g => (Number.isFinite(cmp) ? bumpK(cmp - 0.45 * g, 0.75) : 0), lx = P ? 48 : 462
  const pair = fo(A, 'delete3', 0.3), res = mix(1, 0.4, A.p('delete3', 0.3)), end3 = fo(A, 'match4', 0.3)
  const torn = P ? [66, 314, 176, 430] : [90, 130, 210, 280], chg = P ? [364, 314, 474, 430] : [250, 130, 370, 280]
  const can = P ? [100, 520, 210, 642] : [80, 320, 190, 440], fresh = P ? [325, 524, 425, 642] : [240, 320, 340, 440], row = P ? [28, 444, 512, 506] : [440, 376, 900, 440]
  const fall = A.p('delete3', 0.75, 0.3, x => x * x), fy = P ? 552 : mix(150, can[1] - 10, fall), dropX = P ? mix(56, (can[0] + can[2]) / 2, fall) : (can[0] + can[2]) / 2
  const mainO = b3 > 0 && P ? 0 : 1
  const okAt = P ? [270, mix(290, 222, A.p('match4', 0.4, 0.1, easeInOut))] : [670, mix(350, 280, A.p('match4', 0.4, 0.1, easeInOut))]
  const gen = P ? [180, 280, 360, 500] : [150, 130, 330, 350]
  return (
    <g>
      {!P && <Tracker P={P} fill={[1]} teaching={1} o={1} />}
      <StepChip P={P} text={on('next4') ? 'step 5 · test' : 'step 4 · verify'} hi={pk(A, 'next4', 1)} />
      <OnPill x={(P ? 232 : 236) + 12 + boldW('integrity', fs) * 0.49} y={54} text="integrity" s={fs} w={800} pad={12} stroke={PRI} o={fi(A, 'integrity3', 0.25) * fo(A, 'match4', 0.3)} hi={Math.max(pk(A, 'integrity3', 1.4), pk(A, 'damaged3', 1))} />
      {/* the file goes to the core switch */}
      {coreO > 0.001 && <line x1={P ? 270 : 282} y1={P ? 302 : 286} x2={P ? 270 : mix(282, 634, A.p('core0', 0.5))} y2={P ? mix(302, 382, A.p('core0', 0.5)) : 286} stroke={SEC} strokeWidth="3" strokeDasharray="8 7" strokeDashoffset={R ? 0 : -T * 24} opacity={coreO} />}
      <Sw x={core[0]} y={core[1]} s={1.45} o={coreO} t={T} reduced={R} hi={pk(A, 'core0', 1.2, 0.2)} />
      <Cap P={P} x={core[0]} y={core[1] + 65} text="CoreSW" w={800} o={coreO} />
      {/* two things could be wrong */}
      {slots.map((b, i) => {
        const key = i ? 'changed0' : 'damaged0', f = inS(i), bad = 1 - plain
        return (
          <g key={key} opacity={fi(A, 'two0', 0.3, 0.25 + 0.15 * i) * slotsO}>
            {glowR(b[0], b[1], b[2] - b[0], b[3] - b[1], pk(A, key, 1), 12, WARN, 1)}
            <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} rx="12" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="8 7" opacity={bad} />
            <FileCard P={P} box={f} o={fi(A, key, 0.3)} torn={i ? 0 : A.p('damaged0', 0.4, 0.15) * bad} bug={i ? A.p('changed0', 0.25, 0.1) * bad : 0} hi={pk(A, 'same1', 1.1)} />
            <Cap P={P} x={(b[0] + b[2]) / 2} y={b[3] - (P ? 20 : 24)} text={i ? 'changed' : 'damaged'} w={800} o={fi(A, key, 0.2) * bad} />
            {i === 1 && <Person x={P ? 470 : 847} y={P ? 432 : 262} s={P ? 1.9 : 2.1} o={fi(A, 'purpose0', 0.25) * bad} />}
          </g>
        )
      })}
      {/* file → tool → code */}
      <g opacity={c12}>
        {ghost && <FileCard P={P} box={ghost} o={mix(1, 0.5, clamp(go))} arrow={size > 0.5 ? 1 : 0} />}
        <HashTool P={P} box={tool} o={fi(A, 'tool1', 0.35, 0.25)} print={fi(A, 'fingerprint1', 0.3)} hi={Math.max(pk(A, 'tool1', 1.2, 0.3), pk(A, 'fingerprint1', 1.1))} run={go >= 0.6 ? 1 : 0} />
        {!P && <ArrowLine pts={[[562, 286], [616, 286]]} p={A.p('code1', 0.25)} o={fi(A, 'code1', 0.1)} />}
        <Cap P={P} x={P ? 270 : 750} y={P ? 466 : mix(226, 206, k2)} text="example" w={700} fill={SEC} o={fi(A, 'code1', 0.2)} />
        <Code x={cx} y={y1} text={HASH_A} p={A.p('code1', 0.7, 0.1, lin)} o={mix(1, 0.4, A.p('expect2', 0.3) * fo(A, 'comes2', 0.3))} hi={Math.max(pk(A, 'length1', 1), pk(A, 'same2', 0.8, 0.5), pk(A, 'last2', 0.9))} marks={A.p('completely2', 0.9, 0, lin)} than={HASH_B} />
        <g opacity={fi(A, 'length1', 0.2) * fo(A, 'same2', 0.25)}><path d={`M ${cx} ${y1 + 14} L ${cx} ${y1 + 22} L ${cx + 230} ${y1 + 22} L ${cx + 230} ${y1 + 14}`} fill="none" stroke={PRI} strokeWidth="2.4" /><Cap P={P} x={cx + 115} y={y1 + (P ? 46 : 56)} text="always 64 characters" w={800} /></g>
        <Code x={cx} y={y2} text={HASH_A} p={A.p('same2', 0.5, 1, lin)} o={clear} hi={pk(A, 'same2', 0.8, 1.4)} />
        <Cap P={P} x={P ? 436 : 900} y={P ? 551 : 300} text="=" s={34} w={900} o={fi(A, 'same2', 0.2, 1.4) * clear} />
        {/* one bit */}
        <g opacity={fi(A, 'bit2', 0.25)}>
          {/* the last digit stands 10 off the others, so its box touches nothing */}
          {(() => { const c = fs * 0.602, lx1 = bit[0] + 8 * c + 10, bp = [lx1 - 5, bit[1] - fs, c + 10, fs + 7]; return (
            <g>
              <Txt x={bit[0]} y={bit[1]} s={fs} w={800} anchor="start" mono>0110 010</Txt>
              <rect x={bp[0]} y={bp[1]} width={bp[2]} height={bp[3]} rx="5" fill={WARN} opacity={0.5 * pk(A, 'zero2', 1)} />
              <Txt x={lx1} y={bit[1]} s={fs} w={800} anchor="start" mono>{one ? '1' : '0'}</Txt>
              <rect x={bp[0]} y={bp[1]} width={bp[2]} height={bp[3]} rx="5" fill="none" stroke={WARN} strokeWidth="2.8" />
            </g>
          ) })()}
        </g>
        <Cap P={P} x={cx + 115} y={y2} text="a little?" s={22} w={800} o={fi(A, 'expect2', 0.2) * fo(A, 'comes2', 0.15)} />
        <Code x={cx} y={y2} text={HASH_B} p={A.p('comes2', 1, 0.2, lin)} hi={pk(A, 'last2', 0.9)} marks={A.p('completely2', 0.9, 0, lin)} than={HASH_A} />
        <Cap P={P} x={P ? 436 : 896} y={P ? 556 : 305} text="≠" s={P ? 46 : 50} w={900} o={fi(A, 'different2', 0.2)} hi={pk(A, 'different2', 1)} />
      </g>
      <FileCard P={P} box={b3 > 0 && P ? [190, 308, 350, 428] : bx(size)} name="new image" nameO={size > 0.9 ? 1 : 0} o={(P && A.b === 3 ? Math.max(fo(A, 'vendor3', 0.3), b3) : mainO) * mix(1, A.b === 0 && P ? 1 : 1, 1) * fo(A, 'damaged3', 0.3)} hi={Math.max(pk(A, 'file0', 1.3), pk(A, 'bit2', 0.8), pk(A, 'yours3', 1.2))} />
      {/* the check */}
      <g opacity={b3} data-obj="vendor page">
        {glowR(page[0], page[1], page[2] - page[0], page[3] - page[1], pk(A, 'vendor3', 1.2, 0.3), 10)}
        <rect x={page[0]} y={page[1]} width={page[2] - page[0]} height={page[3] - page[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        <line x1={page[0]} y1={page[1] + 32} x2={page[2]} y2={page[1] + 32} stroke={PRI} strokeWidth="2" />
        {[0, 1, 2].map(i => <circle key={i} cx={page[0] + 20 + 17 * i} cy={page[1] + 16} r="5" fill={SEC} />)}
        {glowR(page[0] + 76, page[1] + 7, page[2] - page[0] - 94, 18, pk(A, 'website3', 1.3), 9, WARN, 1)}
        <rect x={page[0] + 76} y={page[1] + 7} width={page[2] - page[0] - 94} height="18" rx="9" fill={BG} stroke={SEC} strokeWidth="1.8" />
        <Bar x={page[0] + 90} y={page[1] + 20} w={120} h={8} />
        <Txt x={lx} y={vy} s={fs} w={800} anchor="start">vendor</Txt>
        <Code x={hx} y={vy} text={HASH_A} groups={[grp(0), grp(1), grp(2)]} />
      </g>
      <g opacity={end3}>
        <g opacity={res}>
          <Cap P={P} x={lx} y={my} text="yours" w={800} anchor="start" o={fi(A, 'yours3', 0.2)} />
          <Code x={hx} y={my} text={HASH_A} p={A.p('yours3', 0.7, 0.1, lin)} groups={[grp(0), grp(1), grp(2)]} />
          {[0, 1, 2].map(g => <OkDot key={g} x={hx + (5 * g + 2) * CW} y={P ? 246 : 305} r={11} o={A.p('match3', 0.2, 0.12 * g)} />)}
        </g>
        <g opacity={pair}>
          <FileCard P={P} box={torn} torn={1} o={fi(A, 'damaged3', 0.3, 0.2)} /><XBadge x={torn[2] - 4} y={torn[1] + 6} s={1} o={fi(A, 'damaged3', 0.2, 0.5)} tone="neutral" />
          <FileCard P={P} box={chg} bug={1} o={fi(A, 'altered3', 0.3)} /><XBadge x={chg[2] - 4} y={chg[1] + 6} s={1} o={fi(A, 'altered3', 0.2, 0.3)} tone="neutral" />
        </g>
        <g opacity={fi(A, 'delete3', 0.3, 0.2)}>
          <FileCard box={[dropX - 26, fy, dropX + 26, fy + 66]} P={P} o={1 - A.p('delete3', 0.2, 1)} warn={1} />
          <rect x={row[0]} y={row[1]} width={row[2] - row[0]} height={row[3] - row[1]} rx="10" fill={SURF} stroke={WARN} strokeWidth="2.4" />
          <Txt x={lx} y={(row[1] + row[3]) / 2 + 7} s={fs} w={800} anchor="start">or yours</Txt>
          <Code x={hx} y={(row[1] + row[3]) / 2 + 8} text={HASH_B} />
          <Txt x={P ? 456 : 868} y={(row[1] + row[3]) / 2 + 9} s={26} w={900}>≠</Txt>
          <Trash box={can} hi={pk(A, 'delete3', 0.8, 0.9)} />
        </g>
        <FileCard P={P} box={[fresh[0], fresh[1] - 24 * (1 - A.p('again3', 0.3)), fresh[2], fresh[3] - 24 * (1 - A.p('again3', 0.3))]} o={fi(A, 'again3', 0.2)} hi={pk(A, 'again3', 0.8)} />
      </g>
      {/* what a match means, and what it doesn't */}
      <g opacity={fi(A, 'match3', 0.2, 0.4) * (on('match4') ? 1 : res)}><OkDot x={okAt[0] - 62} y={okAt[1] - 7} r={13} /><Cap P={P} x={okAt[0] - 40} y={okAt[1]} text="same file" s={22} w={800} anchor="start" hi={Math.max(pk(A, 'match3', 1.1, 0.4), pk(A, 'match4', 1.4, 0.3))} /></g>
      <g opacity={fi(A, 'good4', 0.2)}><circle cx={okAt[0] - 62} cy={(P ? 256 : 320) - 7} r="13" fill={SURF} stroke={WARN} strokeWidth="2.4" /><Txt x={okAt[0] - 62} y={P ? 256 : 320} s={20} w={900}>?</Txt><Cap P={P} x={okAt[0] - 40} y={P ? 256 : 320} text="good software" s={22} w={800} anchor="start" hi={pk(A, 'good4', 1.2)} /></g>
      <FileCard P={P} box={gen} name="new image" o={fi(A, 'match4', 0.35, 0.3)} arrow={1 - A.p('bugs4', 0.25)} crack={A.p('bugs4', 0.4, 0.15)} hi={pk(A, 'bugs4', 1.2)} />
      <Cap P={P} x={(gen[0] + gen[2]) / 2} y={gen[3] + 32} text="the vendor's own bug" w={800} o={fi(A, 'bugs4', 0.25, 0.3)} />
    </g>
  )
}

// ====================================================================================================================
// 7 · rollout: update-rollout (RailSlim)
// ====================================================================================================================
// RailSlim({ P, o, done (how many stones are done), cur (the current one, 0-based), hi, gate }): the eight stones small, without names, the gate open; they stand on the step chip's line, to its right
export function RailSlim({ P, o = 1, done = 4, cur = -1, hi = 0, gate = 1 }) {
  if (!(o > 0.001)) return null
  const x0 = P ? 208 : 222, x1 = P ? 502 : 586, y = 47, r = P ? 8.5 : 9, xAt = i => mix(x0, x1, i / 7), gx = (xAt(3) + xAt(4)) / 2
  return (
    <g opacity={o} data-obj="eight steps, slim">
      {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={xAt(i) + r + 4} y1={y} x2={xAt(i + 1) - r - 4} y2={y} stroke={i < done ? OK : SEC} strokeWidth="2.4" opacity={i < done ? 0.8 : 0.55} />)}
      {gate > 0.001 && <path d={`M ${gx} ${y - 13} L ${gx} ${y - 5} M ${gx} ${y + 5} L ${gx} ${y + 13}`} stroke={PURPLE} strokeWidth="3.6" strokeLinecap="round" opacity={gate} />}
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
        <g key={i}>
          {i === cur && hi > 0.001 && <circle cx={xAt(i)} cy={y} r={r + 7} fill={WARN} opacity={0.5 * clamp(hi)} />}
          <circle cx={xAt(i)} cy={y} r={r} fill={i < done ? OK : i === cur ? tint(WARN, 60) : BG} stroke={i < done ? OK : i === cur ? WARN : SEC} strokeWidth="2.6" />
        </g>
      ))}
    </g>
  )
}
function UpdateRollout({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t, on = k => A.on(k), fs = fsOf(P), end = fo(A, '#5', 0.3)
  const steps = [['5 · test', 'test0', 4], ['6 · plan', 'plan1', 5], ['7 · deploy', 'deploy3', 6], ['8 · document', 'eight4', 7]], now = steps.filter(q => on(q[1])).pop()
  // b0: the bench
  const c0 = (on('plan1') ? mix(1, 0.4, A.p('plan1', 0.3)) : 1) * fo(A, 'request1', 0.25), bench = P ? [240, 167] : [220, 256], sw2 = P ? [270, 465] : [700, 333], win = P ? [130, 270, 410, 410] : [560, 120, 840, 280]
  const f0 = P ? [50, 120, 140, 216] : [175, 110, 265, 206], inK = A.p('spare0', 0.7, 0.45, easeInOut), fc = lerp(mid(f0), bench, inK), fk = mix(1, 0.4, inK)
  const wrong = on('wrong0') && !on('plan1') ? 1 : 0, outK = fo(A, 'plan1', 0.3), down = on('building0') ? outK : 0 // the what-if ends with the beat
  // b1: the ticket
  const c12 = fi(A, 'request1', 0.3, 0.2) * fo(A, 'deploy3', 0.3), tk = P ? [28, 110, 512, 356] : [60, 110, 480, 340], py = P ? 62 : 54
  const c1 = fo(A, 'flash2', 0.3), cfg = P ? [100, 384, 240, 490] : [540, 140, 690, 260], srv = P ? [350, 440] : [790, 205], slide = A.p('backup1', 0.8, 0.35, easeInOut)
  // b2: the drawer
  const c2 = fi(A, 'flash2', 0.35, 0.3) * fo(A, 'deploy3', 0.3), D = P ? [28, 376, 512, 520] : [520, 120, 900, 330]
  const oldB = P ? [48, 392, 260, 464] : [544, 160, 700, 254], newB = P ? [280, 392, 492, 464] : [720, 160, 876, 254], shaking = on('misbehaves2') && !on('old2b')
  const shk = shaking && !R ? 4 * Math.sin(T * 34) * clamp(1.2 - A.since('misbehaves2') * 0.5) : 0, back = A.p('old2b', 0.35, 0, easeInOut)
  const boot = P ? [270, 587] : [710, 410], ax = mix(mid(newB)[0], mid(oldB)[0], back), aT = boot[0] + mix(24, -24, back), rs = A.since('reload2'), off = Number.isFinite(rs) && rs >= 0 && rs < 0.18 ? 1 : 0
  // b3–b4: the building by day
  const G = hqGeo(P), b3 = fi(A, 'deploy3', 0.4, 0.3) * end, nO = fo(A, 'eight4', 0.3), core = G.slots.core
  const flick = on('surprise3') && !on('eight4') ? (R ? 0.6 : A.since('surprise3') < 4 ? 0.45 + 0.4 * Math.sin(A.since('surprise3') * 17) * Math.sin(A.since('surprise3') * 6) : 0.4) : 0
  const s1 = P ? [428, 222] : [613, 199], s2 = P ? [core.x + 46, 422] : [core.x + 56, 366], sr = P ? 13 : 14
  const rm = 5, pc = [G.rooms[rm].cx, P ? 224 : 196]
  // from the room's PC to the closet, down the backbone to CoreSW, and on to the servers
  const legs = [[[pc[0], pc[1] - 14], ...[...runPts(P, rm)].reverse().slice(1)], [...G.bb, [G.bb[G.bb.length - 1][0], core.y - 38], [core.x, core.y - 38], [core.x, core.y - 16]], P ? [[176, 424], [366, 424]] : [[246, 368], [514, 368]]]
  const lens = legs.map(l => l.slice(1).reduce((n, q, i) => n + Math.hypot(q[0] - l[i][0], q[1] - l[i][1]), 0)), whole = lens.reduce((n, v) => n + v, 0), go = A.p('servers4', 1.5, 0, easeInOut)
  const legK = lens.map((v, i) => clamp((go * whole - lens.slice(0, i).reduce((n, q) => n + q, 0)) / v)), cur = legK.findIndex(v => v < 1), dot = go > 0 && cur >= 0 ? pointAlong(legs[cur], legK[cur]) : null
  const row = P ? [28, 540, 512, 606] : [300, 440, 900, 508], rO = fi(A, 'inventory4', 0.3) * end, star = A.p('approved4', 0.35, 0, backOut), rmy = (row[1] + row[3]) / 2
  // b5
  const rail = fi(A, '#5', 0.35, 0.3), named = { 2: 'read5', 3: 'hash5', 4: 'test5', 5: 'back5', 6: 'update5' }
  return (
    <g>
      {!P ? <Tracker P={P} fill={[1, A.p('back4', 0.3)]} teaching={1} /> : <Tracker P={P} fill={[1, 1]} teaching={1} o={rail} />}
      <g opacity={end}>
        <RailSlim P={P} done={now ? now[2] : 4} cur={now ? now[2] : -1} hi={Math.max(...steps.map(q => pk(A, q[1], 1.2)))} />
        {now && <StepChip P={P} text={now[0]} hi={Math.max(...steps.map(q => pk(A, q[1], 1)))} />}
      </g>
      {/* b0: a spare on the bench, the core switch under eight rooms */}
      <g opacity={c0}>
        <g opacity={fi(A, 'spare0', 0.3)}>
          <path d={P ? `M ${bench[0] - 100} 199 L ${bench[0] + 100} 199 M ${bench[0] - 84} 199 L ${bench[0] - 84} 226 M ${bench[0] + 84} 199 L ${bench[0] + 84} 226` : `M ${bench[0] - 116} 290 L ${bench[0] + 116} 290 M ${bench[0] - 98} 290 L ${bench[0] - 98} 326 M ${bench[0] + 98} 290 L ${bench[0] + 98} 326`} fill="none" stroke={SEC} strokeWidth="4" strokeLinecap="round" />
          <Cap P={P} x={bench[0]} y={P ? 226 : 320} text="spare" w={800} hi={pk(A, 'spare0', 1.1)} />
        </g>
        <FileCard P={P} box={[fc[0] - 45 * fk, fc[1] - 48 * fk, fc[0] + 45 * fk, fc[1] + 48 * fk]} o={1 - A.p('spare0', 0.2, 1.05)} />
        <OkDot x={f0[2] - 2} y={f0[1] + 4} r={13} o={1 - A.p('spare0', 0.2)} />
        <Sw x={bench[0]} y={bench[1]} s={1.45} o={fi(A, 'spare0', 0.3)} t={T} reduced={R} crash={wrong} hi={pk(A, 'spare0', 0.8, 1)} />
        <g opacity={fi(A, 'afternoon0', 0.25)}><StoryGlyph kind="stopwatch" x={P ? 405 : 392} y={P ? 162 : 246} s={1.6} /><Cap P={P} x={P ? 405 : 392} y={P ? 226 : 320} text="1 afternoon" w={800} hi={pk(A, 'afternoon0', 1.1)} /></g>
        <g opacity={fi(A, 'coresw0', 0.35)}>
          <rect x={win[0] - 14} y={win[1] - 14} width={win[2] - win[0] + 28} height={win[3] - win[1] + 28} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const w = (win[2] - win[0]) / 4, h = (win[3] - win[1]) / 2, x = win[0] + w * (i % 4) + 8, y = win[1] + h * Math.floor(i / 4) + 9; return <g key={i}><rect x={x} y={y} width={w - 16} height={h - 18} rx="3" fill={tint(BLUE, 26)} stroke={SEC} strokeWidth="2" /><rect x={x} y={y} width={w - 16} height={h - 18} rx="3" fill={BG} opacity={0.94 * outK * fi(A, 'building0', 0.15, 0.07 * i)} /><path d={`M ${x + w / 2 - 8} ${y} L ${x + w / 2 - 8} ${y + h - 18}`} stroke={SEC} strokeWidth="1.8" /></g> })}
          <path d={`M ${sw2[0]} ${win[3] + 16} L ${sw2[0]} ${sw2[1] - 32}`} stroke={SEC} strokeWidth="3.4" />
          <Sw x={sw2[0]} y={sw2[1]} s={1.45} t={T} reduced={R} crash={down > 0.5 ? 1 : 0} hi={pk(A, 'coresw0', 1.1)} />
          <XBadge x={sw2[0] + 84} y={sw2[1] + 4} s={0.95} o={outK * fi(A, 'building0', 0.25)} />
          <Cap P={P} x={sw2[0]} y={sw2[1] + 65} text="CoreSW" w={800} />
        </g>
      </g>
      {/* b1–b2: the change request */}
      <Ticket P={P} o={c12} box={tk} no={P ? 'Upgrade CoreSW' : ''} keyW={P ? 124 : 120} pitch={py} hi={pk(A, 'request1', 1.2)} dim={0}
        rows={[{ k: 'window', bars: 2, kP: tp(A, 'window1', 'window'), p: A.p('window1', 0.35) }, { k: 'backup', v: 'configuration', kP: tp(A, 'backup1', 'backup'), p: tp(A, 'backup1', 'configuration'), hi: pk(A, 'backup1', 1.1), ok: A.p('backup1', 0.2, 1.1) }, { k: 'way back', v: on('leave2') ? 'the old image' : '= rollback plan', kP: tp(A, 'way1', 'way back'), p: on('rollback1') ? 1 : 0, hi: Math.max(pk(A, 'way1', 1.2), pk(A, 'rollback1', 1), pk(A, 'leave2', 1.1), pk(A, 'old2b', 1)) }]}>
        {/* the title on one line in a tall header, as in the ticket scene; the first row's glow would sit on the dotted line, so the calendar glows instead */}
        {!P && <Txt x={tk[0] + 18} y={tk[1] + 33} s={22} w={800} anchor="start" mono>Upgrade CoreSW</Txt>}
        {pk(A, 'window1', 1.3) > 0.001 && <circle cx={tk[2] - 40} cy={tk[1] + (P ? 63 : 74)} r="19" fill={WARN} opacity={0.5 * pk(A, 'window1', 1.3)} />}
        <g opacity={fi(A, 'window1', 0.25)} transform={`translate(${tk[2] - 40} ${tk[1] + (P ? 63 : 74)}) scale(0.8)`}><Glyph kind="calendar31" c={PRI} /></g>
      </Ticket>
      <g opacity={c1}>
        <Dev type="server" x={srv[0]} y={srv[1]} s={P ? 1.7 : 1.9} t={T} reduced={R} stroke={PRI} o={fi(A, 'backup1', 0.3)} />
        <ArrowLine pts={P ? [[254, 440], [298, 440]] : [[702, 205], [742, 205]]} p={A.p('backup1', 0.3, 0.2)} o={fi(A, 'backup1', 0.1, 0.2)} />
        <g transform={`translate(${(srv[0] - (cfg[0] + cfg[2]) / 2) * slide} ${(srv[1] - (cfg[1] + cfg[3]) / 2) * slide}) `} opacity={fi(A, 'backup1', 0.25) * (1 - A.p('backup1', 0.25, 1))}><ConfigCard P={P} x={cfg[0] + 8} y={cfg[1]} w={P ? 124 : 134} h={cfg[3] - cfg[1]} n={4} mini bars={[1, 1, 1, 1]} /></g>
        <OkDot x={srv[0] + (P ? 34 : 38)} y={srv[1] - (P ? 40 : 46)} r={13} o={A.p('backup1', 0.2, 1.1)} />
        <Cap P={P} x={srv[0]} y={P ? 520 : 288} text="saved copy" w={800} o={fi(A, 'backup1', 0.2, 1)} />
      </g>
      {/* b2: both images in flash */}
      <g opacity={c2}>
        <FlashDrawer P={P} box={D} open={A.p('flash2', 0.5, 0.3, easeInOut)} hi={pk(A, 'flash2', 1.1, 0.5)}>
          <ImageCard P={P} box={oldB} text="old image" o={fi(A, 'both2', 0.25)} tag="keep" tagO={fi(A, 'leave2', 0.2)} hi={Math.max(pk(A, 'both2', 0.9), pk(A, 'leave2', 1.2), pk(A, 'old2b', 1))} />
          <ImageCard P={P} box={[newB[0] + shk, newB[1], newB[2] + shk, newB[3]]} text="new image" o={fi(A, 'both2', 0.25, 0.35)} warn={shaking ? 1 : 0} dim={back} hi={pk(A, 'both2', 0.9, 0.35)} />
        </FlashDrawer>
        {/* check first: is there room for the two of them? */}
        <g opacity={fi(A, 'check2', 0.2)}><Cap P={P} x={D[2] - 42} y={D[3] - (P ? 15 : 20)} text="both fit" anchor="end" w={800} hi={pk(A, 'check2', 1.3)} /><OkDot x={D[2] - 20} y={D[3] - (P ? 22 : 27)} r={11} /></g>
        <Cap P={P} x={boot[0]} y={boot[1] + (P ? 57 : 65)} text="CoreSW" w={800} />
        <Sw x={boot[0]} y={boot[1]} s={P ? 1.4 : 1.5} t={T} reduced={R} led={1 - off} crash={shaking ? 1 : 0} hi={pk(A, 'reload2', 0.8, 0.35)} />
        <ArrowLine pts={P ? [[ax, 524], [aT, 556]] : [[ax, 336], [aT, 374]]} p={A.p('misbehaves2', 0.25)} o={fi(A, 'misbehaves2', 0.1)} c={shaking ? WARN : PRI} />
        <OkDot x={boot[0] + (P ? 78 : 84)} y={boot[1] - 24} r={13} o={A.p('reload2', 0.15, 0.2)} />
      </g>
      {/* b3–b4: one device first */}
      {b3 > 0.001 && (
        <g clipPath="url(#np31d-below-rail)"><defs><clipPath id="np31d-below-rail"><rect x="0" y="84" width="960" height="591" /></clipPath></defs>{/* the sun would sit on the rail and the tracker */}
        <HqNight P={P} t={T} reduced={R} o={b3} day={1} tagsO={nO} floors={{ f2: { tagO: P ? 0 : nO, hi: Math.max(0.7 * pk(A, 'only3', 1.5), pk(A, 'idf2sw3', 1.4), pk(A, 'later3', 1.4), flick) }, f1: { hi: pk(A, 'later3', 1.4) } }}
          slots={{ core: { o: 1, labelO: 1, hi: Math.max(pk(A, 'later3', 1), pk(A, 'version4', 1.2)) }, auth: { o: fi(A, 'servers4', 0.25), labelO: 0, hi: pk(A, 'servers4', 0.9, 1.4) } }} bb={{ o: 1, p: 1, lights: 1, pulse: 1 }} names={{ idf: nO, idfHi: Math.max(pk(A, 'only3', 1.5), pk(A, 'idf2sw3', 1.2)) }}>
          <LastCable G={G} />
          {[[s1, 1, 'idf2sw3'], [s2, 2, 'later3']].map(([q, n, k]) => <Stone key={n} x={q[0]} y={q[1]} r={sr} n={on(k) ? n : undefined} dash={on(k) ? 0 : 1} o={fi(A, 'both3', 0.3, n === 2 ? 0.2 : 0) * nO} hi={pk(A, k, 1.2)} />)}
          <OkDot x={P ? 122 : 884} y={P ? 507 : 374} r={12} o={A.p('whole3', 0.2) * nO} />
          <g opacity={fi(A, 'addresses4', 0.25)}><Dev type="pc" x={pc[0]} y={pc[1]} s={P ? 0.6 : 0.78} t={T} reduced={R} stroke={PRI} hi={pk(A, 'addresses4', 1.2)} /></g>
          {legs.map((l, i) => (legK[i] > 0.001 ? <path key={i} d={dOf(partialPts(l, legK[i]))} fill="none" stroke={OK} strokeWidth="3" strokeLinejoin="round" strokeDasharray="2 7" strokeLinecap="round" /> : null))}
          {P && <Txt x={36} y={121} s={fs} w={800} anchor="start" o={nO}>floor 2</Txt>}
          {dot && <circle cx={dot[0]} cy={dot[1]} r="6.5" fill={OK} stroke={BG} strokeWidth="2" />}
          <OkDot x={pc[0] + (P ? 15 : 22)} y={pc[1] - (P ? 16 : 20)} r={P ? 9 : 11} o={A.p('addresses4', 0.2, 0.3)} />
          <OkDot x={P ? 406 : 560} y={P ? 406 : 348} r={11} o={A.p('servers4', 0.2, 1.4)} />
          <Cap P={P} x={P ? 390 : 535} y={P ? 456 : 408} text="servers" w={800} o={fi(A, 'servers4', 0.2)} />
        </HqNight></g>
      )}
      <OnPill x={P ? 270 : 450} y={P ? 526 : 456} text="Lab 40" s={fs} w={800} pad={12} stroke={PURPLE} o={fi(A, 'forty3', 0.2) * nO} hi={pk(A, 'forty3', 1.2)} />
      <g opacity={fi(A, 'version4', 0.2) * end}><OnPill x={P ? 28 + 66 : 70 + 66} y={P ? 520 : 456} text="12.2(55)" s={fs} w={800} pad={12} stroke={OK} hi={pk(A, 'version4', 1.2)} /><OkDot x={(P ? 94 : 136) + 62} y={P ? 513 : 449} r={11} /></g>
      <g opacity={rO} data-obj="inventory row">
        {glowR(row[0], row[1], row[2] - row[0], row[3] - row[1], pk(A, 'inventory4', 1.2), 10)}
        <rect x={row[0]} y={row[1]} width={row[2] - row[0]} height={row[3] - row[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        <DocIcon kind="inventory" x={row[0] + 32} y={rmy} s={0.9} />
        <Txt x={row[0] + 66} y={rmy + 7} s={fs} w={800} anchor="start">{typ('CoreSW · 12.2(55)', A.p('inventory4', 0.45, 0.1, lin))}</Txt>
        <g opacity={fi(A, 'approved4', 0.15)}><Txt x={row[2] - (P ? 58 : 62)} y={rmy + 7} s={fs} w={800} anchor="end">approved</Txt>{(pk(A, 'remember4', 1.6) > 0.001) && <circle cx={row[2] - 32} cy={rmy} r="21" fill={WARN} opacity={0.5 * pk(A, 'remember4', 1.6)} />}<GoldStar x={row[2] - 32} y={rmy} s={star} /></g>
      </g>
      {/* b5: the eight steps, above the exam card */}
      <EightRail P={P} o={rail} on={[1, 1, 1, 1, 1, 1, 1, 1]} names={[1, 1, 1, 1, 1, 1, 1, 1]} done={[1, 1, 1, 1, 1, 1, 1, 1]} gate={1} arrows={1} hi={UPDATE_STEPS.map((_, i) => (named[i] ? pk(A, named[i], 1.1) : 0))} ring={UPDATE_STEPS.map((_, i) => (named[i] ? A.p(named[i], 0.25) : 0))} />
    </g>
  )
}

registerAnims({
  'dark-morning': DarkMorning,
  'product-dates': ProductDates,
  'retire-switch': RetireSwitch,
  'software-layers': SoftwareLayers,
  'update-path': UpdatePath,
  'hash-check': HashCheck,
  'update-rollout': UpdateRollout,
})
