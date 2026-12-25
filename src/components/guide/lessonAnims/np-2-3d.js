'use client'
// Chapter 2.3 Part 2 scenes, file d: open, air, wpa2, offline, wpa3, migrate (6).
// Source of truth: docs/video-plans/network-plus-2-3b.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (docs/video-plans/network-plus-2-3.md: Conventions, "Shared drawings — np-2-3.js"). Cue
// keys come from ch-2-3b-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir), np-2-3e.js (HqAir + hqGeo, the
// headquarters map: the open's `lot`), np-2-1c.js (Board21B), np-2-1a.js (TagPill), np-1-4.js (MsgLadder, PacketBar),
// np-1-5.js (DockChip), np-1-6.js (StoryGlyph, Dev, Lt, Hull), np-1-2.js (Glyph), KIT.
// Scene components (registered at the bottom): wifi-open, air-range, wpa2-handshake, offline-guess, wpa3-changes,
// wpa-migrate.
// Drawings that live here (EXPORTED for np-2-3e / np-2-3f; every one is presentational: opacities / progress values in,
// no cue reading): WB_DECK_23B (the whiteboard deck), PromiseRow (+ PROMISE_TEXT), ClientList, KeyChip (+ keyChipW),
// KeyGlyph, PersonGlyph, RecordingFile, GuessBox (+ guessGeo), GenGrid (+ genGeo), WpsCard (+ wpsGeo), AirScene (+ AIR),
// W2 (wpa2's ladder geometry). Local: SameLock + JobOrder (air b0: the shared WPA2-Personal, job two moving ahead of job
// one), HeroFrame + KeyMachine (wpa2 b0–b1: the big frame, AES lock, CCMP bracket, check; passphrase → key),
// HighSecurity (wpa3 b5), HandshakeLadder (MsgLadder + numbered slots), FrameLoop, Wpa3List, SaeCross,
// MgmtChips, FakeChip, Cafe, StepPath, GhzRow, PlanList, LoopArc, SpeechBubble, WiredInset, HouseOutline, Spinner.
// Deviations from the plan's coordinates (each to clear a collision the lint or the frames showed): the open's desktop
// key chip (320, 268) and SSID tag (320, 312) (the plan's 300 / 340 put the SSID pill over the key glyphs above the
// devices; the SSID fades at «fix» so the "update" tags stay clear); the client log x 592–934 from y 70 (six entries at a
// 25 pitch + the "which one is the vet?" footer inside the window, clear of the vet's phone); wpa3's narrowed ladder xs
// [110, 490] (ExamAP's head clear of the list card at x 548); air's "eavesdropper" label right of the laptop (the frame bar
// sits above it); the phone GuessBox 12 lower (clear of the file). (ClientList is drawn in np-1-4 LogLines' look — tinted window, mono
// MACs — but built here: a desktop entry "…a1:4c · knows the passphrase ✓" in mono 19 is ≈ 350 units, wider than the
// plan's 280-unit window, so the MAC is mono and the verdict proportional, end-anchored, as LogLines' `verdict` does.)
// Colours: red only for a fault the narration names (the vet's phone still joining, WEP / TKIP broken, the passphrase
// found, the session decrypted, the fake disconnect's break, the WPS PIN giving up the passphrase); amber = a what-if /
// change / weak point (attackers are amber dashed ghosts labelled "attacker"); neutral ✕ = blocked by design. Never scale
// text: labels ≥ 20 desktop / ≥ 19 phone units, mono ≥ 19.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { MsgLadder, PacketBar } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip, dockChipBox } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, Hull, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { TagPill } from '@/components/guide/lessonAnims/np-2-1a'
import { Board21B, board21Geo } from '@/components/guide/lessonAnims/np-2-1c'
import { ApCell, Client, ClinicAir } from '@/components/guide/lessonAnims/np-2-3'
import { HqAir, hqGeo } from '@/components/guide/lessonAnims/np-2-3e'

const { Txt, Check, XBadge, Burst, Chip, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// typing progress: a label of 16 characters or fewer appears complete on its cue (never a half-typed "tr"); a longer one
// types quickly (at most 0.5 s up to 30 characters, 0.8 s beyond), so it never lags behind the voice
const tp = (A, key, text, delay = 0) => {
  const n = String(text || '').length
  if (n <= 16) return A.p(key, 0.01, delay) > 0 ? 1 : 0
  return A.p(key, n <= 30 ? Math.min(0.5, n / 48) : 0.8, delay, lin)
}
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
const popK = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
// a glow that holds: rises on its cue and stays (≥ 0.4 s soft fill)
const hold = (A, key, dur = 0.5) => A.p(key, dur)
// seconds since a cue, or null when it isn't in this beat / hasn't happened
const sinceIn = (A, key) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? s : null }
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const qPt = (a, c, b, q) => [(1 - q) * (1 - q) * a[0] + 2 * (1 - q) * q * c[0] + q * q * b[0], (1 - q) * (1 - q) * a[1] + 2 * (1 - q) * q * c[1] + q * q * b[1]]

// ---------- small local pieces ----------
// a text line with typing, a glow behind it and the background halo (Lt); anchor start | middle | end
function Line({ x, y, text, p = 1, o = 1, s = 19, w = 700, anchor = 'start', fill = PRI, hi = 0, mono, halo = true, glowC = WARN }) {
  if (o <= 0.001 || !text) return null
  const W = mono ? monoW(text, s) : boldW(text, s) * (w >= 800 ? 1 : 0.92)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const shown = typ(text, p)
  return (
    <g opacity={o}>
      {glowR(x0 - 3, y - s * 0.95, W + 6, s * 1.25, hi, 6, glowC)}
      {halo
        ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{shown}</Lt>
        : <Txt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{shown}</Txt>}
    </g>
  )
}
// the "?" pill
function QPill({ x, y, o = 1, s = 1, tone = WARN, mark = '?' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="question">
      <circle r="16" fill={SURF} stroke={tone} strokeWidth="2.6" />
      <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>{mark}</text>
    </g>
  )
}
// an arrow with a filled head
function Arw({ a, b, p = 1, o = 1, c = PRI, w = 2.6, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const head = (x, y, an) => `M ${x} ${y} L ${x - 11 * Math.cos(an - 0.45)} ${y - 11 * Math.sin(an - 0.45)} L ${x - 11 * Math.cos(an + 0.45)} ${y - 11 * Math.sin(an + 0.45)} Z`
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={ex - 6 * Math.cos(ang)} y2={ey - 6 * Math.sin(ang)} stroke={c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} strokeLinecap="round" />
      <path d={head(ex, ey, ang)} fill={c} />
    </g>
  )
}
// the amber label of the dashed laptop: what it is ("attacker", or the word the narration uses)
const WhoTag = ({ x, y, o = 1, anchor = 'middle', text = 'attacker' }) => <Line x={x} y={y} text={text} o={o} s={19} w={800} anchor={anchor} fill={WARN} />
// an attacker's laptop as a ghost (amber dashed) with its label above
function Attacker({ P, x, y, o = 1, kind = 'laptop', label = 1, labelAt, text, t, reduced }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="attacker">
      <Client P={P} kind={kind} x={x} y={y} ghost={1} t={t} reduced={reduced} />
      {label > 0.001 && <WhoTag text={text} x={labelAt ? labelAt[0] : x} y={labelAt ? labelAt[1] : y - (kind === 'laptop' ? 30 : 40)} o={label} anchor={labelAt?.[2] || 'middle'} />}
    </g>
  )
}

// ====================================================================================================================
// KeyGlyph + KeyChip (A2: a key chip = a secret the device holds, labelled)
// ====================================================================================================================
export function KeyGlyph({ x, y, c = PRI, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-7" cy="0" r="5.5" />
      <path d="M -1.5 0 L 12 0 M 8 0 L 8 5 M 12 0 L 12 4" />
    </g>
  )
}
// KeyChip({ x, y, text, o, p (typing), dashed, hi (amber glow), tone: 'neutral' | 'warn' | 'fault' | 'grey', anchor,
//   glyph = true }): a 28-unit pill with the key glyph at its left and a 19 / 700 label; x is the anchor point (centre by
//   default); keyChipW(text) gives its width. `dashed` = not yet made (wpa2's session keys before message 4).
export const keyChipW = (text, glyph = true) => boldW(text, 19) * 0.92 + (glyph ? 48 : 24)
export function KeyChip({ x, y, text, o = 1, p = 1, dashed, hi = 0, tone = 'neutral', anchor = 'middle', glyph = true }) {
  if (o <= 0.001) return null
  const W = keyChipW(text, glyph)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const c = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : tone === 'grey' ? SEC : PRI
  const fill = tone === 'warn' ? tint(WARN, 16) : tone === 'fault' ? tint(FAULT, 14) : SURF
  return (
    <g opacity={o} data-obj="key">
      {glowR(x0, y - 14, W, 28, hi, 14)}
      <rect x={x0} y={y - 14} width={W} height="28" rx="14" fill={fill} stroke={c} strokeWidth="2.2" strokeDasharray={dashed ? '5 4' : undefined} />
      {glyph && <KeyGlyph x={x0 + 20} y={y} c={c === SEC ? SEC : PRI} s={0.85} />}
      <Txt x={x0 + (glyph ? 36 : 12)} y={y + 7} s={19} w={700} anchor="start" fill={tone === 'fault' ? FAULT_TEXT : PRI}>{typ(text, p)}</Txt>
    </g>
  )
}
// PersonGlyph({ x, y, s, c, o, dashed }): a head and shoulders (≈ 30 × 34 at s 1)
export function PersonGlyph({ x, y, s = 1, c = PRI, o = 1, dashed }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeDasharray={dashed ? '4 4' : undefined}>
      <circle cx="0" cy="-8" r="7" fill={SURF} />
      <path d="M -13 16 Q -13 3 0 3 Q 13 3 13 16" />
    </g>
  )
}

// ====================================================================================================================
// WB_DECK_23B — Dana's whiteboard for Part 2 (np-2-1c Board21B's deck format; exported for np-2-3f's final)
// ====================================================================================================================
export const WB_DECK_23B = [
  { id: 'vet', n: 1, title: 'Vet who left', sub: ['one passphrase', 'phone still joins'], lines: [{ text: 'one passphrase' }, { text: 'phone still joins', fault: true }], glyph: 'phone', fault: true, answer: ['802.1X: disable', 'one account'] },
  { id: 'tablets', n: 2, title: 'New tablets', sub: ['tablets: WPA3', '2 old laptops +', 'reader: WPA2 only'], lines: [{ text: 'tablets: WPA3' }, { text: '2 old laptops +' }, { text: 'reader: WPA2 only' }], pLines: [{ text: 'tablets: WPA3' }, { text: '2 old laptops +' }, { text: 'reader: WPA2 only' }], glyph: 'tablet', answer: ['reader: own network', 'Staff: transition'] },
  { id: 'waiting', n: 3, title: 'Waiting room', sub: ['internet only', 'terms first'], lines: [{ text: 'internet only' }, { text: 'terms first' }], glyph: 'globe', answer: ['guest VLAN + ACL', '+ captive portal'] },
  { id: 'aps', n: 4, title: 'A dozen APs', sub: ['log into each one?', 'every change'], lines: [{ text: 'log into each one?' }, { text: 'every change' }], glyph: 'wifi', answer: ['controller +', 'lightweight APs'] },
]

// ====================================================================================================================
// PromiseRow (exported for np-2-3e's leaver)
// ====================================================================================================================
// PromiseRow({ P, o, frameO, pills: [{ p (typing), o, tick (0..1: a ✓ badge at the pill's right end), glow }] x3, personO,
//   personX (0..1 the neutral ✕ on the person glyph), y }) — three np-2-1a TagPills in a dashed band: "1 change", "1 person
//   out" (+ a neutral ✕ person glyph left of it), "0 others touched ✓". Desktop band x 120–840, y 456–512 (pills centred
//   x 250 / 480 / 710 on y 484; the person glyph at x 384); phone two rows in a band x 24–516, y 556–644: pills 1 + 2 on
//   y 578 (x 112 / 336, glyph at 222), pill 3 on y 622 (x 270). `y` shifts the whole row (desktop: the band's top).
export const PROMISE_TEXT = ['1 change', '1 person out', '0 others touched ✓']
export function PromiseRow({ P, o = 1, frameO = 1, pills = [], personO, personX, y }) {
  if (o <= 0.001) return null
  const dy = y != null ? y - (P ? 556 : 456) : 0
  const pos = P ? [[112, 578], [336, 578], [270, 622]] : [[250, 484], [480, 484], [710, 484]]
  const glyph = P ? [222, 578] : [370, 484]
  const band = P ? [24, 556, 516, 644] : [120, 456, 840, 512]
  const p1 = pills[1] || {}
  const gO = dflt(personO, dflt(p1.o, 0))
  return (
    <g opacity={o} transform={dy ? `translate(0 ${dy})` : undefined} data-obj="promise row">
      {frameO > 0.001 && <g opacity={frameO}><rect x={band[0]} y={band[1]} width={band[2] - band[0]} height={band[3] - band[1]} rx="14" fill={SURF} /><rect x={band[0]} y={band[1]} width={band[2] - band[0]} height={band[3] - band[1]} rx="14" fill={tint(SEC, 6)} stroke={SEC} strokeWidth="2" strokeDasharray="8 6" /></g>}
      {PROMISE_TEXT.map((text, i) => {
        const q = pills[i] || {}
        const qo = dflt(q.o, 0)
        if (qo <= 0.001) return null
        const W = Math.round(boldW(text, 19)) + 24
        const [cx, cy] = pos[i]
        const tk = clamp(dflt(q.tick, 0))
        return (
          <g key={i} opacity={qo}>
            <TagPill x={cx} y={cy} text={text} p={dflt(q.p)} anchor="middle" glow={dflt(q.glow, 0)} />
            {tk > 0.001 && <Check x={cx + W / 2 + 2} y={cy - 14} s={0.62 * mix(0.6, 1, tk)} o={tk} />}
          </g>
        )
      })}
      {gO > 0.001 && (
        <g opacity={gO}>
          <PersonGlyph x={glyph[0]} y={glyph[1] - 2} s={0.85} />
          <XBadge x={glyph[0] + 14} y={glyph[1] + 10} s={0.5} o={dflt(personX, gO)} tone="neutral" />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// ClientList (exported for np-2-3e's leaver)
// ====================================================================================================================
// ClientList({ P, x0, y0, x1, pitch, title = 'Client log', titleO, titleHi, count: { text, o, hi }, tag: { text, o } (an
//   "example" tag right of the title), entries: [{ mac, verdict, mp (mac typing), vp (verdict typing), o, glow, checkHi
//   (0..1 the ✓ glows), retype: { text, p } (a whole-line retype: leaver b1's "vet1 · 08:15") }], firstDy (the first
//   baseline below y0), footer: { text, o, p } (an amber line under the entries, inside the window), card (an opaque
//   card behind), o }) — np-1-4 LogLines' look: a tinted window, the MAC in mono 19 at the left, the verdict 19 / 700
//   end-anchored at the window's right (desktop) or after the MAC (phone, when `inline`). Defaults: desktop window x 600–920
//   from y 98, first baseline y0 + 50, pitch 28; phone card x 24–516 from y 96, first baseline + 66, pitch 40 (one line per
//   entry, the verdict after the MAC).
export function ClientList({ P, x0, y0, x1, pitch, firstDy, title = 'Client log', titleO = 1, titleHi = 0, count, tag, entries = [], card, footer, frameO = 1, o = 1 }) {
  if (o <= 0.001) return null
  const X0 = x0 ?? (P ? 24 : 600), X1 = x1 ?? (P ? 516 : 920), Y0 = y0 ?? (P ? 96 : 98)
  const pt = pitch ?? (P ? 40 : 28)
  const first = Y0 + (firstDy ?? (P ? 66 : 50))
  const H = (first - Y0) + Math.max(1, entries.length) * pt - pt + 18 + (footer ? pt : 0)
  const tx = X0 + 14
  return (
    <g opacity={o} data-obj="client list">
      {(card ?? P) && <rect x={X0} y={Y0} width={X1 - X0} height={H} rx="12" fill={SURF} opacity={frameO} />}
      {frameO > 0.001 && <rect x={X0} y={Y0} width={X1 - X0} height={H} rx="12" fill={tint(SEC, 8)} stroke={SEC} strokeWidth="2" opacity={frameO} />}
      {glowR(tx - 4, Y0 + 10, boldW(title, 19) + 8, 26, titleHi, 6)}
      <Txt x={tx} y={Y0 + 30} s={19} w={800} anchor="start" fill={SEC} o={titleO}>{title}</Txt>
      {count && dflt(count.o) > 0.001 && (
        <g opacity={dflt(count.o)}>
          {glowR(tx + boldW(title, 19) + 10, Y0 + 12, 40, 26, dflt(count.hi, 0), 13)}
          <rect x={tx + boldW(title, 19) + 12} y={Y0 + 12} width="36" height="26" rx="13" fill={SURF} stroke={PRI} strokeWidth="2" />
          <Txt x={tx + boldW(title, 19) + 30} y={Y0 + 31} s={19} w={900}>{count.text}</Txt>
        </g>
      )}
      {tag && dflt(tag.o) > 0.001 && <Txt x={X1 - 14} y={Y0 + 30} s={19} w={700} anchor="end" fill={SEC} o={dflt(tag.o)}>{tag.text}</Txt>}
      {footer && dflt(footer.o) > 0.001 && <Txt x={(X0 + X1) / 2} y={first + entries.length * pt} s={19} w={800} fill={WARN} o={dflt(footer.o)}>{typ(footer.text, dflt(footer.p))}</Txt>}
      {entries.map((e, i) => {
        const eo = dflt(e.o)
        if (eo <= 0.001) return null
        const by = first + i * pt
        if (e.retype && dflt(e.retype.p, 0) > 0.001) {
          return (
            <g key={i} opacity={eo}>
              {glowR(tx - 4, by - 20, X1 - X0 - 20, 26, dflt(e.glow, 0), 6)}
              <Txt x={tx} y={by} s={19} w={700} anchor="start" mono>{typ(e.retype.text, e.retype.p)}</Txt>
            </g>
          )
        }
        const mac = typ(e.mac, dflt(e.mp))
        const vText = e.verdict || ''
        const vp = dflt(e.vp, 0)
        const vShown = typ(vText, vp)
        const vx = P ? tx + monoW(e.mac, 19) + 12 : X1 - 14
        const vW = boldW(vText, 19) * 0.92
        const ckX = P ? vx + boldW(vShown, 19) * 0.92 - 10 : X1 - 24
        const ckFull = vp >= 0.999 && vText.endsWith('✓')
        return (
          <g key={i} opacity={eo}>
            {glowR(tx - 4, by - 20, X1 - X0 - 20, 26, dflt(e.glow, 0), 6)}
            <Txt x={tx} y={by} s={19} w={700} anchor="start" mono>{mac}</Txt>
            {ckFull && glowR(ckX - 10, by - 19, 22, 24, dflt(e.checkHi, 0), 8, OK)}
            {vp > 0.001 && (P
              ? <Txt x={vx} y={by} s={19} w={700} anchor="start">{vShown}</Txt>
              : <Txt x={vx - vW + boldW(vShown, 19) * 0.92} y={by} s={19} w={700} anchor="end">{vShown}</Txt>)}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// RecordingFile (offline, wpa3)
// ====================================================================================================================
// RecordingFile({ P, x, y (centre), w, o, open (0..1: the two lines + frames row), lines: [{ text, p, o, hi, hiSub }]
//   (hiSub: the substring that glows, e.g. 'proof'), frames: { o, n = 3, dec: [0..1 per frame] (decrypted → red
//   "readable"), t }, closed: { text, sub, subO, houseO, houseX } (the one-line chip form, wpa3 b1), q (a "?" / "✓" pill
//   at the top-right: { o, mark }), passX (0..1 a neutral ✕ on line 2), title = 'recorded join' }). Desktop ≈ 260 × 144,
//   phone ≈ 250 × 140 (open form); the closed form is one 52-unit row.
const SCR = '#%&*@$?!+=~^'
const scrText = (text, t = 0, reduced, amt = 1) => String(text).split('').map((ch, i) => (ch === ' ' || ((i * 7 + 3) % 10) / 10 >= amt ? ch : SCR[(i * 5 + (reduced ? 3 : Math.floor(t * 8)) * 3 + ch.charCodeAt(0)) % SCR.length])).join('')
export function RecordingFile({ P, x, y, w, o = 1, open = 1, title = 'recorded join', titleP = 1, lines = [], frames, closed, q, passX = 0, t = 0, reduced, hi = 0 }) {
  if (o <= 0.001) return null
  if (closed) {
    const W = w ?? (P ? 254 : 360), H = 56
    const x0 = x - W / 2, y0 = y - H / 2
    const hO = dflt(closed.houseO, 0)
    const tx = x0 + (hO > 0.001 ? 52 : 16)
    return (
      <g opacity={o} data-obj="recording">
        {glowR(x0, y0, W, H, hi, 10)}
        <rect x={x0} y={y0} width={W} height={H} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <path d={`M ${x0 + W - 22} ${y0} L ${x0 + W} ${y0 + 18}`} stroke={SEC} strokeWidth="2" />
        {hO > 0.001 && (
          <g opacity={hO}>
            <StoryGlyph kind="house" x={x0 + 26} y={y0 + H / 2} s={1.35} c={PRI} />
            <XBadge x={x0 + 38} y={y0 + H / 2 + 12} s={0.45} o={dflt(closed.houseX, 0)} tone="neutral" />
          </g>
        )}
        <Txt x={tx} y={y0 + (dflt(closed.subO, 0) > 0.001 ? 23 : 35)} s={19} w={800} anchor="start">{closed.text || title}</Txt>
        {dflt(closed.subO, 0) > 0.001 && <Txt x={tx} y={y0 + 46} s={19} w={600} anchor="start" fill={SEC} o={dflt(closed.subO, 0)}>{typ(closed.sub, dflt(closed.subP))}</Txt>}
        {dflt(closed.subX, 0) > 0.001 && <XBadge x={x0 + W - 20} y={y0 + H / 2} s={0.55} o={closed.subX} tone="neutral" />}
      </g>
    )
  }
  const W = w ?? (P ? 250 : 260), H = P ? 140 : 144
  const x0 = x - W / 2, y0 = y - H / 2
  const op = clamp(open)
  const fr = frames || null
  return (
    <g opacity={o} data-obj="recording">
      {glowR(x0, y0, W, H, hi, 12)}
      <rect x={x0} y={y0} width={W} height={mix(46, H, op)} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${x0 + W - 24} ${y0} L ${x0 + W} ${y0 + 20}`} stroke={SEC} strokeWidth="2" />
      <Txt x={x0 + 16} y={y0 + 28} s={19} w={800} anchor="start">{typ(title, titleP)}</Txt>
      {op > 0.001 && lines.map((L, i) => {
        const lo = dflt(L.o) * op
        if (lo <= 0.001 || !L.text) return null
        const ly = y0 + 58 + i * 26
        const shown = typ(L.text, dflt(L.p))
        const hs = L.hiSub && L.text.indexOf(L.hiSub)
        return (
          <g key={i} opacity={lo}>
            {L.hiSub && hs >= 0 && dflt(L.hi, 0) > 0.001 && glowR(x0 + 16 + boldW(L.text.slice(0, hs), 19) * 0.97 - 1, ly - 18, boldW(L.hiSub, 19) * 0.95 + 2, 24, L.hi, 6)}
            <Txt x={x0 + 16} y={ly} s={19} w={700} anchor="start" fill={L.fault ? FAULT_TEXT : PRI}>{shown}</Txt>
            {i === 1 && passX > 0.001 && <XBadge x={x0 + W - 22} y={ly - 6} s={0.5} o={passX} tone="neutral" />}
          </g>
        )
      })}
      {fr && dflt(fr.o) * op > 0.001 && (
        <g opacity={dflt(fr.o) * op}>
          {Array.from({ length: fr.n || 2 }, (_, i) => {
            const d = clamp(dflt(fr.dec?.[i], 0))
            const fw = (W - 32 - ((fr.n || 2) - 1) * 8) / (fr.n || 2)
            const fx = x0 + 16 + i * (fw + 8)
            const fy = y0 + H - 38
            return (
              <g key={i}>
                <rect x={fx} y={fy} width={fw} height="26" rx="6" fill={d > 0.5 ? tint(FAULT, 16) : SURF} stroke={d > 0.5 ? FAULT : SEC} strokeWidth="2" strokeDasharray={d > 0.5 ? undefined : '5 4'} />
                <Txt x={fx + fw / 2} y={fy + 19} s={19} w={700} mono={d <= 0.5} fill={d > 0.5 ? FAULT_TEXT : PRI}>{d > 0.5 ? 'readable' : scrText('frame', t + i * 0.3, reduced)}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {q && dflt(q.o) > 0.001 && <QPill x={q.at ? q.at[0] : x0 + W - 4} y={q.at ? q.at[1] : y0 - 4} o={dflt(q.o)} s={dflt(q.s)} mark={q.mark || '?'} tone={q.mark === '✓' ? PRI : WARN} />}
    </g>
  )
}

// ====================================================================================================================
// GuessBox (offline)
// ====================================================================================================================
// GuessBox({ P, o, x0, y0, x1, y1, titleO, guess: { text, p, o, hi, fault }, fO (the "f(guess, numbers) →" line), chip:
//   { text, o, k (0..1: slides from its slot to `to`), to [x, y] }, cmp: { mark '≠' | '=', o, found } }) — the guessing
//   loop card. Desktop x 520–920, y 320–440: title (536, 346), "guess:" (536, 378), "f(guess, numbers) →" (536, 414), the
//   result chip's slot (850, 408). Phone x 24–516, y 450–570: title (40, 476), guess (40, 508), f (40, 544), chip (420, 538).
export function guessGeo(P) {
  return P
    ? { box: [24, 462, 516, 582], title: [40, 488], guess: [40, 520], f: [40, 556], chip: [428, 550] }
    : { box: [520, 320, 920, 440], title: [536, 346], guess: [536, 378], f: [536, 414], chip: [846, 408] }
}
export function GuessBox({ P, o = 1, titleO = 1, title = 'offline, at home', example = 0, guess, fO = 0, chip, cmp }) {
  if (o <= 0.001) return null
  const G = guessGeo(P)
  const [bx0, by0, bx1, by1] = G.box
  const ck = chip ? clamp(dflt(chip.k, 0)) : 0
  const cAt = chip ? lerp2(G.chip, chip.to || G.chip, ck) : G.chip
  return (
    <g opacity={o} data-obj="guess box">
      <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
      <Txt x={G.title[0]} y={G.title[1]} s={19} w={800} anchor="start" fill={SEC} o={titleO}>{title}</Txt>
      <Txt x={P ? 412 : bx1 - 16} y={G.title[1]} s={19} w={700} anchor="end" fill={SEC} o={example}>a weak example</Txt>
      {guess && dflt(guess.o) > 0.001 && (
        <g opacity={dflt(guess.o)}>
          <Txt x={G.guess[0]} y={G.guess[1]} s={19} w={700} anchor="start">guess:</Txt>
          {glowR(G.guess[0] + 64, G.guess[1] - 19, monoW(guess.text, 20) + 8, 26, dflt(guess.hi, 0), 6, guess.fault ? FAULT : WARN)}
          <Txt x={G.guess[0] + 68} y={G.guess[1]} s={20} w={700} anchor="start" mono fill={guess.fault ? FAULT_TEXT : PRI}>{typ(guess.text, dflt(guess.p))}</Txt>
        </g>
      )}
      {fO > 0.001 && <Txt x={G.f[0]} y={G.f[1]} s={19} w={700} anchor="start" mono o={fO}>f(guess, numbers) →</Txt>}
      {chip && dflt(chip.o) > 0.001 && (
        <g opacity={dflt(chip.o)}>
          <TagPill x={cAt[0]} y={cAt[1] - 6} text={chip.text} anchor="middle" fault={cmp?.found} />
          {cmp && dflt(cmp.o) > 0.001 && (
            <g opacity={dflt(cmp.o)}>
              <Txt x={cAt[0] - (P ? 58 : 70)} y={cAt[1]} s={22} w={900} fill={cmp.found ? FAULT_TEXT : PRI}>{cmp.mark}</Txt>
              {cmp.found
                ? <TagPill x={cAt[0] - (P ? 72 : 92)} y={cAt[1] - 6} text="found" anchor="end" fault />
                : <XBadge x={cAt[0] - 100} y={cAt[1] - 6} s={0.6} tone="neutral" />}
            </g>
          )}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// GenGrid (air b3–b4): generation × form
// ====================================================================================================================
// GenGrid({ P, o, frameO, rows: [{ o, hi }] (WPA2, WPA3 heads), cols: [{ o, hi, subP, dim }] (Personal, Enterprise),
//   cells: [o x4] (row-major), brackets: { row, col }, tags: { gen: { o, check, glow }, who: { o }, job: { o } } }): `job` = the "job one: the vet" pill
//   beside "who gets in" (the whole header row lights with it, cols[].hi).
//   Desktop x 280–900, y 150–420: row heads x 280–380, columns 390–640 / 650–900; column heads y 152–216, rows y 224–316 /
//   324–416. Phone x 24–516, y 120–480: row heads x 24–118, columns 126–318 / 326–516.
const GEN_ROWS = ['WPA2', 'WPA3'], GEN_COLS = ['Personal', 'Enterprise']
const GEN_SUBS = { d: ['one shared passphrase', 'a login per person'], p: [['one shared', 'passphrase'], ['a login', 'per person']] }
export function genGeo(P) {
  return P
    ? { rh: [24, 118], cols: [[126, 318], [326, 516]], head: [120, 226], rows: [[236, 346], [356, 466]] }
    : { rh: [280, 380], cols: [[390, 640], [650, 900]], head: [152, 216], rows: [[224, 316], [324, 416]] }
}
export function GenGrid({ P, o = 1, rows = [], cols = [], cells = [], brackets = {}, tags = {} }) {
  if (o <= 0.001) return null
  const G = genGeo(P)
  const els = []
  GEN_ROWS.forEach((r, i) => {
    const q = rows[i] || {}
    if (dflt(q.o) <= 0.001) return
    const [ya, yb] = G.rows[i]
    const cx = (G.rh[0] + G.rh[1]) / 2, cy = (ya + yb) / 2
    els.push(<g key={`r${i}`} opacity={dflt(q.o)}>{glowR(G.rh[0], ya, G.rh[1] - G.rh[0], yb - ya, dflt(q.hi, 0), 10)}<rect x={G.rh[0]} y={ya} width={G.rh[1] - G.rh[0]} height={yb - ya} rx="10" fill={tint(SEC, 12)} stroke={SEC} strokeWidth="2" /><Txt x={cx} y={cy + 8} s={P ? 21 : 22} w={900}>{r}</Txt></g>)
  })
  GEN_COLS.forEach((c, j) => {
    const q = cols[j] || {}
    const [xa, xb] = G.cols[j]
    const cx = (xa + xb) / 2
    const [ya, yb] = G.head
    const dim = mix(1, 0.4, clamp(dflt(q.dim, 0)))
    els.push(<g key={`ch${j}`} opacity={dim}>
      <rect x={xa} y={ya} width={xb - xa} height={yb - ya} rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={dflt(q.slotO, 1) * (1 - clamp(dflt(q.o, 0)))} />
      {dflt(q.o, 0) > 0.001 && <g opacity={dflt(q.o, 0)}>
        {glowR(xa, ya, xb - xa, yb - ya, dflt(q.hi, 0), 10)}
        <rect x={xa} y={ya} width={xb - xa} height={yb - ya} rx="10" fill={tint(SEC, 12)} stroke={SEC} strokeWidth="2" />
        <Txt x={cx} y={ya + (P ? 30 : 28)} s={P ? 20 : 21} w={900}>{c}</Txt>
        {(P ? GEN_SUBS.p[j] : [GEN_SUBS.d[j]]).map((l, k, arr) => {
          const total = arr.join(' ').length, before = arr.slice(0, k).join(' ').length
          const lp = clamp((dflt(q.subP, 0) * total - before) / Math.max(1, l.length))
          return lp > 0.001 && <Txt key={k} x={cx} y={ya + (P ? 58 : 54) + k * 24} s={19} w={600} fill={SEC}>{typ(l, lp)}</Txt>
        })}
      </g>}
    </g>)
  })
  GEN_ROWS.forEach((r, i) => GEN_COLS.forEach((c, j) => {
    const co = clamp(dflt(cells[i * 2 + j], 0))
    const [xa, xb] = G.cols[j], [ya, yb] = G.rows[i]
    const dim = mix(1, 0.4, clamp(dflt(cols[j]?.dim, 0)))
    els.push(<g key={`c${i}${j}`} opacity={dim}>
      <rect x={xa} y={ya} width={xb - xa} height={yb - ya} rx="10" fill={co > 0.001 ? SURF : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={co > 0.5 ? undefined : '7 6'} opacity={co > 0.001 ? 1 : 0.55} />
      {co > 0.001 && (P
        ? <g opacity={co}><Txt x={(xa + xb) / 2} y={(ya + yb) / 2 - 4} s={19} w={800}>{`${r}-`}</Txt><Txt x={(xa + xb) / 2} y={(ya + yb) / 2 + 20} s={19} w={800}>{c}</Txt></g>
        : <Txt x={(xa + xb) / 2} y={(ya + yb) / 2 + 7} s={20} w={800} o={co}>{`${r}-${c}`}</Txt>)}
    </g>)
  }))
  // brackets: under / beside the row heads, over the column heads
  const br = brackets
  if (dflt(br.row, 0) > 0.001) {
    const k = clamp(br.row)
    if (P) {
      const y = G.rows[1][1] + 10
      els.push(<path key="brR" d={`M ${G.rh[0] + 4} ${y - 6} L ${G.rh[0] + 4} ${y} L ${mix(G.rh[0] + 4, G.rh[1] - 4, k)} ${y} L ${mix(G.rh[0] + 4, G.rh[1] - 4, k)} ${y - 6}`} fill="none" stroke={PRI} strokeWidth="2.5" />)
    } else {
      const x = G.rh[0] - 10, ya = G.rows[0][0] + 4, yb = G.rows[1][1] - 4
      els.push(<path key="brR" d={`M ${x + 6} ${ya} L ${x} ${ya} L ${x} ${mix(ya, yb, k)} L ${x + 6} ${mix(ya, yb, k)}`} fill="none" stroke={PRI} strokeWidth="2.5" />)
    }
  }
  if (dflt(br.col, 0) > 0.001) {
    const k = clamp(br.col)
    const y = G.head[0] - 10, xa = G.cols[0][0] + 4, xb = G.cols[1][1] - 4
    els.push(<path key="brC" d={`M ${xa} ${y + 6} L ${xa} ${y} L ${mix(xa, xb, k)} ${y} L ${mix(xa, xb, k)} ${y + 6}`} fill="none" stroke={PRI} strokeWidth="2.5" />)
  }
  const tg = tags
  if (tg.gen && dflt(tg.gen.o, 0) > 0.001) {
    const at = P ? [24, 512, 'start'] : [G.rh[0] - 20, 286, 'end']
    els.push(<g key="tgen" opacity={dflt(tg.gen.o, 0)}>
      {glowR(P ? at[0] - 4 : at[0] - 146, at[1] - 20, 150, 50, dflt(tg.gen.glow, 0), 8)}
      <Line x={at[0]} y={at[1]} text="how well frames" p={dflt(tg.gen.p)} w={700} anchor={at[2]} />
      <Line x={at[0]} y={at[1] + 24} text="are protected" p={clamp(dflt(tg.gen.p) * 2 - 1)} w={700} anchor={at[2]} />
      {dflt(tg.gen.check, 0) > 0.001 && <g opacity={dflt(tg.gen.check, 0)}>
        <g transform={`translate(${P ? 198 : 214} ${P ? 530 : 342}) scale(0.8)`}><Glyph kind="lock" c={PRI} /></g>
        <Check x={P ? 232 : 248} y={P ? 528 : 340} s={0.62} />
      </g>}
    </g>)
  }
  if (tg.who && dflt(tg.who.o, 0) > 0.001) els.push(<TagPill key="twho" x={P ? 126 : (G.cols[0][0] + G.cols[1][1]) / 2} y={P ? 84 : 116} text="who gets in" anchor={P ? 'start' : 'middle'} o={dflt(tg.who.o, 0)} p={dflt(tg.who.p)} />)
  if (tg.job && dflt(tg.job.o, 0) > 0.001) els.push(<TagPill key="tjob" x={P ? 276 : 730} y={P ? 84 : 116} text="job one: the vet" anchor="start" warn={1} o={dflt(tg.job.o, 0)} glow={dflt(tg.job.glow, 0)} />)
  return <g opacity={o} data-obj="gen grid">{els}</g>
}

// ====================================================================================================================
// WpsCard (migrate b4)
// ====================================================================================================================
// WpsCard({ P, t, reduced, o, press (0..1 the button press), digitsO, split (0..1), splitTag, fill: [left 0..1, right 0..1]
//   (a half's digits spin while it is being guessed, then lock), counts: [left o, right o] ("10,000" + "1,000"; the eighth
//   digit greys out as the checksum with the right count), total ("11,000 tries"), million ("instead of 10,000,000"),
//   clock, pass: { o, k (0..1 pop-out) }, off (0..1 the switch flips), router }) — desktop card x 240–720, y 128–460;
//   phone x 24–516, y 150–520.
export function wpsGeo(P) {
  return P
    ? { box: [24, 150, 516, 520], btn: [52, 188], title: [80, 195], sw: [458, 188], digY: 262, digW: 40, digG: 6, split: 26, cx: 270, splitTag: 244, cnt: 346, note: 372, total: [138, 416], inst: [242, 423], clock: [110, 476], pass: [[380, 470], [380, 552]], router: [270, 606] }
    : { box: [240, 128, 720, 460], btn: [278, 164], title: [306, 171], sw: [664, 164], digY: 230, digW: 44, digG: 8, split: 30, cx: 480, splitTag: 214, cnt: 318, note: 344, total: [354, 384], inst: [458, 391], clock: [330, 436], pass: [[600, 430], [812, 330]], router: [480, 494] }
}
const PIN = '73950219'
export function WpsCard({ P, t = 0, reduced, o = 1, press = 0, digitsO = 0, split = 0, fill = [0, 0], splitTag = 0, counts = [0, 0], total = 0, million = 0, clock = 0, pass = {}, off = 0, router = 0, routerP = 1 }) {
  if (o <= 0.001) return null
  const G = wpsGeo(P)
  const [x0, y0, x1, y1] = G.box
  const wide = 8 * G.digW + 6 * G.digG + mix(G.digG, G.split, clamp(split))
  const dx0 = G.cx - wide / 2
  const halfW = 4 * G.digW + 3 * G.digG
  const hc = [dx0 + halfW / 2, dx0 + wide - halfW / 2]
  const pr = clamp(press)
  const pressIn = Math.sin(Math.PI * pr)
  const ofk = clamp(off)
  const pk_ = clamp(dflt(pass.k, 0))
  const pAt = lerp2(G.pass[0], G.pass[1], pk_)
  const chkO = clamp(counts[1])
  return (
    <g opacity={o} data-obj="wps card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill={SURF} stroke={SEC} strokeWidth="2" />
      {/* the button */}
      <g transform={`translate(${G.btn[0]} ${G.btn[1]})`}>
        <circle r="16" fill={tint(SEC, 14)} stroke={PRI} strokeWidth="2.4" />
        <circle r={mix(11, 7, pressIn)} fill={pressIn > 0.05 ? tint(PRI, 30) : SURF} stroke={PRI} strokeWidth="2" />
      </g>
      <Txt x={G.title[0]} y={G.title[1]} s={P ? 19 : 20} w={800} anchor="start">WPS: Wi-Fi Protected Setup</Txt>
      {/* the off switch */}
      {ofk > 0.001 && (
        <g opacity={ofk} transform={`translate(${G.sw[0]} ${G.sw[1]})`}>
          <rect x="-26" y="-14" width="52" height="28" rx="14" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <circle cx={mix(14, -12, ofk)} cy="0" r="10" fill={PRI} />
          <Txt x={-34} y={7} s={19} w={800} anchor="end">off</Txt>
        </g>
      )}
      {/* eight digit boxes */}
      {digitsO > 0.001 && (
        <g opacity={digitsO}>
          {Array.from({ length: 8 }, (_, i) => {
            const half = i < 4 ? 0 : 1
            const x = dx0 + i * (G.digW + G.digG) + (half ? mix(0, G.split - G.digG, clamp(split)) : 0)
            const f = clamp(dflt(fill[half], 0))
            const lockd = f >= 0.9 || reduced
            const sum = i === 7 ? chkO : 0
            const spin = (Math.floor(t * 14) * [3, 7, 9, 1, 7, 3, 1, 9][i] + i * 4) % 10
            return (
              <g key={i}>
                <rect x={x} y={G.digY} width={G.digW} height={G.digW + 4} rx="6" fill={f > 0.01 ? tint(sum > 0.5 ? SEC : WARN, 18) : SURF} stroke={f > 0.01 && sum < 0.5 ? WARN : SEC} strokeWidth="2" strokeDasharray={sum > 0.5 ? '5 4' : undefined} />
                {f > 0.01 && <Txt x={x + G.digW / 2} y={G.digY + G.digW / 2 + 9} s={20} w={800} mono fill={sum > 0.5 ? SEC : PRI}>{lockd ? PIN[i] : String(spin)}</Txt>}
              </g>
            )
          })}
          {split > 0.001 && <line x1={G.cx} y1={G.digY - 6} x2={G.cx} y2={G.digY + G.digW + 10} stroke={PRI} strokeWidth="2.4" strokeDasharray="4 4" opacity={clamp(split)} />}
        </g>
      )}
      {splitTag > 0.001 && <Line x={G.cx} y={G.splitTag} text="two halves, checked separately" anchor="middle" o={splitTag} w={700} />}
      {/* the arithmetic: 10,000 + 1,000 = 11,000, not 10,000,000 */}
      {counts[0] > 0.001 && <Txt x={hc[0]} y={G.cnt} s={24} w={900} o={counts[0]}>10,000</Txt>}
      {chkO > 0.001 && (
        <g opacity={chkO}>
          <Txt x={G.cx} y={G.cnt} s={24} w={900}>+</Txt>
          <Txt x={hc[1]} y={G.cnt} s={24} w={900}>1,000</Txt>
          <Txt x={hc[1]} y={G.note} s={19} w={600} fill={SEC}>8th digit: a checksum</Txt>
        </g>
      )}
      {total > 0.001 && <TagPill x={G.total[0]} y={G.total[1]} text="= 11,000 tries" anchor="middle" warn={1} o={total} glow={dflt(total) < 1 ? 1 - total : 0} />}
      {million > 0.001 && <Txt x={G.inst[0]} y={G.inst[1]} s={19} w={700} anchor="start" fill={SEC} o={million}>instead of 10,000,000</Txt>}
      {clock > 0.001 && (
        <g opacity={clock}>
          <StoryGlyph kind="stopwatch" x={G.clock[0] - 36} y={G.clock[1] - 8} s={1} c={WARN} />
          <TagPill x={G.clock[0] - 18} y={G.clock[1] - 6} text="hours" anchor="start" warn={1} />
        </g>
      )}
      {dflt(pass.o, 0) > 0.001 && <KeyChip x={pAt[0]} y={pAt[1]} text="passphrase" tone="fault" o={dflt(pass.o, 0)} />}
      {router > 0.001 && <TagPill x={G.router[0]} y={G.router[1]} text="every AP and home router" anchor="middle" o={router} p={routerP} />}
    </g>
  )
}

// ====================================================================================================================
// AirScene (air b0–b1): ClinicAir `exam` AS IS + this scene's children
// ====================================================================================================================
// AirScene({ P, t, reduced, o, cellO, cellHi, keys, vet, children, under }) — ClinicAir `exam` at its own coordinates (no
// overrides): SW1 (480, 100), Records (760, 100), the exam room ("the wall") x 60–470 / phone x 24–262, ExamAP (360, 280) /
// (150, 262), VetLaptop (240, 396) / (175, 432). Free area outside: desktop x 490–920 below y 150; phone x 278–516 below
// y 180. `under` is drawn before the map (the range circle, so every label's halo / pill sits over it).
export const AIR = {
  d: { ap: [360, 280], lap: [240, 396], tag: [60, 186], inset: [600, 170, 880, 230], attacker: [640, 320], aTag: [640, 372], counter: [640, 414], office: [500, 474], bar: [520, 220], r: 420 },
  p: { ap: [150, 262], lap: [175, 432], tag: [24, 150], inset: [40, 520, 300, 580], attacker: [400, 330], aTag: [400, 372], counter: [400, 414], bar: [24, 520], r: 390 },
}
export function AirScene({ P, t = 0, reduced, o = 1, cellO = 0.35, cellHi = 0, lap = {}, under, children }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {under}
      <g data-obj="air scene">
      <ClinicAir P={P} t={t} reduced={reduced} layout="exam" aps={{ ExamAP: { cell: { o: cellO, hi: cellHi } } }} nodes={{ VetLaptop: { nameO: 1, keyChip: lap.keyChip, badge: lap.badge } }} laptop={{ linkO: dflt(lap.linkO, 0), flow: dflt(lap.flow, 0), dir: lap.dir || 1 }}>
        {children}
      </ClinicAir>
      </g>
    </g>
  )
}

// a wired inset: a switch and a PC with a cable, a frame chip running inside the cable
function WiredInset({ P, o = 1, run: r = 0, hand = 0, handTag = 0, t = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = P ? AIR.p.inset : AIR.d.inset
  const cy = (y0 + y1) / 2
  const sw = [x0 + 44, cy], pc = [x1 - 40, cy]
  const q = clamp(r)
  const fx = mix(sw[0] + 40, pc[0] - 34, q)
  const hk = clamp(hand)
  const hx = mix(sw[0], pc[0], 0.5), hy = mix(cy - 30, cy - 12, hk)
  return (
    <g opacity={o} data-obj="wired inset">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={SURF} stroke={SEC} strokeWidth="2" />
      <line x1={sw[0] + 30} y1={cy} x2={pc[0] - 26} y2={cy} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
      <Dev type="switch" x={sw[0]} y={cy} s={0.5} t={t} />
      <Dev type="pc" x={pc[0]} y={cy} s={0.6} t={t} />
      {q > 0.001 && q < 0.999 && <rect x={fx - 22} y={cy - 9} width="44" height="18" rx="5" fill={tint(PRI, 20)} stroke={PRI} strokeWidth="2" />}
      {hk > 0.001 && (
        <g opacity={hk} transform={`translate(${hx} ${hy})`} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="4 3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -9 4 L -9 -12 Q -9 -16 -6 -16 Q -3 -16 -3 -12 L -3 -2 M -3 -6 L -3 -16 Q -3 -20 0 -20 Q 3 -20 3 -16 L 3 -2 M 3 -12 Q 3 -16 6 -16 Q 9 -16 9 -12 L 9 2 Q 9 12 0 12 Q -9 12 -9 4 Z" fill={tint(WARN, 16)} />
        </g>
      )}
      {handTag > 0.001 && (P
        ? <Line x={40} y={604} text="must reach the cable" o={handTag} w={700} fill={WARN} />
        : <Line x={(x0 + x1) / 2} y={y1 + 24} text="must reach the cable" o={handTag} w={700} anchor="middle" fill={WARN} />)}
    </g>
  )
}

// ====================================================================================================================
// 1 · open — The vet who left (wifi-open), on np-2-3e's HqAir `lot`
// ====================================================================================================================
const STAFF5 = ['t1', 't2', 'StaffLaptop', 'laptop', 'printer']
const MACS = ['…a1:4c', '…07:e2', '…5d:19', '…c3:80', '…9b:2f', '…e4:71']
// where a client's key glyph sits (Client's default keyChip spot; phones: y 322, phone M27e)
const glyphAt = (P, G, id) => {
  const n = G.nodes[id]
  if (P && id !== 'vetPhone') return [n.x, 322]
  if (id === 'vetPhone') return P ? [n.x + 32, n.y] : [n.x + 36, n.y]
  const hh = { tablet: 27.2, laptop: 17, printer: 25.6, phone: 27.2 }[n.kind] * n.s
  return [n.x, n.y - hh - 18]
}
const OPEN = {
  d: { walk: [[320, 322], [716, 322]], counter: [640, 196], keyChip: [320, 268], ssid: [320, 312], ghostTag: [650, 140], cost: [650, 168], person: [[78, 400], [30, 400]], loop: [320, 430, 246, 34], loopTag: [320, 490], still: [700, 410], qAt: 0.2, which: [820, 308], file1: [620, 150], file2: [620, 230], bubble: [780, 330] },
  p: { walk: [[270, 300], [150, 500]], counter: [500, 108], keyChip: [24, 446], ssid: [270, 300], ghostTag: [292, 462], cost: [270, 490], person: [[44, 412], [10, 412]], loop: [270, 404, 230, 26], loopTag: [270, 600], still: [276, 506], qAt: 0.18, which: [270, 412], file1: [24, 556], file2: [24, 582] },
}
function WifiOpen({ A, P }) {
  const t = A.t, R = A.reduced
  const G = hqGeo(P, 'lot')
  const g = P ? OPEN.p : OPEN.d
  // b0
  const devO = STAFF5.map((_, i) => fi(A, 'morning0', 0.3, i * 0.15))
  const cellO = mix(0.35, 1, fi(A, 'wifi0', 0.5))
  const phoneO = fi(A, 'phone0')
  const linkP = A.p('should0', 0.5, 0, easeInOut)
  const walkK = A.b > 0 ? 1 : A.p('vet0', 3.2, 0.5, easeInOut)
  const walkAt = lerp2(g.walk[0], g.walk[1], walkK)
  const walkO = A.b > 0 ? 0 : fi(A, 'vet0', 0.3) * fo(A, 'wifi0', 0.5)
  const counterO = fi(A, 'should0') * fo(A, 'tell2')
  // b1
  const qO = fi(A, 'why1') * fo(A, 'works1')
  const keyO = fi(A, 'passphrase1') * fo(A, 'first5')
  const fly = STAFF5.map((_, i) => A.p('everyone1', 1.0, i * 0.15, easeInOut))
  const typed = STAFF5.map((_, i) => pk(A, 'typed1', 0.7, i * 0.25))
  const vetFly = A.p('saved1', 0.8, 0, easeInOut)
  const solid = A.on('works1') || A.b > 1
  const stillO = fi(A, 'works1') * fo(A, 'lock3')
  const lab33 = A.on('thirtythree1') || A.b > 1
  // b2
  const listO = fi(A, 'tell2', 0.5) * fo(A, 'fix3')
  const listK = A.p('tell2', 0.6, 0, easeInOut)
  const sEv = sinceIn(A, 'every2')
  const vps = MACS.map((_, i) => (A.b > 2 ? 1 : A.b < 2 || sEv == null ? 0 : clamp((sEv - i * 0.15) / 0.4)))
  const whichO = fi(A, 'else2') * fo(A, 'fix3')
  // b3
  const ghostO = fi(A, 'fix3') * fo(A, 'better4')
  const locked = fi(A, 'lock3')
  const costO = fi(A, 'cost3') * fo(A, 'better4')
  const upd = { t1: 'tablet3', t2: 'tablet3', StaffLaptop: 'laptop3', laptop: 'laptop3', printer: 'printer3' }
  const updDelay = { t1: 0, t2: 0.2, StaffLaptop: 0, laptop: 0.2, printer: 0 }
  const updK = id => fi(A, upd[id], 0.3, updDelay[id]) * fo(A, 'better4')
  const offK = A.on('off3') || A.b > 3
  const personK = A.p('person3', 1.2, 0, lin)
  const loopK = A.p('again3', 0.8, 0, easeInOut)
  const loopO = fo(A, 'better4')
  // b4–b5
  const dim = mix(1, 0.4, fi(A, 'better4', 0.5)) * (P ? mix(1, 0.4, fi(A, 'tell2') * fo(A, 'fix3')) : 1)
  const mapO = fo(A, 'first5')
  const promO = fi(A, 'better4') * fo(A, 'first5')
  const boardO = fi(A, 'first5', 0.5, 0.2)
  // the map's nodes
  // phones: the client log's opaque card covers the top of the map (b2), so what it hides fades out under it
  const under = P ? 1 - listO : 1
  const nodes = { CoreSW: { o: under }, ap1: { o: under, cell: { o: cellO }, arcs: fi(A, 'wifi0') }, ap2: { o: under, cell: { o: cellO }, arcs: fi(A, 'wifi0') } }
  STAFF5.forEach((id, i) => {
    const kO = fly[i] >= 0.999 ? 1 : 0
    const u = updK(id)
    nodes[id] = {
      o: devO[i] * under,
      keyChip: { text: '', o: kO * (1 - u), grey: A.on(upd[id]) || A.b > 3, at: glyphAt(P, G, id) },
      air: { o: devO[i], style: offK ? 'warn' : 'dotted' },
    }
  })
  nodes.vetPhone = {
    o: phoneO,
    nameO: P ? fo(A, 'better4') : 1,
    keyChip: { text: '', o: vetFly >= 0.999 ? 1 : 0, at: glyphAt(P, G, 'vetPhone') },
    air: { o: linkP > 0.001 ? 1 : 0, p: linkP, style: solid && !A.on('lock3') && A.b < 3 ? 'solid' : 'dotted', q: qO, xAt: g.qAt, x: A.b >= 3 ? locked : 0 },
  }
  const kc = g.keyChip
  const ssidText = lab33 && !P ? 'Brightwater-Staff · Lab 33' : 'Brightwater-Staff'
  const ssidP = A.b === 1 && A.on('thirtythree1') && !P ? 1 : A.b === 0 ? tp(A, 'wifi0', 'Brightwater-Staff') : 1
  const [lx, ly, lrx, lry] = g.loop
  return (
    <g>
      <g opacity={mapO}>
        <g opacity={dim}>
          <HqAir P={P} t={t} reduced={R} layout="lot" nodes={nodes}
            outline={{ labelP: tp(A, 'headquarters0', 'Headquarters'), labelO: fi(A, 'headquarters0', 0.2) * under }}
            lot={{ o: 1, labelO: P ? fo(A, 'better4') : 1 }} car={{ o: fi(A, 'car0', 0.2), p: A.p('car0', 0.6, 0, easeInOut) }}
            ssidTag={{ text: ssidText, o: fi(A, 'wifi0', 0.3) * fo(A, 'fix3') * under, p: ssidP, at: g.ssid }}>
            {/* the "one passphrase" key chip and the glyphs flying out of it */}
            <KeyChip x={kc[0]} y={kc[1]} text="one passphrase" anchor={P ? 'start' : 'middle'} o={keyO * (P ? fo(A, 'fix3') : 1)} hi={pk(A, 'passphrase1', 1.2)} />
            {STAFF5.map((id, i) => {
              const f = fly[i]
              if (!(f > 0.001 && f < 0.999)) return null
              const from = P ? [kc[0] + 20, kc[1] - 24] : [kc[0] - keyChipW('one passphrase') / 2 + 20, kc[1] + 24]
              const to = glyphAt(P, G, id)
              const pt = lerp2(from, to, f)
              return <KeyGlyph key={id} x={pt[0]} y={pt[1] + (P ? -1 : 1) * Math.sin(Math.PI * f) * 12} />
            })}
            {vetFly > 0.001 && vetFly < 0.999 && (() => { const from = P ? [kc[0] + 20, kc[1] - 24] : [kc[0] + keyChipW('one passphrase') / 2 - 20, kc[1] + 24]; const pt = lerp2(from, glyphAt(P, G, 'vetPhone'), vetFly); return <KeyGlyph x={pt[0]} y={pt[1] + (P ? -1 : 1) * Math.sin(Math.PI * vetFly) * 16} /> })()}
            {STAFF5.map((id, i) => { const [x, y] = glyphAt(P, G, id); return typed[i] > 0.001 ? <circle key={`g${id}`} cx={x} cy={y} r="17" fill={WARN} opacity={0.32 * typed[i]} /> : null })}
            {(() => { const k = pk(A, 'saved1', 1.4, 0.8); const [x, y] = glyphAt(P, G, 'vetPhone'); return k > 0.001 ? <circle cx={x} cy={y} r="17" fill={WARN} opacity={0.32 * k} /> : null })()}
            {/* b3: "update" replaces each glyph */}
            {STAFF5.map(id => {
              const u = updK(id)
              if (u <= 0.001) return null
              const [x, y] = glyphAt(P, G, id)
              return P
                ? <Line key={`u${id}`} x={x} y={y + 7} text="update" anchor="middle" w={800} fill={WARN} o={u} />
                : <TagPill key={`u${id}`} x={x} y={y} text="update" anchor="middle" warn={1} o={u} />
            })}
            {/* b3: the next leaver walks out, the loop */}
            {personK > 0.001 && <PersonGlyph x={mix(g.person[0][0], g.person[1][0], personK)} y={g.person[0][1]} c={WARN} dashed o={fo(A, 'better4') * (1 - clamp((personK - 0.7) / 0.3) * 0.6)} />}
            {loopK > 0.001 && loopO > 0.001 && (
              <g opacity={loopO}>
                <LoopArc x0={lx + lrx} x1={lx - lrx} y={ly} dip={lry} k={loopK} />
                <TagPill x={g.loopTag[0]} y={g.loopTag[1]} text="next leaver: again" anchor="middle" warn={1} />
              </g>
            )}
          </HqAir>
        </g>
        {/* b0: the vet walks out of headquarters toward the parking lot */}
        {walkO > 0.001 && (
          <g opacity={walkO}>
            <PersonGlyph x={walkAt[0]} y={walkAt[1] - (R ? 0 : Math.abs(Math.sin(walkK * Math.PI * 5)) * 5)} s={1.35} />
            <Line x={walkAt[0]} y={walkAt[1] + 50} text="vet, last week" anchor="middle" w={800} />
          </g>
        )}
        {counterO > 0.001 && (P
          ? <g opacity={counterO}>
            <Line x={g.counter[0]} y={g.counter[1]} text="on Wi-Fi: 6" anchor="end" w={800} />
            <Line x={g.counter[0]} y={g.counter[1] + 24} text="staff: 5" anchor="end" w={800} />
          </g>
          : <g opacity={counterO}>
            <Line x={g.counter[0]} y={g.counter[1]} text="on Brightwater-Staff: 6" w={800} />
            <Line x={g.counter[0]} y={g.counter[1] + 24} text="staff devices: 5" w={800} />
          </g>)}
        {/* b1 */}
        {P && <Line x={40} y={128} text="built in Lab 33" w={700} fill={SEC} o={fi(A, 'thirtythree1') * dim * fo(A, 'tell2', 0.3)} />}
        <TagPill x={g.still[0]} y={g.still[1]} text="still joins" anchor={P ? 'end' : 'middle'} fault o={stillO * dim} />
        {/* b2 · the client log */}
        <g opacity={listO} transform={P ? undefined : `translate(${(1 - listK) * 40} 0)`}>
          <ClientList P={P} x0={P ? 24 : 592} y0={P ? 96 : 70} x1={P ? 516 : 934} pitch={P ? 40 : 25} firstDy={P ? 66 : 54} card footer={P ? null : { text: 'which one is the vet?', o: whichO }}
            titleHi={hold(A, 'log2') * fo(A, 'six2', 0.6)} count={{ text: '6', o: fi(A, 'six2'), hi: pk(A, 'six2', 1.2) }} tag={{ text: 'example', o: 1 }}
            entries={MACS.map((m, i) => ({ mac: m, verdict: P ? '· knows the passphrase ✓' : 'knows the passphrase ✓', vp: vps[i], checkHi: hold(A, 'same2') * fo(A, 'log2', 0.6) }))} />
        </g>
        {P && <TagPill x={g.which[0]} y={g.which[1]} text="which one is the vet?" anchor="middle" warn={1} o={whichO * listO} />}
        {/* b3 · the wrong fix */}
        <TagPill x={g.ghostTag[0]} y={g.ghostTag[1]} text="change the passphrase?" anchor={P ? 'end' : 'start'} warn={1} dashed o={ghostO} p={tp(A, 'fix3', 'change the passphrase?')} />
        <Line x={g.cost[0] + (P ? 0 : 14)} y={g.cost[1] + 14} text="devices to update: 5" anchor={P ? 'end' : 'start'} w={800} fill={WARN} o={costO} p={tp(A, 'cost3', 'devices to update: 5')} />
      </g>
      {/* b4 · the promise */}
      <PromiseRow P={P} o={promO} pills={[
        { o: fi(A, 'change4'), p: tp(A, 'change4', '1 change') },
        { o: fi(A, 'person4'), p: tp(A, 'person4', '1 person out') },
        { o: fi(A, 'touched4'), p: 1 },
      ]} />
      {/* b5–b9 · Dana's whiteboard */}
      <OpenBoard A={A} P={P} o={boardO} />
    </g>
  )
}
function OpenBoard({ A, P, o }) {
  if (o <= 0.001) return null
  const G = board21Geo(P)
  const cardsHi = i => pk(A, ['logging9', 'locking9', 'visitors9', 'many9'][i], 1.4)
  const cards = [
    { o: 1, subO: [1, 1], hi: cardsHi(0) },
    { o: fi(A, 'two6'), outline: fi(A, 'three5'), subO: [fi(A, 'wpa36'), fi(A, 'laptops6'), fi(A, 'reader6')], subP: [tp(A, 'wpa36', 'tablets: WPA3'), tp(A, 'laptops6', '2 old laptops +'), tp(A, 'reader6', 'reader: WPA2 only')], hi: pk(A, 'share6', 1.6) + cardsHi(1) },
    { o: fi(A, 'three7'), outline: fi(A, 'three5'), subO: [fi(A, 'internet7'), fi(A, 'terms7')], subP: [tp(A, 'internet7', 'internet only'), 1], hi: cardsHi(2) },
    { o: fi(A, 'four8'), outline: fi(A, 'three5'), subO: [fi(A, 'logging8'), fi(A, 'changes8')], subP: [tp(A, 'logging8', 'log into each one?'), 1], hi: cardsHi(3) },
  ]
  // line glows (drawn over the board as soft fills): card 2 lines 2–3 on «WPA2», card 3 line 1 on «ours», card 4's title on «headquarters»
  const lineGlow = (ci, k, v, w = 200) => {
    if (v <= 0.001) return null
    const [cx, cy] = G.cards[ci]
    return <rect key={`lg${ci}${k}`} x={cx + G.tx - 4} y={cy + G.sub + k * G.subLh - 18} width={w} height="24" rx="6" fill={WARN} opacity={0.28 * v} />
  }
  const titleGlow = (ci, v) => {
    if (v <= 0.001) return null
    const [cx, cy] = G.cards[ci]
    return <rect x={cx + G.tx - 4} y={cy + G.title - G.ts} width={150} height={G.ts + 8} rx="6" fill={WARN} opacity={0.28 * v} />
  }
  const f1O = fi(A, 'headquarters7') * fo(A, 'class9'), f2O = fi(A, 'headquarters8') * fo(A, 'class9')
  return (
    <g opacity={o}>
      <Board21B P={P} deck={WB_DECK_23B} cards={cards} />
      {lineGlow(1, 1, pk(A, 'wpa26', 1.6), 170)}{lineGlow(1, 2, pk(A, 'wpa26', 1.6), 190)}
      {lineGlow(2, 0, pk(A, 'ours7', 1.6), 150)}
      {titleGlow(3, pk(A, 'headquarters8', 1.6))}
      {P
        ? <>
          <Line x={G.board[0]} y={556} text="Headquarters · Lab 34 (cards 1, 3)" w={700} o={f1O} p={tp(A, 'headquarters7', 'Headquarters · Lab 34 (cards 1, 3)')} />
          <Line x={G.board[0]} y={582} text="Headquarters · Lab 33 (card 4)" w={700} o={f2O} p={tp(A, 'headquarters8', 'Headquarters · Lab 33 (card 4)')} />
        </>
        : <>
          <g opacity={f1O}>
            <Line x={OPEN.d.file1[0]} y={OPEN.d.file1[1]} text="Headquarters · Lab 34" w={800} p={tp(A, 'headquarters7', 'Headquarters · Lab 34')} />
            <Line x={OPEN.d.file1[0]} y={OPEN.d.file1[1] + 24} text="(cards 1 and 3)" w={600} fill={SEC} p={A.p('headquarters7', 0.5, 0.6, lin)} />
          </g>
          <g opacity={f2O}>
            <Line x={OPEN.d.file2[0]} y={OPEN.d.file2[1]} text="Headquarters · Lab 33" w={800} p={tp(A, 'headquarters8', 'Headquarters · Lab 33')} />
            <Line x={OPEN.d.file2[0]} y={OPEN.d.file2[1] + 24} text="(card 4)" w={600} fill={SEC} p={A.p('headquarters8', 0.4, 0.6, lin)} />
          </g>
          <SpeechBubble x={OPEN.d.bubble[0]} y={OPEN.d.bubble[1]} text="not a dozen logins!" o={fi(A, 'danas8') * fo(A, 'class9')} p={tp(A, 'danas8', 'not a dozen logins!')} />
        </>}
    </g>
  )
}
// the amber "again" loop under the device row: an arc from the right end back to the left end, with a head (k 0..1)
function LoopArc({ x0, x1, y, dip = 34, k = 1 }) {
  if (k <= 0.001) return null
  const c = [(x0 + x1) / 2, y + dip * 2]
  const N = 24, pts = []
  for (let i = 0; i <= N * clamp(k); i++) pts.push(qPt([x0, y], c, [x1, y], i / N))
  const end = qPt([x0, y], c, [x1, y], clamp(k))
  pts.push(end)
  const prev = qPt([x0, y], c, [x1, y], Math.max(0, clamp(k) - 0.04))
  const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0])
  const head = `M ${end[0]} ${end[1]} L ${end[0] - 12 * Math.cos(ang - 0.5)} ${end[1] - 12 * Math.sin(ang - 0.5)} M ${end[0]} ${end[1]} L ${end[0] - 12 * Math.cos(ang + 0.5)} ${end[1] - 12 * Math.sin(ang + 0.5)}`
  return (
    <g data-obj="loop">
      <path d={pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="8 6" strokeLinecap="round" />
      {k > 0.9 && <path d={head} fill="none" stroke={WARN} strokeWidth="2.8" strokeLinecap="round" />}
    </g>
  )
}
// Dana's speech bubble (text 20 / 800, never scaled): a rounded box with a tail toward the left, "Dana" under it
function SpeechBubble({ x, y, text, o = 1, p = 1 }) {
  if (o <= 0.001) return null
  const W = boldW(text, 20) + 32, H = 44
  const x0 = x - W / 2, y0 = y - H / 2
  return (
    <g opacity={o} data-obj="speech bubble">
      <path d={`M ${x0 + 14} ${y0 + H} L ${x0 - 8} ${y0 + H + 18} L ${x0 + 34} ${y0 + H} Z`} fill={SURF} stroke="var(--accent-blue)" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x={x0} y={y0} width={W} height={H} rx="16" fill={SURF} stroke="var(--accent-blue)" strokeWidth="2.6" />
      <rect x={x0 + 12} y={y0 + H - 3} width="26" height="6" fill={SURF} />
      <Txt x={x0 + 16} y={y + 7} s={20} w={800} anchor="start">{typ(text, p)}</Txt>
      <Txt x={x0 + 22} y={y0 + H + 40} s={19} w={700} anchor="start" fill={SEC}>Dana</Txt>
    </g>
  )
}

// the dock chip for job two (top lane): "2 · New tablets" until migrate b4's «done»
function Dock2({ P, o = 1, hi = 0, text = '2 · New tablets', mark = 'open', p = 1 }) {
  return <DockChip P={P} text={text} mark={mark} o={o} hi={hi} p={p} />
}

// ====================================================================================================================
// 5 · air — Anyone in range (air-range)
// ====================================================================================================================
// b0's opening: headquarters' staff Wi-Fi beside the exam room, joined by the one thing they share ("WPA2-Personal"), and a
// pulse that carries "what we find there" to headquarters on «applies here».
const HQL = {
  d: { box: [690, 184, 914, 334], ap: [802, 268], title: [802, 210], name: [802, 320], pill: [566, 280], a: [396, 280], b: [686, 280] },
  p: { box: [330, 292, 516, 436], ap: [423, 372], title: [423, 316], name: [423, 424], pill: [400, 240], a: [186, 254], b: [423, 288] },
}
function SameLock({ P, A, t, R }) {
  const o = fo(A, 'vet0')
  const pillO = fi(A, 'personal0') * o, hqO = fi(A, 'hq0') * o
  if (A.b > 0 || o <= 0.001) return null
  const g = P ? HQL.p : HQL.d
  const W = Math.round(boldW('WPA2-Personal', 19)) + 24
  const lnA = A.p('personal0', 0.4), lnB = A.p('hq0', 0.5)
  const pA = [g.pill[0] - W / 2, g.pill[1]], pB = P ? [g.b[0], g.pill[1] + 16] : [g.pill[0] + W / 2, g.pill[1]]
  const sAp = sinceIn(A, 'applies0')
  const q = sAp == null ? -1 : R ? 1 : sAp / 0.9
  const seg = q < 0 || q > 1 ? null : q < 0.35 ? lerp2(g.a, pA, q / 0.35) : q > 0.65 ? lerp2(pB, g.b, (q - 0.65) / 0.35) : null
  const okO = A.p('applies0', 0.3, 0.8, backOut)
  return (
    <g data-obj="same lock">
      {hqO > 0.001 && (
        <g opacity={hqO}>
          {glowR(g.box[0], g.box[1], g.box[2] - g.box[0], g.box[3] - g.box[1], pk(A, 'applies0', 1.4, 0.7), 14)}
          <rect x={g.box[0]} y={g.box[1]} width={g.box[2] - g.box[0]} height={g.box[3] - g.box[1]} rx="14" fill={SURF} stroke={SEC} strokeWidth="2.4" strokeDasharray="8 6" />
          <Txt x={g.title[0]} y={g.title[1]} s={19} w={800} fill={SEC}>headquarters</Txt>
          <ApCell P={P} x={g.ap[0]} y={g.ap[1]} t={t} reduced={R} arcs={1} />
          <Txt x={g.name[0]} y={g.name[1]} s={19} w={800}>staff Wi-Fi</Txt>
        </g>
      )}
      {pillO > 0.001 && <line x1={g.a[0]} y1={g.a[1]} x2={mix(g.a[0], pA[0], lnA)} y2={mix(g.a[1], pA[1], lnA)} stroke={PRI} strokeWidth="2.6" opacity={pillO} />}
      {lnB > 0.001 && <line x1={pB[0]} y1={pB[1]} x2={mix(pB[0], g.b[0], lnB)} y2={mix(pB[1], g.b[1], lnB)} stroke={PRI} strokeWidth="2.6" opacity={hqO} />}
      {pillO > 0.001 && <TagPill x={g.pill[0]} y={g.pill[1]} text="WPA2-Personal" anchor="middle" o={pillO} glow={pk(A, 'personal0', 1.2) + (q >= 0.3 && q <= 0.75 ? 1 : 0)} />}
      {pillO > 0.001 && <Line x={g.pill[0]} y={g.pill[1] - 26} text="the same lock" anchor="middle" w={700} fill={SEC} o={hqO} />}
      {seg && <circle cx={seg[0]} cy={seg[1]} r="7" fill={WARN} opacity={o} />}
      {okO > 0.001 && <Check x={g.box[2] - 18} y={g.box[1] + 2} s={0.7 * okO} o={o} />}
    </g>
  )
}
// b0's job order: job one (the vet) stands on "the lock on every frame" = job two, so on «comes first» the two chips swap
// places (each swings wide, so they never cover each other): job two on top, job one waiting under it.
const JOBQ = {
  d: { one: [730, 236], base: [730, 342], w: 300 },
  p: { one: [270, 528], base: [270, 610], w: 330 },
}
function JobOrder({ P, A }) {
  if (A.b > 0) return null
  const g = P ? JOBQ.p : JOBQ.d
  const out = fo(A, 'cable0', 0.3)
  const oneO = fi(A, 'vet0') * out
  if (oneO <= 0.001) return null
  const k = A.p('comes0', 0.7, 0.2, easeInOut)
  const T1 = '1 · Vet who left', T2 = '2 · New tablets'
  const b1 = dockChipBox(P, T1, 0, 'start'), b2 = dockChipBox(P, T2, 0, 'start')
  const H = b1.H
  const c1 = [g.one[0] - b1.W / 2, g.one[1] - H / 2], c2 = [g.base[0] - b2.W / 2, g.base[1] + 1]
  const swing = Math.sin(Math.PI * k) * 112
  const at1 = [c1[0] - swing, mix(c1[1], c2[1], k)], at2 = [c2[0] + swing, mix(c2[1], c1[1], k)]
  const stay = fo(A, 'comes0', 0.2)
  const bO = fi(A, 'builds0') * out * stay
  const [bx, by] = [g.base[0] - g.w / 2, g.base[1] - 34]
  return (
    <g data-obj="job order">
      {bO > 0.001 && (
        <g opacity={bO}>
          <Arw a={[g.one[0], g.one[1] + H / 2 + 4]} b={[g.base[0], by - 4]} p={A.p('builds0', 0.4)} />
          <Line x={g.one[0] + 14} y={(g.one[1] + H / 2 + by) / 2 + 6} text="builds on" w={700} fill={SEC} />
          {glowR(bx, by, g.w, 74, pk(A, 'lock0', 1) + pk(A, 'protects0', 1.4), 12)}
          <rect x={bx} y={by} width={g.w} height="74" rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeDasharray={A.on('lock0') ? undefined : '7 6'} />
          {A.on('lock0') && <g transform={`translate(${bx + 34} ${by + 17}) scale(${0.8 * popK(A, 'lock0')})`}><Glyph kind="lock" c={PRI} /></g>}
          <Txt x={bx + 58} y={by + 26} s={20} w={800} anchor="start">{A.on('lock0') ? (A.on('protects0') ? 'the lock on every frame' : 'the lock') : ''}</Txt>
        </g>
      )}
      <DockChip P={P} text={T1} x={at1[0]} y={at1[1]} anchor="start" o={oneO * mix(1, 0.6, k)} hi={pk(A, 'vet0', 1.2)} />
      {fi(A, 'job0') > 0.001 && <DockChip P={P} text={T2} x={at2[0]} y={at2[1]} anchor="start" o={fi(A, 'job0') * out} hi={pk(A, 'job0', 1.2) + pk(A, 'comes0', 0.9, 0.5)} />}
    </g>
  )
}
function AirRange({ A, P }) {
  const t = A.t, R = A.reduced
  const g = P ? AIR.p : AIR.d
  const airO = fo(A, 'history2')
  // b0 · the cable and the air
  const cellO = mix(0.35, 0.6, fi(A, 'protects0', 0.6))
  const apHi = A.b === 0 ? pk(A, 'examap0', 1.2) : 0
  const insetO = fi(A, 'cable0') * fo(A, 'wifi0')
  const sCab = sinceIn(A, 'cable0')
  const runK = sCab == null ? 0 : ((sCab % 1.3) / 0.8)
  const airK = fi(A, 'wifi0')
  const rangeR = g.r * A.p('range0', 0.8, 0, easeInOut)
  const attO = fi(A, 'parking0')
  const recO = fi(A, 'record0')
  const sRec = A.b === 0 ? sinceIn(A, 'record0') : null
  const nRec = A.b === 0 ? (sRec == null ? 0 : 1 + Math.floor(sRec / 1)) : 2 + Math.floor(t / 1)
  // b1 · encryption
  const scrK = fi(A, 'scrambles1')
  const keyO = fi(A, 'key1')
  const readO = fi(A, 'read1')
  const nonsense = A.p('nonsense1', 0.6, 0, lin)
  const counterText = nonsense > 0.001 ? 'recorded: scrambled' : `recorded: ${nRec}`
  // the frames in the air: chips on a curved path ExamAP → VetLaptop (desktop), dots on the air link (phone)
  const period = 1
  const q = R ? 0.55 : (t % period) / period
  const a = P ? [g.ap[0] + 4, g.ap[1] + 30] : [304, 298], c = P ? [g.ap[0] - 40, g.ap[1] + 120] : [228, 318], bE = P ? [g.lap[0] - 6, g.lap[1] - 24] : [252, 372]
  const fp = qPt(a, c, bE, q)
  const inFlightScr = scrK > 0.5 && !(readO > 0.5 && q > 0.78)
  const chipText = inFlightScr ? scrText('frame', t, R) : 'frame'
  // the range circle sits under the map so every label's halo / pill covers it
  const under = rangeR > 1 && <circle cx={g.ap[0]} cy={g.ap[1]} r={rangeR} fill="none" stroke={WARN} strokeWidth="2.2" strokeDasharray="10 8" opacity="0.8" />
  const lapKey = { text: 'key', o: keyO, at: P ? [80, g.lap[1]] : [160, g.lap[1]] }
  return (
    <g>
      <AirScene P={P} t={t} reduced={R} o={airO} cellO={cellO} cellHi={apHi} under={under} lap={{ linkO: airK, flow: P ? airK : 0, keyChip: lapKey }}>
        <Line x={g.tag[0]} y={g.tag[1]} text="main clinic · last class" o={fi(A, 'clinic0')} p={tp(A, 'clinic0', 'main clinic · last class')} w={700} fill={SEC} />
        <SameLock P={P} A={A} t={t} R={R} />
        <JobOrder P={P} A={A} />
        <WiredInset P={P} o={insetO} run={runK} hand={A.p('eavesdropper0', 0.5)} handTag={fi(A, 'eavesdropper0', 0.4, 0.3)} t={t} />
        {/* frames in the air (desktop: labelled chips on an arc) */}
        {!P && airK > 0.001 && <Chip x={fp[0]} y={fp[1]} parts={[{ t: chipText, w: 74, mono: inFlightScr }]} s={0.75} o={airK * (q < 0.08 ? q / 0.08 : q > 0.92 ? (1 - q) / 0.08 : 1)} />}
        {readO > 0.001 && <Check x={P ? g.lap[0] + 30 : g.lap[0] + 34} y={P ? g.lap[1] - 24 : g.lap[1] - 26} s={0.62 * popK(A, 'read1')} o={readO} />}
        {/* ExamAP's key */}
        <KeyChip x={P ? 214 : 432} y={P ? 232 : 244} text="key" o={keyO} />
        {/* the what-if attacker outside the wall */}
        {attO > 0.001 && (
          <g opacity={attO}>
            <Attacker P={P} x={g.attacker[0]} y={g.attacker[1]} t={t} reduced={R} text="eavesdropper" labelAt={P ? [g.attacker[0], g.attacker[1] - 28, 'middle'] : [g.attacker[0] + 38, g.attacker[1] + 7, 'start']} />
            <TagPill x={g.aTag[0]} y={g.aTag[1]} text="anyone in range" anchor="middle" warn={1} />
          </g>
        )}
        {!P && <TagPill x={g.office[0]} y={g.office[1]} text="next office →" anchor="start" warn={1} dashed o={fi(A, 'office0')} />}
        <Line x={g.counter[0]} y={g.counter[1]} text={counterText} o={recO} w={800} anchor="middle" mono={nonsense <= 0.001} hi={pk(A, 'records1', 1.2) + pk(A, 'nonsense1', 1)} p={nonsense > 0.001 ? nonsense : 1} />
        {/* b1 · the frame bar */}
        <PacketBar P={P} x={g.bar[0]} y={g.bar[1]} vertical={false} h={P ? 50 : 56} t={t} reduced={R} o={scrK} blocks={P ? [{ label: 'header', w: 160, kind: 'hdr' }, { label: 'data data data', w: 332, kind: 'enc', scr: 1 }] : [{ label: 'header', w: 140, kind: 'hdr' }, { label: 'data data', w: 240, kind: 'enc', scr: 1 }]} />
      </AirScene>
      <AirHistory A={A} P={P} />
      <GenGridScene A={A} P={P} />
      <Dock2 P={P} o={A.b > 0 ? 1 : fi(A, 'comes0', 0.4, 1.0)} />
    </g>
  )
}

// air b2–b4: the history line, then GenGrid
function AirHistory({ A, P }) {
  if (A.b < 2) return null
  const tlO = fo(A, 'forms3')
  const axP = A.p('history2', 0.6, 0.2, easeInOut)
  const slide = P ? A.p('wpa23', 0.5, 0, easeInOut) : 0
  const ax = P ? [40, 500] : [80, 880], ay = 300
  const oldX = P ? [110, 270] : [160, 360]
  const brokenO = fi(A, 'broken2')
  const obs = fi(A, 'obsolete2')
  const oldDim = mix(1, 0.5, obs)
  const slotX = P ? 430 : 620
  const repl = A.p('replace2', 0.4)
  const wpa2X = P ? 170 : 620, wpa3X = P ? 370 : 800
  const oldShift = -slide * 340
  const chip = (x, y, text, o, opts = {}) => {
    if (o <= 0.001) return null
    const W = Math.round(boldW(text, 19)) + 24
    return (
      <g opacity={o} key={text}>
        <TagPill x={x} y={y} text={text} anchor="middle" p={opts.p} glow={opts.glow} />
        {dflt(opts.x, 0) > 0.001 && <XBadge x={x + W / 2 - 4} y={y - 18} s={0.55} o={opts.x} />}
      </g>
    )
  }
  return (
    <g opacity={tlO}>
      {axP > 0.001 && <line x1={ax[0]} y1={ay} x2={mix(ax[0], ax[1], axP)} y2={ay} stroke={SEC} strokeWidth="3" strokeLinecap="round" />}
      <g transform={oldShift ? `translate(${oldShift} 0)` : undefined} opacity={P ? 1 - slide : 1}>
        {[['WEP · 1999', 'wep2'], ['WPA (TKIP)', 'tkip2']].map(([tx, key], i) => {
          const W = Math.round(boldW(tx, 19)) + 24
          return <rect key={key} x={oldX[i] - W / 2} y={ay - 16} width={W} height="32" rx="16" fill="var(--background)" stroke={SEC} strokeWidth="2.2" strokeDasharray="6 5" opacity={fi(A, 'history2', 0.3, 0.3 + i * 0.25) * fo(A, key, 0.2)} />
        })}
        <g opacity={oldDim}>
          {chip(oldX[0], ay, 'WEP · 1999', fi(A, 'wep2'), { p: tp(A, 'wep2', 'WEP · 1999'), x: brokenO })}
          {chip(oldX[1], ay, 'WPA (TKIP)', fi(A, 'tkip2'), { p: tp(A, 'tkip2', 'WPA (TKIP)'), x: brokenO })}
        </g>
        <TagPill x={(oldX[0] + oldX[1]) / 2} y={ay + 44} text="obsolete" anchor="middle" o={obs} p={tp(A, 'obsolete2', 'obsolete')} />
        {repl > 0.001 && <Arw a={[oldX[1] + (P ? 66 : 74), ay]} b={[slotX - (P ? 66 : 70), ay]} p={repl} />}
      </g>
      {/* the empty slot, then WPA2 / WPA3 */}
      {(() => {
        const sO = repl * fo(A, 'wpa23', 0.3)
        return sO > 0.001 && <rect x={slotX - 62} y={ay - 18} width="124" height="36" rx="18" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="6 5" opacity={sO} />
      })()}
      {chip(wpa2X, ay, 'WPA2 · 2004', fi(A, 'wpa23'), { p: tp(A, 'wpa23', 'WPA2 · 2004') })}
      <Line x={wpa2X} y={ay + 40} text="IEEE 802.11i" anchor="middle" o={fi(A, 'wpa23', 0.4, 0.4)} w={600} fill={SEC} />
      {chip(wpa3X, ay, 'WPA3 · 2018', fi(A, 'wpa33'), { p: tp(A, 'wpa33', 'WPA3 · 2018') })}
    </g>
  )
}
function GenGridScene({ A, P }) {
  if (A.b < 3) return null
  const o = fi(A, 'forms3', 0.5, 0.2)
  const cells = [0, 1, 2, 3].map(i => fi(A, 'separate4', 0.3, i * 0.15))
  // «the vet's job»: the whole "who gets in" row lights and holds; «how the frames are locked»: the generation column lights
  const rowHi = clamp(pk(A, 'personal4', 1.6) + hold(A, 'vet4') * fo(A, 'locked4'))
  const genHi = clamp(pk(A, 'generation4', 1.6) + hold(A, 'locked4'))
  return (
    <g>
      <GenGrid P={P} o={o}
        rows={[{ hi: genHi }, { hi: genHi }]}
        cols={[
          { o: fi(A, 'personal3'), subP: tp(A, 'shared3', 'one shared passphrase'), hi: rowHi },
          { o: fi(A, 'enterprise3'), subP: tp(A, 'person3', 'a login per person'), hi: rowHi },
        ]}
        cells={cells}
        brackets={{ row: A.p('separate4', 0.5, 0.6), col: A.p('separate4', 0.5, 0.6) }}
        tags={{ gen: { o: fi(A, 'generation4'), p: tp(A, 'generation4', 'how well frames are protected'), check: fi(A, 'protected4'), glow: fi(A, 'locked4') }, who: { o: fi(A, 'personal4'), p: tp(A, 'personal4', 'who gets in') }, job: { o: fi(A, 'vet4'), glow: pk(A, 'vet4', 1.2) + pk(A, 'next4', 1.2) } }}
      />
    </g>
  )
}

// ====================================================================================================================
// 6 · wpa2 — WPA2 and the four-way handshake (wpa2-handshake)
// ====================================================================================================================
// The ladder: desktop xs [170, 790], rows from y 200 at a 54 pitch (heads y 142); phone xs [90, 450], rows from y 210 at
// 58 (heads y 148). Exported for offline / wpa3's match cuts.
export const W2 = {
  d: { xs: [170, 790], top: 200, pitch: 54, headY: 142, life: 399, title: [480, 104], keys: [[170, 418, 'middle'], [790, 418, 'middle']], keyY: 418, tagY: 452, loopY: 418 },
  p: { xs: [90, 450], top: 210, pitch: 58, headY: 148, life: 412, title: [270, 112], keys: [[24, 440, 'start'], [516, 440, 'end']], keyY: 440, tagY: 506, loopY: 406 },
}
const W2_ROWS = [
  { d: 'random number', p: 'random no.', dir: -1 },
  { d: 'random number + proof', p: 'number + proof', dir: 1 },
  { d: 'its own proof', p: 'its own proof', dir: -1 },
  { d: 'confirmed', p: 'confirmed', dir: 1 },
]
// the four handshake rows as MsgLadder rows (p per row, o, hi = a soft glow behind a row, labelHi = the "proof" glow)
function HandshakeLadder({ P, t, reduced, xs, top, pitch, headY, lifeTo, actorsO = 1, rowP = [], rowO = 1, slots = [], slotHi = [], rowHi = [], rowHiC = WARN, proofHi = 0, ok = 0, o = 1, ladderO = 1, title, children }) {
  const G = P ? W2.p : W2.d
  const X = xs || G.xs, T = top ?? G.top, Pt = pitch ?? G.pitch, HY = headY ?? (T - (P ? 62 : 58))
  const mid = (X[0] + X[1]) / 2
  const ls = P ? 19 : 20
  const rows = W2_ROWS.map((r, i) => ({ label: P ? r.p : r.d, dir: r.dir, p: dflt(rowP[i], 0), o: rowO, ok: i === 1 ? ok : 0 }))
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {title}
      {/* dashed numbered slots */}
      {[0, 1, 2, 3].map(i => {
        const so = dflt(slots[i], 0)
        if (so <= 0.001) return null
        const y = T + i * Pt
        return (
          <g key={i} opacity={so}>
            <line x1={X[0] + 10} y1={y} x2={X[1] - 10} y2={y} stroke={SEC} strokeWidth="2.2" strokeDasharray="6 6" opacity={mix(0.6, 1, clamp(dflt(slotHi[i], 0)))} />
            <circle cx={X[0] - (P ? 30 : 32)} cy={y} r="13" fill={SURF} stroke={PRI} strokeWidth="2" />
            <Txt x={X[0] - (P ? 30 : 32)} y={y + 7} s={19} w={900}>{i + 1}</Txt>
          </g>
        )
      })}
      {rowHi.map((h, i) => (h > 0.001 ? <rect key={`rh${i}`} x={X[0] + 6} y={T + i * Pt - 34} width={X[1] - X[0] - 12} height={44} rx="10" fill={rowHiC} opacity={0.25 * clamp(h)} /> : null))}
      {proofHi > 0.001 && (() => {
        const lab = P ? W2_ROWS[1].p : W2_ROWS[1].d
        const W = boldW(lab, ls), w0 = boldW(lab.replace(/proof$/, ''), ls)
        const x0 = mid - W / 2 + w0
        return <rect x={x0 - 4} y={T + Pt - 11 - ls * 0.95} width={boldW('proof', ls) + 8} height={ls * 1.3} rx="6" fill={WARN} opacity={0.32 * clamp(proofHi)} />
      })()}
      <MsgLadder P={P} t={t} reduced={reduced} xs={X} top={T} pitch={Pt} headY={HY} lifeTo={lifeTo} lifeO={ladderO} actors={[{ name: 'VetLaptop', o: actorsO }, { name: 'ExamAP', o: actorsO }]} rows={rows} />
      {children}
    </g>
  )
}
// scrambled frame chips between the lifelines
function FrameLoop({ t, reduced, x0, x1, y, o = 1, n = 2 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const q = reduced ? 0.35 + i * 0.3 : ((t / 1.6) + i / n) % 1
        const x = mix(x0, x1, q)
        const fade = q < 0.1 ? q / 0.1 : q > 0.9 ? (1 - q) / 0.1 : 1
        return <Chip key={i} x={x} y={y} parts={[{ t: scrText('frame', t + i, reduced), w: 74, mono: true }]} s={0.75} o={fade} />
      })}
    </g>
  )
}
// b0–b1's hero: ONE frame, big, on screen from the first moment. b0: readable until the AES lock lands on its payload and
// scrambles it; CCMP's bracket wraps the whole frame; the check slides into its slot. b1: it steps down and the key (worked
// out from the passphrase) plugs into its lock.
const HERO = {
  d: { x: 130, w: [140, 400, 160], y: [214, 410], h: 80, s: 26, brY: 176, ccmp: [480, 146], cap: [470, 328], chg: [830, 328], minis: [[190, 392], [500, 392]], miniW: 270 },
  p: { x: 24, w: [112, 250, 130], y: [286, 544], h: 80, s: 22, brY: 246, ccmp: [270, 214], cap: [261, 402], chg: [516, 402], minis: [[24, 492], [282, 492]], miniW: 234 },
}
const PAY = 'patient: Rex'
function HeroFrame({ A, P, t, R }) {
  const o = fo(A, 'joins2')
  if (o <= 0.001 || A.b > 2) return null
  const g = P ? HERO.p : HERO.d
  const k = A.p('#1', 0.7, 0, easeInOut)
  const b0 = 1 - clamp(k * 2.5)
  const y = mix(g.y[0], g.y[1], k), h = g.h
  const xs = [g.x, g.x + g.w[0], g.x + g.w[0] + g.w[1]], xEnd = xs[2] + g.w[2]
  const cy = y + h / 2
  // the lock drops onto the payload's top edge and stamps it
  const drop = A.p('aes0', 0.35, 0, x => x * x)
  const amt = A.p('aes0', 0.7, 0.3, lin)
  const stamp = pk(A, 'aes0', 0.8, 0.3)
  const sweep = sinceIn(A, 'scramble0')
  const sw = sweep != null && A.b === 0 && sweep < 1.2 ? sweep / 1.2 : null
  const chk = A.p('check0', 0.5, 0, backOut), chkO = fi(A, 'check0', 0.25)
  const chg = fi(A, 'changed0') * b0
  const side = mix(1, 0.45, k)
  const lbl = (tx, i, q = 1) => <Txt x={xs[i] + g.w[i] / 2} y={cy + g.s * 0.36} s={P ? 21 : 24} w={800} o={q}>{tx}</Txt>
  const chars = PAY.split('')
  const cw = g.s * 0.6, px0 = xs[1] + g.w[1] / 2 - (chars.length * cw) / 2 + (P ? 14 : 16), ty = cy + g.s * 0.36 + 6
  const done = amt * (chars.length + 3)
  const useK = A.p('uses1', 0.6, 0, easeInOut)
  const aesW = Math.round(boldW('AES', 21)) + 58
  const aesX = xs[1] + g.w[1] / 2, aesY = mix(y - 70, y, drop)
  const br = A.p('applies0', 0.7, 0, easeInOut)
  const brO = fi(A, 'ccmp0') * b0
  const bx0 = g.x - (P ? 0 : 10), bx1 = xEnd + (P ? 0 : 10), mid = (bx0 + bx1) / 2
  return (
    <g opacity={o} data-obj="hero frame">
      {/* «each frame»: more frames, locked the same way */}
      {g.minis.map(([mx, my], i) => {
        const mo = fi(A, 'frame0', 0.35, i * 0.25) * b0
        if (mo <= 0.001) return null
        const slide = (1 - A.p('frame0', 0.5, i * 0.25)) * 24
        return (
          <g key={i} opacity={mo * 0.8} transform={`translate(0 ${-slide})`}>
            <rect x={mx} y={my} width="70" height="36" rx="7" fill={tint(SEC, 16)} stroke={SEC} strokeWidth="2.2" />
            <rect x={mx + 74} y={my} width={g.miniW - 74} height="36" rx="7" fill={SURF} stroke={SEC} strokeWidth="2.2" strokeDasharray="7 5" />
            <g transform={`translate(${mx + 98} ${my + 14}) scale(0.62)`}><Glyph kind="lock" c={SEC} /></g>
            <Txt x={mx + 74 + (g.miniW - 74) / 2 + 12} y={my + 25} s={19} w={700} mono fill={SEC}>{scrText(i ? 'next one' : 'each one', t + i, R)}</Txt>
          </g>
        )
      })}
      {/* CCMP's bracket around the whole frame */}
      {brO > 0.001 && (
        <g opacity={brO}>
          {br > 0.001 && <path d={`M ${mix(mid, bx0, br)} ${br > 0.98 ? y - 6 : g.brY} L ${mix(mid, bx0, br)} ${g.brY} L ${mix(mid, bx1, br)} ${g.brY} L ${mix(mid, bx1, br)} ${br > 0.98 ? y - 6 : g.brY}`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />}
          <TagPill x={g.ccmp[0]} y={g.ccmp[1]} text="CCMP" anchor="middle" dashed={br < 0.5} glow={pk(A, 'ccmp0', 1.2) + pk(A, 'applies0', 1.4)} />
          {br > 0.001 && <line x1={mid} y1={g.ccmp[1] + 16} x2={mid} y2={g.brY} stroke={PRI} strokeWidth="2.8" />}
        </g>
      )}
      {/* the frame */}
      <g opacity={side}>
        <rect x={xs[0] + 2} y={y} width={g.w[0] - 4} height={h} rx="9" fill={tint(SEC, 16)} stroke={PRI} strokeWidth="2.6" />
        {lbl('header', 0)}
        <rect x={xs[2] + 2} y={y} width={g.w[2] - 4} height={h} rx="9" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" opacity={0.7 * (1 - chkO)} />
        {chkO > 0.001 && (
          <g opacity={chkO} transform={`translate(${(1 - chk) * (P ? 0 : 46)} ${(1 - chk) * (P ? 34 : 0)})`}>
            {glowR(xs[2] + 2, y, g.w[2] - 4, h, pk(A, 'check0', 1.2) + pk(A, 'changed0', 1.2), 9)}
            <rect x={xs[2] + 2} y={y} width={g.w[2] - 4} height={h} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            {lbl('check', 2)}
          </g>
        )}
      </g>
      {glowR(xs[1] + 2, y, g.w[1] - 4, h, stamp + pk(A, 'uses1', 1.2, 0.5), 9)}
      <rect x={xs[1] + 2} y={y} width={g.w[1] - 4} height={h} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeDasharray={amt > 0.5 ? '8 6' : undefined} />
      {sw != null && <rect x={mix(xs[1] + 6, xs[2] - 46, sw)} y={y + 5} width="40" height={h - 10} rx="7" fill={WARN} opacity={0.32 * Math.sin(Math.PI * sw)} />}
      {chars.map((ch, i) => (ch === ' ' ? null : (
        <text key={i} x={px0 + (i + 0.5) * cw} y={ty} fontSize={g.s} fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle" fill={PRI}>{done > i + 1 ? scrText(ch, t + i * 0.37, R) : ch}</text>
      )))}
      {/* the AES lock */}
      {fi(A, 'aes0', 0.15) > 0.001 && (
        <g opacity={fi(A, 'aes0', 0.15)} transform={`translate(${aesX} ${aesY}) scale(${1 + 0.18 * stamp})`}>
          {glowR(-aesW / 2, -18, aesW, 36, pk(A, 'cipher0', 1.6), 18)}
          <rect x={-aesW / 2} y="-18" width={aesW} height="36" rx="18" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <g transform={`translate(${-aesW / 2 + 22} 0) scale(0.75)`}><Glyph kind="lock" c={PRI} /></g>
          <Txt x={12} y={8} s={21} w={900}>AES</Txt>
        </g>
      )}
      {/* captions */}
      {b0 > 0.001 && (P
        ? <g opacity={b0 * fo(A, 'changed0', 0.3)}>
          <Line x={g.cap[0]} y={g.cap[1]} text="AES = the cipher" anchor="middle" w={700} o={fi(A, 'cipher0', 0.2)} />
          <Line x={g.cap[0]} y={g.cap[1] + 24} text="strong, widely trusted" anchor="middle" w={600} fill={SEC} o={fi(A, 'cipher0', 0.3, 0.9)} />
        </g>
        : <g opacity={b0 * fo(A, 'changed0', 0.3)}><Line x={g.cap[0] - 176} y={g.cap[1]} text="AES = the cipher" w={700} o={fi(A, 'cipher0', 0.2)} /><Line x={g.cap[0] - 18} y={g.cap[1]} text="· strong, widely trusted" w={600} fill={SEC} o={fi(A, 'cipher0', 0.3, 0.9)} /></g>)}
      {chg > 0.001 && (
        <g opacity={chg}>
          <rect x={px0 + 2 * cw - 3} y={ty - g.s * 0.92} width={2 * cw + 6} height={g.s * 1.25} rx="5" fill="none" stroke={WARN} strokeWidth="3" />
          <XBadge x={xEnd - 16} y={y + 6} s={0.7} tone="neutral" />
          <Line x={g.chg[0]} y={g.chg[1]} text="changed → dropped" anchor="end" w={800} />
        </g>
      )}
      {/* b1: the key feeds the lock */}
      {useK > 0.001 && (() => {
        const K = P ? KEYM.p : KEYM.d
        const a = [K.key[0], K.key[1] + K.h / 2 + 4], b = [aesX, y - 22]
        const bend = (a[1] + b[1]) / 2
        const pts = P ? [[b[0], a[1]], b] : [a, [a[0], bend], [b[0], bend], b]
        return <path d={pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ')} fill="none" stroke={PRI} strokeWidth="3" strokeLinejoin="round" pathLength="1" strokeDasharray={`${useK} 1`} opacity={useK} />
      })()}
    </g>
  )
}
// b1: the passphrase and the key as two big cards; ≠ between them, then "worked out" with bits running across
const KEYM = {
  d: { w: 280, h: 150, pass: [250, 210], key: [710, 210] },
  p: { w: 340, h: 118, pass: [270, 158], key: [270, 396] },
}
function KeyMachine({ A, P, t, R }) {
  const o = fo(A, 'joins2')
  const pO = fi(A, 'passphrase1') * o, kO = fi(A, 'key1') * o
  if (pO <= 0.001 || A.b > 2) return null
  const g = P ? KEYM.p : KEYM.d
  const mid = lerp2(g.pass, g.key, 0.5)
  const work = A.p('worked1', 0.5, 0, easeInOut)
  const from = P ? [g.pass[0], g.pass[1] + g.h / 2 + 8] : [g.pass[0] + g.w / 2 + 10, g.pass[1]]
  const to = P ? [g.key[0], g.key[1] - g.h / 2 - 8] : [g.key[0] - g.w / 2 - 10, g.key[1]]
  const neq = kO * fo(A, 'starting1', 0.3)
  const sN = sinceIn(A, 'number1')
  // the secret number: bits that settle left to right
  const target = '1011 0010 1101'
  const settled = A.b > 1 ? 99 : sN == null ? 0 : sN / 0.07
  const bits = target.split('').map((ch, i) => (ch === ' ' || i < settled || R ? ch : (Math.floor(t * 12) * 7 + i * 5) % 3 ? '1' : '0')).join('')
  const card = (c, o2, hi, title, glyph, body) => o2 > 0.001 && (
    <g opacity={o2} transform={`translate(0 ${(1 - o2) * 10})`}>
      {glowR(c[0] - g.w / 2, c[1] - g.h / 2, g.w, g.h, hi, 16)}
      <rect x={c[0] - g.w / 2} y={c[1] - g.h / 2} width={g.w} height={g.h} rx="16" fill={SURF} stroke={PRI} strokeWidth="2.8" />
      {glyph}
      <Txt x={c[0] + (P ? 18 : 22)} y={c[1] + (P ? -10 : -12)} s={P ? 26 : 30} w={900}>{title}</Txt>
      {body}
    </g>
  )
  const by = P ? 32 : 40
  return (
    <g data-obj="key machine">
      {card(g.pass, pO, pk(A, 'starting1', 1.6), 'passphrase',
        <g transform={`translate(${g.pass[0] - (P ? 100 : 104)} ${g.pass[1] - (P ? 19 : 22)})`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinejoin="round"><rect x="-15" y="-11" width="30" height="22" rx="4" /><path d="M -9 4 L 9 4 M -9 -4 L -7 -4 M -1 -4 L 1 -4 M 7 -4 L 9 -4" strokeLinecap="round" /></g>,
        <>
          <Txt x={g.pass[0]} y={g.pass[1] + by} s={24} w={800} mono fill={SEC} o={fo(A, 'starting1', 0.3)}>••••••••••</Txt>
          <Txt x={g.pass[0]} y={g.pass[1] + by} s={P ? 20 : 21} w={700} o={fi(A, 'starting1', 0.3, 0.2)}>the starting point</Txt>
        </>)}
      {card(g.key, kO, pk(A, 'number1', 1.4) + pk(A, 'worked1', 1.2, 0.5), 'key',
        <KeyGlyph x={g.key[0] - (P ? 44 : 48)} y={g.key[1] - (P ? 19 : 22)} s={1.7} />,
        <Txt x={g.key[0]} y={g.key[1] + by} s={24} w={800} mono o={fi(A, 'number1', 0.2)}>{bits}</Txt>)}
      {neq > 0.001 && <g opacity={neq} transform={`translate(${mid[0]} ${mid[1]}) scale(${mix(0.6, 1, A.p('key1', 0.35, 0, backOut))})`}><Txt x={0} y={P ? 20 : 22} s={62} w={900}>≠</Txt></g>}
      {work > 0.001 && (
        <g opacity={o}>
          <Arw a={from} b={to} p={work} w={4} />
          {P ? <Line x={mid[0] + 22} y={mid[1] + 6} text="worked out" w={800} s={21} /> : <Line x={mid[0]} y={mid[1] - 22} text="worked out" anchor="middle" w={800} s={22} />}
        </g>
      )}
    </g>
  )
}
function Wpa2Handshake({ A, P }) {
  const t = A.t, R = A.reduced
  const G = P ? W2.p : W2.d
  // b2–b5 · the ladder
  const ladO = fi(A, 'joins2')
  const lifeP = A.p('joins2', 0.5, 0, easeInOut)
  const lifeTo = mix(G.headY + 16, G.life, lifeP)
  const slots = [0, 1, 2, 3].map(i => fi(A, 'four2', 0.3, i * 0.1) * mix(0.6, 1, i === 0 ? fi(A, 'four3') : 0))
  const rowP = [A.p('one3', 0.6, 0, easeInOut), A.p('two3', 0.6, 0, easeInOut), A.p('three4', 0.6, 0, easeInOut), A.p('four4', 0.6, 0, easeInOut)]
  const keysO = fi(A, 'fresh2')
  const keysSolid = A.p('same4', 0.3)
  const keysHi = pk(A, 'same4', 1.4)
  const neverO = fi(A, 'itself2') * fo(A, 'four3')
  const proveO = fi(A, 'prove2') * fo(A, 'four3')
  const formO = fi(A, 'calculated3') * fo(A, 'encrypted4')
  const loopO = fi(A, 'encrypted4')
  const accO = fi(A, 'acceptable5')
  const weakO = fi(A, 'weakness5')
  const pass = P ? [270, 550] : [450, 418]
  return (
    <g>
      <HeroFrame A={A} P={P} t={t} R={R} />
      <KeyMachine A={A} P={P} t={t} R={R} />
      {/* b2–b5: the handshake */}
      <HandshakeLadder P={P} t={t} reduced={R} lifeTo={lifeTo} actorsO={ladO} o={ladO} slots={slots} rowP={rowP}
        rowHi={[0, pk(A, 'two5', 1.6) + (A.b === 5 ? A.p('two5', 0.4) : 0)]} proofHi={pk(A, 'proof3', 1.6)} ok={fi(A, 'checks4')}
        title={<Line x={G.title[0]} y={G.title[1]} text="4-way handshake" anchor="middle" w={800} s={P ? 20 : 22} o={fi(A, 'fourway2')} p={tp(A, 'fourway2', '4-way handshake')} />}>
        {G.keys.map(([kx, ky, an], i) => <KeyChip key={i} x={kx} y={ky} text="session key" anchor={an} dashed={keysSolid < 0.5} hi={keysHi} o={keysO} />)}
        {neverO > 0.001 && (
          <g opacity={neverO}>
            <KeyChip x={pass[0]} y={pass[1]} text="passphrase" />
            <XBadge x={pass[0] + keyChipW('passphrase') / 2 + 14} y={pass[1]} s={0.55} tone="neutral" o={A.p('itself2', 0.3, 0.3)} />
            {P
              ? <Line x={270} y={586} text="never sent" anchor="middle" w={800} o={A.p('itself2', 0.3, 0.3)} />
              : <Line x={pass[0] + keyChipW('passphrase') / 2 + 32} y={pass[1] + 7} text="never sent" w={800} o={A.p('itself2', 0.3, 0.3)} />}
          </g>
        )}
        <TagPill x={P ? 270 : 480} y={G.tagY} text="proves: both know it" anchor="middle" o={proveO} p={tp(A, 'prove2', 'proves: both know it')} />
        {formO > 0.001 && (P
          ? <g opacity={formO}>
            <Line x={270} y={500} text="proof = made from" anchor="middle" w={700} p={tp(A, 'calculated3', 'proof = made from')} />
            <Line x={270} y={524} text="passphrase + numbers" anchor="middle" w={700} p={A.p('calculated3', 0.8, 0.6, lin)} />
          </g>
          : <Line x={480} y={G.tagY + 6} text="proof = f(passphrase, both numbers)" anchor="middle" w={700} mono o={formO} p={A.p('calculated3', 1.2, 0, lin)} />)}
        <FrameLoop t={t} reduced={R} x0={G.xs[0] + (P ? 40 : 120)} x1={G.xs[1] - (P ? 40 : 120)} y={G.loopY} o={loopO} />
        {P
          ? <TagPill x={270} y={G.tagY} text={weakO > 0.001 ? 'best-known weakness: WPA2-Personal' : 'WPA2 + AES: acceptable ✓'} anchor="middle" o={accO} warn={weakO > 0.5 ? 1 : 0} p={weakO > 0.001 ? A.p('weakness5', 0.25, 0, lin) * 0.6 + A.p('personal5', 0.3, 0, lin) * 0.4 : tp(A, 'acceptable5', 'WPA2 + AES: acceptable ✓')} />
          : <>
            <TagPill x={364} y={G.tagY} text="WPA2 + AES: acceptable ✓" anchor="middle" o={accO} p={tp(A, 'acceptable5', 'WPA2 + AES: acceptable ✓')} />
            <TagPill x={524} y={G.tagY} text="best-known weakness: WPA2-Personal" anchor="start" warn={1} o={weakO} p={A.p('weakness5', 0.25, 0, lin) * 0.6 + A.p('personal5', 0.3, 0, lin) * 0.4} />
          </>}
      </HandshakeLadder>
      <Dock2 P={P} />
    </g>
  )
}

// ====================================================================================================================
// 7 · offline — Guessing at home (offline-guess; match cut from wpa2's ladder)
// ====================================================================================================================
// the mini ladder (desktop x 60–420, y 118–318; phone x 24–516, y 88–290), shared with wpa3's opening frame
const MINI = { d: { xs: [100, 380], top: 176, pitch: 38, life: 318 }, p: { xs: [90, 450], top: 150, pitch: 38, life: 290 } }
const lerpLad = (P, k, to) => {
  const a = P ? W2.p : W2.d, b = to || (P ? MINI.p : MINI.d)
  return { xs: [mix(a.xs[0], b.xs[0], k), mix(a.xs[1], b.xs[1], k)], top: mix(a.top, b.top, k), pitch: mix(a.pitch, b.pitch, k), life: mix(a.life, b.life, k) }
}
const OFF = {
  d: { att: [540, 200], attTag: [540, 248], file: [790, 214], house: [560, 236], inHouse: [560, 258], q: [902, 144], cost: [560, 330], form: [790, 312], pass: [[560, 404], [790, 122]], vet: [700, 122], wpa2p: [790, 372], counter: [720, 472], counter2: [720, 498], reader: [556, 466], chipTo: [800, 309] },
  p: { att: [110, 370], attTag: [24, 414], file: [389, 380], house: [110, 382], inHouse: [110, 394], q: [482, 310], cost: [110, 470], form: [389, 470], pass: [[110, 520], [368, 291]], vet: [389, 524], wpa2p: [389, 562], counter: [270, 608], counter2: [270, 634], reader: [100, 634], chipTo: [430, 518] },
}
const GUESSES = ['qwerty12', 'letmein!', 'dragon77', 'summer24', 'welcome1', 'monkey99', 'vetclinic', 'pa55word', 'iloveyou', 'abc12345']
// a house outline that draws itself (p) around (x, y); w × h
function HouseOutline({ x, y, w = 110, h = 112, p = 1, o = 1, c = PRI }) {
  if (o <= 0.001 || p <= 0.001) return null
  const hw = w / 2, top = y - h / 2, eave = top + h * 0.38, bot = y + h / 2
  const d = `M ${x - hw} ${bot} L ${x - hw} ${eave} L ${x} ${top} L ${x + hw} ${eave} L ${x + hw} ${bot} Z`
  return <path d={d} fill="none" stroke={c} strokeWidth="3" strokeLinejoin="round" pathLength="1" strokeDasharray={`${clamp(p)} 1`} opacity={o} />
}
// a small spinning dial (the guess counter)
function Spinner({ x, y, t = 0, reduced, o = 1 }) {
  if (o <= 0.001) return null
  const a = reduced ? 40 : (t * 540) % 360
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r="11" fill="none" stroke={PRI} strokeWidth="2.4" />
      <line x1="0" y1="0" x2={9 * Math.cos((a * Math.PI) / 180)} y2={9 * Math.sin((a * Math.PI) / 180)} stroke={PRI} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
}
function OfflineGuess({ A, P }) {
  const t = A.t, R = A.reduced
  const g = P ? OFF.p : OFF.d
  const k = A.b > 0 ? 1 : A.p('#0', 0.6, 0.45, easeInOut)
  const L = lerpLad(P, k)
  const ladDim = mix(1, 0.4, fi(A, 'home1', 0.6))
  // b0 · the attacker records one join
  const attO = fi(A, 'attacker0')
  const homeK = A.p('home1', 0.8, 0.3, easeInOut)
  const attAt = lerp2(g.att, g.inHouse, homeK)
  const tagO = fi(A, 'attacker0', 0.4, 0.2) * fo(A, 'home1')
  const copyK = [0, 1, 2, 3].map(i => A.p('records0', 0.7, i * 0.08, easeInOut))
  const fileO = fi(A, 'records0', 0.3, 0.55)
  const openK = A.p('numbers0', 0.4)
  const proofTagO = fi(A, 'passphrase0') * fo(A, 'guess2')
  // b1 · home, no contact
  const houseP = A.p('home1', 0.7, 0, easeInOut)
  const noC = A.p('contact1', 0.6, 0, easeInOut)
  const qO = fi(A, 'question1')
  const qS = 1 + 0.18 * pk(A, 'network1', 0.8)
  const qMark = A.p('offline3', 0.3) > 0.5 ? '✓' : '?'
  // b2–b3 · the guessing loop
  const boxO = fi(A, 'guess2') * fo(A, 'second4')
  const sN = sinceIn(A, 'next2'), sM = sinceIn(A, 'millions2')
  let guess = 'sunshine1', gp = tp(A, 'guess2', 'sunshine1')
  if (A.b === 2 && sN != null) { gp = 1; guess = sN < 0.4 ? 'clinic2025' : 'password1' }
  if (A.b === 2 && sM != null) guess = R ? 'summer24' : GUESSES[Math.floor(sM / 0.12) % GUESSES.length]
  if (A.b >= 3) { guess = 'Brightwater1'; gp = A.b === 3 ? A.p('same3', 0.3, 0, lin) : 1 }
  if (A.b === 3 && !A.on('same3')) guess = R ? 'summer24' : GUESSES[Math.floor(t / 0.12) % GUESSES.length]
  const found = A.b >= 3 && A.on('same3')
  const chipK = A.p('compares2', 0.6, 0, easeInOut)
  const cmpO = A.p('compares2', 0.3, 0.6) * (A.b === 2 && sN != null ? 1 - 0.7 * bumpK(sN % 0.4, 0.4) : 1)
  const ctrO = fi(A, 'millions2') * fo(A, 'second4')
  const shortP = A.p('short3', 0.8, 0, lin)
  const longP = A.p('long3', 0.6, 0, lin)
  // b4 · the second cost
  const costO = fi(A, 'second4', 0.4, 0.3)
  const passK = A.p('knows4', 0.8, 0, easeInOut)
  const passAt = lerp2(g.pass[0], g.pass[1], passK)
  const dec = [0, 1, 2].map(i => A.p('decrypt4', 0.3, i * 0.35))
  const fileLines = P
    ? [{ text: '1: random 1', p: tp(A, 'numbers0', '1: random 1') }, { text: '2: random 2 + proof', p: tp(A, 'two0', '2: random 2 + proof'), o: fi(A, 'two0', 0.2), hiSub: 'proof', hi: pk(A, 'proof0', 1.6) + pk(A, 'compares2', 1.4, 0.4) }]
    : [{ text: 'msg 1: number 1', p: tp(A, 'numbers0', 'msg 1: number 1') }, { text: 'msg 2: number 2 + proof', p: tp(A, 'two0', 'msg 2: number 2 + proof'), o: fi(A, 'two0', 0.2), hiSub: 'proof', hi: pk(A, 'proof0', 1.6) + pk(A, 'compares2', 1.4, 0.4) }]
  return (
    <g>
      <g opacity={ladDim}>
        <HandshakeLadder P={P} t={t} reduced={R} xs={L.xs} top={L.top} pitch={L.pitch} lifeTo={L.life} rowP={[1, 1, 1, 1]} slots={[1, 1, 1, 1]} />
      </g>
      {/* the four rows fly into the file */}
      {copyK.map((c, i) => {
        if (!(c > 0.001 && c < 0.999)) return null
        const y0 = L.top + i * L.pitch
        const from = [(L.xs[0] + L.xs[1]) / 2, y0], to = g.file
        const pt = lerp2(from, to, c)
        const w = mix(L.xs[1] - L.xs[0] - 30, 40, c)
        return <rect key={i} x={pt[0] - w / 2} y={pt[1] - 3} width={w} height="6" rx="3" fill={PRI} opacity={0.8 * (1 - c * 0.5)} />
      })}
      <RecordingFile P={P} x={g.file[0]} y={g.file[1]} o={fileO} open={openK} lines={fileLines} t={t} reduced={R}
        frames={{ o: 1, dec }} q={{ o: qO, mark: qMark, s: qS, at: g.q }} />
      {proofTagO > 0.001 && <TagPill x={g.file[0]} y={g.file[1] + (P ? 92 : 96)} text="proof ← passphrase" anchor="middle" o={proofTagO} p={tp(A, 'passphrase0', 'proof ← passphrase')} />}
      {/* the house and the attacker */}
      <HouseOutline x={g.house[0]} y={g.house[1]} w={P ? 100 : 112} h={P ? 100 : 112} p={houseP} />
      {attO > 0.001 && (
        <g opacity={attO}>
          <Client P={P} kind="laptop" x={attAt[0]} y={attAt[1]} ghost={1} t={t} reduced={R} />
          <WhoTag x={P ? g.att[0] + 32 : g.att[0]} y={P ? g.att[1] + 7 : g.att[1] - 30} anchor={P ? 'start' : 'middle'} o={fo(A, 'home1')} />
          {P
            ? <TagPill x={g.attTag[0]} y={g.attTag[1]} text="in the parking lot" anchor="start" warn={1} o={tagO} />
            : <TagPill x={g.attTag[0]} y={g.attTag[1]} text="in the parking lot" anchor="middle" warn={1} o={tagO} />}
        </g>
      )}
      {noC > 0.001 && (P
        ? <g>
          <line x1={g.house[0]} y1={g.house[1] - 52} x2={g.house[0]} y2={mix(g.house[1] - 52, 296, noC)} stroke={SEC} strokeWidth="2.4" strokeDasharray="6 5" />
          <XBadge x={g.house[0]} y={312} s={0.5} o={A.p('contact1', 0.3, 0.5)} tone="neutral" />
          <Line x={g.house[0] + 22} y={318} text="no contact" w={800} o={A.p('contact1', 0.3, 0.5)} />
        </g>
        : <g>
          <line x1={g.house[0] - 60} y1={g.house[1] + 4} x2={mix(g.house[0] - 60, 398, noC)} y2={g.house[1] + 4} stroke={SEC} strokeWidth="2.4" strokeDasharray="6 5" />
          <XBadge x={452} y={g.house[1] + 4} s={0.55} o={A.p('contact1', 0.3, 0.5)} tone="neutral" />
          <Line x={450} y={g.house[1] - 16} text="no contact" anchor="middle" w={800} o={A.p('contact1', 0.3, 0.5)} />
        </g>)}
      {/* the guessing loop */}
      <GuessBox P={P} o={boxO} titleO={fi(A, 'offline2')} example={fi(A, 'same3', 0.3, 0.3)}
        guess={{ text: guess, p: gp, o: 1, fault: found, hi: found ? hold(A, 'passphrase3') : 0 }}
        fO={fi(A, 'calculation2')}
        chip={{ text: found ? 'proof' : 'proof?', o: fi(A, 'calculation2'), k: chipK, to: g.chipTo }}
        cmp={{ mark: found ? '=' : '≠', o: found ? A.p('same3', 0.3, 0.3) : cmpO, found }} />
      {P && boxO > 0.001 && chipK > 0.001 && <line x1={g.chipTo[0]} y1={g.chipTo[1] - 22} x2={g.chipTo[0]} y2={mix(g.chipTo[1] - 22, g.file[1] + 72, chipK)} stroke={found ? FAULT : PRI} strokeWidth="2.2" strokeDasharray="4 4" opacity={boxO} />}
      {ctrO > 0.001 && (
        <g opacity={ctrO}>
          <Spinner x={g.counter[0] - (P ? 104 : 104)} y={g.counter[1] - 7} t={t} reduced={R} o={1 - shortP} />
          {shortP > 0.001
            ? <Line x={g.counter[0]} y={g.counter[1]} text="short or common → falls fast" anchor="middle" w={800} p={shortP} />
            : <Line x={g.counter[0] + 12} y={g.counter[1]} text="millions / second" anchor="middle" w={800} p={tp(A, 'millions2', 'millions / second')} />}
          <Line x={g.counter2[0]} y={g.counter2[1]} text="→ use a long one" anchor="middle" w={800} p={longP} o={longP > 0.001 ? 1 : 0} />
          {fi(A, 'card3') > 0.001 && <g opacity={fi(A, 'card3')} transform={`translate(${g.reader[0]} ${g.reader[1] - 6}) scale(0.8)`}><Glyph kind="cardreader" c={PRI} /></g>}
        </g>
      )}
      {/* b4 */}
      <TagPill x={g.cost[0]} y={g.cost[1]} text="cost 2" anchor="middle" o={costO} />
      {fi(A, 'everything4') > 0.001 && (
        <g opacity={fi(A, 'everything4')}>
          <Line x={g.form[0]} y={g.form[1]} text="passphrase + 2 numbers" anchor="middle" w={800} p={tp(A, 'everything4', 'passphrase + 2 numbers')} />
          <Line x={g.form[0]} y={g.form[1] + 24} text="→ session keys" anchor="middle" w={800} p={A.p('everything4', 0.6, 0.8, lin)} />
        </g>
      )}
      <KeyChip x={passAt[0]} y={passAt[1]} text="passphrase" o={fi(A, 'knows4', 0.3)} />
      <TagPill x={g.vet[0]} y={g.vet[1]} text="Vet who left" anchor={P ? 'middle' : 'end'} o={fi(A, 'vet4')} p={tp(A, 'vet4', 'Vet who left')} />
      <TagPill x={g.wpa2p[0]} y={g.wpa2p[1]} text="WPA2-Personal" anchor="middle" o={fi(A, 'personal4')} />
      <TagPill x={P ? 24 : 920} y={46} text="WPA3 →" anchor={P ? 'start' : 'end'} o={fi(A, 'wpa33')} p={tp(A, 'wpa33', 'WPA3 →')} />
      <Dock2 P={P} />
    </g>
  )
}

// ====================================================================================================================
// 8 · wpa3 — What WPA3 changes (wpa3-changes; match cut from offline's mini ladder)
// ====================================================================================================================
const W3 = {
  d: { xs: [110, 490], top: 200, pitch: 54, life: 440 },
  p: { xs: [90, 450], top: 210, pitch: 58, life: 460 },
}
// the "What WPA3 changes" list. Desktop: a card x 548–920, y 92–444, title (568, 124), rows y 166 + 60 n (badge x 576, text
// x 604, a second line at + 24). Phone: titles only, title (24, 104), rows y 140 + 40 n, the current row's sub at (24, 334).
const W3_ROWS = [
  { d: ['SAE: simultaneous', 'authentication of equals'], p: '1 · SAE' },
  { d: ['Forward secrecy'], p: '2 · Forward secrecy' },
  { d: ['Protected management frames', '(PMF) · required'], p: '3 · PMF (required)' },
  { d: ['192-bit mode (Enterprise)', 'government, finance'], p: '4 · 192-bit (Enterprise)' },
  { d: ['Enhanced Open (OWE)', 'encrypts open networks'], p: '5 · Enhanced Open (OWE)' },
]
// phone: each row's second line opens right under ITS row (open 0..1 per row) and pushes the rows below it down
// desktop: `tall` 0..1 (from «can wait») grows the card and drops row 5 by 10, so row 4's pill fits between them
const w3RowY = (P, i, open = [], tall = 0) => (P ? 140 + 40 * i + 24 * open.slice(0, i).reduce((a, v) => a + clamp(v || 0), 0) : 166 + 60 * i + (i === 4 ? 10 * tall : 0))
function Wpa3List({ P, o = 1, titleO = 1, titleP = 1, rows = [], subs = [], open = [], tall = 0 }) {
  if (o <= 0.001) return null
  const els = []
  if (!P) {
    els.push(<rect key="card" x={548} y={92} width={372} height={mix(352, 396, tall)} rx="14" fill={SURF} stroke={SEC} strokeWidth="2" />)
    els.push(<Txt key="t" x={568} y={126} s={20} w={800} anchor="start" o={titleO}>{typ('What WPA3 changes', titleP)}</Txt>)
  } else if (titleO > 0.001) els.push(<Txt key="t" x={24} y={104} s={20} w={800} anchor="start" o={titleO}>What WPA3 changes</Txt>)
  W3_ROWS.forEach((R, i) => {
    const q = rows[i] || {}
    const y = w3RowY(P, i, open, tall)
    const slotO = dflt(q.slot, 0), fill = dflt(q.o, 0)
    if (slotO <= 0.001 && fill <= 0.001) return
    const hi = dflt(q.hi, 0)
    if (P) {
      els.push(<g key={i} opacity={Math.max(slotO, fill)}>
        {glowR(20, y - 20, 300, 28, hi, 8)}
        <Txt x={24} y={y} s={19} w={800} anchor="start" fill={fill > 0.5 ? PRI : SEC}>{fill > 0.001 ? typ(R.p, dflt(q.p)) : `${i + 1} ·`}</Txt>
        {fill <= 0.001 && <line x1={56} y1={y + 4} x2={200} y2={y + 4} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" />}
        {subs[i] && dflt(subs[i].o) > 0.001 && <Line x={52} y={y + 24} text={subs[i].text} p={dflt(subs[i].p)} o={dflt(subs[i].o)} w={600} fill={SEC} />}
      </g>)
      return
    }
    els.push(<g key={i}>
      {glowR(566, y - 24, 340, R.d.length > 1 ? 54 : 32, hi, 8)}
      <circle cx={580} cy={y - 7} r="13" fill={SURF} stroke={fill > 0.5 ? PRI : SEC} strokeWidth="2" opacity={Math.max(slotO, fill)} />
      <Txt x={580} y={y} s={19} w={900} fill={fill > 0.5 ? PRI : SEC} o={Math.max(slotO, fill)}>{i + 1}</Txt>
      {fill <= 0.001 && slotO > 0.001 && <line x1={604} y1={y + 4} x2={896} y2={y + 4} stroke={SEC} strokeWidth="2" strokeDasharray="6 6" opacity={slotO * (dflt(q.dashHi, 0) > 0.001 ? 1 : 0.6)} />}
      {fill > 0.001 && R.d.map((l, k) => {
        const lp = k === 0 ? dflt(q.p) : dflt(q.p2, 0)
        if (lp <= 0.001) return null
        let text = l
        if (i === 0 && k === 0) text = typ('SAE', dflt(q.p)) + (dflt(q.p2, 0) > 0.001 ? typ(': simultaneous', clamp(dflt(q.p2, 0) * 2)) : '')
        else text = typ(l, k === 1 && i === 0 ? clamp(dflt(q.p2, 0) * 2 - 1) : lp)
        const pmf = i === 2 && k === 1 ? dflt(q.pmfHi, 0) : 0
        return <g key={k} opacity={fill}>
          {pmf > 0.001 && glowR(602, y + 24 * k - 19, boldW('(PMF)', 19) * 0.92 + 4, 25, pmf, 6)}
          <Txt x={604} y={y + 24 * k} s={k ? 19 : 20} w={k ? 600 : 700} anchor="start" fill={k ? SEC : PRI}>{text}</Txt>
        </g>
      })}
    </g>)
  })
  return <g opacity={o} data-obj="wpa3 list">{els}</g>
}
// two SAE commit arrows that start together and cross mid-span
function SaeCross({ P, xs, y, p = 0, o = 1, label = 'SAE: live exchange' }) {
  if (o <= 0.001 || p <= 0.001) return null
  const [a, b] = [xs[0] + 8, xs[1] - 8]
  return (
    <g opacity={o}>
      <Arw a={[a, y - 9]} b={[b, y + 9]} p={p} w={2.8} />
      <Arw a={[b, y - 9]} b={[a, y + 9]} p={p} w={2.8} />
      <Line x={(xs[0] + xs[1]) / 2} y={y - 22} text={label} anchor="middle" w={800} s={P ? 19 : 20} o={clamp(p * 2 - 0.6)} />
    </g>
  )
}
const W3P = {
  d: { att: [200, 486], attLbl: [240, 494], file: [736, 486], fileW: 360, keyY: 470, bracketY: 450, bracketLbl: [300, 472],
    f2: [340, 250], f2W: 260, pass2: [[110, 250], [340, 170]], cant: [340, 352], vet2: [110, 250],
    chips: 160, unprot: [300, 420], att3: [120, 350], lap3: [420, 350], ap3: [300, 250],
    ap6: [300, 196], tag6: [300, 134], ph6: [[200, 340], [400, 340]], keys6: [[200, 290], [400, 290]], x6: [300, 340], read6: [300, 452] },
  p: { att: [110, 540], attLbl: [142, 547], file: [389, 540], fileW: 254, keyY: 520, bracketY: 468, bracketLbl: [270, 492],
    f2: [142, 446], f2W: 236, pass2: [[410, 446], [142, 368]], cant: [142, 546], vet2: [410, 546],
    chips: 400, unprot: [270, 466], att3: [80, 560], lap3: [450, 560], ap3: [270, 560],
    ap6: [90, 480], tag6: [270, 410], ph6: [[300, 566], [450, 566]], keys6: [[300, 518], [450, 518]], x6: [375, 600], read6: [375, 632] },
}
function Wpa3Changes({ A, P }) {
  const t = A.t, R = A.reduced
  const g = P ? W3P.p : W3P.d
  const L0 = P ? W3.p : W3.d
  // the match: offline's mini ladder (40%) grows back to the narrowed full ladder
  const k = A.b > 0 ? 1 : A.p('#0', 0.6, 0.45, easeInOut)
  const M = P ? MINI.p : MINI.d
  const slide = A.p('replaces0', 0.5, 0, easeInOut)
  const top0 = mix(M.top, L0.top, k)
  const top = top0 + slide * L0.pitch
  const headY = top0 - (P ? 62 : 58)
  const xs = [mix(M.xs[0], L0.xs[0], k), mix(M.xs[1], L0.xs[1], k)]
  const pitch = mix(M.pitch, L0.pitch, k)
  const life = mix(M.life, L0.life, k)
  const ladO = mix(0.4, 1, k) * fo(A, 'second2')
  const tagText = A.on('keys0k2') || A.b > 0 ? 'proof ← SAE key' : 'proof ← passphrase'
  const tagO = fi(A, 'straight0') * fo(A, 'second2')
  const tagP = A.b === 0 && A.on('keys0k2') ? A.p('keys0k2', 0.6, 0, lin) : tp(A, 'straight0', tagText)
  const sae = A.p('live0', 0.8, 0, easeInOut)
  const rowHi = pk(A, 'fourway0', 1.8)
  const brO = fi(A, 'fourway0') * fo(A, 'live1')
  const keyO = fi(A, 'fourway0') * fo(A, 'live1')
  // b1 · the attacker's live guesses, the useless recording
  const attO = fi(A, 'live1') * fo(A, 'second2')
  const sL = A.b === 1 ? sinceIn(A, 'live1') : null
  const cyc = sL == null ? null : (sL % 3)
  const chipQ = cyc == null ? 0 : clamp(cyc / 1)
  const guessFrom = [g.att[0] + (P ? 0 : 10), g.att[1] - (P ? 22 : 24)], guessTo = [xs[1] - 40, top0]
  const gAt = lerp2(guessFrom, guessTo, easeInOut(chipQ))
  const gX = cyc != null && cyc > 1 && cyc < 2.6 ? 1 : 0
  const fileO = fi(A, 'recording1') * fo(A, 'second2')
  const sOne = sinceIn(A, 'one1'), sSlow = sinceIn(A, 'slow1')
  let ctr = 'attacker', ctrWarn = true
  if (A.b === 1 && sOne != null) { ctr = '1 guess per exchange'; ctrWarn = false }
  if (A.b === 1 && sSlow != null) ctr = `guesses: ${[1, 2, 3].slice(0, Math.min(3, 1 + Math.floor(sSlow / 0.6))).join(' … ')}`
  if (A.b === 1 && A.on('passphrase1')) ctr = 'decent passphrase: holds ✓'
  // b2 · forward secrecy
  const f2O = fi(A, 'later2') * fo(A, 'third3')
  const p2K = A.p('learns2', 0.8, 0, easeInOut)
  // b3–b4 · management frames
  const b3O = fo(A, 'bit192', 0.3)
  const chipsO = [0, 1, 2].map(i => fi(A, 'housekeeping3', 0.3, i * 0.2))
  const fakeK = A.p('fake3', 1.0, 0, easeInOut)
  const fake2K = A.p('ignored4', 0.7, 0, easeInOut)
  const offK = fi(A, 'off3') * fo(A, 'protected4')
  const reLink = A.b >= 4 ? A.p('protected4', 0.5, 0, easeInOut) : 1
  // b5–b6
  const cafeO = fi(A, 'enhanced5', 0.4, 0.2)
  const orgO = fi(A, 'bit192', 0.4, 0.2) * fo(A, 'enhanced5', 0.3)
  const ownK = fi(A, 'own6')
  // the list
  const rows = [
    { o: P ? fi(A, 'second2') : fi(A, 'sae0'), p: P ? 1 : tp(A, 'sae0', 'SAE'), p2: A.p('equals0', 1.0, 0, lin), slot: P ? 0 : k },
    { o: fi(A, 'second2'), p: tp(A, 'second2', 'Forward secrecy'), slot: P ? fi(A, 'second2') : k, hi: pk(A, 'second2', 1.6) },
    { o: fi(A, 'third3'), p: tp(A, 'third3', 'Protected management frames'), p2: tp(A, 'third3', '(PMF) · required', 0.6), slot: P ? fi(A, 'second2') : k, pmfHi: pk(A, 'pmf3', 1.6) },
    { o: fi(A, 'bit192'), p: tp(A, 'bit192', '192-bit mode (Enterprise)'), p2: tp(A, 'organizations5', 'government, finance'), slot: P ? fi(A, 'second2') : k },
    { o: fi(A, 'enhanced5'), p: tp(A, 'enhanced5', 'Enhanced Open (OWE)'), p2: tp(A, 'password5', 'encrypts open networks'), slot: P ? fi(A, 'second2') : k, hi: pk(A, 'again5', 1.4), dashHi: fi(A, 'again5') },
  ]
  const sub3 = fi(A, 'third3', 0.3) * fo(A, 'wait5'), sub4 = fi(A, 'organizations5', 0.3) * fo(A, 'enhanced5', 0.3), sub5 = fi(A, 'password5', 0.3)
  const open = [0, 0, sub3, sub4, sub5]
  const subs = [null, null,
    { text: 'protected management frames', o: sub3, p: tp(A, 'third3', 'protected management frames', 0.3) },
    { text: 'government, finance', o: sub4, p: tp(A, 'organizations5', 'government, finance') },
    { text: 'encrypts open networks', o: sub5, p: tp(A, 'password5', 'encrypts open networks') }]
  // the row pills live inside their own row (docked at its right end) and leave when the café comes in
  const tag4 = fi(A, 'wait5') * fo(A, 'picture6', 0.3), tag5 = fi(A, 'again5') * fo(A, 'picture6', 0.3), tagCert = fi(A, 'certification6', 0.3)
  const tall = A.p('wait5', 0.4)
  const rowY = i => w3RowY(P, i, open, tall)
  // the phone top lane: the list's title owns it from «fixes» until b2; the dock chip returns at «Picture»
  const dockO = P ? (A.b < 6 ? 0 : fi(A, 'picture6')) : 1
  const laneTitleO = P ? fi(A, 'fixes0') * fo(A, 'second2') : 0
  const capO = P ? fi(A, 'sae0') * fo(A, 'second2') : 0
  return (
    <g>
      {/* the ladder (b0–b1) */}
      {ladO > 0.001 && (
        <g opacity={ladO}>
          <HandshakeLadder P={P} t={t} reduced={R} xs={xs} top={top} pitch={pitch} headY={headY} lifeTo={life + slide * L0.pitch * 0.4} rowP={[1, 1, 1, 1]} slots={[1, 1, 1, 1]} rowHi={[rowHi, rowHi, rowHi, rowHi]} rowHiC={tint(PRI, 40)}>
            {tagO > 0.001 && <TagPill x={(xs[0] + xs[1]) / 2} y={top + pitch + 8} text={tagText} anchor="middle" warn={1} o={tagO} p={tagP} />}
            <SaeCross P={P} xs={xs} y={top0} p={sae} />
            {brO > 0.001 && (
              <g opacity={brO}>
                <path d={`M ${xs[0]} ${g.bracketY - 6} L ${xs[0]} ${g.bracketY} L ${xs[1]} ${g.bracketY} L ${xs[1]} ${g.bracketY - 6}`} fill="none" stroke={PRI} strokeWidth="2.5" />
                <Line x={g.bracketLbl[0]} y={g.bracketLbl[1]} text="4-way handshake" anchor="middle" w={800} />
              </g>
            )}
            {(P ? [[24, g.keyY, 'start'], [516, g.keyY, 'end']] : [[110, g.keyY, 'middle'], [490, g.keyY, 'middle']]).map(([kx, ky, an], i) => <KeyChip key={i} x={kx} y={P ? ky : ky + 22} text="session key" anchor={P ? an : 'middle'} o={keyO} hi={pk(A, 'keys0k2', 1.6)} />)}
          </HandshakeLadder>
        </g>
      )}
      {/* b1 */}
      {attO > 0.001 && (
        <g opacity={attO}>
          <Client P={P} kind="laptop" x={g.att[0]} y={g.att[1]} ghost={1} t={t} reduced={R} />
          {chipQ > 0.001 && chipQ < 0.999 && <TagPill x={gAt[0]} y={gAt[1]} text="guess" anchor="middle" warn={1} dashed />}
          <XBadge x={guessTo[0] + 18} y={guessTo[1]} s={0.6} o={gX} tone="neutral" />
          {P
            ? (ctrWarn ? <WhoTag x={g.attLbl[0]} y={g.attLbl[1]} anchor="start" /> : <Line x={270} y={A.on('passphrase1') ? 626 : 600} text={ctr} anchor="middle" w={800} />)
            : <Line x={g.attLbl[0]} y={g.attLbl[1]} text={ctr} w={800} fill={ctrWarn ? WARN : PRI} />}
        </g>
      )}
      <RecordingFile P={P} x={g.file[0]} y={g.file[1]} w={g.fileW} o={fileO}
        closed={{ text: 'recorded join', sub: P ? 'no proof to test' : 'proof: nothing to test against', subO: fi(A, 'proof1'), subP: tp(A, 'proof1', 'proof: nothing to test against'), subX: fi(A, 'proof1', 0.3, 0.6), houseO: fi(A, 'home1'), houseX: fi(A, 'home1', 0.3, 0.3) }} />
      {/* b2 */}
      {f2O > 0.001 && (
        <g opacity={f2O}>
          <RecordingFile P={P} x={g.f2[0]} y={g.f2[1]} w={g.f2W} lines={P ? [{ text: '1: random 1' }, { text: '2: random 2 + proof' }] : [{ text: 'msg 1: number 1' }, { text: 'msg 2: number 2 + proof' }]} frames={{ o: 1, dec: [0, 0] }} t={t} reduced={R} />
          <KeyChip x={lerp2(g.pass2[0], g.pass2[1], p2K)[0]} y={lerp2(g.pass2[0], g.pass2[1], p2K)[1]} text="passphrase" />
          {fi(A, 'private2') > 0.001 && (
            <g opacity={fi(A, 'private2')}>
              <XBadge x={g.cant[0] - (P ? 74 : 78)} y={g.cant[1] - 7} s={0.55} tone="neutral" />
              <Line x={g.cant[0] + 10} y={g.cant[1]} text="can't decrypt" anchor="middle" w={800} />
            </g>
          )}
          <TagPill x={g.vet2[0]} y={g.vet2[1] - (P ? 6 : 0)} text="Vet who left" anchor="middle" o={fi(A, 'vet2')} p={tp(A, 'vet2', 'Vet who left')} />
        </g>
      )}
      {/* b3–b4 */}
      {A.b >= 3 && b3O > 0.001 && (
        <g opacity={b3O}>
          <MgmtChips P={P} y={g.chips} o={chipsO} lock={fi(A, 'important4')} hi={[pk(A, 'housekeeping3', 1.0, 1.4), pk(A, 'housekeeping3', 1.0, 2.15), pk(A, 'housekeeping3', 1.2, 2.95) + pk(A, 'fake3', 1.2)]} />
          <TagPill x={g.unprot[0]} y={g.unprot[1]} text="WPA3: protected ✓" anchor="middle" o={fi(A, 'protected4')} glow={pk(A, 'protected4', 1.2)} />
          <TagPill x={g.unprot[0]} y={g.unprot[1]} text="WPA2: usually unprotected" anchor="middle" warn={1} o={fi(A, 'unprotected3') * fo(A, 'protected4', 0.2)} p={tp(A, 'unprotected3', 'WPA2: usually unprotected')} />
          <g opacity={fi(A, 'third3', 0.4)}>
              <ApCell P={P} x={g.ap3[0]} y={g.ap3[1]} t={t} reduced={R} arcs={1} />
              <Client P={P} kind="laptop" x={g.lap3[0]} y={g.lap3[1]} t={t} reduced={R} to={g.ap3} linkP={reLink} dropped={offK} flow={A.b === 3 && !A.on('off3') ? 1 : reLink >= 0.999 ? 1 : 0} linkX={{ o: offK, tone: 'fault', at: P ? 0.5 : 0.6 }} toPad={P ? 26 : 30} />
              <Attacker P={P} x={g.att3[0]} y={g.att3[1]} o={fi(A, 'fake3', 0.3)} t={t} reduced={R} labelAt={P ? [g.att3[0], g.att3[1] - 28, 'middle'] : undefined} />
              <FakeChip P={P} from={g.att3} to={g.lap3} k={fakeK} o={fo(A, 'off3', 0.3)} />
              <FakeChip P={P} from={g.att3} to={g.lap3} k={fake2K} stop={A.p('ignored4', 0.3, 0.6)} />
              {A.b >= 4 && <Check x={g.lap3[0] + (P ? 30 : 34)} y={g.lap3[1] - (P ? 22 : 26)} s={0.6} o={A.p('ignored4', 0.3, 0.6)} />}
          </g>
        </g>
      )}
      {/* b5 · the first of the two: 192-bit mode for high-security organisations */}
      {orgO > 0.001 && <HighSecurity P={P} A={A} x={P ? 270 : 294} y={P ? 440 : 226} o={orgO} />}
      {/* b5–b6 · an open network; b6 makes it a café */}
      {cafeO > 0.001 && <Cafe P={P} A={A} g={g} t={t} R={R} o={cafeO} ownK={ownK} />}
      {/* the list */}
      <Wpa3List P={P} rows={rows} o={P ? 1 : (A.b > 0 ? 1 : A.p('#0', 0.5, 0.35))} titleO={P ? fi(A, 'second2') : 1} titleP={P ? 1 : tp(A, 'fixes0', 'What WPA3 changes')} subs={subs} open={open} tall={tall} />
      {/* the row pills: desktop inside the card (row 4 on its second line, row 5 on its own third line), phone on the row's line
          ("separate certification" is too wide for it there, so it sits under the row on both) */}
      <TagPill x={P ? 516 : 908} y={P ? rowY(3) - 7 : rowY(3) + 26} text="can wait" anchor="end" w={102} o={tag4} dashed />
      <TagPill x={P ? 516 : 908} y={P ? rowY(4) - 7 : rowY(4) + 50} text="needed again today" anchor="end" o={tag5} glow={pk(A, 'again5', 1.4)} />
      <TagPill x={P ? 516 : 908} y={rowY(4) + 50} text="separate certification" anchor="end" o={tagCert} glow={pk(A, 'certification6', 1.2)} />
      {/* phone: the top lane + the SAE caption */}
      {P && <TagPill x={270} y={46} text="What WPA3 changes" anchor="middle" o={laneTitleO} p={tp(A, 'fixes0', 'What WPA3 changes')} />}
      {P && capO > 0.001 && (
        <g opacity={capO}>
          <Line x={270} y={86} text="1 · SAE: simultaneous" anchor="middle" w={800} p={tp(A, 'sae0', '1 · SAE:') * 0.4 + A.p('equals0', 0.6, 0, lin) * 0.6} />
          <Line x={270} y={110} text="authentication of equals" anchor="middle" w={700} p={A.p('equals0', 0.8, 0.4, lin)} />
        </g>
      )}
      <Dock2 P={P} o={dockO} />
    </g>
  )
}
// beacon · probe · disconnect (deauth) chips (wpa3 b3–b4); lock 0..1 = the disconnect chip's padlock
// hi: [glow per chip] (each pulses as the narration names it: beacons, probes, disconnect)
function MgmtChips({ P, y, o = [], lock = 0, hi = [] }) {
  const texts = P ? ['beacon', 'probe', 'disconnect'] : ['beacon', 'probe', 'disconnect (deauth)']
  const ws = texts.map(tx => Math.round(boldW(tx, 19)) + 24)
  const gap = 12
  const total = ws.reduce((a, b) => a + b, 0) + gap * 2
  let x = (P ? 270 : 300) - total / 2
  return (
    <g data-obj="management frames">
      {texts.map((tx, i) => {
        const cx = x + ws[i] / 2
        x += ws[i] + gap
        const oo = dflt(o[i], 0)
        if (oo <= 0.001) return null
        return (
          <g key={i} opacity={oo}>
            <TagPill x={cx} y={y} text={tx} anchor="middle" glow={dflt(hi[i], 0)} />
            {i === 2 && lock > 0.001 && <g opacity={lock} transform={`translate(${cx + ws[i] / 2 - 2} ${y - 18}) scale(0.62)`}><Glyph kind="lock" c={PRI} /></g>}
            {i === 2 && P && <Line x={cx} y={y + 38} text="(deauth)" anchor="middle" w={700} fill={SEC} />}
          </g>
        )
      })}
    </g>
  )
}
// a fake "disconnect" chip from the attacker to the laptop (k 0..1); stop = a neutral ✕ where it is ignored
function FakeChip({ P, from, to, k = 0, stop = 0, o = 1 }) {
  if (!(k > 0.001) || o <= 0.001) return null
  const a = [from[0] + (P ? 30 : 36), from[1]], b = P ? [to[0] - 92, to[1] - 34] : [to[0] - 96, to[1]]
  const c = [(a[0] + b[0]) / 2, a[1] - (P ? 60 : 40)]
  const q = clamp(k)
  const pt = qPt(a, c, b, q)
  const fade = o * (stop > 0.001 ? 1 - clamp((stop - 0.5) * 2) : 1)
  return (
    <g>
      <g opacity={fade}><TagPill x={pt[0]} y={pt[1]} text="disconnect" anchor="middle" warn={1} dashed /></g>
      {stop > 0.001 && <XBadge x={b[0] + (P ? 76 : 82)} y={b[1] - (P ? 0 : 22)} s={0.6} o={stop * o} tone="neutral" />}
    </g>
  )
}
// wpa3 b5: a columned building with a big lock (the 192-bit mode's audience)
function HighSecurity({ P, A, x, y, o }) {
  const lk = A.p('bit192', 0.4, 0.4, backOut)
  return (
    <g opacity={o} data-obj="high security">
      <g transform={`translate(${x} ${y})`} fill={SURF} stroke={SEC} strokeWidth="3" strokeLinejoin="round">
        <path d="M -92 -34 L 0 -82 L 92 -34 Z" />
        {[-76, -42, 26, 60].map(cx => <rect key={cx} x={cx} y="-26" width="16" height="72" rx="2" />)}
        <rect x="-92" y="50" width="184" height="16" rx="3" />
      </g>
      {lk > 0.001 && <g transform={`translate(${x} ${y + 6}) scale(${1.7 * lk})`}><Glyph kind="lock" c={PRI} /></g>}
      <TagPill x={x} y={y + 98} text="192-bit mode" anchor="middle" o={fi(A, 'bit192', 0.3, 0.3)} glow={pk(A, 'bit192', 1.2, 0.3)} />
      <Line x={x} y={y + 146} text="high-security organizations" anchor="middle" w={700} o={fi(A, 'organizations5')} p={tp(A, 'organizations5', 'high-security organizations')} />
    </g>
  )
}
// wpa3 b5–b6: an open network, then the café's
function Cafe({ P, A, g, t, R, o, ownK }) {
  const readO = fi(A, 'table6') * fo(A, 'own6')
  const xO = fi(A, 'others6')
  const [p1, p2] = g.ph6
  const linkMid = lerp2(p1, g.ap6, 0.45), chipAt = lerp2(p1, g.ap6, 0.7)
  return (
    <g opacity={o} data-obj="cafe">
      <ApCell P={P} x={g.ap6[0]} y={g.ap6[1]} t={t} reduced={R} arcs={1} />
      <TagPill x={g.tag6[0]} y={g.tag6[1]} text="open network · no password" anchor="middle" o={fi(A, 'password5') * fo(A, 'picture6', 0.2)} />
      <TagPill x={g.tag6[0]} y={g.tag6[1]} text="café · open, no password" anchor="middle" o={fi(A, 'picture6', 0.3)} />
      <Client P={P} kind="phone" x={p1[0]} y={p1[1]} t={t} reduced={R} to={g.ap6} flow={1} />
      <Client P={P} kind="phone" x={p2[0]} y={p2[1]} t={t} reduced={R} to={g.ap6} />
      {/* without OWE: the next table reads the frames */}
      {readO > 0.001 && (
        <g opacity={readO}>
          <line x1={linkMid[0]} y1={linkMid[1]} x2={p2[0] - 16} y2={p2[1] - 24} stroke={WARN} strokeWidth="2.4" strokeDasharray="6 5" />
          <TagPill x={g.read6[0]} y={g.read6[1]} text="without OWE: readable" anchor="middle" warn={1} />
        </g>
      )}
      {ownK > 0.001 && (
        <g opacity={ownK}>
          <KeyChip x={g.keys6[0][0]} y={g.keys6[0][1]} text="key A" />
          <KeyChip x={g.keys6[1][0]} y={g.keys6[1][1]} text="key B" />
          {!P && <Chip x={chipAt[0]} y={chipAt[1]} parts={[{ t: scrText('frame', t, R), w: 74, mono: true }]} s={0.75} />}
        </g>
      )}
      <XBadge x={g.x6[0]} y={g.x6[1]} s={0.6} o={xO} tone="neutral" />
    </g>
  )
}

// ====================================================================================================================
// 9 · migrate — Tablets, old laptops and a card reader (wpa-migrate)
// ====================================================================================================================
// One generic access point (no name; job two is page 8's example, not a lab AP) with "Brightwater-Staff" above it.
// b0–b2: AP (480, 220) / phone (270, 190), the device row on y 380. b3 re-places the drawing at full size (motion S7): AP
// (240, 200), tablets (100 / 190, 360), old laptops (280 / 370, 360), the reader (480, 390) on its own AP (480, 250), Dana's
// plan on the right (x 560–920). Phone b3: AP (200, 132), tablets (80 / 190, 252), old laptops (300, 252 / 300), the reader
// (420, 252) on its own AP (420, 132), the plan in y 344–560.
const MIG = {
  d: {
    ap: [[480, 220], [240, 200]], ap2: [480, 250],
    dev: { t1: [[240, 380], [100, 360]], t2: [[360, 380], [190, 360]], l1: [[600, 380], [280, 360]], l2: [[700, 380], [370, 360]] }, reader: [[800, 380], [480, 390]],
    oldTag: [[650, 434], [700, 434]], lbl3: [300, 300], lbl2: [700, 300], lblT2: [420, 300], tagA: [480, 96], tagB: [480, 122], tagWarnA: [580, 96], tagWarnB: [580, 122],
    att: [860, 220], path: 470, ghz: 470, share: [240, 104], ap2Name: [464, 302, 'end'], hull: [420, 352, 540, 440], hullLbl: [480, 464], risk: [145, 420], safe: [325, 420], att3: [72, 226], att3L: [72, 196, 'middle'], att3F: [88, 258],
    plan: { box: [560, 100, 920, 362], title: [580, 130], rows: [170, 250, 330] },
  },
  p: {
    ap: [[270, 190], [200, 132]], ap2: [380, 132],
    dev: { t1: [[70, 380], [80, 252]], t2: [[160, 380], [190, 252]], l1: [[270, 380], [300, 252]], l2: [[360, 380], [300, 310]] }, reader: [[455, 380], [380, 252]],
    oldTag: [[315, 444], [362, 444]], lbl3: [100, 296], lbl2: [372, 296], lblT2: [215, 296], tagA: [270, 96], tagB: [270, 122],
    att: [456, 262], path: 590, ghz: 590, share: [200, 96], ap2Name: [394, 184, 'start'], hull: [340, 100, 510, 300], hullLbl: [425, 322], risk: [128, 306], safe: [276, 350], att3: [66, 166], att3L: [66, 138, 'middle'], att3F: [88, 208],
    plan: { box: null, title: [24, 360], rows: [392, 468, 530] },
  },
}
function WpaMigrate({ A, P }) {
  const t = A.t, R = A.reduced
  const g = P ? MIG.p : MIG.d
  const re = A.p('plan3', 0.7, 0, easeInOut)
  const at = pair => lerp2(pair[0], pair[1], re)
  const ap = at(g.ap)
  const drawO = fo(A, 'wps4')
  const ssidO = P ? fo(A, 'plan3') : 1
  // b0 · devices connect
  const oldO = fi(A, 'older0')
  const readerO0 = fi(A, 'reader0') * fo(A, 'plan3', 0.3)
  const tabO = fi(A, 'wpa3new')
  const tabLink = A.p('wpa3new', 0.5)
  const oldLink = A.p('wpa20', 0.5)
  const oldGone = fo(A, 'replaced3', 0.6)
  const tagW = A.p('reader0', 0.5, 0, easeInOut)
  const oldTagO = fi(A, 'older0') * fo(A, 'plan3')
  // b1 · the downgrade trick
  const attO = fi(A, 'trick1') * fo(A, 'plan3')
  const trickK = A.p('trick1', 0.8, 0.2, easeInOut)
  const weak = fi(A, 'weaker1')
  const pathO = fi(A, 'step1') * fo(A, 'six2')
  const ghzO = fi(A, 'six2') * fo(A, 'plan3')
  // the tags over the AP (text lines; phone A6 retypes in place)
  const tagsO = fo(A, 'plan3')
  // b3 · Dana's plan
  const planO = fi(A, 'plan3', 0.5, 0.3)
  const readerO = fi(A, 'reader3')
  const ap2K = A.p('moves3', 0.5), ap2LblO = A.p('moves3', 0.3, 0.75)
  const readerTo = lerp2(ap, g.ap2, A.p('moves3', 0.6, 0.2, easeInOut))
  const hullO = fi(A, 'restricted3')
  // the threat: transition mode leaves the WPA3 tablets (never the old laptops, which are on WPA2 anyway) open to a downgrade
  const devO = fi(A, 'devices3') * fo(A, 'replaced3'), downO = fi(A, 'downgrade3') * fo(A, 'replaced3')
  const downK = [0, 1].map(i => A.p('downgrade3', 0.75, 0.15 + i * 0.8, easeInOut))
  const s1 = [tp(A, 'moves3', 'reader: own WPA2 network'), tp(A, 'passphrase3', 'long passphrase'), tp(A, 'restricted3', 'restricted VLAN')]
  const steps = [
    { n: 1, text: 'reader: own WPA2 network', lines: ['reader: own WPA2 network', 'long passphrase', 'restricted VLAN'], ps: s1, o: fi(A, 'moves3') },
    { n: 2, text: 'Staff: transition mode', lines: ['Staff: transition mode', 'only while the old laptops last'], ps: [tp(A, 'transition3', 'Staff: transition mode'), A.p('only3k1', 1.1, 0, lin)], o: fi(A, 'transition3') },
    { n: 3, text: 'then: WPA3 only', lines: ['then: WPA3 only'], ps: [tp(A, 'replaced3', 'then: WPA3 only')], o: fi(A, 'replaced3'), hi: hold(A, 'only3') },
  ]
  // b4 · WPS
  const wpsO = fi(A, 'wps4', 0.5, 0.3)
  const done = A.on('done4') || A.b > 4
  const dev = (id, kind, o, linkO, extra = {}) => {
    const [x, y] = at(g.dev[id])
    return <Client key={id} P={P} kind={kind} x={x} y={y} t={t} reduced={R} o={o} to={ap} linkP={linkO} linkO={linkO > 0.001 ? 1 : 0} {...extra} />
  }
  const lblO = drawO * fo(A, 'plan3')
  return (
    <g>
      <g opacity={drawO}>
        {/* the restricted VLAN hull + the reader's own AP */}
        {hullO > 0.001 && (P
          ? <Hull rect={g.hull} o={hullO} p={A.p('restricted3', 0.6)} />
          : <Hull rect={g.hull} o={hullO} p={A.p('restricted3', 0.6)} />)}
        <Line x={g.hullLbl[0]} y={g.hullLbl[1]} text="restricted VLAN" anchor="middle" w={800} o={hullO} p={tp(A, 'restricted3', 'restricted VLAN')} />
        <ApCell P={P} x={ap[0]} y={ap[1]} t={t} reduced={R} arcs={1} ssid={{ text: 'Brightwater-Staff', o: ssidO, at: [ap[0], ap[1] - (P ? 38 : 40), 'middle'] }} />
        {ap2K > 0.001 && <ApCell P={P} x={g.ap2[0]} y={g.ap2[1]} t={t} reduced={R} arcs={1} o={ap2K} />}
        {/* beside the reader's link, and only once that link has swung over from the Staff AP */}
        {ap2LblO > 0.001 && (
          <g opacity={ap2LblO}>
            <Line x={g.ap2Name[0]} y={g.ap2Name[1]} text="own WPA2" anchor={g.ap2Name[2]} w={800} />
            <Line x={g.ap2Name[0]} y={g.ap2Name[1] + 22} text="network" anchor={g.ap2Name[2]} w={800} />
          </g>
        )}
        {/* devices */}
        {dev('t1', 'tablet', tabO, tabLink, { hi: pk(A, 'devices3', 1.6) })}
        {dev('t2', 'tablet', tabO, tabLink, { hi: pk(A, 'devices3', 1.6) })}
        {dev('l1', 'laptop', oldO * oldGone, oldLink, { hi: pk(A, 'last3', 1.6) + (A.b === 0 ? pk(A, 'wpa20', 0.8) : 0) })}
        {dev('l2', 'laptop', oldO * oldGone, oldLink, { hi: pk(A, 'last3', 1.6) })}
        <Client P={P} kind="reader" x={g.reader[0][0]} y={g.reader[0][1]} t={t} reduced={R} o={readerO0} to={ap} linkP={oldLink} linkO={oldLink > 0.001 ? 1 : 0} />
        <Client P={P} kind="reader" x={g.reader[1][0]} y={g.reader[1][1]} t={t} reduced={R} o={readerO} to={readerTo} linkO={1} />
        {/* link labels */}
        <Line x={g.lbl3[0]} y={g.lbl3[1]} text="WPA3" anchor="middle" w={800} o={lblO * tabLink} />
        <Line x={g.lbl2[0]} y={g.lbl2[1]} text="WPA2" anchor="middle" w={800} o={lblO * oldLink} />
        <Line x={g.lblT2[0]} y={g.lblT2[1]} text="WPA2" anchor="middle" w={800} fill={WARN} o={lblO * weak} />
        {/* "WPA2 only" over the old devices */}
        {oldTagO > 0.001 && (() => {
          const w1 = Math.round(boldW('WPA2 only', 19)) + 24
          const w2 = P ? 230 : 300
          return <TagPill x={mix(g.oldTag[0][0], g.oldTag[1][0], tagW)} y={g.oldTag[0][1]} text="WPA2 only" anchor="middle" w={Math.round(mix(w1, w2, tagW))} o={oldTagO} />
        })()}
        {/* tags over the AP (b0–b1) */}
        {tagsO > 0.001 && (P
          ? <g opacity={tagsO}>
            <Line x={g.tagA[0]} y={g.tagA[1]} text="transition mode" anchor="middle" w={800} o={fi(A, 'transition0')} p={tp(A, 'transition0', 'transition mode')} />
            <Line x={g.tagB[0]} y={g.tagB[1]} text={A.on('optional1') || A.b > 1 ? 'PMF: optional' : A.on('strict1') ? 'less strict' : 'while you migrate'} anchor="middle" w={800}
              fill={A.on('strict1') || A.b > 1 ? WARN : PRI} o={fi(A, 'migrate0')} p={A.b === 1 && A.on('optional1') ? tp(A, 'optional1', 'PMF: optional') : A.b === 1 && A.on('strict1') ? tp(A, 'strict1', 'less strict') : tp(A, 'migrate0', 'while you migrate')} />
          </g>
          : <g opacity={tagsO}>
            <Line x={g.tagA[0]} y={g.tagA[1]} text="transition mode" anchor="middle" w={800} o={fi(A, 'transition0')} p={tp(A, 'transition0', 'transition mode')} />
            <Line x={g.tagB[0]} y={g.tagB[1]} text="while you migrate" anchor="middle" w={800} o={fi(A, 'migrate0')} p={tp(A, 'migrate0', 'while you migrate')} />
            <Line x={g.tagWarnA[0]} y={g.tagWarnA[1]} text="less strict" w={800} fill={WARN} o={fi(A, 'strict1')} p={tp(A, 'strict1', 'less strict')} />
            <Line x={g.tagWarnB[0]} y={g.tagWarnB[1]} text="PMF: optional" w={800} fill={WARN} o={fi(A, 'optional1')} p={tp(A, 'optional1', 'PMF: optional')} />
          </g>)}
        {/* the downgrade trick */}
        {attO > 0.001 && (
          <g opacity={attO}>
            <Attacker P={P} x={g.att[0]} y={g.att[1]} t={t} reduced={R} />
            {trickK > 0.001 && trickK < 0.999 && (() => {
              const to = at(g.dev.t2)
              const pt = lerp2([g.att[0] - 30, g.att[1] + 10], [to[0] + 30, to[1] - 30], trickK)
              return <TagPill x={pt[0]} y={pt[1]} text="use WPA2" anchor="middle" warn={1} dashed />
            })()}
          </g>
        )}
        {/* the step path, then 6 GHz */}
        {pathO > 0.001 && <StepPath P={P} y={g.path} o={pathO} p={[fi(A, 'step1'), fi(A, 'step1', 0.3, 0.3), fi(A, 'step1', 0.3, 0.6)]} hi={[0, hold(A, 'step1') * (1 - hold(A, 'destination1')), hold(A, 'destination1')]} />}
        {ghzO > 0.001 && <GhzRow P={P} y={g.ghz} o={ghzO} a={fi(A, 'wpa32')} b={fi(A, 'wpa22')} hi={pk(A, 'all2', 1.4)} />}
        {/* b3: callback, downgrade tag, the plan */}
        <TagPill x={g.share[0]} y={g.share[1]} text="share one network?" anchor="middle" o={fi(A, 'share3') * fo(A, 'replaced3')} p={tp(A, 'share3', 'share one network?')} />
        {devO > 0.001 && (
          <g opacity={devO}>
            {downO > 0.001 && ['t1', 't2'].map((id, i) => {
              const to = g.dev[id][1], on = clamp(downK[i] * 4 - 3)
              const a = lerp2(ap, to, 0.2), b = lerp2(ap, to, P ? 0.74 : 0.8)
              return on > 0.001 && <line key={id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" opacity={on} />
            })}
            <TagPill x={g.risk[0]} y={g.risk[1]} text={downO > 0.001 ? 'WPA3 → WPA2' : 'WPA3'} anchor="middle" warn={downO > 0.001 ? 1 : 0} glow={pk(A, 'devices3', 1.2) + pk(A, 'downgrade3', 1.4)} />
            {downO > 0.001 && (
              <g opacity={downO}>
                <Line x={g.safe[0]} y={g.safe[1]} text="already WPA2" anchor="middle" w={700} fill={SEC} o={A.p('downgrade3', 0.3, 1.2)} />
                <Attacker P={P} x={g.att3[0]} y={g.att3[1]} t={t} reduced={R} labelAt={g.att3L} />
                {['t1', 't2'].map((id, i) => {
                  if (!(downK[i] > 0.001 && downK[i] < 0.999)) return null
                  const to = g.dev[id][1]
                  const pt = lerp2(g.att3F, [to[0], to[1] - (P ? 26 : 34)], downK[i])
                  return <TagPill key={id} x={pt[0]} y={pt[1]} text="use WPA2" anchor="middle" warn={1} dashed />
                })}
              </g>
            )}
          </g>
        )}
        <TagPill x={g.risk[0]} y={g.risk[1]} text="WPA3 only ✓" anchor="middle" o={fi(A, 'only3')} glow={pk(A, 'only3', 0.6)} />
        {planO > 0.001 && <PlanList P={P} g={g} o={planO} steps={steps} />}
      </g>
      <WpsCard P={P} t={t} reduced={R} o={wpsO} press={A.p('button4', 0.3, 0, lin)} digitsO={fi(A, 'eightdigit4')} split={A.p('halves4', 0.5, 0, easeInOut)} splitTag={fi(A, 'halves4', 0.4, 0.4)}
        fill={[A.p('separately4', 1.0, 0, lin), A.p('separately4', 1.0, 0.6, lin)]} counts={[fi(A, 'eleven4', 0.25), fi(A, 'thousand4', 0.25)]} total={fi(A, 'tries4', 0.3)} million={fi(A, 'million4', 0.3)} clock={fi(A, 'hours4')} pass={{ o: fi(A, 'passphrase4'), k: A.p('passphrase4', 0.5, 0, backOut) }}
        off={A.p('off4', 0.4)} router={fi(A, 'router4')} routerP={tp(A, 'router4', 'every AP and home router')} />
      <Dock2 P={P} text={done ? (P ? '✓ 2 · transition' : '✓ 2 · reader apart + transition') : '2 · New tablets'} mark={done ? 'done' : 'open'} hi={pk(A, 'job0', 1.2) + pk(A, 'done4', 1.2)} p={done && A.b === 4 ? A.p('done4', 0.6, 0, lin) : 1} />
      {A.b === 4 && burst(A, 'done4', P ? 330 : 56, 47, 24, 'var(--purple-text)')}
    </g>
  )
}
// "WPA2" → "transition" → "WPA3 only" in the band
function StepPath({ P, y, o = 1, p = [], hi = [] }) {
  const items = ['WPA2', 'transition', 'WPA3 only']
  const xs = P ? [80, 262, 444] : [220, 480, 740]
  return (
    <g opacity={o} data-obj="step path">
      {items.map((tx, i) => {
        const v = dflt(p[i], 0)
        if (v <= 0.001) return null
        const W = Math.round(boldW(tx, 19)) + 24
        const nextW = i < 2 ? Math.round(boldW(items[i + 1], 19)) + 24 : 0
        return (
          <g key={i} opacity={v}>
            <TagPill x={xs[i]} y={y} text={tx} anchor="middle" glow={dflt(hi[i], 0)} />
            {i < 2 && dflt(p[i + 1], 0) > 0.001 && <Arw a={[xs[i] + W / 2 + 6, y]} b={[xs[i + 1] - nextW / 2 - 6, y]} p={clamp(dflt(p[i + 1], 0) * 1.5)} />}
          </g>
        )
      })}
    </g>
  )
}
// 6 GHz: WPA3 or OWE ✓, WPA2 ✕ (neutral)
function GhzRow({ P, y, o = 1, a = 0, b = 0, hi = 0 }) {
  return (
    <g opacity={o} data-obj="6 GHz">
      <TagPill x={P ? 40 : 250} y={y} text="6 GHz" anchor="start" glow={hi} />
      <Line x={P ? 150 : 370} y={y + 7} text="WPA3 or OWE ✓" w={800} o={a} />
      {b > 0.001 && (P
        ? <g opacity={b}><Line x={150} y={y + 35} text="WPA2" w={800} /><XBadge x={222} y={y + 28} s={0.55} tone="neutral" /></g>
        : <g opacity={b}><Line x={580} y={y + 7} text="WPA2" w={800} /><XBadge x={652} y={y} s={0.55} tone="neutral" /></g>)}
    </g>
  )
}
// Dana's plan: three numbered steps, each with its lines (typed per line)
function PlanList({ P, g, o = 1, steps = [] }) {
  const pl = g.plan
  return (
    <g opacity={o} data-obj="plan">
      {pl.box && <rect x={pl.box[0]} y={pl.box[1]} width={pl.box[2] - pl.box[0]} height={pl.box[3] - pl.box[1]} rx="14" fill={SURF} stroke={SEC} strokeWidth="2" />}
      <Txt x={pl.title[0]} y={pl.title[1]} s={20} w={800} anchor="start">Dana’s plan</Txt>
      {steps.map((st, i) => {
        const y = pl.rows[i]
        const so = dflt(st.o, 0)
        const bx = P ? 38 : pl.box[0] + 34, tx = P ? 64 : pl.box[0] + 62
        return (
          <g key={i}>
            {glowR(tx - 6, y - 22, P ? 440 : 290, 28, dflt(st.hi, 0), 8)}
            <circle cx={bx} cy={y - 7} r="13" fill={SURF} stroke={so > 0.5 ? PRI : SEC} strokeWidth="2" />
            <Txt x={bx} y={y} s={19} w={900} fill={so > 0.5 ? PRI : SEC}>{st.n}</Txt>
            {so > 0.001 && st.lines.map((l, k) => (dflt(st.ps[k], 0) > 0.001 && <Txt key={k} x={tx} y={y + k * 24} s={k ? 19 : 20} w={k ? 600 : 800} anchor="start" fill={k ? SEC : PRI} o={so}>{typ(l, st.ps[k])}</Txt>))}
          </g>
        )
      })}
    </g>
  )
}

registerAnims({
  'wifi-open': WifiOpen,
  'air-range': AirRange,
  'wpa2-handshake': Wpa2Handshake,
  'offline-guess': OfflineGuess,
  'wpa3-changes': Wpa3Changes,
  'wpa-migrate': WpaMigrate,
})
