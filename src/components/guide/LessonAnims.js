'use client'
import { createContext, useContext, useEffect, useState } from 'react'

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

// Silent "pin" beats (a chapter page or lab card shown at the end of a scene) stay short; exam tips are narrated instead.
export function pinSeconds(beat) {
  if (beat.hold) return beat.hold
  const words = String(beat.pin?.text || '').split(/\s+/).length
  return Math.max(3.5, Math.min(4.5, words / 3.5 + 1.2))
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
  // has(key): the scene defines this cue (for optional cues a shared component can use when a scene provides them)
  return { b, t, since, p, on: (key, d = 0) => since(key) >= d, has: key => !!cues[key], reduced }
}

// Subtitles show one short phrase at a time (never the whole paragraph). Sentences longer than `max` words are cut into
// even pieces, preferring a comma, never ending on a weak word ("the", "of", "its"…) and never leaving a 1–3 word orphan.
const WEAK_END = /^(the|a|an|of|to|its|on|in|from|for|at|and|or|with|that|your|their|is|are|was|by|as|into|than|this|these|those|it's|can|can't|must|will|would|could|should|may|might|be|been|has|have|had|do|does|not|she|he|they|we|you|i|where|which|who|when|if|but)$/i
// a phrase never starts with the second half of a phrasal verb or compound ("pick / up", "parking / lot"); a
// preposition counts too when it ends a clause ("comes / in, and", "push it / in and it clicks", "side / by side"):
// the cut moves forward so the particle stays with its verb
const PARTICLE = /^(up|apart|out|lot|twist)$/i
const PREP = /^(in|into|from|by|of|on)$/i
const LABEL_BEFORE_NUM = /^(VLAN|VLANs|port|ports|chapter|Lab|lab|page|pages|step|group|part|priority|area|interface|subinterface|loopback|channel|option|class|layer)$/
const CLAUSE_GLUE = /^(and|or|but|at|to|so)$/i
const NUM_UNIT = /^(gigabits?|megabits?|meters?|kilometers?|milliseconds?|nanometers?|microns?|percent|seconds?|minutes?|watts?)[,.:;]?$/i
const NUM_WORD = /^(zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dot|slash|point|colon)(-(one|two|three|four|five|six|seven|eight|nine))?[,.:;]?$/i
// chapter 1.8 (CC5): spoken hex. A CAPITAL letter A–F counts as part of a spoken number when its run of such letters
// is two or more long ("F F, F E") or touches a number word ("zero D B eight", "six four zero A"), and "colon" joins
// number words the way "dot" does, so a hex group never breaks across two subtitle phrases (nor across a wrapped line).
// Case-sensitive: a lower-case "a" never counts, and a sentence-initial "A" (the article) counts only before another
// hex letter. On the lessons before 1.8 this moves no phrase boundary; it only keeps "eight C" (8P8C), "A C" (802.11ac)
// and "L A C P" together on a wrapped subtitle line.
const HEX_LETTER = /^[A-F][,.:;]?$/
const isNumW = (words, i) => {
  const w = words[i]
  if (w == null) return false
  if (NUM_WORD.test(w)) return true
  // chapter 2.1: an interface's letter ("G zero slash zero dot ten") belongs to the number run after it
  if (/^[GFS]$/.test(w) && NUM_WORD.test(words[i + 1] || '') && words.slice(i + 1, i + 4).some(x => /^slash$/i.test(x))) return true
  if (!HEX_LETTER.test(w)) return false
  // a sentence-initial "A" is the article ("A slash thirty leaves…"), unless another hex letter follows ("A B zero zero")
  if (w[0] === 'A' && (i === 0 || /[.?!]["”’)]*$/.test(words[i - 1])) && !HEX_LETTER.test(words[i + 1] || '')) return false
  let a = i; while (a > 0 && HEX_LETTER.test(words[a - 1])) a--
  let z = i; while (z + 1 < words.length && HEX_LETTER.test(words[z + 1])) z++
  return z > a || NUM_WORD.test(words[a - 1] || '') || NUM_WORD.test(words[z + 1] || '')
}
// chapter 2.1: the comma in "one hundred thirty thousand, eight hundred sixteen" groups digits, it isn't a pause
const groupComma = (words, i) => /^thousand,$/i.test(words[i] || '') && /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(-\w+)?[,.:;]?$/i.test(words[i + 1] || '')
const endsMark = (words, i) => /[,:;.]["”’)]*$/.test(words[i]) && !groupComma(words, i)
// true when the cut after words[i] would land between two words of one spoken number (no pause mark between them)
const numInside = (words, i) => i + 1 < words.length && isNumW(words, i) && (isNumW(words, i + 1) || NUM_UNIT.test(words[i + 1])) && !endsMark(words, i)

// subtitle display: words of one spoken number stay on one line (no-break spaces), so a wrapped line never reads as a
// different number ("one / twenty-eight"); a line may still break right after "dot", "slash", "point" or "colon", but
// only inside a long run (over 36 characters, e.g. a whole spoken IPv6 address): a short one ("two point one") stays whole
export function keepNumbersTogether(text) {
  const words = text.split(' ')
  const runChars = new Array(words.length).fill(0)
  for (let a = 0; a < words.length;) {
    let z = a
    while (numInside(words, z)) z++
    const chars = words.slice(a, z + 1).join(' ').length
    for (let k = a; k <= z; k++) runChars[k] = chars
    a = z + 1
  }
  return words.map((w, i) => (i + 1 < words.length && numInside(words, i) && (runChars[i] <= 36 || !(/^(dot|slash|point|colon|thousand|million)$/i.test(w) || /,$/.test(w))) ? w + '\u00a0' : w + (i + 1 < words.length ? ' ' : ''))).join('')
}

// maxChars (optional): a phrase longer than this many characters is split even when its word count would fit, so
// a long run of long words (a list of severity names) never overflows the two-line subtitle strip
// lineChars (optional, phones): a phrase that can't wrap into two lines of about this many characters (a spoken number
// is one unbreakable block, see keepNumbersTogether) is split once more, at the best point near its middle, so the
// two-line subtitle strip never clips its last words (chapter 2.1 round 2: 40 matched every measured 3-line phrase)
export function phraseChunks(say, max = 11, maxChars = 0, lineChars = 0) {
  const words = String(say || '').split(/\s+/).filter(Boolean)
  const out = []
  const runs = []
  let start = 0
  words.forEach((w, i) => { if (/[.?!;]["”’)]*$/.test(w) || i === words.length - 1) { runs.push([start, i]); start = i + 1 } })
  for (const [s0, s1] of runs) {
    const len = s1 - s0 + 1
    const chars = words.slice(s0, s1 + 1).join(' ').length
    const tooLong = maxChars > 0 && chars > maxChars && len >= 8
    if (len <= max + 2 && !tooLong) { out.push([s0, s1]); continue }
    const n = Math.max(Math.ceil(len / max), tooLong ? Math.ceil(chars / maxChars) : 1)
    const size = Math.ceil(len / n)
    let from = s0
    for (let k = 1; k < n; k++) {
      let cut = Math.min(s1 - 1, from + size - 1)
      const comma = [0, -1, 1, -2, 2, -3, 3].map(d => cut + d).find(c => c > from + 2 && c < s1 - 3 && /[,:—–]["”’)]*$/.test(words[c]) && !groupComma(words, c))
      if (comma != null) cut = comma
      const bare = w => w.replace(/[^\w’']/g, '')
      const marked = w => /[,:;—–.!?]["”’)]*$/.test(w)
      // "it" is weak only as a subject ("and it / can bend"), not as an object ("who can access it / are")
      const weakEnd = (w, i) => !marked(w) && (WEAK_END.test(bare(w)) || (/^it$/i.test(bare(w)) && i > 0 && /^(and|so|but|because|that|when|if|then)$/i.test(bare(words[i - 1]))))
      while (cut > from + 3 && weakEnd(words[cut], cut)) cut--
      if (cut + 1 < s1 && !marked(words[cut])) {
        const nx = words[cut + 1]
        const glued = PREP.test(bare(nx)) && (marked(nx) || CLAUSE_GLUE.test(bare(words[cut + 2] || '')))
        const after = bare(words[cut + 2] || '')
        if ((PARTICLE.test(bare(nx)) && !/^(to|at|in|of|on|from|into)$/i.test(after)) || glued) cut++
        else if (PREP.test(bare(nx)) && bare(words[cut + 2] || '').toLowerCase() === bare(words[cut]).toLowerCase()) cut += 2
      }
      // a spoken address or port ("ten dot twenty dot two…", "five four three two") is never split across two phrases:
      // move the cut to just before the number run, or to its end if the run starts too close to the phrase start
      if (numInside(words, cut)) {
        let a = cut; while (a > from && isNumW(words, a - 1) && !endsMark(words, a - 1) && !(/^(point|dot|slash|colon)$/i.test(words[a - 1]) && !isNumW(words, a - 2))) a--
        let z = cut + 1; while (z < s1 && isNumW(words, z + 1) && !endsMark(words, z)) z++
        if (a - 1 >= from + 1) cut = a - 1
        else { cut = z; if (cut < s1 && NUM_UNIT.test(words[cut + 1])) cut++ }
      }
      if (s1 - cut <= 3) break
      // chapter 2.1 round 2: a label never ends a phrase when its number follows ("VLAN / ten", "port / four forty-three",
      // "chapter / one point four"), and "exam room" stays one name
      if (cut > from + 3 && cut < s1 && !marked(words[cut]) && ((LABEL_BEFORE_NUM.test(bare(words[cut])) && isNumW(words, cut + 1)) || (/^exam$/i.test(bare(words[cut])) && /^room/i.test(words[cut + 1])))) cut--
      out.push([from, cut])
      from = cut + 1
    }
    out.push([from, s1])
  }
  if (lineChars > 0) {
    const lines = (s, e) => {
      let n = 1, cur = 0
      for (const blk of keepNumbersTogether(words.slice(s, e + 1).join(' ')).split(' ')) {
        if (!cur) cur = blk.length
        else if (cur + 1 + blk.length <= lineChars) cur += 1 + blk.length
        else { n++; cur = blk.length }
      }
      return n
    }
    const bare = w => w.replace(/[^\w’']/g, '')
    for (let k = 0; k < out.length; k++) {
      const [s, e] = out[k]
      if (e - s < 5 || lines(s, e) <= 2) continue
      let best = null
      for (let c = s + 1; c <= e - 2; c++) {
        const mark = /[,:;—–]["”’)]*$/.test(words[c]) && !groupComma(words, c)
        // each side keeps three words, or two after a comma or colon ("minus two, / eight thousand…")
        if (!mark && (c - s < 2 || e - c < 3)) continue
        if (numInside(words, c) || /^(dot|slash|point|colon)$/i.test(words[c]) || lines(s, c) > 2 || lines(c + 1, e) > 2) continue
        const weak = !mark && (WEAK_END.test(bare(words[c])) || /^(over|about|between|under|through|without|across)$/i.test(bare(words[c])) || LABEL_BEFORE_NUM.test(bare(words[c])))
        const score = Math.abs((c - s + 1) - (e - c)) - (mark ? 3 : 0) + (weak ? 12 : 0)
        if (!best || score < best.score) best = { c, score }
      }
      if (best) { out.splice(k, 1, [s, best.c], [best.c + 1, e]); k++ }
    }
  }
  return out.map(([s, e]) => ({ start: s, end: e, text: words.slice(s, e + 1).join(' ') }))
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

// Phones get a 19-unit floor (≈12.5 px on a 390 px screen) so no label drops below 12 px.
const MinFont = createContext(0)
// Unicode superscript glyphs (2⁶, 2ʰ) draw at about half size, unreadable on a phone; a string holding them is drawn
// with the exponent as ordinary digits in a raised, slightly smaller tspan instead (80% of the size on phones)
const SUP_BACK = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ʰ': 'h', 'ᵇ': 'b', 'ⁿ': 'n', '⁻': '−', '⁺': '+' }
const SUP_RUN = /([⁰¹²³⁴⁵⁶⁷⁸⁹ʰᵇⁿ⁻⁺]+)/
function supSpans(text, size, phone) {
  if (typeof text !== 'string' || !SUP_RUN.test(text)) return text
  const lift = Math.round(size * 0.38)
  const out = []
  let raised = false
  text.split(SUP_RUN).forEach((part, i) => {
    if (!part) return
    const isSup = i % 2 === 1
    const dy = isSup && !raised ? -lift : !isSup && raised ? lift : undefined
    raised = isSup
    out.push(<tspan key={i} dy={dy} fontSize={isSup ? Math.round(size * (phone ? 0.8 : 0.72)) : undefined}>{isSup ? [...part].map(c => SUP_BACK[c]).join('') : part}</tspan>)
  })
  return out
}
function Txt({ x, y, s = 22, w = 700, fill = 'var(--text-primary)', anchor = 'middle', o = 1, mono, children }) {
  const min = useContext(MinFont)
  const size = Math.max(s, min)
  return <text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined}>{supSpans(children, size, min > 0)}</text>
}

// ---------- shared drawings ----------

const DEV_HH = { pc: 28, switch: 20, hub: 20, router: 30, server: 34, cloud: 30, db: 34 }
function DevShape({ type, stroke = 'var(--text-secondary)', t = 0, reduced, deadLed }) {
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
      {[-36, -24, -12, 0, 12, 24, 36].map((dx, i) => dx === deadLed
        ? <rect key={dx} x={dx - 4} y="5" width="8" height="6" rx="1" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.5" />
        : <rect key={dx} x={dx - 3} y="6" width="6" height="4" rx="1" fill="var(--success)" opacity={reduced ? 0.8 : 0.35 + 0.6 * Math.abs(Math.sin(t * (2 + (i % 3)) + i))} />)}
      <line x1="-40" y1="-6" x2="40" y2="-6" stroke={stroke} strokeWidth="2" opacity="0.5" />
    </g>
  )
  if (type === 'hub') return (
    <g>
      <rect x="-48" y="-20" width="96" height="40" rx="8" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      {[-30, -15, 0, 15, 30].map(dx => <rect key={dx} x={dx - 5} y="-4" width="10" height="10" rx="1.5" fill="var(--background)" stroke={stroke} strokeWidth="1.5" />)}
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
  // database: a cylinder (Phase 222, chapter 1.3's booking database)
  if (type === 'db') return (
    <g>
      <path d="M -26 -24 L -26 24 A 26 9 0 0 0 26 24 L 26 -24" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      <ellipse cx="0" cy="-24" rx="26" ry="9" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      <path d="M -26 -6 A 26 9 0 0 0 26 -6 M -26 10 A 26 9 0 0 0 26 10" fill="none" stroke={stroke} strokeWidth="2" opacity="0.6" />
    </g>
  )
  if (type === 'cloud') return <path d="M -40 24 Q -62 22 -56 2 Q -60 -22 -32 -20 Q -22 -40 2 -30 Q 24 -42 36 -18 Q 62 -14 56 8 Q 58 26 36 24 Z" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
  return null
}

// Labels sit on one baseline per row (whatever the icon's height); a glow is a soft fill behind the icon, never a ring through the label.
function Device({ type, x, y, label, s = 1, glow = 0, glowColor = 'var(--warning)', stroke, fs = 22, o = 1, t, reduced, dx = 0, labelSide, deadLed }) {
  const hh = DEV_HH[type] * s
  return (
    <g opacity={o} data-obj={label || type}>
      {glow > 0 && <circle cx={x} cy={y - 4} r={hh + 6} fill={glowColor} opacity={0.3 * glow} />}
      <g transform={`translate(${x + dx} ${y}) scale(${s})`}><DevShape type={type} stroke={stroke} t={t} reduced={reduced} deadLed={deadLed} /></g>
      {label && (labelSide === 'right'
        ? <Txt x={x + 40 * s + 10} y={y + fs * 0.35} s={fs} anchor="start">{label}</Txt>
        : labelSide === 'above'
        ? <Txt x={x} y={y - hh - 12} s={fs}>{label}</Txt>
        : <Txt x={x} y={y + 34 * s + fs + 4} s={fs}>{label}</Txt>)}
    </g>
  )
}

const PARCEL = {
  letter: { c: 'var(--warning)', w: 44, h: 30 },
  box: { c: 'var(--success)', w: 64, h: 52 },
  crate: { c: 'var(--accent-purple)', w: 88, h: 70 },
  ship: { c: 'var(--accent-blue)', w: 120, h: 84 },
}
// outline: the parcel is drawn see-through so whatever is packed inside stays visible.
function Parcel({ kind, x, y, s = 1, rot = 0, o = 1, outline, hl = 0 }) {
  if (o <= 0.001) return null
  const { c, w, h } = PARCEL[kind]
  const fill = outline ? `color-mix(in srgb, ${c} 12%, transparent)` : tint(c, 34)
  const x0 = -w / 2, y0 = -h / 2
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      {hl > 0 && <rect x={x0 - 8} y={y0 - 8} width={w + 16} height={h + 16} rx="8" fill={c} opacity={0.25 * hl} />}
      <rect x={x0} y={y0} width={w} height={h} rx={kind === 'letter' ? 3 : 4} fill={fill} stroke={c} strokeWidth={3 + 2 * hl} />
      {kind === 'letter' && <path d={`M ${x0} ${y0} L 0 3 L ${-x0} ${y0}`} fill="none" stroke={c} strokeWidth="2.5" />}
      {kind === 'box' && <><line x1={x0} y1={y0 + 14} x2={-x0} y2={y0 + 14} stroke={c} strokeWidth="2" /><rect x="-7" y={y0} width="14" height="14" fill={c} opacity="0.5" /></>}
      {kind === 'crate' && <>{[-22, 0, 22].map(d => <line key={d} x1={d} y1={y0} x2={d} y2={-y0} stroke={c} strokeWidth="2" opacity={outline ? 0.3 : 0.7} />)}<line x1={x0} y1={y0 + 16} x2={-x0} y2={y0 + 16} stroke={c} strokeWidth="2.5" /><line x1={x0} y1={-y0 - 16} x2={-x0} y2={-y0 - 16} stroke={c} strokeWidth="2.5" /></>}
      {kind === 'ship' && <>{Array.from({ length: 11 }, (_, i) => x0 + 10 + i * 10).map(d => <line key={d} x1={d} y1={y0 + 6} x2={d} y2={-y0 - 6} stroke={c} strokeWidth="1.5" opacity={outline ? 0.2 : 0.6} />)}<line x1={-x0 - 16} y1={y0 + 10} x2={-x0 - 16} y2={-y0 - 10} stroke={c} strokeWidth="3" /></>}
    </g>
  )
}

// TicketCard (Phase 223, chapter 1.4): the help-desk ticket, generalised. number = '1042' (drawn "Ticket #1042") or any
// title string via `title`; lines = the body lines (default: chapter 1.1's ticket); w/h default to fit the lines.
// stamp 0..1 = the CLOSED ✓ stamp landing; stampY = where its centre sits below the card's top (default: across the
// card's bottom edge, the composed payoff of chapter 1.4). The 1.1 `Ticket` below keeps its old size and stamp spot.
export function TicketCard({ x, y, s = 1, rot = 0, o = 1, P, stamp = 0, number, title, lines, w, h, stampX, stampY, color = 'var(--warning)', obj = 'ticket' }) {
  if (o <= 0.001) return null
  const ls = lines || (P ? ['Front desk can’t', 'open patient records'] : ['Front desk can’t open patient records'])
  const head = title || `Ticket #${number ?? '1042'}`
  const longest = Math.max(head.length * 22 * 0.56, ...ls.map(l => String(l).length * 19 * 0.55))
  const W = w || Math.max(P ? 250 : 370, Math.ceil(longest + 48))
  const H = h || 32 + 28 + Math.max(0, ls.length - 1) * 24 + 24
  const sy = stampY ?? H + 22
  const sx = stampX ?? W * 0.62
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} data-obj={obj || undefined}>
      <rect x="4" y="5" width={W} height={H} rx="6" fill="var(--background)" opacity="0.5" />
      <rect width={W} height={H} rx="6" fill="var(--surface)" stroke={color} strokeWidth="2.5" />
      <rect width="9" height={H} rx="3" fill={color} />
      <Txt x={24} y={32} s={22} w={900} anchor="start" fill={color}>{head}</Txt>
      {ls.map((l, i) => <Txt key={i} x={24} y={60 + i * 24} s={19} w={600} anchor="start">{l}</Txt>)}
      {stamp > 0 && (
        <g opacity={Math.min(1, stamp)} transform={`translate(${sx} ${sy}) rotate(-10) scale(${mix(2.6, 1.25, Math.min(1, stamp))})`}>
          <rect x="-80" y="-25" width="160" height="50" rx="7" fill="color-mix(in srgb, var(--background) 88%, transparent)" stroke="var(--text-primary)" strokeWidth="4" />
          <rect x="-73" y="-18" width="146" height="36" rx="4" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />
          <Txt x={0} y={9} s={24} w={900}>CLOSED ✓</Txt>
        </g>
      )}
    </g>
  )
}

// The composed CLOSED shot (chapter 1.4, motion S5): k 0..1 moves a ticket from its corner `home` [x, y, s] to the frame's
// centre at `zoom`× (default 1.6) — returns { x, y, s, dim } where dim is the stage opacity (1 → 0.3). The card's own
// size (w, h) keeps the centre exact.
export function ticketShot({ P, home, k, w, h, zoom = 1.6, center }) {
  const W = P ? 540 : 960, H = P ? 675 : 540
  const [hx, hy, hs = 1] = home
  const c = center || [W / 2, H / 2 - (P ? 20 : 10)]
  const kk = clamp(k)
  const sc = mix(hs, zoom, kk)
  const tx = mix(hx, c[0] - (w * zoom) / 2, kk), ty = mix(hy, c[1] - (h * zoom) / 2, kk)
  return { x: tx, y: ty, s: sc, dim: mix(1, 0.3, kk) }
}

function Ticket({ x, y, s = 1, rot = 0, o = 1, P, stamp = 0 }) {
  const w = P ? 250 : 370, h = P ? 100 : 84
  return <TicketCard x={x} y={y} s={s} rot={rot} o={o} P={P} stamp={stamp} w={w} h={h} stampX={w * (P ? 0.6 : 0.78)} stampY={h + (P ? 38 : 24)} obj={null} />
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
  side: { L: { x: 40, w: 300, y0: 46, h: 56, g: 8 }, P: { x: 20, w: 500, y0: 14, h: 44, g: 5 } },
}
function rowRect(P, mode, n) {
  const l = STACK_LAYOUT[mode][P ? 'P' : 'L']
  return { x: l.x, y: l.y0 + (7 - n) * (l.h + l.g), w: l.w, h: l.h }
}
const mixRect = (a, b, p) => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), w: mix(a.w, b.w, p), h: mix(a.h, b.h, p) })

function StackRow({ r, n, text = 1, nameO = 1, on = 0, o = 1, alert = 0, dx = 0 }) {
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
        <Txt x={r.x + badge + 22} y={r.y + r.h / 2 + fs * 0.36} s={fs} w={800} anchor="start" o={nameO}>{LAYER_NAMES[n]}</Txt>
      </g>
    </g>
  )
}

// small media / app icons drawn in a 60×44 box centred on 0,0
// mono (chapter 1.5): the copper pair in text colours (one solid --text-primary wire, one dashed --text-secondary), so
// amber keeps its meaning; fiber and radio are unchanged
function MediaIcon({ kind, t = 0, reduced, full, c = 'var(--warning)', mono }) {
  if (kind === 'copper') return (
    <g fill="none" strokeWidth="4" strokeLinecap="round">
      <path d="M -28 0 C -18 -14, -8 14, 2 0 S 22 -14, 30 0" stroke={mono ? 'var(--text-primary)' : 'var(--warning)'} />
      <path d="M -28 0 C -18 14, -8 -14, 2 0 S 22 14, 30 0" stroke="var(--text-secondary)" strokeDasharray={mono ? '6 5' : undefined} />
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
    const k = full ? 1 : reduced ? 0.7 : (t * 0.55) % 1
    return (
      <g>
        <rect x="-36" y="-24" width="72" height="48" rx="6" fill="var(--surface)" stroke={c} strokeWidth="3" />
        <line x1="-36" y1="-12" x2="36" y2="-12" stroke={c} strokeWidth="2" />
        {[-28, -21, -14].map(cx => <circle key={cx} cx={cx} cy="-18" r="2.4" fill={c} />)}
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

// The Brightwater clinic as drawn in every scene that shows it (one canonical layout per orientation).
function clinic(P) {
  return P
    ? { PC: [90, 330], SW: [270, 330], R: [450, 330], NET: [450, 190], SRV: [270, 505], ST: [160, 185], TK: [28, 38], SWT: [430, 520], ps: 1.5 }
    : { PC: [120, 290], SW: [420, 290], R: [660, 290], NET: [850, 290], SRV: [420, 450], ST: [250, 160], TK: [40, 40], SWT: [580, 450], ps: 1.2 }
}

function ClinicMap({ L, P, A, t, glowPC = 0, glowSRV = 0, srvColor = 'var(--success)', linkSRV, used = [], deadLed }) {
  const links = [['PC', 'SW'], ['SW', 'R'], ['R', 'NET'], ['SW', 'SRV']]
  return (
    <g>
      {links.map(([a, b]) => {
        const k = a + b
        const st = k === 'SWSRV' && linkSRV ? linkSRV : {}
        return (
          <g key={k}>
            <line x1={L[a][0]} y1={L[a][1]} x2={L[b][0]} y2={L[b][1]} stroke={st.color || 'var(--text-secondary)'} strokeWidth="4" strokeOpacity={st.color ? 1 : 0.55} strokeDasharray={st.dashed ? '8 8' : undefined} />
            {used.includes(k) && <line x1={L[a][0]} y1={L[a][1]} x2={L[b][0]} y2={L[b][1]} stroke="var(--warning)" strokeWidth="3" strokeDasharray="12 10" strokeDashoffset={-t * 50} />}
          </g>
        )
      })}
      <Device type="pc" x={L.PC[0]} y={L.PC[1]} label="Front desk" glow={glowPC} t={t} reduced={A.reduced} />
      <Device type="switch" x={L.SW[0]} y={L.SW[1]} label="Switch" labelSide="above" t={t} reduced={A.reduced} deadLed={deadLed} />
      <Device type="router" x={L.R[0]} y={L.R[1]} label="Router" />
      <Device type="cloud" x={L.NET[0]} y={L.NET[1]} label="Internet" s={P ? 0.8 : 1} />
      <Device type="server" x={L.SRV[0]} y={L.SRV[1]} label="Records" glow={glowSRV} glowColor={srvColor} t={t} reduced={A.reduced} />
    </g>
  )
}

// tone 'neutral': a rule doing its job (a blocked attacker) — red is kept for real faults only
function XBadge({ x, y, o = 1, s = 1, tone }) {
  if (o <= 0.001) return null
  const n = tone === 'neutral'
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="17" fill="var(--background)" stroke={n ? 'var(--text-primary)' : 'var(--error)'} strokeWidth="3" />
      <Txt x={0} y={8} s={22} w={900} fill={n ? 'var(--text-primary)' : 'var(--error-text)'}>✕</Txt>
    </g>
  )
}

function ClickOpen({ A, P }) {
  const L = clinic(P)
  const t = A.t
  const ps = L.ps
  const travel = A.p('go', 2.3, 0, easeInOut)
  const traveling = A.b === 2 && A.on('go') && !A.on('c1')
  const end = [L.SRV[0], L.SRV[1] - 34 - 26]
  const path = [L.ST, [L.ST[0], L.PC[1]], L.SW, end]
  const reqP = A.p('req', 0.7, 0, easeInOut)
  let [bx, by] = travel > 0 ? along(path, travel) : [mix(L.PC[0], L.ST[0], reqP), mix(L.PC[1] - 20, L.ST[1], reqP)]
  const bs = (travel > 0 ? mix(1, 0.5, clamp(travel * 4)) : mix(0.4, 1, reqP)) * ps
  bx += shake(A.since('ship'), 6)
  const peel = k => A.p(k, 0.6, 0, easeOut)
  const p1 = peel('c1'), p2 = peel('c2'), p3 = peel('c3'), p4 = A.p('c4', 0.5, 0, easeIn)
  const grow = (k, from) => mix(from, 1, A.p(k, 0.4, 0, backOut))
  const hl = k => bump(A.since(k), 0.9)
  const cursorP = A.p('#0', 1.1, 0.2, easeInOut)
  const showCursor = A.b === 0 || (A.b === 1 && A.since('#1') < 0.5)
  const clickS = A.since('click')
  const tk = A.p('ticket', 0.55, 0, backOut)
  const shrink = A.p('wrapup', 0.7, 0, easeInOut)
  const qFade = 1 - A.p('wrapup', 0.4)
  const qShake = shake(A.since('broke'), 5, 0.6)
  const lookPulse = bump(A.since('look'), 0.7)
  const banner = A.b === 3 ? A.p('clinic', 0.5) * (1 - A.p('ticket', 0.4)) : 0
  const mid = [mix(L.SW[0], L.SRV[0], 0.5), mix(L.SW[1], L.SRV[1], 0.5)]
  const qm = [
    { k: 'q1', at: [mid[0] + 34, mid[1] - 6] },
    { k: 'q2', at: [L.SW[0] + 72, L.SW[1] - 44] },
    { k: 'q3', at: [L.SRV[0] + 62, L.SRV[1] - 16] },
  ]
  const msP = A.p('ms', 0.9, 0.15)
  const swO = A.p('ms', 0.3) * (1 - A.p('#3', 0.4))
  return (
    <g>
      <g opacity={1 - 0.55 * bump(A.since('broke'), 0.5)}>
        <ClinicMap L={L} P={P} A={A} t={t} glowPC={bump(clickS, 0.8)} glowSRV={bump(A.since('c4'), 1.4)} used={traveling ? ['PCSW', 'SWSRV'] : []} />
      </g>
      {A.on('req') && (
        <g>
          <Parcel kind="letter" x={bx} y={by + p4 * 50} s={bs} o={1 - p4} outline hl={hl('let')} />
          <Parcel kind="box" x={bx + p3 * 80} y={by - p3 * 50} s={bs * grow('box', 1.7)} rot={p3 * 25} o={A.on('box') ? Math.min(1, A.p('box', 0.25)) * (1 - p3) : 0} outline hl={hl('job')} />
          <Parcel kind="crate" x={bx - p2 * 90} y={by - p2 * 60} s={bs * grow('crate', 1.6)} rot={-p2 * 28} o={A.on('crate') ? Math.min(1, A.p('crate', 0.25)) * (1 - p2) : 0} outline hl={hl('addr')} />
          <Parcel kind="ship" x={bx + p1 * 100} y={by - p1 * 70} s={bs * mix(2.1, 1, A.p('ship', 0.32, 0, easeIn))} rot={p1 * 30} o={A.on('ship') ? Math.min(1, A.p('ship', 0.15)) * (1 - p1) : 0} outline hl={hl('rules')} />
        </g>
      )}
      {A.b === 1 && (
        <Txt x={bx} y={by - 30 * bs - 10} s={P ? 21 : 22} w={700} fill="var(--warning)" o={A.p('req', 0.3, 0.5) * (1 - A.p('box', 0.3))}>“show me this page”</Txt>
      )}
      {A.b === 1 && [['let', 'letter', 'box'], ['box', 'box', 'crate'], ['crate', 'crate', 'ship'], ['ship', 'container', null]].map(([k, word, next]) => {
        const o = A.p(k, 0.3) * (next ? 1 - A.p(next, 0.25) : 1)
        return o > 0 && <Txt key={k} x={bx} y={by + 42 * bs + 30} s={P ? 22 : 24} w={800} o={o}>{word}</Txt>
      })}
      {swO > 0 && (
        <g opacity={swO} transform={`translate(${L.SWT[0]} ${L.SWT[1]})`}>
          <circle r="30" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
          <rect x="-5" y="-40" width="10" height="8" rx="2" fill="var(--text-secondary)" />
          <line x1="0" y1="0" x2={22 * Math.sin(msP * Math.PI * 2 * 3)} y2={-22 * Math.cos(msP * Math.PI * 2 * 3)} stroke="var(--error)" strokeWidth="3" strokeLinecap="round" />
          <Txt x={44} y={9} s={24} w={800} anchor="start" mono>{`0.00${Math.round(mix(0, 3, msP))} s`}</Txt>
        </g>
      )}
      {qm.map(q => <Qmark key={q.k} x={q.at[0] + qShake} y={q.at[1]} s={A.p(q.k, 0.35, 0, backOut) * (1 + 0.25 * lookPulse)} o={qFade} />)}
      {banner > 0 && (
        <g opacity={banner} transform={`translate(${P ? 270 : 480} ${(P ? 110 : 90) - 14 * (1 - banner)})`}>
          <rect x={P ? -235 : -250} y="-30" width={P ? 470 : 500} height="60" rx="30" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={0} y={9} s={P ? 22 : 26} w={900}>Brightwater Veterinary Clinic</Txt>
        </g>
      )}
      <Ticket P={P} x={mix(-380, L.TK[0], tk)} y={L.TK[1] - shrink * 14} rot={mix(-16, -3, tk)} s={mix(1, 0.85, shrink)} o={A.on('ticket') ? 1 - A.p('wrapup', 0.5, 0.4) : 0} />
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
  // long titles wrap (54 / 72 units per glyph row would run off the frame); the sub moves down with them
  const titleLines = wrapText(v.title || '', P ? 16 : 22)
  const extra = (titleLines.length - 1) * (P ? 58 : 76)
  // optional puzzle (visual.puzzle, beat 1): the title moves up and a frame stops at the router, the internet a "?"
  const pz = v.puzzle && A.b >= 1 ? (A.b === 1 ? A.p('pz', 0.7, 0, easeInOut) : 1) : 0
  const lift = -(P ? 150 : 120) * pz
  const py = P ? 470 : 400, xs = P ? [96, 270, 446] : [230, 480, 730]
  const macP = A.b === 1 ? A.p('mac', 1.0, 0, easeInOut) : A.b > 1 ? 1 : 0
  return (
    <g>
      {/* the OSI layer bars belong to chapter 1.1; other chapters pass visual.bars: false and may set art: 'cloud' */}
      {v.art === 'cloud' && <g opacity={0.16 * A.p('#0', 0.9, 0.2)}><Device type="cloud" x={W / 2} y={H * 0.5} s={P ? 4.2 : 5.5} /></g>}
      {v.bars !== false && [7, 6, 5, 4, 3, 2, 1].map((n, i) => {
        const r = rowRect(P, 'center', n)
        const k = A.p('#0', 0.7, 0.3 + i * 0.85)
        return <rect key={n} x={r.x} y={r.y + 30 * (1 - k)} width={r.w} height={r.h} rx="10" fill={layerColor(n)} opacity={0.14 * k * (1 - 0.6 * pz)} />
      })}
      <g transform={`translate(0 ${lift})`}>
        <Txt x={W / 2} y={H * 0.36} s={P ? 20 : 22} w={800} fill="var(--purple-text)" o={A.p('#0', 0.4)}>{v.kicker}</Txt>
        <g transform={`translate(0 ${18 * (1 - A.p('#0', 0.7, 0.1))})`} opacity={A.p('#0', 0.5, 0.1)}>
          {titleLines.map((l, i) => <Txt key={i} x={W / 2} y={H * 0.36 + (P ? 70 : 84) + i * (P ? 58 : 76)} s={P ? 54 : 72} w={900}>{l}</Txt>)}
        </g>
        {subLines.map((l, i) => <Txt key={l} x={W / 2} y={H * 0.36 + (P ? 125 : 140) + extra + i * (P ? 32 : 34)} s={P ? 23 : 25} w={600} fill="var(--text-secondary)" o={A.p('almost', 0.6) * (1 - pz)}>{l}</Txt>)}
      </g>
      {pz > 0 && (
        <g opacity={pz}>
          <rect x={xs[0] - (P ? 76 : 110)} y={py - 70} width={(xs[1] - xs[0]) + (P ? 76 : 110) + 40} height="150" rx="18" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />
          <Txt x={xs[0] - (P ? 62 : 96)} y={py - 46} s={19} w={700} anchor="start" fill="var(--text-secondary)">Local network</Txt>
          <line x1={xs[0]} y1={py} x2={xs[2]} y2={py} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
          <Device type="pc" x={xs[0]} y={py} s={0.8} label="Front desk" fs={P ? 19 : 20} />
          <Device type="router" x={xs[1]} y={py} s={0.8} label="Router" fs={P ? 19 : 20} />
          <Device type="cloud" x={xs[2]} y={py} s={0.8} label="Booking site" fs={P ? 19 : 20} />
          {macP > 0 && <Chip x={mix(xs[0] + 40, xs[1] - 60, macP)} y={py - 46} s={P ? 1 : 0.9} parts={[{ t: 'MAC → ?', w: 100, c: layerColor(2) }]} />}
          {A.b === 1 && A.on('reach') && <Qmark x={(xs[1] + xs[2]) / 2} y={py - 50} s={0.75 * A.p('reach', 0.35, 0, backOut)} o={A.p('reach', 0.3)} c="var(--warning)" />}
        </g>
      )}
    </g>
  )
}

function Ladder({ A, P, scene }) {
  const items = scene.visual.items
  const L = P
    ? { rx: [80, 180], ys: [560, 450, 340, 230], top: 130, lx: 212, tk: [270, 32], why: [130, 54] }
    : { rx: [300, 420], ys: [460, 370, 280, 190], top: 100, lx: 460, tk: [560, 40], why: [150, 120] }
  const mid = (L.rx[0] + L.rx[1]) / 2
  const draw = A.p('#0', 0.7, 0, easeOut)
  const keys = ['r1', 'r2', 'r3', 'r4']
  let dy = L.ys[0] + 50
  let hop = 0
  keys.forEach((k, i) => {
    const p = A.p(k, 0.4, 0, easeInOut)
    if (p > 0) { dy = mix(i === 0 ? L.ys[0] + 50 : L.ys[i - 1], L.ys[i], p); hop = bump(A.since(k), 0.4) }
  })
  const down = A.p('down', 1.2, 0, easeInOut), up = A.p('up', 1.2, 0, easeInOut)
  const ly = mix(mix(L.ys[3] - 34, L.ys[0] - 22, down), L.ys[3] - 34, up)
  const why = A.p('why', 0.4, 0, backOut) * (1 - A.p('r1', 0.3))
  const topO = A.p('top', 0.5) * (1 - A.p('ticket', 0.3))
  const base = L.ys[0] + 46
  return (
    <g>
      {L.rx.map(x => <line key={x} x1={x} y1={base} x2={x} y2={mix(base, L.top + 20, draw)} stroke="var(--text-secondary)" strokeWidth="6" strokeLinecap="round" />)}
      <line x1={L.rx[0] - 24} y1={base} x2={L.rx[1] + 24} y2={base} stroke="var(--text-secondary)" strokeWidth="6" strokeLinecap="round" opacity={draw} />
      {L.rx.map(x => <line key={`d${x}`} x1={x} y1={L.top + 20} x2={x} y2={L.top - 26} stroke="var(--text-secondary)" strokeWidth="6" strokeDasharray="4 10" opacity={topO * 0.6} />)}
      <Txt x={L.lx} y={L.top - 2} s={P ? 19 : 20} w={700} fill="var(--text-secondary)" anchor="start" o={topO * 0.85}>Layers 5–7 above</Txt>
      {items.map((it, i) => {
        const reached = A.p(keys[i], 0.35, 0.2)
        const c = layerColor(it.n)
        return (
          <g key={it.n}>
            <line x1={L.rx[0]} y1={L.ys[i]} x2={L.rx[1]} y2={L.ys[i]} stroke={reached > 0 ? c : 'var(--text-secondary)'} strokeWidth="6" strokeLinecap="round" opacity={draw} />
            <g opacity={reached} transform={`translate(${12 * (1 - reached)} 0)`}>
              <Txt x={L.lx} y={L.ys[i] + 9} s={P ? 25 : 28} w={800} anchor="start">{`Layer ${it.n} · ${it.label}`}</Txt>
            </g>
          </g>
        )
      })}
      {A.on('r1') && A.b === 0 && <circle cx={mid} cy={dy - 18 - 30 * hop} r="14" fill="var(--accent-purple)" stroke="var(--background)" strokeWidth="3" />}
      {why > 0 && (
        <g transform={`translate(${L.why[0]} ${L.why[1]}) scale(${why})`}>
          <rect x="-80" y="-26" width="160" height="48" rx="24" fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="3" />
          <Txt x={0} y={7} s={22} w={800}>Why layers?</Txt>
        </g>
      )}
      {A.b === 1 && <Parcel kind="letter" x={mid} y={ly} s={1.3} />}
      <Ticket P={P} x={L.tk[0]} y={L.tk[1] + 20 * (1 - A.p('ticket', 0.4))} rot={-3} s={P ? 0.95 : 0.9} o={A.p('ticket', 0.4)} />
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

function Island({ x, y, rx, ry, name, glyph, o = 1, sh = 0, P }) {
  if (o <= 0.001) return null
  const minis = [[-0.45, -0.15], [0, 0.3], [0.45, -0.15]]
  return (
    <g opacity={o} transform={`translate(${sh} 0)`} data-obj={name}>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={tint('var(--text-secondary)', 14)} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="10 6" />
      {minis.map(([a, b], i) => (
        <g key={i}>
          {i > 0 && <line x1={x + minis[i - 1][0] * rx} y1={y + minis[i - 1][1] * ry} x2={x + a * rx} y2={y + b * ry} stroke="var(--text-secondary)" strokeWidth="2.5" />}
          <rect x={x + a * rx - 16} y={y + b * ry - 12} width="32" height="22" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Glyph kind={glyph} x={x + a * rx} y={y + b * ry + 18} s={0.5} />
        </g>
      ))}
      <Txt x={x} y={y - ry - 12} s={P ? 26 : 28} w={900}>{name}</Txt>
    </g>
  )
}

function Bubble({ x, y, w = 40, h = 26, tail = 1, color = 'var(--text-secondary)' }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="10" fill="var(--surface)" stroke={color} strokeWidth="2.5" />
      <path d={`M ${x + tail * 6} ${y + h / 2 - 1} L ${x + tail * 14} ${y + h / 2 + 9} L ${x + tail * 16} ${y + h / 2 - 1}`} fill="var(--surface)" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      {[-8, 0, 8].map(d => <circle key={d} cx={x + d} cy={y} r="2.4" fill={color} />)}
    </g>
  )
}

function VendorIslands({ A, P }) {
  const L = P
    ? { IBM: [130, 140], DEC: [410, 140], XRX: [130, 478], rx: 100, ry: 56, tags: [232, 297, 362], tagX: 270, tagW: 260, bp: [270, 292], bw: 130, bh: 160, tl: { y: 598, x0: 50, k: 22 }, chip: [430, 438] }
    : { IBM: [180, 165], DEC: [780, 165], XRX: [290, 362], rx: 120, ry: 66, tags: [100, 170, 240], tagX: 480, tagW: 270, bp: [480, 172], bw: 150, bh: 180, tl: { y: 466, x0: 120, k: 36 }, chip: [790, 308] }
  const yr = y => L.tl.x0 + (y - 1970) * L.tl.k
  const fadeAll = 1 - A.p('map', 0.6)
  const conn = A.p('connect', 0.8, 0, easeInOut)
  const fail = A.b === 1 ? A.p('didnt', 0.3) : 0
  const cordO = A.b === 1 ? 1 : A.b === 2 ? 1 - A.p('#2', 0.4) : 0
  const spark = A.since('didnt')
  const plugA = [L.IBM[0] + L.rx * 0.9, L.IBM[1]], plugB = [L.DEC[0] - L.rx * 0.9, L.DEC[1]]
  const tip = [mix(plugA[0], plugB[0] - 16, conn), plugA[1]]
  const sag = 34 * (A.b >= 2 ? 1 : fail)
  const tl = A.p('#0', 0.6, 0.1)
  const tags = [
    { k: 'cables', a: <g><line x1="-90" y1="0" x2="-58" y2="0" stroke="var(--text-primary)" strokeWidth="4" /><rect x="-58" y="-11" width="22" height="22" rx="2" fill="var(--text-primary)" /><line x1="-36" y1="-6" x2="-28" y2="-6" stroke="var(--text-primary)" strokeWidth="3" /><line x1="-36" y1="6" x2="-28" y2="6" stroke="var(--text-primary)" strokeWidth="3" /></g>, b: <g><circle cx="50" cy="0" r="16" fill="none" stroke="var(--text-primary)" strokeWidth="3" /><circle cx="44" cy="-4" r="3" fill="var(--text-primary)" /><circle cx="56" cy="-4" r="3" fill="var(--text-primary)" /><circle cx="50" cy="7" r="3" fill="var(--text-primary)" /></g> },
    { k: 'addresses', a: <Txt x={-56} y={7} s={P ? 18 : 19} w={700} mono>A7-0042</Txt>, b: <Txt x={58} y={7} s={P ? 18 : 19} w={700} mono>1.1023</Txt> },
    { k: 'rules', a: <g><Bubble x={-86} y={-4} w={36} tail={1} /><path d="M -64 -2 L -50 -2" stroke="var(--text-secondary)" strokeWidth="2.5" /><Bubble x={-30} y={-4} w={36} tail={-1} /></g>, b: <g><Bubble x={40} y={-4} w={36} tail={1} /><Bubble x={62} y={2} w={36} tail={-1} />{[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={52 + Math.cos(a * Math.PI / 180) * 6} y1={-16 + Math.sin(a * Math.PI / 180) * 6} x2={52 + Math.cos(a * Math.PI / 180) * 14} y2={-16 + Math.sin(a * Math.PI / 180) * 14} stroke="var(--error)" strokeWidth="3" strokeLinecap="round" />)}</g> },
  ]
  const tagFade = 1 - A.p('#3', 0.4)
  const bpU = A.p('model', 0.8, 0, easeOut)
  const morph = A.p('map', 1.2, 0.2, easeInOut)
  const chipIn = A.p('proto', 0.4, 0, backOut), chipLost = A.p('lost', 0.8, 0, easeIn)
  const flag = A.p('tcp', 0.45, 0, easeIn)
  const nums = A.p('won', 0.5)
  const pin = A.p('probl', 0.45, 0, backOut)
  const fine = bump(A.since('fine'), 1.2)
  const lateP = bump(A.since('late'), 1.4)
  const bpGlow = bump(A.since('open'), 1.2)
  const cloudO = A.b === 4 ? A.p('inet', 0.4) : A.b > 4 ? 1 : 0
  const r1 = rowRect(P, 'center', 1)
  return (
    <g>
      <g opacity={fadeAll}>
        <g opacity={tl}>
          <line x1={yr(1970)} y1={L.tl.y} x2={yr(1990)} y2={L.tl.y} stroke="var(--text-secondary)" strokeWidth="3" />
          <rect x={yr(1970)} y={L.tl.y - 7} width={yr(1980) - yr(1970)} height="14" rx="7" fill={tint('var(--text-secondary)', 55)} />
          {lateP > 0 && <rect x={yr(1976)} y={L.tl.y - 11} width={yr(1980) - yr(1976)} height="22" rx="11" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={lateP} />}
          {cloudO > 0 && <g opacity={cloudO}><Device type="cloud" x={yr(1983) - (P ? 76 : 120)} y={L.tl.y - (P ? 52 : 50)} s={P ? 0.55 : 0.6} /><Txt x={yr(1983) - (P ? 76 : 120)} y={L.tl.y - (P ? 52 : 50) + 40} s={19} w={700} fill="var(--text-secondary)">internet</Txt></g>}
          <Txt x={(yr(1970) + yr(1980)) / 2} y={L.tl.y + 34} s={20} w={700} fill="var(--text-secondary)">the 1970s</Txt>
          {[1970, 1980, 1990].map(y => <line key={y} x1={yr(y)} y1={L.tl.y - 10} x2={yr(y)} y2={L.tl.y + 10} stroke="var(--text-secondary)" strokeWidth="3" />)}
          <g opacity={A.p('pub', 0.4)}>
            <circle cx={yr(1984)} cy={L.tl.y} r="9" fill="var(--text-primary)" />
            <Txt x={yr(1984) + 6} y={L.tl.y + 34} s={20} w={800} anchor="start">1984 · OSI</Txt>
          </g>
          {flag > 0 && (
            <g transform={`translate(${yr(1983)} ${L.tl.y - mix(120, 0, flag)})`}>
              <line x1="0" y1="0" x2="0" y2="-58" stroke="var(--text-primary)" strokeWidth="3" />
              <path d="M 0 -58 L 86 -48 L 0 -36 Z" fill="var(--text-primary)" />
              <Txt x={-8} y={-66} s={20} w={900} anchor="end">TCP/IP</Txt>
              <Txt x={-8} y={-42} s={18} w={700} anchor="end" fill="var(--text-secondary)" o={A.p('y83', 0.4)}>1983</Txt>
            </g>
          )}
        </g>
        {fine > 0 && [L.IBM, L.DEC, L.XRX].map((c, i) => <ellipse key={i} cx={c[0]} cy={c[1]} rx={L.rx + 8} ry={L.ry + 8} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={fine} />)}
        <Island P={P} x={L.IBM[0]} y={L.IBM[1]} rx={L.rx} ry={L.ry} name="IBM" glyph="square" o={A.p('ibm', 0.5)} />
        <Island P={P} x={L.DEC[0]} y={L.DEC[1]} rx={L.rx} ry={L.ry} name="DEC" glyph="circle" o={A.p('dec', 0.5)} sh={shake(spark, 7, 0.5)} />
        <Island P={P} x={L.XRX[0]} y={L.XRX[1]} rx={L.rx} ry={L.ry} name="Xerox" glyph="tri" o={A.p('xerox', 0.5)} />
        {conn > 0.01 && cordO > 0 && (
          <g opacity={cordO}>
            <path d={`M ${plugA[0]} ${plugA[1]} Q ${(plugA[0] + tip[0]) / 2} ${plugA[1] + sag * 1.6} ${tip[0]} ${tip[1] + sag}`} fill="none" stroke={fail > 0 ? 'var(--error)' : 'var(--text-primary)'} strokeWidth="5" strokeLinecap="round" />
            <Glyph kind="square" x={tip[0]} y={tip[1] + sag} s={0.9} color={fail > 0 ? 'var(--error)' : 'var(--text-primary)'} />
            <circle cx={plugB[0]} cy={plugB[1]} r="12" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="3" />
            <XBadge x={plugB[0]} y={plugB[1] - 40} o={A.b === 1 ? fail : 1} s={mix(1.6, 1, A.p('didnt', 0.3, 0, backOut))} />
          </g>
        )}
        {spark > 0 && spark < 0.7 && A.b === 1 && (
          <g transform={`translate(${plugB[0] - 10} ${plugB[1]})`} opacity={1 - spark / 0.7}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <line key={a} x1={Math.cos((a * Math.PI) / 180) * 10} y1={Math.sin((a * Math.PI) / 180) * 10} x2={Math.cos((a * Math.PI) / 180) * (18 + spark * 40)} y2={Math.sin((a * Math.PI) / 180) * (18 + spark * 40)} stroke="var(--error)" strokeWidth="4" strokeLinecap="round" />)}
          </g>
        )}
        {A.b >= 2 && tags.map((tg, i) => {
          const p = A.p(tg.k, 0.4, 0, backOut)
          if (p <= 0 || tagFade <= 0) return null
          return (
            <g key={tg.k} opacity={Math.min(1, p) * tagFade} transform={`translate(${L.tagX} ${L.tags[i]}) scale(1 ${Math.min(1, p)})`}>
              <rect x={-L.tagW / 2} y="-27" width={L.tagW} height="54" rx="12" fill="var(--surface)" stroke="var(--error)" strokeWidth="2" />
              {tg.a}{tg.b}
              <Txt x={0} y={9} s={26} w={900} fill="var(--error-text)">≠</Txt>
            </g>
          )
        })}
        {chipIn > 0 && (
          <g opacity={Math.min(1, chipIn) * (1 - A.p('lost', 0.4, 0.9))} transform={`translate(${L.chip[0]} ${L.chip[1] + chipLost * 110}) rotate(${chipLost * 24})`}>
            <rect x="-90" y="-24" width="180" height="48" rx="10" fill="var(--surface)" stroke={chipLost > 0 ? 'var(--text-secondary)' : 'var(--text-primary)'} strokeWidth="2.5" />
            <Txt x={0} y={7} s={P ? 19 : 20} w={800} fill={chipLost > 0 ? 'var(--text-secondary)' : 'var(--text-primary)'}>OSI protocols</Txt>
            <XBadge x={80} y={-22} o={A.p('lost', 0.25)} s={0.85} />
          </g>
        )}
      </g>
      {bpU > 0 && [7, 6, 5, 4, 3, 2, 1].map((n, i) => {
        const bh = L.bh * bpU
        const src = { x: L.bp[0] - L.bw / 2 + 12, y: L.bp[1] - L.bh / 2 + 16 + i * ((bh - 30) / 7), w: L.bw - 24, h: Math.max(2, (bh - 30) / 7 - 5) }
        const r = mixRect(src, rowRect(P, 'center', n), morph)
        return (
          <g key={n}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={mix(3, 10, morph)} fill={tint(layerColor(n), mix(60, 10, morph))} stroke={layerColor(n)} strokeWidth={mix(1.5, 2, morph)} />
            {nums > 0 && <Txt x={r.x + 27} y={r.y + r.h / 2 + 9} s={P ? 25 : 24} w={900} o={A.p('won', 0.35, (n - 1) * 0.08)}>{n}</Txt>}
          </g>
        )
      })}
      {bpU > 0 && (
        <g opacity={clamp(1 - morph * 4)}>
          <rect x={L.bp[0] - L.bw / 2} y={L.bp[1] - L.bh / 2} width={L.bw} height={L.bh * bpU} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth={3 + 3 * bpGlow} strokeDasharray="8 5" />
          <Txt x={L.bp[0]} y={L.bp[1] + L.bh / 2 + 30} s={P ? 22 : 24} w={900} o={A.p('osi', 0.4)}>OSI model</Txt>
        </g>
      )}
      {pin > 0 && (
        <g transform={`translate(${r1.x + r1.w - 46} ${r1.y + r1.h / 2 - 50 * (1 - Math.min(1, pin))}) scale(${pin})`}>
          <path d="M 0 22 C -6 10, -18 2, -18 -10 A 18 18 0 1 1 18 -10 C 18 2, 6 10, 0 22 Z" fill="var(--error)" stroke="var(--background)" strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="6" fill="var(--background)" />
        </g>
      )}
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
  // the stack clears completely for Dana's question (a faint stack under the bubble read as overprinted text)
  const stackO = A.b === 3 ? 1 - A.p('ask', 0.5) : A.b === 4 ? A.p('#4', 0.5) : 1
  const alert = A.b === 6 ? A.p('one', 0.3) : 0
  const sh = A.b === 6 ? shake(A.since('one'), 6) : 0
  const shift = P ? 0 : (A.b === 4 ? -130 * A.p('#4', 0.6, 0, easeInOut) : A.b === 5 ? -130 * (1 - A.p('#5', 0.6, 0, easeInOut)) : 0)
  const slot = n => { const r = rowRect(P, 'center', n); return [r.x + r.w - (P ? 56 : 60), r.y + r.h / 2] }
  const trioO = A.b >= 1 && A.b <= 3 ? 1 : A.b === 4 ? 1 - A.p('#4', 0.3) : 0
  const trio = [['copper', 'cu'], ['fiber', 'li'], ['radio', 'ra']]
  const cyc = [['radio', 'wifi'], ['copper', 'cu2'], ['fiber', 'fi']]
  const bubble = A.b === 3 ? A.p('q', 0.45, 0, backOut) : A.b === 4 ? 1 - A.p('#4', 0.3) : 0
  const s1 = slot(1), s7 = slot(7)
  const r1 = rowRect(P, 'center', 1), r7 = rowRect(P, 'center', 7)
  const panels = A.b === 4 ? A.p('#4', 0.5, 0.3) : A.b === 5 ? 1 - A.p('#5', 0.4) : 0
  const big = P ? { med: [270, 618], brw: [s7[0] - 10, s7[1]] } : { med: [810, r1.y + r1.h / 2 - 12], brw: [810, r7.y + r7.h / 2 + 18] }
  const ok = A.b === 4 ? A.p('calm', 0.4, 0, backOut) : A.b === 5 ? 1 - A.p('#5', 0.3) : 0
  return (
    <g>
      <g opacity={stackO} transform={`translate(${shift} 0)`}>
        {[7, 6, 5, 4, 3, 2, 1].map(n => {
          const r = rowRect(P, 'center', n)
          const on = act[n] || 0
          const dim = A.b >= 1 && on < 0.5 ? (n === 5 || n === 6 ? mix(0.55, 0.25, quiet) : 0.55) : 1
          const jobP = A.b === 4 ? bump(A.since('job') - (7 - n) * 0.12, 0.45) : 0
          return <StackRow key={n} r={r} n={n} text={A.p('build', 0.35, (n - 1) * 0.1, backOut)} nameO={A.p(`n${n}`, 0.35)} on={Math.max(on, jobP)} o={Math.max(dim, jobP)} alert={n === 1 ? alert : 0} dx={(n === 1 ? sh : 0) + 8 * jobP} />
        })}
        {A.b <= 1 && ['Please', 'Do', 'Not', 'Throw', 'Sausage', 'Pizza', 'Away'].map((w, i) => {
          // the memory sentence, one word beside each layer as it is spoken (layer 1 first)
          const r = rowRect(P, 'center', i + 1)
          const o = A.b === 0 ? A.p(`m${i + 1}`, 0.3) : 1 - A.p('#1', 0.4)
          return o > 0 && <Txt key={w} x={P ? r.x + r.w - 14 : r.x + r.w + 22} y={r.y + r.h / 2 + 7} s={P ? 19 : 21} w={900} anchor={P ? 'end' : 'start'} fill="var(--purple-text)" o={o}>{w}</Txt>
        })}
        {trioO > 0 && trio.map(([k, cue], i) => {
          const p = A.p(cue, 0.35, 0, backOut)
          return p > 0 && <g key={k} opacity={trioO} transform={`translate(${s1[0] - (2 - i) * (P ? 66 : 74)} ${s1[1]}) scale(${p * (P ? 0.78 : 0.8)})`}><MediaIcon kind={k} t={t} reduced={A.reduced} /></g>
        })}
        {A.b >= 5 && <g transform={`translate(${s1[0]} ${s1[1]}) scale(${P ? 0.8 : 0.85})`} opacity={A.b === 6 ? 1 - A.p('cable', 0.25) : 1}><MediaIcon kind="fiber" t={t} reduced={A.reduced} /></g>}
        {A.b === 6 && A.on('cable') && <g transform={`translate(${s1[0]} ${s1[1]}) rotate(${A.reduced ? 0 : 7 * Math.sin(t * 9)})`} opacity={A.p('cable', 0.3)}><MediaIcon kind="unplugged" /></g>}
        {A.b >= 2 && A.on('web') && (A.b !== 4 || P) && <g transform={`translate(${s7[0]} ${s7[1]}) scale(${A.p('web', 0.35, 0, backOut) * (P ? 0.8 : 0.85)})`}><MediaIcon kind="browser" full={A.b === 4} reduced /></g>}
      </g>
      {panels > 0 && !P && (
        <g opacity={panels}>
          {[[r7, big.brw], [r1, big.med]].map(([r, c], i) => <line key={i} x1={r.x + r.w + shift + 6} y1={r.y + r.h / 2} x2={c[0] - 80} y2={c[1]} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 6" />)}
          <g transform={`translate(${big.brw[0]} ${big.brw[1]}) scale(${1.9 * (1 + 0.08 * bump(A.since('calm'), 0.6))})`}><MediaIcon kind="browser" full /></g>
          <rect x={big.med[0] - 80} y={big.med[1] - 54} width="160" height="108" rx="14" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
        </g>
      )}
      {A.b === 4 && cyc.map(([k, cue], i) => {
        // Wi-Fi shows as soon as the panel opens; each medium then stays on screen ≥1.2 s even when the narrator lists them quickly
        const fiLag = Math.max(0, 1.2 - (A.since('cu2') - A.since('fi')))
        const starts = [['#4', 0.5], ['cu2', 0], ['fi', fiLag]]
        const enter = A.p(starts[i][0], 0.3, starts[i][1], easeOut)
        const exit = i < 2 ? A.p(starts[i + 1][0], 0.15, starts[i + 1][1] - 0.15, easeIn) : 0
        if (enter <= 0 || exit >= 1) return null
        return (
          <g key={k} opacity={enter * (1 - exit)}>
            <g transform={`translate(${big.med[0] + 30 * (1 - enter) - 30 * exit} ${big.med[1]}) scale(${P ? 1.5 : 2})`}><MediaIcon kind={k} t={t} reduced={A.reduced} /></g>
            <Txt x={big.med[0]} y={big.med[1] - (P ? 50 : 66)} s={P ? 22 : 24} w={900}>{{ radio: 'Wi-Fi', copper: 'Copper', fiber: 'Fiber' }[k]}</Txt>
          </g>
        )
      })}
      {ok > 0 && (
        <g transform={`translate(${P ? s7[0] - 70 : big.brw[0] + 90} ${P ? s7[1] : big.brw[1] - 44}) scale(${Math.min(1.2, ok)})`}>
          <circle r="20" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="3" />
          <Txt x={0} y={8} s={22} w={900}>✓</Txt>
        </g>
      )}
      {A.b === 4 && <Burst x={P ? s7[0] - 70 : big.brw[0] + 90} y={P ? s7[1] : big.brw[1] - 44} r={14} s={A.since('calm') - 0.15} reduced={A.reduced} />}
      <DanaBubble P={P} x={P ? 270 : 480} y={P ? 300 : 230} w={P ? 440 : 560} lines={P ? ['Why seven layers', 'at all?'] : ['Why seven layers at all?']} s={bubble} o={Math.min(1, bubble)} />
    </g>
  )
}

const SEG = {
  L: { eth: { t: 'Ethernet', more: ' MAC', w: 134 }, ip: { t: 'IP', more: ' .11→.10', w: 112 }, tcp: { t: 'TCP', more: ' :80', w: 88 }, data: { t: 'GET /records', w: 146 }, fcs: { t: 'FCS', w: 52 } },
  P: { eth: { t: 'Eth', w: 60 }, ip: { t: 'IP', w: 56 }, tcp: { t: 'TCP', w: 62 }, data: { t: 'GET /records', w: 156 }, fcs: { t: 'FCS', w: 60 } },
}
const SEG_LAYER = { eth: 2, ip: 3, tcp: 4, data: 7, fcs: 2 }
const SEG_KEY = { data: 'req', tcp: 'hdr4', ip: 'hdr3', eth: 'hdr2', fcs: 'fcs' }

function EncapLane({ A, P }) {
  const mode = A.p('#0', 0.8, MATCH_FADE, easeInOut)
  const sideRow = n => { const r = rowRect(P, 'side', n); return P ? r : { ...r, w: 280 } }
  const row = n => mixRect(rowRect(P, 'center', n), sideRow(n), mode)
  const cur = A.b === 0 ? (A.on('l7') ? 7 : 0) : A.b === 1 ? (A.on('l4') ? 4 : 0) : A.b === 2 ? 4 : A.b === 3 ? 3 : A.b === 4 ? 2 : A.b === 5 ? (A.on('l1') ? 1 : 2) : 1
  const rowY = n => { const r = row(n); return r.y + r.h / 2 }
  let pduY = rowY(7)
  ;[['pass', 5, 0.9], ['l4', 4, 0.5], ['l3', 3, 0.5], ['l2', 2, 0.5], ['l1', 1, 0.5]].forEach(([k, n, d]) => { pduY = mix(pduY, rowY(n), A.p(k, d, 0, easeInOut)) })
  if (P) pduY = 470
  const passing = n => {
    if (A.b !== 1 || cur === 4) return 0
    if (P) return bump(A.since('pass') - (n === 6 ? 0 : 0.45), 0.5)
    return clamp(1 - Math.abs(pduY - rowY(n)) / 50)
  }
  const S = SEG[P ? 'P' : 'L']
  const order = ['eth', 'ip', 'tcp', 'data', 'fcs']
  const grow = Object.fromEntries(order.map(k => [k, A.p(SEG_KEY[k], 0.5, 0, easeInOut)]))
  const gap = 3
  const total = order.reduce((s, k) => s + (S[k].w + gap) * grow[k], 0) - gap
  const right = P ? 270 + total / 2 : 912
  let cursor = right - total
  const pos = {}
  order.forEach(k => { pos[k] = cursor; cursor += (S[k].w + gap) * grow[k] })
  const segH = P ? 60 : 56
  const bits = A.p('bits', 0.6)
  // While a header is being added the old name dims, so the label never claims the wrong name; the new one lands on its word.
  const naming = [['req', 'Data'], ['hdr4', null], ['nseg', 'Segment'], ['hdr3', null], ['npkt', 'Packet'], ['hdr2', null], ['nfrm', 'Frame'], ['bits', null], ['nbits', 'Bits']]
  let curName = null, pending = false, nameKey = 'req'
  naming.forEach(([k, label]) => { if (A.on(k)) { if (label) { curName = label; pending = false; nameKey = k } else pending = true } })
  const nameX = P ? 270 : 627
  const nameY = P ? (A.b >= 5 ? 404 : 418) : Math.max(64, pduY - segH / 2 - (A.b >= 5 ? 40 : 22))
  const detail = [
    { k: 'p80', text: 'TCP: to port 80 (web)', c: 4 },
    { k: 'a10', text: 'IP: from .11 to .10', c: 3 },
    { k: 'hdr2', text: 'Ethernet: MAC addresses + FCS', c: 2 },
  ]
  const turn = A.b === 6 ? A.p('turn', 0.4, 0, backOut) : 0
  const dimBits = 1 - 0.6 * bits * (1 - Math.min(1, turn))
  return (
    <g>
      {[7, 6, 5, 4, 3, 2, 1].map(n => {
        const on = n === cur ? 1 : Math.max(0, passing(n))
        const passed = cur && n > cur
        return <StackRow key={n} r={row(n)} n={n} on={on} o={!cur && !on ? 1 : on > 0.3 ? 1 : passed && (n === 5 || n === 6) ? 0.35 : 0.6} />
      })}
      {curName && <Txt key={nameKey} x={nameX} y={nameY + 8 * (1 - A.p(nameKey, 0.3))} s={P ? 30 : 32} w={900} o={A.p(nameKey, 0.3) * (pending ? 0.3 : 1)}>{pending ? `${curName} …` : curName}</Txt>}
      {A.b >= 5 && [['e1', 'box', 'tcp', 'data', 6, 'bx'], ['e2', 'crate', 'ip', 'data', 13, 'cr'], ['e3', 'ship', 'eth', 'fcs', 20, 'ct']].map(([k, kind, from, to, pad, name]) => {
        const p = A.p(k, 0.55, 0, easeOut)
        if (p <= 0) return null
        const x0 = pos[from] - pad, x1 = pos[to] + S[to].w + pad
        const c = PARCEL[kind].c
        // b6 calls back Part 1's parcels: each bracket gets its parcel back on its spoken name.
        const back = A.b === 6 ? A.p(name, 0.4, 0, backOut) : 0
        return (
          <g key={k} opacity={dimBits}>
            <rect x={x0} y={pduY - segH / 2 - pad} width={(x1 - x0) * p} height={segH + pad * 2} rx={10 + pad / 2} fill="none" stroke={c} strokeWidth={3 + 2 * bump(A.since(name), 0.8) * (A.b === 6 ? 1 : 0)} />
            <Parcel kind={kind} x={x0 + 18} y={pduY - segH / 2 - pad} s={0.32 + 0.1 * Math.min(1, back)} o={Math.max(p * (1 - A.p(k, 0.4, 1.0)), Math.min(1, back))} hl={A.b === 6 ? bump(A.since(name), 0.8) : 0} />
          </g>
        )
      })}
      {A.b === 6 && <Parcel kind="letter" x={pos.data + S.data.w / 2} y={pduY - segH / 2 - 2} s={0.42 * Math.min(1, A.p('lt', 0.4, 0, backOut)) || 0.001} o={Math.min(1, A.p('lt', 0.4))} hl={bump(A.since('lt'), 0.8)} />}
      <g opacity={dimBits}>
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
          const moreP = k === 'tcp' ? A.p('p80', 0.4) : k === 'ip' ? A.p('a11', 0.3) * 0.45 + A.p('a10', 0.3) * 0.55 : k === 'eth' ? A.p('mac', 0.4) : 0
          const more = s.more && !P ? s.more.slice(0, Math.round(s.more.length * moreP)) : ''
          const pulse = k === 'fcs' ? bump(A.since('dmg'), 0.7) : 0
          return (
            <g key={k} opacity={k === 'data' ? g : 1}>
              <rect x={x - 4 * pulse} y={y - segH / 2 - 4 * pulse} width={s.w + 8 * pulse} height={segH + 8 * pulse} rx="8" fill={tint(c, 34)} stroke={c} strokeWidth="3" />
              <Txt x={x + s.w / 2} y={y + 7} s={P ? 19 : 18} w={800} mono={k === 'data'}>{s.t + more}</Txt>
            </g>
          )
        })}
      </g>

      {bits > 0 && (() => {
        const wy = P ? 548 : Math.min(512, pduY + segH / 2 + 26)
        const x0 = P ? 24 : 340, x1 = P ? 516 : 920
        const str = '1011001011100100110101100010'
        const sp = Number.isFinite(A.since('bits')) ? A.since('bits') : A.t + 8
        const step = 24
        const span = str.length * step
        return (
          <g opacity={bits * (1 - 0.7 * Math.min(1, turn))}>
            <clipPath id="lp-bits-clip"><rect x={x0} y={wy - 40} width={x1 - x0} height="60" /></clipPath>
            <line x1={x0} y1={wy} x2={x1} y2={wy} stroke="var(--text-secondary)" strokeWidth="3" />
            <g clipPath="url(#lp-bits-clip)">
              {str.split('').map((ch, i) => {
                const x = x0 + ((i * step + (A.reduced ? 0 : sp * 170)) % span)
                return <Txt key={i} x={x} y={wy - 8} s={20} w={800} mono fill={ch === '1' ? 'var(--accent-blue)' : 'var(--text-secondary)'}>{ch}</Txt>
              })}
            </g>
          </g>
        )
      })()}
      {P && detail.map((d, i) => <Txt key={d.k} x={270} y={(A.b >= 5 ? 588 : 575) + i * 26} s={20} w={700} fill={layerColor(d.c)} o={A.p(d.k, 0.4) * (1 - Math.min(1, turn))}>{d.text}</Txt>)}
      {!P && detail.map((d, i) => <Txt key={d.k} x={912} y={96 + i * 32} s={21} w={700} anchor="end" fill={layerColor(d.c)} o={A.p(d.k, 0.4) * (pduY < 150 ? 0 : 1) * (1 - Math.min(1, turn))}>{d.text}</Txt>)}
      {A.b === 2 && <Txt x={P ? 270 : 627} y={P ? 628 : pduY + 92} s={P ? 30 : 36} w={900} fill="var(--purple-text)" o={A.p('enc', 0.5)}>Encapsulation</Txt>}
      {turn > 0 && [['lt', 'Letter = data'], ['bx', 'Box = segment'], ['cr', 'Crate = packet'], ['ct', 'Container = frame']].map(([k, text], i) => (
        <Pill key={k} x={P ? (i % 2 ? 400 : 140) : 627} y={P ? 592 + Math.floor(i / 2) * 44 : 186 + i * 46} text={text} s={P ? 19 : 20} o={Math.min(1, A.p(k, 0.4, 0, backOut))} c="var(--text-primary)" />
      ))}
    </g>
  )
}

const HEX = ['00', '0c', '85', '9e', '22', '0a', '00', '0c', '85', '4a', '11', '0b', '08', '00']
function typed(text, p) { return text.slice(0, Math.round(text.length * p)) }

function FrameXray({ A, P }) {
  const t = A.t
  const L = P
    ? { net: { PC: [86, 64], SW: [270, 64], SRV: [454, 64], y: 64 }, bar: { x: 33, y: 150, h: 64 }, widths: { eth: 96, ip: 82, tcp: 82, data: 150, fcs: 56 }, hex: { x: 32, y: 254, w: 34 }, panel: { x: 16, y: 306, w: 508 } }
    : { net: { PC: [110, 64], SW: [420, 64], SRV: [730, 64], y: 64 }, bar: { x: 70, y: 150, h: 64 }, widths: { eth: 170, ip: 150, tcp: 150, data: 268, fcs: 82 }, hex: { x: 70, y: 244, w: 44 }, panel: { x: 70, y: 300, w: 820 } }
  const n = L.net
  // The frame arrives by the match cut and lands frozen on the cable at LAND seconds (no travelling loop).
  const frozenAt = 0.55
  const LAND = 1.45
  const landS = A.b === 0 ? A.since('#0') - LAND : Infinity
  const fx = mix(n.PC[0] + 40, n.SW[0] - 62, frozenAt), fy = n.y
  const zoom = A.p('inside', 0.8, 0, easeInOut)
  const order = ['eth', 'ip', 'tcp', 'data', 'fcs']
  const labels = P ? { eth: ['Eth', '14'], ip: ['IP', '20'], tcp: ['TCP', '20'], data: ['GET', ''], fcs: ['FCS', '4'] } : { eth: ['Ethernet', '14 bytes'], ip: ['IP', '20 bytes'], tcp: ['TCP', '20 bytes'], data: ['GET /records', ''], fcs: ['FCS', '4 bytes'] }
  const segLayer = { eth: 2, ip: 3, tcp: 4, data: 7, fcs: 2 }
  const hiLayer = A.b >= 2 ? (A.on('seg') ? 4 : 3) : A.b === 1 ? 2 : 0
  let bx = L.bar.x
  const bars = order.map(k => { const r = { k, x: bx, w: L.widths[k] }; bx += L.widths[k] + 2; return r })
  const barW = bx - 2 - L.bar.x
  const fr = { x: mix(fx - 22, L.bar.x, zoom), y: mix(fy - 13, L.bar.y, zoom), w: mix(44, barW, zoom), h: mix(26, L.bar.h, zoom) }
  const hexIn = A.p('hex', 0.5)
  const lit = i => (i < 6 ? A.p('six', 0.3) : i < 12 ? A.p('src', 0.3) : A.p('typ', 0.3))
  const v4Pulse = bump(A.since('v4'), 1.0)
  const ethOpen = A.b < 2 || !A.on('pkt')
  const ipShow = A.b >= 2 && A.on('pkt')
  const tcpShow = A.b >= 2 && A.on('seg')
  const groups = [
    { key: 'eth', layer: 2, title: 'Ethernet II · layer 2', open: ethOpen, rows: [
      { f: 'Destination MAC', v: '00:0c:85:9e:22:0a', k: 'dst', note: '← the records server', nk: 'note' },
      { f: 'Source MAC', v: '00:0c:85:4a:11:0b', k: 'src', note: '← the front desk PC', nk: 'src' },
      { f: 'Type', v: 'IPv4 (0x0800)', k: 'typ', vk: 'here' },
    ] },
    { key: 'ip', layer: 3, title: 'Internet Protocol · layer 3', show: ipShow, open: true, rows: [
      { f: 'Source IP', v: '192.168.10.11', k: 'ipad', vk: 'a11' },
      { f: 'Destination IP', v: '192.168.10.10', k: 'ipad', vk: 'a10' },
    ] },
    { key: 'tcp', layer: 4, title: 'TCP · layer 4', show: tcpShow, open: true, rows: [
      { f: 'Destination port', v: '80 (web)', k: 'seg', vk: 'dport' },
    ] },
  ]
  const pane = L.panel
  let y = pane.y + 34
  const rowsOut = []
  const lineH = P ? 56 : 34
  groups.forEach(g => {
    if (g.show === false) return
    rowsOut.push(<Txt key={g.key} x={pane.x + 18} y={y} s={20} w={800} anchor="start" fill={layerColor(g.layer)}>{`${g.open ? '▾' : '▸'} ${g.title}`}</Txt>)
    y += P ? 34 : 32
    if (!g.open) return
    g.rows.forEach(r => {
      if (!A.on(r.k)) return
      const p = A.p(r.vk || r.k, r.vk ? 0.15 : 0.35, r.vk ? -0.3 : 0, x => x)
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
  const paneH = Math.max(56, y - pane.y - (P ? 18 : 14))
  const dim = A.b === 0 ? clamp(landS / 0.4) : 1
  // Match cut from the wrap scene: its finished frame starts exactly where wrap left it, then shrinks onto the cable and
  // becomes the little frame travelling to the switch.
  const mi = A.b === 0 ? A.p('#0', 1.1, 0.35, easeInOut) : 1
  const netIn = A.b === 0 ? A.p('#0', 0.6, 0.3) : 1
  const S0 = SEG[P ? 'P' : 'L']
  const wrapEnd = (() => {
    const order0 = ['eth', 'ip', 'tcp', 'data', 'fcs']
    const total = order0.reduce((s, k) => s + S0[k].w + 3, 0) - 3
    let x = P ? 270 - total / 2 : 912 - total
    const cy = P ? 470 : rowRect(false, 'side', 1).y + rowRect(false, 'side', 1).h / 2
    return order0.map(k => { const r = { k, x, w: S0[k].w, cy }; x += S0[k].w + 3; return r })
  })()
  const intro = mi < 1 && (
    <g opacity={mi > 0.75 ? 1 - (mi - 0.75) / 0.25 : 1}>
      {wrapEnd.map((c, i) => {
        const tx = mix(c.x, fx - 22 + (44 / 5) * i, mi), tw = mix(c.w, 44 / 5, mi)
        const th = mix(P ? 60 : 56, 26, mi), ty = mix(c.cy, fy, mi) - th / 2
        const col = SEG_LAYER[c.k] === 7 ? 'var(--warning)' : layerColor(SEG_LAYER[c.k])
        return (
          <g key={c.k}>
            <rect x={tx} y={ty} width={tw} height={th} rx={mix(8, 3, mi)} fill={tint(col, 34)} stroke={col} strokeWidth={mix(3, 1.5, mi)} />
            {mi < 0.5 && <Txt x={tx + tw / 2} y={ty + th / 2 + 7} s={P ? 19 : 18} w={800} mono={c.k === 'data'} o={1 - clamp((mi - 0.3) / 0.2)}>{S0[c.k].t + (P ? '' : S0[c.k].more || '')}</Txt>}
          </g>
        )
      })}
    </g>
  )
  return (
    <g>
      {intro}
      <g opacity={(1 - 0.45 * dim) * netIn}>
        <line x1={n.PC[0]} y1={n.y} x2={n.SW[0]} y2={n.y} stroke={A.b === 1 && A.on('link') ? 'var(--accent-blue)' : 'var(--text-secondary)'} strokeWidth={A.b === 1 && A.on('link') ? 6 : 4} opacity={A.b === 1 && A.on('link') ? 1 : 0.55} />
        <line x1={n.SW[0]} y1={n.y} x2={n.SRV[0]} y2={n.y} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
        <Device type="pc" x={n.PC[0]} y={n.y} label="Front desk" s={0.8} fs={P ? 18 : 19} glow={bump(A.since('src'), 1.2)} t={0} reduced />
        <Device type="switch" x={n.SW[0]} y={n.y} label="Switch" s={0.8} fs={P ? 18 : 19} t={0} reduced />
        <Device type="server" x={n.SRV[0]} y={n.y} label="Records" s={0.75} fs={P ? 18 : 19} glow={Math.max(bump(A.since('note'), 1.2), bump(A.since('card'), 1.2))} glowColor="var(--success)" t={0} reduced />
      </g>
      {landS >= 0 && landS < 0.5 && <rect x="0" y="0" width={P ? 540 : 960} height="130" fill="var(--text-primary)" opacity={0.12 * (1 - landS / 0.5)} />}
      {A.b === 0 && landS >= 0 && zoom < 0.05 && <circle cx={fx} cy={fy} r={30 + 6 * Math.sin(landS * 6)} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.p('freeze', 0.3)} />}
      <rect x={fr.x} y={fr.y} width={fr.w} height={fr.h} rx={mix(5, 10, zoom)} fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="3" opacity={zoom > 0.98 ? 0 : mi < 1 ? clamp((mi - 0.7) / 0.3) : 1} />
      {zoom > 0.6 && bars.map(b => {
        const hi = segLayer[b.k] === hiLayer && b.k !== 'fcs'
        const c = segLayer[b.k] === 7 ? 'var(--warning)' : layerColor(segLayer[b.k])
        const [l1, l2] = labels[b.k]
        return (
          <g key={b.k} opacity={clamp((zoom - 0.6) / 0.4)}>
            <rect x={b.x} y={L.bar.y} width={b.w} height={L.bar.h} rx="6" fill={tint(c, hi ? 55 : 22)} stroke={hi ? c : 'var(--border)'} strokeWidth={hi ? 3 : 1.5} />
            <Txt x={b.x + b.w / 2} y={L.bar.y + (l2 ? L.bar.h / 2 - 2 : L.bar.h / 2 + 7)} s={P ? 19 : 20} w={800} mono={b.k === 'data'}>{l1}</Txt>
            {l2 && <Txt x={b.x + b.w / 2} y={L.bar.y + L.bar.h / 2 + 22} s={P ? 18 : 17} w={hi ? 800 : 600} fill={hi ? 'var(--text-primary)' : 'var(--text-secondary)'}>{l2}</Txt>}
          </g>
        )
      })}
      {P && zoom > 0.9 && <Txt x={270} y={L.bar.y + L.bar.h + 26} s={18} w={600} fill="var(--text-secondary)">numbers = size in bytes</Txt>}
      {hexIn > 0 && HEX.map((h, i) => {
        const on = lit(i)
        const pulse = i >= 12 ? v4Pulse : 0
        return (
          <g key={i} opacity={hexIn * (A.b >= 2 ? 0.35 : 1)}>
            <rect x={L.hex.x + i * L.hex.w - 3 * pulse} y={L.hex.y - 3 * pulse} width={L.hex.w - 3 + 6 * pulse} height={34 + 6 * pulse} rx="4" fill={on ? tint('var(--accent-blue)', 20 + 40 * on) : 'var(--surface)'} stroke={on > 0.5 ? 'var(--accent-blue)' : 'var(--border)'} strokeWidth={2 + 2 * pulse} />
            <Txt x={L.hex.x + i * L.hex.w + (L.hex.w - 3) / 2} y={L.hex.y + 24} s={18} w={700} mono>{h}</Txt>
          </g>
        )
      })}
      {A.b >= 1 && (
        <g opacity={A.p('dst', 0.4)}>
          <rect x={pane.x} y={pane.y} width={pane.w} height={paneH} rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          {rowsOut}
        </g>
      )}
    </g>
  )
}

function MacHop({ A, P }) {
  const L = P
    ? { zA: [20, 14, 500, 132], zB: [20, 268, 500, 120], PC: [290, 84], R: [290, 207], SRV: [290, 330], lab: 'right', pdu: { cx: 270, y: 440 }, panel: [16, 488, 508, 178], cols: [30, 220, 380], rows: [522, 574, 626], fs: 18 }
    : { zA: [20, 26, 412, 196], zB: [528, 26, 412, 196], PC: [130, 120], R: [480, 120], SRV: [830, 120], lab: 'below', pdu: { cx: 480, y: 280 }, panel: [40, 334, 880, 180], cols: [70, 430, 690], rows: [372, 424, 478], fs: 20 }
  const t = A.t
  const zoneB = A.p('other', 0.5), rtr = A.p('rtr', 0.4, 0, backOut)
  const leg1 = A.p('go', 1.3, 0, easeInOut), leg2 = A.p('hop', 1.2, 0, easeInOut)
  const vert = !!P
  const off1 = vert ? [0, 46] : [74, 0], off2 = vert ? [0, -48] : [-74, 0]
  const start = [L.PC[0] + off1[0], L.PC[1] + off1[1]]
  const atR = [L.R[0] + off2[0], L.R[1] + off2[1]]
  const atR2 = [L.R[0] + off1[0], L.R[1] + off1[1]]
  const end = [L.SRV[0] + off2[0] * 1.3, L.SRV[1] + off2[1] * 1.1]
  const [fx, fy] = A.b >= 3 ? along([atR2, end], leg2) : A.b === 2 ? along([atR, atR2], A.p('on', 0.8, 0.5, easeInOut)) : A.on('go') ? along([start, atR], leg1) : start
  const off = A.p('off', 0.8, 0, easeOut), on = A.p('on', 0.45, 0, backOut)
  const frameO = A.b >= 1 ? A.p('go', 0.3) : 0
  const swapped = A.b >= 2 && A.on('off')
  // While the camera is in close on the router the table steps out (its edge would cut words); it returns on the pull-back.
  const pushP = P ? 0 : A.p('off', 0.9, -0.2, easeInOut) * (1 - A.p('hop', 1.1, -0.2, easeInOut))
  const panelO = (A.b >= 1 ? A.p('go', 0.4) : 0) * (1 - pushP)
  const [px, py, pw, ph] = L.panel
  const macRing = A.p('mac', 0.4), ipRing = A.p('ipsame', 0.4)
  const zone = (z, label, o, c) => (
    <g opacity={o}>
      <rect x={z[0]} y={z[1]} width={z[2]} height={z[3]} rx="18" fill={tint(c, 10)} stroke={c} strokeWidth="2" strokeDasharray="8 6" />
      <Txt x={z[0] + 16} y={z[1] + 28} s={P ? 18 : 20} w={800} anchor="start" fill="var(--text-secondary)">{label}</Txt>
    </g>
  )
  const chipW = P ? { mac: 160, ip: 124, data: 34, fcs: 56 } : { mac: 176, ip: 144, data: 50, fcs: 64 }
  const chipH = P ? 44 : 50
  const totalW = chipW.mac + chipW.ip + chipW.data + chipW.fcs + 9
  const x0 = L.pdu.cx - totalW / 2
  const xs = { mac: x0, ip: x0 + chipW.mac + 3, data: x0 + chipW.mac + chipW.ip + 6, fcs: x0 + chipW.mac + chipW.ip + chipW.data + 9 }
  const cy = L.pdu.y
  const chip = (x, w, label, c, extra = {}) => (
    <g opacity={extra.o ?? 1} transform={`translate(${extra.dx || 0} ${extra.dy || 0}) rotate(${extra.rot || 0} ${x + w / 2} ${cy})`}>
      <rect x={x} y={cy - chipH / 2} width={w} height={chipH} rx="8" fill={tint(c, 34)} stroke={extra.stroke || c} strokeWidth={extra.stroke ? 4 : 3} />
      <Txt x={x + w / 2} y={cy + 7} s={L.fs} w={800}>{label}</Txt>
      {extra.tag && <g opacity={extra.tag} transform={`translate(${x + w / 2} ${cy - chipH / 2 - 18}) scale(${1 + 0.08 * bump(A.since('on') - 0.3, 0.35)}) translate(${-(x + w / 2)} ${-(cy - chipH / 2 - 18)})`}><rect x={x + w / 2 - 32} y={cy - chipH / 2 - 32} width="64" height="28" rx="14" fill="var(--text-primary)" /><Txt x={x + w / 2} y={cy - chipH / 2 - 12} s={19} w={900} fill="var(--background)">NEW</Txt></g>}
    </g>
  )
  const newTag = A.b === 2 ? A.p('on', 0.3) : A.b === 3 ? 1 - A.p('#3', 0.4, 1.2) : 0
  const ipGlow = Math.max(bump(A.since('ip'), 1.2), bump(A.since('ipsame'), 1.6))
  return (
    <g>
      {zone(L.zA, 'Front desk’s network', A.p('#0', 0.5), 'var(--text-secondary)')}
      {zone(L.zB, 'Another network', zoneB, 'var(--text-secondary)')}
      <line x1={L.PC[0]} y1={L.PC[1]} x2={L.R[0]} y2={L.R[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity={0.55 * rtr} />
      <line x1={L.R[0]} y1={L.R[1]} x2={L.SRV[0]} y2={L.SRV[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity={0.55 * Math.min(rtr, zoneB)} />
      <Device type="pc" x={L.PC[0]} y={L.PC[1]} label="Front desk PC" labelSide={L.lab === 'right' ? 'right' : undefined} fs={P ? 19 : 21} o={A.p('#0', 0.5)} t={t} reduced={A.reduced} />
      <Device type="server" x={L.SRV[0]} y={L.SRV[1]} label="Imaging server" labelSide={L.lab === 'right' ? 'right' : undefined} fs={P ? 19 : 21} o={zoneB} t={t} reduced={A.reduced} glow={A.b === 3 ? bump(A.since('hop') - 1.1, 1.2) : 0} glowColor="var(--text-primary)" />
      {rtr > 0 && <g transform={`translate(${L.R[0]} ${L.R[1]}) scale(${rtr}) translate(${-L.R[0]} ${-L.R[1]})`}><Device type="router" x={L.R[0]} y={L.R[1]} /></g>}
      {rtr > 0 && <Txt x={P ? L.R[0] + 50 : L.R[0]} y={P ? L.R[1] + 7 : L.R[1] + 64} s={P ? 19 : 21} w={800} anchor={P ? 'start' : 'middle'} o={Math.min(1, rtr)}>Router</Txt>}
      {frameO > 0 && (
        <g opacity={frameO} transform={`translate(${fx} ${fy})`}>
          <rect x="-34" y="-12" width="22" height="24" rx="4" fill={tint('var(--accent-blue)', 50)} stroke={swapped && on > 0 ? 'var(--text-primary)' : 'var(--accent-blue)'} strokeWidth="2.5" opacity={swapped && on <= 0 ? 0.25 : 1} />
          <rect x="-10" y="-12" width="22" height="24" rx="4" fill={tint('var(--accent-purple)', 45)} stroke="var(--accent-purple)" strokeWidth="2.5" />
          <rect x="14" y="-12" width="18" height="24" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
        </g>
      )}
      {A.b === 1 && A.on('arp') && (
        <g>
          <Pill x={P ? 40 : 300} y={P ? 150 : 76} anchor={P ? 'start' : 'middle'} text="ARP: who's the gateway?" s={19} o={A.p('arp', 0.3)} c="var(--accent-blue)" />
          <Pill x={P ? 40 : 480} y={P ? 240 : 200} anchor={P ? 'start' : 'middle'} text="Router: here's my MAC" s={19} o={A.p('arp', 0.3, 1.3)} c="var(--text-primary)" />
        </g>
      )}
      {A.b === 1 && !A.on('go') && A.on('cant') && (
        <g opacity={A.p('cant', 0.4)}>
          {chip(xs.mac, chipW.mac, 'MAC → Server', 'var(--accent-blue)', { o: 0.6 })}
          <XBadge x={xs.mac + chipW.mac - 6} y={cy - chipH / 2 - 4} s={A.p('cant', 0.3, 0.2, backOut)} />
        </g>
      )}
      {A.b >= 1 && (
        <g opacity={A.p('go', 0.4)}>
          {!swapped && chip(xs.mac, chipW.mac, 'MAC → Router', 'var(--accent-blue)')}
          {swapped && off < 1 && chip(xs.mac, chipW.mac, 'MAC → Router', 'var(--accent-blue)', { dy: -70 * off, dx: -30 * off, rot: -18 * off, o: 1 - off })}
          {swapped && A.on('on') && chip(xs.mac, chipW.mac, 'MAC → Server', 'var(--accent-blue)', { dx: -90 * (1 - on), o: Math.min(1, on), stroke: 'var(--text-primary)', tag: newTag })}
          {A.b === 2 && <Burst x={xs.mac + chipW.mac / 2} y={cy - chipH / 2 - 18} r={30} up s={A.since('on') - 0.35} reduced={A.reduced} />}
          {chip(xs.ip, chipW.ip, 'IP → Server', 'var(--accent-purple)', { o: A.p('ip', 0.4) * 0.6 + 0.4, dy: -4 * ipGlow })}
          {chip(xs.data, chipW.data, '···', 'var(--text-secondary)')}
          {!swapped && chip(xs.fcs, chipW.fcs, 'FCS', 'var(--accent-blue)')}
          {swapped && off < 1 && chip(xs.fcs, chipW.fcs, 'FCS', 'var(--accent-blue)', { dy: -70 * off, dx: 30 * off, rot: 18 * off, o: 1 - off })}
          {swapped && A.on('on') && chip(xs.fcs, chipW.fcs, 'FCS', 'var(--accent-blue)', { dx: 90 * (1 - on), o: Math.min(1, on), stroke: 'var(--text-primary)' })}
        </g>
      )}
      {panelO > 0 && (
        <g opacity={panelO}>
          <rect x={px} y={py} width={pw} height={ph} rx="14" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <Txt x={L.cols[1]} y={L.rows[0]} s={P ? 18 : 20} w={800} anchor="start" fill="var(--text-secondary)">{P ? 'Hop 1' : 'Hop 1: PC → router'}</Txt>
          <Txt x={L.cols[2]} y={L.rows[0]} s={P ? 18 : 20} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('on', 0.4)}>{P ? 'Hop 2' : 'Hop 2: router → server'}</Txt>
          <Txt x={L.cols[0]} y={L.rows[1]} s={P ? 19 : 21} w={800} anchor="start" fill="var(--accent-blue)">{P ? 'MAC to' : 'Ethernet, MAC to:'}</Txt>
          <Txt x={L.cols[0]} y={L.rows[2]} s={P ? 19 : 21} w={800} anchor="start" fill="var(--purple-text)" o={A.p('ip', 0.4)}>{P ? 'IP to' : 'IP, deliver to:'}</Txt>
          <Txt x={L.cols[1]} y={L.rows[1]} s={P ? 20 : 22} w={800} anchor="start" o={A.p('go', 0.35)}>Router</Txt>
          <Txt x={L.cols[1]} y={L.rows[2]} s={P ? 20 : 22} w={800} anchor="start" o={A.p('ip', 0.35)}>Server</Txt>
          <Txt x={L.cols[2]} y={L.rows[1]} s={P ? 20 : 22} w={800} anchor="start" o={A.p('on', 0.35)}>Server</Txt>
          <Txt x={L.cols[2]} y={L.rows[2]} s={P ? 20 : 22} w={800} anchor="start" o={A.p('on', 0.35)}>Server</Txt>
          {macRing > 0 && [1, 2].map(c => <rect key={c} x={L.cols[c] - 10} y={L.rows[1] - (P ? 24 : 26)} width={P ? 128 : 150} height={P ? 34 : 36} rx="8" fill="none" stroke="var(--warning)" strokeWidth="3" opacity={macRing} />)}
          {ipRing > 0 && [1, 2].map(c => <rect key={c} x={L.cols[c] - 10} y={L.rows[2] - (P ? 24 : 26)} width={P ? 128 : 150} height={P ? 34 : 36} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={ipRing} />)}
          {macRing > 0 && <Txt x={P ? L.cols[2] - 20 : L.cols[2] - 50} y={L.rows[1]} s={24} w={900} fill="var(--warning)" o={macRing}>≠</Txt>}
          {ipRing > 0 && <Txt x={P ? L.cols[2] - 20 : L.cols[2] - 50} y={L.rows[2]} s={24} w={900} o={ipRing}>=</Txt>}
        </g>
      )}
      {A.b === 3 && A.on('pz') && <PuzzleAnswer A={A} P={P} />}
    </g>
  )
}

// hop b3 pays off title2's puzzle on its own clean frame: a new frame (MAC) on every link, one IP the whole way to the internet
function PuzzleAnswer({ A, P }) {
  const o = A.p('pz', 0.45)
  const W = P ? 540 : 960, H = P ? 675 : 540
  const xs = P ? [70, 200, 340, 470] : [120, 360, 600, 840]
  const y = P ? 300 : 250
  const names = ['Front desk', 'Router 1', 'Router 2', 'Booking site']
  const types = ['pc', 'router', 'router', 'cloud']
  const chips = P ? ['→ R1', '→ R2', '→ site'] : ['MAC → Router 1', 'MAC → Router 2', 'MAC → next hop']
  const go = [A.p('pz', 1.0, 0.5, easeInOut), A.p('bld', 1.0, 0, easeInOut), A.p('bld', 1.0, 1.1, easeInOut)]
  const ip = A.p('whole', 0.9, 0, easeInOut)
  return (
    <g opacity={o}>
      <rect x="0" y="0" width={W} height={H} fill="var(--background)" opacity="0.94" />
      <Txt x={W / 2} y={P ? 120 : 92} s={P ? 22 : 26} w={900}>{P ? 'The puzzle, answered' : 'The puzzle, answered: a new frame every hop'}</Txt>
      {P && <Txt x={W / 2} y={150} s={19} w={700} fill="var(--text-secondary)">a new frame every hop</Txt>}
      {xs.slice(0, -1).map((x, i) => <line key={i} x1={x} y1={y} x2={xs[i + 1]} y2={y} stroke="var(--text-secondary)" strokeWidth="3.5" opacity="0.5" />)}
      {xs.map((x, i) => <Device key={i} type={types[i]} x={x} y={y} s={P ? 0.62 : 0.8} label={P ? names[i].replace('Booking site', 'Booking').replace('Front desk', 'PC').replace('Router ', 'R') : names[i]} fs={P ? 19 : 20} />)}
      {go.map((g, i) => g > 0 && (
        <Chip key={i} x={mix(xs[i], xs[i + 1], mix(0.15, 0.5, g))} y={y - (P ? 56 : 62)} s={P ? 0.95 : 0.9} o={Math.min(1, g * 3)} parts={[{ t: chips[i], w: P ? 82 : 158, c: 'var(--warning)' }]} />
      ))}
      {ip > 0 && (
        <g opacity={Math.min(1, ip * 2)}>
          <rect x={xs[0] - 30} y={y + (P ? 62 : 74)} width={(xs[3] - xs[0] + 60) * ip} height="38" rx="10" fill={tint(layerColor(3), 22)} stroke={layerColor(3)} strokeWidth="2.5" />
          <Txt x={(xs[0] + xs[3]) / 2} y={y + (P ? 88 : 100)} s={P ? 19 : 21} w={800} o={clamp(ip * 2 - 1)}>{P ? 'IP → 203.0.113.50 · same' : 'IP → 203.0.113.50 · the same, the whole way'}</Txt>
          <Check x={xs[3] + (P ? 0 : 50)} y={y + (P ? 140 : 93)} o={clamp(ip * 2 - 1)} />
        </g>
      )}
    </g>
  )
}

function MiniChecks({ x, y, A, P }) {
  const rows = [4, 3, 2, 1]
  const h = P ? 32 : 28, w = P ? 170 : 210
  const up = { 2: A.p('f', 0.3), 3: A.p('p', 0.3), 4: A.p('s', 0.3) }
  const q = A.p('l1', 0.3), bad = A.p('dark', 0.3), good = A.p('light', 0.3)
  const physP = bump(A.since('phys'), 0.8)
  return (
    <g opacity={A.p('up', 0.45)}>
      <Txt x={x} y={y - 10} s={19} w={800} anchor="start" fill="var(--text-secondary)">Bottom-up ↑</Txt>
      {rows.map((n, i) => {
        const r = { x, y: y + i * (h + (P ? 5 : 4)), w, h }
        const one = n === 1
        const stroke = one && good > 0 ? 'var(--text-primary)' : one && bad > 0 ? 'var(--error)' : layerColor(n)
        return (
          <g key={n} opacity={one || up[n] > 0 ? 1 : 0.55}>
            <rect x={r.x - (one ? 6 * physP : 0)} y={r.y} width={r.w + (one ? 12 * physP : 0)} height={r.h} rx="8" fill={tint(layerColor(n), one && q > 0 ? 30 : 10)} stroke={stroke} strokeWidth={one && q > 0 ? 3 : 2} />
            <Txt x={r.x + 14} y={r.y + h / 2 + 8} s={P ? 19 : 22} w={800} anchor="start">{`${n} ${LAYER_NAMES[n]}`}</Txt>
            {!one && up[n] > 0 && <Txt x={r.x + w - 16} y={r.y + h / 2 + 8} s={22} w={900} o={up[n]}>✓</Txt>}
            {one && <Txt x={r.x + w - 16} y={r.y + h / 2 + 8} s={22} w={900} fill={good > 0 ? 'var(--text-primary)' : bad > 0 ? 'var(--error-text)' : 'var(--warning)'} o={q}>{good > 0 ? '✓' : bad > 0 ? '✕' : '?'}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// The recap is a callback montage: the three pictures the video built, small, each with its one-line takeaway.
function RecapMontage({ A, P }) {
  const items = [
    { k: 'r1', cap: 'Seven layers, numbered bottom up' },
    { k: 'r2', cap: 'Segment → packet → frame → bits' },
    { k: 'r3', cap: 'Every hop: new MAC, same IP and port' },
  ]
  const stack = (p, cx, cy) => {
    const rh = P ? 21 : 26, g = P ? 3 : 4, w = P ? 200 : 214
    const top = cy - (7 * (rh + g) - g) / 2
    return [1, 2, 3, 4, 5, 6, 7].map((n, i) => {
      // rows land on their spoken names when the scene cues them (l1…l7); otherwise they build together on r1
      const q = A.has('l1') ? A.p(`l${n}`, 0.3) : A.p('r1', 0.3, 0.25 + i * 0.09)
      const y = top + (7 - n) * (rh + g)
      return (
        <g key={n} opacity={q} transform={`translate(${-14 * (1 - q)} 0)`}>
          <rect x={cx - w / 2} y={y} width={w} height={rh} rx="5" fill={tint(layerColor(n), 30)} stroke={layerColor(n)} strokeWidth="2" />
          <Txt x={cx - w / 2 + 10} y={y + rh / 2 + 7} s={19} w={800} anchor="start">{`${n} ${LAYER_NAMES[n]}`}</Txt>
        </g>
      )
    })
  }
  const nest = (p, cx, cy) => {
    // gaps leave room for each outline: crate (pad 12) starts left of IP and ends right of Data, box (pad 6) wraps TCP + Data
    const chips = [['Eth', 2, 40, 14], ['IP', 3, 30, 9], ['TCP', 4, 42, 3], ['Data', 7, 48, 14], ['FCS', 2, 40, 0]]
    const total = chips.reduce((s, c) => s + c[2] + c[3], 0)
    let x = cx - total / 2
    const pos = chips.map(c => { const r = { t: c[0], n: c[1], x, w: c[2] }; x += c[2] + c[3]; return r })
    const h = 38
    const br = [['box', 2, 3, 5, 0.5], ['crate', 1, 3, 10, 0.75], ['ship', 0, 4, 14, 1.0]]
    return (
      <g>
        {pos.map((c, i) => <g key={c.t} opacity={A.p('r2', 0.3, 0.25 + i * 0.07)}>
          <rect x={c.x} y={cy - h / 2} width={c.w} height={h} rx="6" fill={tint(c.n === 7 ? 'var(--warning)' : layerColor(c.n), 34)} stroke={c.n === 7 ? 'var(--warning)' : layerColor(c.n)} strokeWidth="2.5" />
          <Txt x={c.x + c.w / 2} y={cy + 7} s={19} w={800}>{c.t}</Txt>
        </g>)}
        {br.map(([kind, a, z, pad, d]) => {
          const q = A.p('r2', 0.4, d)
          const x0 = pos[a].x - pad, x1 = pos[z].x + pos[z].w + pad
          return <rect key={kind} x={x0} y={cy - h / 2 - pad} width={(x1 - x0) * q} height={h + pad * 2} rx={8 + pad / 2} fill="none" stroke={PARCEL[kind].c} strokeWidth="3" opacity={q} />
        })}
      </g>
    )
  }
  const hop = (p, cx, cy) => {
    const rh = 40
    const cols = [cx - 108, cx - 18, cx + 88]
    const rows = [['', 'Hop 1', 'Hop 2'], ['MAC', 'Router', 'Server'], ['IP', 'Server', 'Server'], ['Port', '80', '80']]
    const neq = A.p('r3', 0.35, 0.8), eq = A.p('r3', 0.35, 1.1)
    const mid = (cols[1] + cols[2]) / 2
    return (
      <g>
        {rows.map((r, ri) => r.map((c, ci) => c && (
          <Txt key={ri + '-' + ci} x={cols[ci]} y={cy - rh + ri * rh + 7} s={ri === 0 ? 19 : 21} w={ri === 0 || ci === 0 ? 700 : 800} fill={ri === 0 || ci === 0 ? 'var(--text-secondary)' : 'var(--text-primary)'} o={ri === 3 ? A.p('r4', 0.3) : A.p('r3', 0.3, 0.25 + ri * 0.15)}>{c}</Txt>
        )))}
        <Txt x={mid} y={cy + 7} s={26} w={900} fill="var(--warning)" o={neq}>≠</Txt>
        <Txt x={mid} y={cy + rh + 7} s={26} w={900} o={eq}>=</Txt>
        {rows.length > 3 && <Txt x={mid} y={cy + 2 * rh + 7} s={26} w={900} o={A.p('r4', 0.35, 0.3)}>=</Txt>}
      </g>
    )
  }
  const draw = [stack, nest, hop]
  return (
    <g>
      {items.map((it, i) => {
        const p = A.p(it.k, 0.45, 0, backOut)
        const box = P ? { x: 20, y: 22 + i * 214, w: 500, h: 200 } : { x: 40 + i * 300, y: 96, w: 280, h: 350 }
        // the empty panels are the scene's set: drawn from the first frame, so the cut into the recap never goes blank
        if (p <= 0) return <rect key={it.k} x={box.x} y={box.y} width={box.w} height={box.h} rx="18" fill="var(--surface)" fillOpacity="0.5" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="8 8" />
        const vc = P ? [box.x + 145, box.y + box.h / 2 - (i === 2 ? 20 : 0)] : [box.x + box.w / 2, box.y + 150]
        const lines = wrapText(it.cap, P ? 16 : 20)
        return (
          <g key={it.k} opacity={Math.min(1, p)} transform={`translate(${box.x + box.w / 2} ${box.y + box.h / 2}) scale(${0.9 + 0.1 * Math.min(1.1, p)}) translate(${-(box.x + box.w / 2)} ${-(box.y + box.h / 2)})`}>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="18" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            {draw[i](p, vc[0], vc[1])}
            {lines.map((l, j) => (
              <Txt key={l} x={P ? box.x + 292 : box.x + box.w / 2} y={P ? box.y + box.h / 2 - (lines.length - 1) * 15 + j * 30 + 8 : box.y + 288 + j * 30} s={P ? 21 : 23} w={800} anchor={P ? 'start' : 'middle'}>{l}</Txt>
            ))}
          </g>
        )
      })}
    </g>
  )
}

function CaseClosed({ A, P }) {
  const L = clinic(P)
  const t = A.t
  const recap = A.b === 5 ? A.p('#5', 0.5) : 0
  const ledOff = A.b >= 1 && !A.on('light')
  const swDone = A.b === 4 ? A.p('mins', 0.3) : 0
  const browserUp = A.b === 3 ? A.p('thru', 0.4, 3.4, backOut) : A.b === 4 ? 1 : 0
  const fixedP = A.p('plug', 0.5, 0, easeInOut)
  const mag = A.b === 2 ? A.p('cable', 0.5, 0, backOut) : A.b === 3 ? 1 - A.p('thru', 0.4) : 0
  const half = A.b === 2 ? A.p('half', 0.6, 0, easeInOut) : A.b === 3 ? 1 - fixedP : 0
  const magC = P ? [400, 572] : [570, 440]
  const portPt = [L.SRV[0], L.SRV[1] - 34]
  const led = [L.SW[0], L.SW[1] + 8]
  const out = A.p('thru', 1.6, 0, easeInOut), back = A.p('thru', 1.4, 1.9, easeInOut)
  const reqPath = [[L.PC[0], L.PC[1]], L.SW, [L.SRV[0], L.SRV[1] - 50]]
  const [lx, ly] = back > 0 ? along([...reqPath].reverse(), back) : along(reqPath, out)
  // desktop: the empty lower-left beside Records, well away from the Router / Internet labels
  const checks = P ? [28, 466] : [76, 392]
  // The payoff gets its own composed shot: the ticket slides to the centre and grows while the map steps back.
  const tkMove = A.b >= 4 ? A.p('#4', 0.8, 0, easeInOut) : 0
  const tkTo = P ? { x: 70, y: 210, s: 1.6 } : { x: 222, y: 150, s: 1.4 }
  const tkFrom = { x: L.TK[0], y: L.TK[1], s: P ? 0.95 : 0.9 }
  return (
    <g>
      <g opacity={1 - recap}>
        <g opacity={1 - 0.9 * tkMove}>
        <ClinicMap L={L} P={P} A={A} t={t} deadLed={ledOff ? 0 : undefined} linkSRV={ledOff ? { color: 'var(--text-secondary)', dashed: true } : null} used={A.b >= 3 && A.on('thru') && back < 1 ? ['PCSW', 'SWSRV'] : []} glowSRV={A.b === 3 ? bump(A.since('thru') - 1.6, 1) : A.b === 0 ? bump(A.since('rec'), 1.2) : 0} srvColor={A.b === 0 ? 'var(--text-primary)' : 'var(--success)'} />
        {A.b === 1 && <circle cx={led[0]} cy={led[1]} r={14 + 6 * bump(A.since('look'), 1)} fill="none" stroke={A.on('dark') ? 'var(--error)' : 'var(--text-primary)'} strokeWidth="3" opacity={A.p('look', 0.3)} />}
        {mag > 0 && (
          <g opacity={Math.min(1, mag)}>
            <line x1={portPt[0]} y1={portPt[1]} x2={magC[0]} y2={magC[1]} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="5 5" />
            <circle cx={magC[0]} cy={magC[1]} r={(P ? 78 : 72) * Math.min(1, mag)} fill="var(--background)" stroke="var(--text-primary)" strokeWidth="3" />
            <g transform={`translate(${magC[0]} ${magC[1]}) scale(${Math.min(1, mag) * (P ? 1.25 : 1)})`}>
              <rect x="-6" y="-24" width="48" height="48" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
              <rect x="2" y="-12" width="30" height="24" rx="3" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
              <g transform={`translate(${-34 * half} ${10 * half}) rotate(${-14 * half})`}>
                <path d="M -60 6 L -14 0" stroke="var(--accent-blue)" strokeWidth="8" strokeLinecap="round" />
                <rect x="-16" y="-11" width="30" height="22" rx="3" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="2.5" />
              </g>
            </g>
          </g>
        )}
        {A.b === 3 && A.on('thru') && back < 1 && <Parcel kind="letter" x={lx} y={ly} s={1.1} />}
        {browserUp > 0 && (
          <g transform={`translate(${L.PC[0] + (P ? 40 : 10)} ${L.PC[1] - (P ? 78 : 86)}) scale(${Math.min(1.2, browserUp) * 1.1})`}>
            <MediaIcon kind="browser" t={t} reduced />
            <circle cx="40" cy="-22" r="13" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <Txt x={40} y={-15} s={18} w={900}>✓</Txt>
          </g>
        )}
        {swDone > 0 && (
          <g opacity={swDone} transform={`translate(${P ? 330 : 440} ${P ? 74 : 70})`}>
            <rect x="-6" y="-36" width="12" height="8" rx="2" fill="var(--text-secondary)" />
            <line x1="18" y1="-20" x2="24" y2="-26" stroke="var(--text-secondary)" strokeWidth="4" strokeLinecap="round" />
            <circle r="26" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
            <line x1="0" y1="0" x2="0" y2="-18" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="0" x2="13" y2="0" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
            <Txt x={38} y={9} s={24} w={800} anchor="start" mono>2:00</Txt>
          </g>
        )}
        <MiniChecks x={checks[0]} y={checks[1]} A={A} P={P} />
        </g>
        <Ticket P={P} x={mix(tkFrom.x, tkTo.x, tkMove) + (A.reduced ? 0 : shake(A.since('closed') - 0.4, 5, 0.25))} y={mix(tkFrom.y, tkTo.y, tkMove)} rot={mix(-3, -1.5, tkMove)} s={mix(tkFrom.s, tkTo.s, tkMove)} o={A.p('tk', 0.4)} stamp={A.p('closed', 0.4, 0, easeIn)} />
        {A.b === 3 && <Burst x={L.PC[0] + (P ? 40 : 10) + 44} y={L.PC[1] - (P ? 78 : 86) - 24} r={18} s={A.since('thru') - 3.75} reduced={A.reduced} />}
      </g>
      {recap > 0 && <RecapMontage A={A} P={P} />}
    </g>
  )
}

// ---------------------------------------------------------------------------------------------------------------------
// FULL 1.1 VIDEO, FIRST HALF (layer 1, layer 2, switch learning, ARP). Rebuilt after the first-half review (round 8):
// centred heroes, a set from the first frame, events instead of captions for payoffs, the hub and switch on one layout.
// Shared: Chip = multi-part travelling label (frames, ARP messages); MiniStack = the seven rows; edgeSeg = a path between
// two devices that stops at their edges (pads are each device's half-size plus half the chip).
const L1_BITS = '1011001011'
function Chip({ x, y, parts, h = 34, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  const total = parts.reduce((a, p) => a + p.w, 0) + (parts.length - 1) * 3
  // each part starts where the previous ones end
  const starts = parts.map((_, i) => -total / 2 + parts.slice(0, i).reduce((a, p) => a + p.w + 3, 0))
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {parts.map((p, i) => {
        const cx = starts[i]
        return (
          <g key={i}>
            <rect x={cx} y={-h / 2} width={p.w} height={h} rx="7" fill={p.c ? tint(p.c, 30) : 'var(--surface)'} stroke={p.c || 'var(--text-secondary)'} strokeWidth="2.5" />
            <Txt x={cx + p.w / 2} y={7} s={18} w={800} mono={p.mono}>{p.t}</Txt>
          </g>
        )
      })}
    </g>
  )
}
function MiniStack({ x, y, w, rh = 30, gap = 4, rowO = () => 1, bad }) {
  return (
    <g>
      {[7, 6, 5, 4, 3, 2, 1].map((n, i) => {
        const yy = y + i * (rh + gap)
        const isBad = bad && n === 1
        return (
          <g key={n} opacity={rowO(n)}>
            <rect x={x} y={yy} width={w} height={rh} rx="6" fill={isBad ? tint('var(--error)', 30) : tint(layerColor(n), 26)} stroke={isBad ? 'var(--error)' : layerColor(n)} strokeWidth={isBad ? 3 : 2} />
            <Txt x={x + 12} y={yy + rh / 2 + 7} s={20} w={800} anchor="start">{`${n} ${LAYER_NAMES[n]}`}</Txt>
            {isBad && <Txt x={x + w - 18} y={yy + rh / 2 + 8} s={22} w={900} fill="var(--error-text)">✕</Txt>}
          </g>
        )
      })}
    </g>
  )
}
function edgeSeg(a, b, pa, pb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1
  return [[a[0] + (dx / n) * pa, a[1] + (dy / n) * pa], [b[0] - (dx / n) * pb, b[1] - (dy / n) * pb]]
}
function Ring({ x, y, s, r = 30, color = 'var(--text-primary)', reduced }) {
  if (reduced || !(s >= 0 && s <= 0.7)) return null
  const p = easeOut(s / 0.7)
  return <circle cx={x} cy={y} r={r * (1 + 0.8 * p)} fill="none" stroke={color} strokeWidth={3 * (1 - p) + 1} opacity={1 - p} />
}
// the one layout every "star" scene shares (hub in layer 1, switch learning, ARP), so they read as the same place
// `wide` pulls the right column in for longer labels ("Records .10")
function starLayout(P, wide) {
  return P
    ? { mid: [270, 300], A: [270, 120], B: [100, 460], C: [270, 460], D: [440, 460], side: undefined }
    : { mid: [wide ? 450 : 480, 290], A: [150, 290], B: [wide ? 730 : 810, 140], C: [wide ? 730 : 810, 290], D: [wide ? 730 : 810, 440], side: 'right' }
}

function LayerOne({ A, P }) {
  const t = A.t, b = A.b
  const L = P
    ? { pc: [90, 300], sw: [440, 300], x0: 40, x1: 500, lanes: [240, 380, 520], digY: 140, gear: [[100, 115], [270, 115], [440, 115]], gearLab: 182, port: [270, 290], onTxt: [270, 384], stack: [120, 410, 300], cap: [270, 630] }
    : { pc: [130, 280], sw: [830, 280], x0: 260, x1: 900, lanes: [175, 295, 415], digY: 108, gear: [[240, 118], [480, 118], [720, 118]], gearLab: 192, port: [290, 380], onTxt: [445, 372], stack: [715, 270, 205], cap: [580, 490] }
  const S = starLayout(P)
  const cell = (L.x1 - L.x0) / L1_BITS.length
  const wireO = b === 0 ? 1 : b === 1 ? 1 - A.p('#1', 0.45) : 0
  const laneO = b === 1 ? A.p('#1', 0.45, 0.2) : b === 2 ? 1 : b === 3 ? 1 - A.p('#3', 0.45) : 0
  const fill = ['cu', 'fi', 'wi'].map(k => (b === 1 ? A.p(k, 0.7, 0, easeOut) : b >= 2 ? 1 : 0))
  const dimLanes = b === 2 ? 1 - 0.5 * A.p('idea', 0.4) * (1 - A.p('sig', 0.4)) : 1
  const hubO = b === 3 ? A.p('#3', 0.45, 0.3) : b === 4 ? 1 : b === 5 ? 1 - A.p('cab', 0.4) : 0
  const comes = b === 4 ? A.p('comes', 0.9, 0, easeInOut) : 0, rep = b === 4 ? A.p('rep', 0.9, 0, easeInOut) : 0
  const gearO = b >= 5 ? 1 : 0
  const ledOn = b === 5 && A.on('on') && !A.on('off')
  const stackIn = b === 5 ? A.p('off', 0.5) : b > 5 ? 1 : 0
  const above = b === 5 ? A.p('above', 0.6) : b > 5 ? 1 : 0
  const laneIcon = ['copper', 'fiber', 'radio'], laneLabels = ['Copper', 'Fiber', 'Wi-Fi']
  const waveColor = 'var(--text-primary)'
  const wave = i => {
    const ly = L.lanes[i]
    if (i === 0) {
      let d = ''
      L1_BITS.split('').forEach((c, k) => { const y = ly + (c === '1' ? -24 : 24); const x = L.x0 + k * cell; d += `${k ? 'L' : 'M'} ${x} ${y} L ${x + cell} ${y} ` })
      return <path d={d} fill="none" stroke={waveColor} strokeWidth="4" strokeLinejoin="round" />
    }
    if (i === 1) return <g>{L1_BITS.split('').map((c, k) => c === '1' && <rect key={k} x={L.x0 + k * cell + 6} y={ly - 11} width={cell - 12} height="22" rx="11" fill={waveColor} />)}</g>
    let pts = ''
    for (let x = L.x0; x <= L.x1; x += 3) { const k = Math.min(L1_BITS.length - 1, Math.floor((x - L.x0) / cell)); const amp = L1_BITS[k] === '1' ? 26 : 8; pts += `${x},${(ly - amp * Math.sin(((x - L.x0) / cell) * Math.PI * 4)).toFixed(1)} ` }
    return <polyline points={pts} fill="none" stroke={waveColor} strokeWidth="3" />
  }
  const span = L.sw[0] - L.pc[0] - 110
  return (
    <g>
      {wireO > 0 && (
        <g opacity={wireO}>
          <line x1={L.pc[0] + 40} y1={L.pc[1]} x2={L.sw[0] - 60} y2={L.sw[1]} stroke="var(--text-secondary)" strokeWidth="14" strokeLinecap="round" opacity="0.45" />
          <line x1={L.pc[0] + 40} y1={L.pc[1]} x2={L.sw[0] - 60} y2={L.sw[1]} stroke={layerColor(1)} strokeWidth="4" />
          <Device type="pc" x={L.pc[0]} y={L.pc[1]} label="Front desk" t={t} reduced={A.reduced} />
          <Device type="switch" x={L.sw[0]} y={L.sw[1]} label="Switch" labelSide="above" t={t} reduced={A.reduced} glow={bump(A.since('next'), 1)} glowColor="var(--success)" />
          <clipPath id="l1-wire"><rect x={L.pc[0] + 50} y={L.pc[1] - 60} width={span} height="80" /></clipPath>
          <g clipPath="url(#l1-wire)" opacity={A.p('bits', 0.4)}>
            {(L1_BITS + '10').split('').map((c, i) => {
              const x = L.pc[0] + 50 + ((i * ((span + 40) / 12) + (A.reduced ? 0 : t * 110)) % (span + 40)) - 20
              return <Txt key={i} x={x} y={L.pc[1] - 22} s={30} w={900} mono fill={c === '1' ? 'var(--text-primary)' : 'var(--text-secondary)'}>{c}</Txt>
            })}
          </g>
        </g>
      )}
      {laneO > 0 && (
        <g opacity={laneO}>
          {L1_BITS.split('').map((c, k) => <Txt key={k} x={L.x0 + k * cell + cell / 2} y={L.digY} s={24} w={900} mono fill={c === '1' ? 'var(--text-primary)' : 'var(--text-secondary)'}>{c}</Txt>)}
          {[0, 1, 2].map(i => (
            <g key={i} opacity={dimLanes}>
              <line x1={L.x0} y1={L.lanes[i]} x2={L.x1} y2={L.lanes[i]} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 8" opacity={0.5 * (1 - fill[i])} />
              <clipPath id={`l1-lane-${i}`}><rect x={L.x0 - 6} y={L.lanes[i] - 40} width={(L.x1 - L.x0 + 12) * fill[i]} height="80" /></clipPath>
              <g clipPath={`url(#l1-lane-${i})`}>{wave(i)}</g>
              <g opacity={0.35 + 0.65 * fill[i]}>
                <g transform={`translate(${P ? L.x0 + 24 : 82} ${P ? L.lanes[i] - 56 : L.lanes[i]}) scale(0.75)`}><MediaIcon kind={laneIcon[i]} t={t} reduced={A.reduced} /></g>
                <Txt x={P ? L.x0 + 62 : 120} y={P ? L.lanes[i] - 48 : L.lanes[i] + 8} s={22} w={800} anchor="start">{laneLabels[i]}</Txt>
              </g>
            </g>
          ))}
          {b === 2 && <Qmark x={(L.x0 + L.x1) / 2} y={L.digY - 48} s={A.p('idea', 0.35, 0, backOut)} o={1 - A.p('sig', 0.3)} />}
          {b === 2 && A.on('addr') && (
            <g opacity={A.p('addr', 0.35) * (1 - A.p('sig', 0.3, 0.6))}>
              <rect x={L.cap[0] - 130} y={L.cap[1] - 22} width="260" height="40" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" />
              <Txt x={L.cap[0]} y={L.cap[1] + 5} s={20} w={700} fill="var(--text-secondary)">To: Records server</Txt>
              <line x1={L.cap[0] - 110} y1={L.cap[1] - 2} x2={L.cap[0] + 110} y2={L.cap[1] - 2} stroke="var(--text-secondary)" strokeWidth="3" />
            </g>
          )}
        </g>
      )}
      {hubO > 0 && (
        <g opacity={hubO}>
          {['A', 'B', 'C', 'D'].map(k => <line key={k} x1={S.mid[0]} y1={S.mid[1]} x2={S[k][0]} y2={S[k][1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />)}
          <Device type="hub" x={S.mid[0]} y={S.mid[1]} label="Hub" labelSide={P ? 'right' : undefined} />
          {['A', 'B', 'C', 'D'].map((k, i) => <Device key={k} type="pc" x={S[k][0]} y={S[k][1]} label={`PC ${k}`} labelSide={i ? S.side : undefined} glow={i && b === 4 ? bump(A.since('every') - i * 0.12, 1.1) : 0} glowColor="var(--success)" t={t} reduced={A.reduced} />)}
          {b === 3 && A.on('send') && (() => { const [p0] = edgeSeg(S.A, S.mid, 46 + 40, 60); return <Chip x={p0[0]} y={p0[1] - (P ? 0 : 0)} parts={[{ t: 'data', w: 74, c: 'var(--warning)' }]} o={A.p('send', 0.4)} /> })()}
          {b === 4 && !A.on('rep') && (() => { const [x, y] = along(edgeSeg(S.A, S.mid, 86, 100), comes); return <Chip x={x} y={y} parts={[{ t: 'data', w: 74, c: 'var(--warning)' }]} /> })()}
          {b === 4 && A.on('rep') && ['B', 'C', 'D'].map((k, i) => {
            const [x, y] = along(edgeSeg(S.mid, S[k], 100, 86), rep)
            return (
              <g key={k}>
                <Chip x={x} y={y} parts={[{ t: 'data', w: 74, c: 'var(--warning)' }]} o={1 - A.p('rep', 0.3, 1.1)} />
                <Ring x={S[k][0]} y={S[k][1]} s={A.since('rep') - 0.9} reduced={A.reduced} />
              </g>
            )
          })}
          <Txt x={S.mid[0]} y={S.mid[1] + (P ? -56 : 104)} s={21} w={700} fill="var(--text-secondary)" o={b === 4 ? A.p('rep', 0.4) : 0}>repeats to every port</Txt>
        </g>
      )}
      {gearO > 0 && (
        <g>
          {[['cab', 'Cables'], ['con', 'Connectors'], ['rptr', 'Repeaters']].map(([k, label], i) => {
            const p = A.p(k, 0.4, 0, backOut)
            if (p <= 0) return null
            const [gx, gy] = L.gear[i]
            // phone: the icon row steps back on "link" so the link-light panel has the frame to itself
            const away = P ? 1 - 0.85 * A.p('link', 0.4) : 1
            return (
              <g key={k} opacity={Math.min(1, p) * away}>
                <g transform={`translate(${gx} ${gy}) scale(${Math.min(1.1, p) * (P ? 1.5 : 1.8)})`}>
                  {i === 0 && <MediaIcon kind="copper" />}
                  {i === 1 && <g><rect x="-16" y="-14" width="32" height="30" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />{[-10, -6, -2, 2, 6, 10].map(d => <line key={d} x1={d} y1="-12" x2={d} y2="-4" stroke="var(--warning)" strokeWidth="1.6" />)}<rect x="-6" y="16" width="12" height="8" rx="2" fill="var(--text-secondary)" /></g>}
                  {i === 2 && <g><rect x="-22" y="-14" width="44" height="28" rx="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" /><path d="M -38 0 L -24 0 M 24 0 L 38 0 M 32 -6 L 38 0 L 32 6" stroke="var(--text-primary)" strokeWidth="3" fill="none" strokeLinecap="round" /></g>}
                </g>
                <Txt x={gx} y={L.gearLab} s={22} w={800}>{label}</Txt>
              </g>
            )
          })}
          {A.on('link') && (
            <g opacity={A.p('link', 0.4)}>
              <Txt x={L.port[0]} y={L.port[1] - 78} s={22} w={800}>The switch port&apos;s link light</Txt>
              <rect x={L.port[0] - 130} y={L.port[1] - 62} width="260" height="124" rx="12" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
              <rect x={L.port[0] - 44} y={L.port[1] - 26} width="88" height="60" rx="4" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.5" />
              <rect x={L.port[0] - 16} y={L.port[1] + 24} width="32" height="10" fill="var(--text-secondary)" />
              {ledOn && <circle cx={L.port[0] + 82} cy={L.port[1] - 34} r="26" fill="var(--success)" opacity="0.25" />}
              <circle cx={L.port[0] + 82} cy={L.port[1] - 34} r="12" fill={ledOn ? 'var(--success)' : 'var(--background)'} stroke={ledOn ? 'var(--success)' : 'var(--text-secondary)'} strokeWidth="2.5" />
              <Txt x={L.onTxt[0]} y={L.onTxt[1]} s={21} w={800} anchor={P ? 'middle' : 'start'} o={A.p('on', 0.3) * (1 - A.p('off', 0.25))}>On: layer 1 is alive</Txt>
              <Txt x={L.onTxt[0]} y={L.onTxt[1]} s={21} w={800} anchor={P ? 'middle' : 'start'} fill="var(--error-text)" o={A.p('off', 0.3)}>Off: nothing above works</Txt>
            </g>
          )}
          {stackIn > 0 && <g opacity={stackIn}><MiniStack x={L.stack[0]} y={L.stack[1]} w={L.stack[2]} bad rowO={n => (n === 1 ? 1 : 1 - 0.7 * above)} /></g>}
        </g>
      )}
    </g>
  )
}

function FrameAnatomy({ A, P }) {
  const t = A.t, b = A.b
  const L = P
    ? { fy: 160, fh: 70, title: 104, hdr: [24, 190], data: [217, 210], chk: [430, 86], card: [270, 330], bytes: { x: 33, w: 74, g: 6, y: 330 }, cap1: 410, cap2: 446, br: 368, brLab: 404, dev: { y: 540, xs: [70, 170, 270, 370, 470] }, snd: [80, 470], rcv: [460, 470], fpY: 360, bin: [460, 590], mini: 0.5 }
    : { fy: 210, fh: 76, title: 148, hdr: [91, 300], data: [394, 340], chk: [737, 132], card: [480, 400], bytes: { x: 172, w: 96, g: 8, y: 330 }, cap1: 410, cap2: 452, br: 372, brLab: 408, dev: { y: 470, xs: [250, 365, 480, 595, 710] }, snd: [130, 400], rcv: [830, 400], fpY: 290, bin: [700, 478], mini: 0.42 }
  const c2 = layerColor(2)
  const frameX0 = L.hdr[0], frameX1 = L.chk[0] + L.chk[1], frameMid = (frameX0 + frameX1) / 2
  const seg = (x, w, label, c, o, extra = {}) => o > 0 && (
    <g opacity={o}>
      <rect x={x} y={L.fy - L.fh / 2} width={w} height={L.fh} rx="8" fill={tint(c, extra.hot ? 50 : 28)} stroke={extra.stroke || c} strokeWidth={extra.stroke ? 4 : 3} />
      <Txt x={x + w / 2} y={L.fy + 8} s={P ? 21 : 24} w={800}>{label}</Txt>
    </g>
  )
  const split = b >= 1 ? A.p('going', 0.5) : 0
  const bigO = b <= 5 ? 1 : b === 6 ? 1 - 0.7 * A.p('#6', 0.4) : 0.3
  const mac = ['00', '0C', '85', '9E', '22', '0A']
  const toBox = [L.hdr[0] + L.hdr[1] / 4, L.fy]
  const unfold = i => (b === 2 ? A.p('bits48', 0.6, i * 0.07, easeInOut) : b > 2 && b <= 5 ? 1 : 0)
  const bytesO = b >= 2 && b <= 5 ? (b === 5 ? 1 - A.p('#5', 0.4, 1.4) : 1) : 0
  const ff = mac.map((_, i) => (b === 4 ? A.p('allf', 0.3, i * 0.08) : b === 5 ? 1 : 0))
  const half = (i0, label, k, kl) => {
    const x0 = L.bytes.x + i0 * (L.bytes.w + L.bytes.g), x1 = x0 + 3 * L.bytes.w + 2 * L.bytes.g
    const o = b === 3 ? A.p(k, 0.35) : 0
    return o > 0 && (
      <g opacity={o}>
        <path d={`M ${x0} ${L.br - 8} L ${x0} ${L.br} L ${x1} ${L.br} L ${x1} ${L.br - 8}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
        <Txt x={(x0 + x1) / 2} y={L.brLab} s={P ? 19 : 21} w={800} o={A.p(kl, 0.35)}>{label}</Txt>
      </g>
    )
  }
  const fp = (x, y, o, rot, bad) => o > 0 && (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <circle r="34" fill="var(--surface)" stroke={bad ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="2.5" />
      {[8, 15, 22].map(r => <path key={r} d={`M ${-r} 4 A ${r} ${r} 0 0 1 ${r} 4`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />)}
      <line x1="0" y1="4" x2="0" y2="22" stroke="var(--text-primary)" strokeWidth="2.5" />
    </g>
  )
  // b6–b7: a small copy of the frame travels from a sender to a receiver; it's hit on the way and fails the check
  const fcsO = b === 6 ? A.p('#6', 0.5, 0.3) : b === 7 ? 1 : 0
  const travel = b === 6 ? 0.62 * A.p('leaves', 2.4, 0, easeInOut) : b === 7 ? mix(0.62, 1, A.p('again', 0.9, 0, easeInOut)) : 0
  const hit = b === 6 ? A.p('leaves', 0.25, 1.5) : b === 7 ? 1 : 0
  const drop = b === 7 ? A.p('drop', 0.8, 0, easeIn) : 0
  const cableX0 = L.snd[0] + 50, cableX1 = L.rcv[0] - 50
  const miniW = (frameX1 - frameX0) * L.mini
  const mx = mix(cableX0 + miniW / 2, cableX1 - miniW / 2, travel), my = L.snd[1] - 40 + (L.bin[1] - L.snd[1] + 40) * drop
  const miniX = mx + (L.bin[0] - mx) * drop
  return (
    <g>
      <g opacity={bigO}>
        <rect x={frameX0} y={L.fy - L.fh / 2} width={frameX1 - frameX0} height={L.fh} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 7" opacity={0.6 * (1 - A.p('chk', 0.4))} />
        <Txt x={P ? frameMid : frameX0 + 22} y={L.fy + 8} s={P ? 21 : 23} w={800} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={b === 0 ? 1 - A.p('hdr', 0.3) : 0}>Layer 2 · Data link</Txt>
        <Txt x={frameMid} y={L.title} s={P ? 27 : 30} w={900} o={A.p('frames', 0.4)}>Layer 2 frame</Txt>
        {split < 1 && seg(L.hdr[0], L.hdr[1], 'Header', c2, A.p('hdr', 0.4) * (1 - split))}
        {split > 0 && seg(L.hdr[0], L.hdr[1] / 2 - 2, 'To', c2, split, { hot: (b === 1 && !A.on('came')) || b === 2 })}
        {split > 0 && seg(L.hdr[0] + L.hdr[1] / 2 + 2, L.hdr[1] / 2 - 2, 'From', c2, b >= 1 ? A.p('came', 0.4) : 0)}
        {seg(L.data[0], L.data[1], 'Data', 'var(--warning)', A.p('data', 0.4))}
        {seg(L.chk[0], L.chk[1], 'Check', c2, A.p('chk', 0.4), { stroke: b >= 6 ? 'var(--text-primary)' : null })}
      </g>
      {b === 1 && A.on('mac') && (
        <g opacity={A.p('mac', 0.4)}>
          <path d={`M ${L.hdr[0]} ${L.fy + L.fh / 2 + 8} L ${L.hdr[0]} ${L.fy + L.fh / 2 + 16} L ${L.hdr[0] + L.hdr[1]} ${L.fy + L.fh / 2 + 16} L ${L.hdr[0] + L.hdr[1]} ${L.fy + L.fh / 2 + 8}`} fill="none" stroke={c2} strokeWidth="2.5" />
          <Txt x={L.hdr[0] + L.hdr[1] / 2} y={L.fy + L.fh / 2 + 44} s={22} w={800} fill={c2}>MAC addresses</Txt>
        </g>
      )}
      {b === 1 && A.on('card') && (
        <g opacity={A.p('card', 0.4)} transform={`translate(${L.card[0]} ${L.card[1]})`}>
          <rect x="-110" y="-46" width="220" height="84" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <rect x="-72" y="38" width="144" height="12" fill="var(--warning)" opacity="0.6" />
          <rect x="-90" y="-30" width="52" height="40" rx="4" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={26} y={-6} s={20} w={800}>Network card</Txt>
          <Txt x={0} y={82} s={21} w={700} fill="var(--text-secondary)" o={A.p('fac', 0.4)}>MAC set at the factory</Txt>
        </g>
      )}
      {bytesO > 0 && (
        <g opacity={bytesO}>
          {b === 2 && unfold(0) < 1 && <path d={`M ${L.hdr[0]} ${L.fy + L.fh / 2} L ${L.hdr[0] + L.hdr[1] / 2} ${L.fy + L.fh / 2} L ${L.bytes.x + 6 * (L.bytes.w + L.bytes.g)} ${L.bytes.y - 26} L ${L.bytes.x} ${L.bytes.y - 26} Z`} fill={c2} opacity={0.12 * (1 - unfold(5))} />}
          {mac.map((h, i) => {
            const u = unfold(i)
            const sx = L.bytes.x + i * (L.bytes.w + L.bytes.g)
            const x = mix(toBox[0] - L.bytes.w / 2, sx, u), y = mix(toBox[1], L.bytes.y, u)
            const f = ff[i]
            const flipS = f > 0 && f < 1 ? Math.abs(1 - 2 * f) : 1
            return u > 0 && (
              <g key={i} opacity={Math.min(1, u * 2)} transform={`translate(${x + L.bytes.w / 2} ${y}) scale(${mix(0.4, 1, u)} ${mix(0.4, 1, u) * flipS}) translate(${-(x + L.bytes.w / 2)} ${-y})`}>
                <rect x={x} y={y - 26} width={L.bytes.w} height="52" rx="6" fill={tint(f >= 0.5 ? 'var(--text-primary)' : c2, f >= 0.5 ? 18 : 24)} stroke={f >= 0.5 ? 'var(--text-primary)' : c2} strokeWidth="2.5" />
                <Txt x={x + L.bytes.w / 2} y={y + 9} s={P ? 24 : 28} w={800} mono>{f >= 0.5 ? 'FF' : h}</Txt>
              </g>
            )
          })}
          {b === 2 && <Txt x={P ? 270 : 480} y={L.cap1} s={P ? 21 : 24} w={800} o={A.p('bits48', 0.4, 0.5)}>{`48 bits${A.on('twelve') ? ' = 12 hex digits' : ''}`}</Txt>}
          {b === 2 && <Txt x={P ? 270 : 480} y={L.cap2} s={P ? 19 : 22} w={700} fill="var(--text-secondary)" o={A.p('hex', 0.4)}>{P ? '0–9, then A–F · 1 digit = 4 bits' : 'Hex counts 0–9, then A–F · one digit = 4 bits'}</Txt>}
          {half(0, P ? 'Who made it' : 'Company that made it', 'first', 'made')}
          {half(3, 'This one card', 'second', 'one')}
          {b === 4 && <Txt x={P ? 270 : 480} y={L.brLab} s={P ? 24 : 26} w={900} o={A.p('every', 0.35)}>{A.on('bc') ? 'Broadcast: everyone' : 'Everyone'}</Txt>}
        </g>
      )}
      {b === 5 && L.dev.xs.map((x, i) => {
        const k = A.p('read', 0.7, i * 0.06, easeInOut)
        const [cx, cy] = [mix(P ? 270 : 480, x, k), mix(L.bytes.y + 30, L.dev.y - 40, k)]
        return (
          <g key={i} opacity={1 - A.p('#6', 0.3)}>
            <Device type="pc" x={x} y={L.dev.y} s={0.75} glow={bump(A.since('read') - 0.7 - i * 0.06, 1.1)} glowColor="var(--success)" t={t} reduced={A.reduced} />
            {k > 0 && k < 1 && <Chip x={cx} y={cy} parts={[{ t: 'FF', w: 44, c: 'var(--text-primary)', mono: true }]} s={0.8} />}
            <Ring x={x} y={L.dev.y} r={26} s={A.since('read') - 0.7 - i * 0.06} reduced={A.reduced} />
          </g>
        )
      })}
      {fcsO > 0 && (
        <g opacity={fcsO}>
          <line x1={cableX0} y1={L.snd[1]} x2={cableX1} y2={L.rcv[1]} stroke="var(--text-secondary)" strokeWidth="5" opacity="0.6" />
          <Device type="pc" x={L.snd[0]} y={L.snd[1]} label="Sender" t={t} reduced={A.reduced} />
          <Device type="pc" x={L.rcv[0]} y={L.rcv[1]} label="Receiver" t={t} reduced={A.reduced} />
          {fp(L.snd[0], L.fpY, b === 6 ? A.p('fp', 0.4) : 1, 0, false)}
          <Txt x={L.snd[0]} y={L.fpY + 54} s={20} w={700} fill="var(--text-secondary)" o={b === 6 ? A.p('fp', 0.4) : 1}>sent</Txt>
          {b === 7 && fp(L.rcv[0], L.fpY, A.p('again', 0.4, 0.8), 40, A.on('nomatch'))}
          {b === 7 && <Txt x={L.rcv[0]} y={L.fpY + 54} s={20} w={700} fill={A.on('nomatch') ? 'var(--error-text)' : 'var(--text-secondary)'} o={A.p('again', 0.4, 0.8)}>arrived</Txt>}
          {b === 7 && <Txt x={(L.snd[0] + L.rcv[0]) / 2} y={L.fpY + 12} s={40} w={900} fill="var(--error-text)" o={A.p('nomatch', 0.35)}>≠</Txt>}
          {b === 7 && A.on('drop') && (
            <g opacity={A.p('drop', 0.3)} transform={`translate(${L.bin[0]} ${L.bin[1]})`}>
              <path d="M -26 -18 L 26 -18 L 20 28 L -20 28 Z" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
              <line x1="-30" y1="-24" x2="30" y2="-24" stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          <g opacity={1 - drop} transform={`translate(${miniX} ${my}) rotate(${25 * drop}) scale(${L.mini * (1 - 0.4 * drop)})`}>
            {[['To', L.hdr[0], L.hdr[1] / 2 - 2, c2], ['From', L.hdr[0] + L.hdr[1] / 2 + 2, L.hdr[1] / 2 - 2, c2], ['Data', L.data[0], L.data[1], 'var(--warning)'], ['Check', L.chk[0], L.chk[1], c2]].map(([lab, x, w, c]) => (
              <rect key={lab} x={x - frameMid} y={-L.fh / 2} width={w} height={L.fh} rx="8" fill={tint(c, 32)} stroke={c} strokeWidth="5" />
            ))}
            {hit > 0 && <rect x={L.data[0] - frameMid + L.data[1] * 0.62} y={-L.fh / 2 + 6} width="34" height={L.fh - 12} rx="4" fill="var(--error)" opacity={hit} />}
          </g>
          {b === 6 && hit > 0 && hit < 1 && <path transform={`translate(${mx} ${my - 70})`} d="M 6 -26 L -10 4 L 2 4 L -6 30 L 14 -4 L 2 -4 Z" fill="var(--error)" opacity={1 - hit * 0.4} />}
        </g>
      )}
    </g>
  )
}

function SwitchLearn({ A, P }) {
  const t = A.t, b = A.b
  const S = starLayout(P)
  const T = P ? { x: 60, y: 545, w: 420, h: 112 } : { x: 46, y: 388, w: 260, h: 128 }
  const ports = { A: 1, B: 2, C: 3, D: 4 }
  const sc = P ? 1 : 0.8
  const path = (from, to, fromSw) => edgeSeg(from, to, (fromSw ? 60 : 46) + 62, (fromSw ? 46 : 60) + 62)
  const chipAB = [{ t: 'To B', w: 64, c: layerColor(2) }, { t: 'From A', w: 84 }]
  const chipBA = [{ t: 'To A', w: 64, c: layerColor(2) }, { t: 'From B', w: 84 }]
  const row1 = b === 2 ? A.p('note', 0.7, 0, easeInOut) : b > 2 ? 1 : 0
  const row2 = b === 3 ? A.p('learnB', 0.7, 0, easeInOut) : b > 3 ? 1 : 0
  const tableO = b === 1 ? A.p('table', 0.4) : b > 1 ? 1 : 0
  const priv = b >= 4 ? A.p('priv', 0.4) : 0
  const split = b >= 5 ? A.p('beats', 0.5) : 0
  const linkO = k => (priv > 0 && (k === 'C' || k === 'D') ? 1 - 0.65 * priv : 1)
  const mv = (k, d = 0.9) => A.p(k, d, 0, easeInOut)
  const rowPos = n => (P ? [T.x + (n === 1 ? 110 : 310), T.y + 76] : [T.x + T.w / 2, T.y + 56 + (n - 1) * 36])
  const rowTxt = (n, p, label) => {
    if (p <= 0) return null
    const [tx, ty] = rowPos(n)
    const x = mix(S.mid[0], tx, p), y = mix(S.mid[1], ty, p)
    return <Txt key={n} x={x} y={y + 8} s={22} w={800} o={Math.min(1, p * 3)}>{label}</Txt>
  }
  const mini = (cx, cy, kind, lit) => (
    <g>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], i) => {
        const pc = [cx + dx * (P ? 150 : 140), cy + dy * (P ? 70 : 90)]
        const on = lit.includes(i)
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={pc[0]} y2={pc[1]} stroke={on && i ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={on && i ? 4 : 3} opacity={on && i ? 1 : 0.5} strokeDasharray={on && i ? '10 7' : undefined} strokeDashoffset={-t * 40} />
            <Device type="pc" x={pc[0]} y={pc[1]} s={0.6} glow={on && i ? 1 : 0} glowColor="var(--success)" t={t} reduced={A.reduced} />
          </g>
        )
      })}
      <Device type={kind} x={cx} y={cy} s={0.85} />
    </g>
  )
  return (
    <g>
      <g opacity={1 - split}>
        {['A', 'B', 'C', 'D'].map(k => (
          <g key={k} opacity={linkO(k)}>
            <line x1={S.mid[0]} y1={S.mid[1]} x2={S[k][0]} y2={S[k][1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
            {(() => { const [x, y] = along([S.mid, S[k]], 0.42); return <g><circle cx={x} cy={y} r="15" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" /><Txt x={x} y={y + 7} s={19} w={800}>{ports[k]}</Txt></g> })()}
          </g>
        ))}
        {b === 0 && A.on('only') && <line x1={S.mid[0]} y1={S.mid[1]} x2={S.B[0]} y2={S.B[1]} stroke="var(--text-primary)" strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={-t * 40} opacity={A.p('only', 0.3)} />}
        {priv > 0 && ['A', 'B'].map((k, i) => {
          const ph = A.reduced ? 0.5 : (t * 0.8 + i * 0.5) % 1
          const [x, y] = along(i ? [S.mid, S[k]] : [S[k], S.mid], ph)
          return <circle key={k} cx={x} cy={y} r="7" fill="var(--text-primary)" opacity={priv} />
        })}
        <Device type="switch" x={S.mid[0]} y={S.mid[1]} label="Switch" labelSide={P ? 'right' : undefined} t={t} reduced={A.reduced} />
        {['A', 'B', 'C', 'D'].map((k, i) => (
          <g key={k} opacity={linkO(k)}>
            <Device type="pc" x={S[k][0]} y={S[k][1]} label={`PC ${k}`} labelSide={i ? S.side : undefined} t={t} reduced={A.reduced} glow={k === 'B' && b === 3 ? bump(A.since('flood') - 0.9, 1) : k === 'A' && b === 4 ? bump(A.since('onlyA') - 0.9, 1) : 0} glowColor="var(--success)" />
          </g>
        ))}
        {b === 0 && A.on('reads') && <Chip x={S.mid[0]} y={S.mid[1] - (P ? 78 : 92)} parts={chipAB} s={sc} o={A.p('reads', 0.4)} />}
        {b === 2 && A.on('send') && (() => { const [x, y] = along(path(S.A, S.mid, false), mv('send')); return <Chip x={x} y={y} parts={chipAB} s={sc} o={1 - A.p('note', 0.3, 0.4)} /> })()}
        {b === 3 && A.on('flood') && !A.on('ans') && ['B', 'C', 'D'].map(k => { const [x, y] = along(path(S.mid, S[k], true), mv('flood')); return <g key={k}><Chip x={x} y={y} parts={chipAB} s={sc} o={k === 'B' ? 1 : 1 - A.p('flood', 0.4, 1.1)} /><Ring x={S[k][0]} y={S[k][1]} s={A.since('flood') - 0.9} reduced={A.reduced} /></g> })}
        {b === 3 && A.on('flood') && ['C', 'D'].map(k => <Txt key={k} x={S[k][0]} y={S[k][1] - 50} s={19} w={700} fill="var(--text-secondary)" o={A.p('flood', 0.3, 1.0) * (1 - A.p('ans', 0.3))}>not for me</Txt>)}
        {b === 3 && A.on('ans') && (() => { const [x, y] = along(path(S.B, S.mid, false), mv('ans')); return <Chip x={x} y={y} parts={chipBA} s={sc} o={1 - A.p('learnB', 0.3, 0.4)} /> })()}
        {b === 4 && (() => { const [x, y] = along(path(S.mid, S.A, true), mv('onlyA')); return <Chip x={x} y={y} parts={chipBA} s={sc} o={A.p('onlyA', 0.2) * (1 - A.p('onlyA', 0.3, 1.2))} /> })()}
        {tableO > 0 && (
          <g opacity={tableO}>
            <rect x={T.x} y={T.y} width={T.w} height={T.h} rx="12" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2" />
            <Txt x={T.x + T.w / 2} y={T.y + 30} s={21} w={900}>MAC address table</Txt>
            {b === 1 && <Txt x={T.x + T.w / 2} y={T.y + (P ? 80 : 76)} s={20} w={700} fill="var(--text-secondary)" o={A.p('empty', 0.4)}>(empty)</Txt>}
          </g>
        )}
        {rowTxt(1, row1, 'MAC A → port 1')}
        {rowTxt(2, row2, 'MAC B → port 2')}
      </g>
      {split > 0 && (
        <g opacity={split}>
          {P ? (
            <>
              <Txt x={270} y={78} s={24} w={900}>Hub</Txt>
              {mini(270, 190, 'hub', [0, 1, 2, 3])}
              <Txt x={270} y={318} s={20} w={700} fill="var(--text-secondary)">everyone gets it</Txt>
              <Txt x={270} y={392} s={24} w={900}>Switch</Txt>
              {mini(270, 500, 'switch', [0, 1])}
              <Txt x={270} y={628} s={20} w={700} fill="var(--text-secondary)">only the right port</Txt>
            </>
          ) : (
            <>
              <line x1="480" y1="70" x2="480" y2="470" stroke="var(--border)" strokeWidth="2" />
              <Txt x={250} y={92} s={28} w={900}>Hub</Txt>
              {mini(250, 270, 'hub', [0, 1, 2, 3])}
              <Txt x={250} y={460} s={22} w={700} fill="var(--text-secondary)">everyone gets it</Txt>
              <Txt x={710} y={92} s={28} w={900}>Switch</Txt>
              {mini(710, 270, 'switch', [0, 1])}
              <Txt x={710} y={460} s={22} w={700} fill="var(--text-secondary)">only the right port</Txt>
            </>
          )}
          <Burst x={P ? 270 : 710} y={P ? 500 : 270} r={30} s={A.since('beats') - 0.35} reduced={A.reduced} />
        </g>
      )}
    </g>
  )
}

function ArpAsk({ A, P }) {
  const t = A.t, b = A.b
  const S = starLayout(P, true)
  const L = P
    ? { think: [405, 215], card: [270, 610], cache: [270, 610], cardIp: [[270, 200], [270, 380]], ipList: [270, 300], recap: null }
    : { think: [190, 150], card: [410, 478], cache: [190, 430], cardIp: [[480, 170], [480, 330]], ipList: [480, 260], recap: null }
  const lanO = b >= 2 ? (b === 2 ? A.p('#2', 0.5) : b === 6 ? 1 - A.p('r1', 0.45) : 1) : 0
  // named like the Lab 2 topology (ExamRoom .12, router R1 .1), so the Simulation-mode run looks like the video
  const devs = [['B', 'Records .10', 'server'], ['C', 'Exam room .12', 'pc'], ['D', 'Router R1 .1', 'router']]
  const pad = (k, isMid) => (isMid ? 60 : k === 'B' ? 40 : 46) + 40
  const seg = (a, ka, c, kc) => edgeSeg(a, c, pad(ka, ka === 'mid'), pad(kc, kc === 'mid'))
  const toSw = b === 3 ? A.p('bc', 0.8, 0, easeInOut) : b > 3 ? 1 : 0
  const fan = b === 3 ? A.p('bc', 0.9, 0.8, easeInOut) : b > 3 ? 1 : 0
  const reply = b === 4 ? A.p('answers', 1.4, 0, easeInOut) : b > 4 ? 1 : 0
  const go = b === 5 ? A.p('go', 1.4, 0, easeInOut) : 0
  const card = b === 3 ? { o: A.p('arp', 0.35), lines: [`ARP request · To: FF:FF:FF:FF:FF:FF`, A.on('tell') ? 'Who has .10? Tell .11' : A.on('who') ? 'Who has .10?' : ''] }
    : b === 4 ? { o: A.p('me', 0.35), lines: ['ARP reply · straight back to .11', 'That\'s me: 00:0C:85:9E:22:0A'] } : null
  const thinkO = b === 2 ? A.p('ip', 0.4) : b === 3 ? 1 - A.p('#3', 0.4, 0.6) : 0
  const cacheO = b === 5 ? A.p('cache', 0.4) : 0
  const idCard = (i, [x, y], title, value, note, o) => o > 0 && (
    <g key={i} opacity={o} transform={`translate(${x} ${y})`}>
      <rect x={P ? -235 : -300} y="-56" width={P ? 470 : 600} height="112" rx="16" fill="var(--surface)" stroke={layerColor(i ? 3 : 2)} strokeWidth="3" />
      <rect x={P ? -235 : -300} y="-56" width="12" height="112" rx="4" fill={layerColor(i ? 3 : 2)} />
      <Txt x={P ? -210 : -270} y={-18} s={P ? 21 : 23} w={900} anchor="start">{title}</Txt>
      <Txt x={P ? -210 : -270} y={14} s={P ? 20 : 22} w={800} anchor="start" mono>{value}</Txt>
      <Txt x={P ? -210 : -270} y={42} s={P ? 19 : 20} w={700} anchor="start" fill="var(--text-secondary)">{note}</Txt>
    </g>
  )
  const recapPanel = (i, k, caption, pic) => {
    const p = A.p(k, 0.45, 0, backOut)
    if (p <= 0) return null
    const box = P ? { x: 20, y: 30 + i * 212, w: 500, h: 196 } : { x: 28 + i * 306, y: 96, w: 292, h: 330 }
    const vc = P ? [box.x + 140, box.y + box.h / 2] : [box.x + box.w / 2, box.y + 130]
    const lines = wrapText(caption, P ? 14 : 20)
    return (
      <g key={k} opacity={Math.min(1, p)} transform={`translate(${box.x + box.w / 2} ${box.y + box.h / 2}) scale(${0.9 + 0.1 * Math.min(1.1, p)}) translate(${-(box.x + box.w / 2)} ${-(box.y + box.h / 2)})`}>
        <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="18" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        {pic(vc[0], vc[1])}
        {lines.map((l, j) => <Txt key={l} x={P ? box.x + 290 : box.x + box.w / 2} y={P ? box.y + box.h / 2 - (lines.length - 1) * 15 + j * 30 + 8 : box.y + 260 + j * 30} s={P ? 21 : 23} w={800} anchor={P ? 'start' : 'middle'}>{l}</Txt>)}
      </g>
    )
  }
  return (
    <g>
      {b === 0 && idCard(0, L.cardIp[0], 'MAC address', '00:0C:85:4A:11:0B', 'the card\'s factory ID · local network only', A.p('#0', 0.4))}
      {b === 0 && idCard(1, L.cardIp[1], 'IP address · layer 3', '192.168.10.11', 'like a street address · works across networks', A.p('idIp', 0.4))}
      {b === 0 && A.on('across') && (
        <g opacity={A.p('across', 0.4)} transform={`translate(${P ? 270 : 840} ${P ? 500 : 330})`}>
          {P ? <><Device type="cloud" x={-90} y={0} s={0.7} /><Txt x={0} y={8} s={26} w={900}>⇄</Txt><Device type="cloud" x={90} y={0} s={0.7} /></> : <Device type="cloud" x={0} y={0} s={0.8} />}
        </g>
      )}
      {b === 1 && (
        <g opacity={A.p('#1', 0.4)} transform={`translate(${L.ipList[0]} ${L.ipList[1]})`}>
          <rect x={P ? -235 : -290} y="-90" width={P ? 470 : 580} height="180" rx="16" fill="var(--surface)" stroke={layerColor(3)} strokeWidth="2.5" />
          {[['Records server', '192.168.10.', '10', 'ten'], ['Front desk PC', '192.168.10.', '11', 'eleven']].map(([who, pre, last, k], i) => {
            const y = -30 + i * 64
            return (
              <g key={who}>
                <Txt x={P ? -210 : -260} y={y} s={P ? 20 : 22} w={800} anchor="start" fill="var(--text-secondary)">{who}</Txt>
                <Txt x={P ? 120 : 190} y={y + (P ? 30 : 0)} s={P ? 24 : 26} w={800} anchor="end" mono o={1 - 0.7 * A.p('same', 0.5)}>{pre}</Txt>
                <Txt x={P ? 120 : 190} y={y + (P ? 30 : 0)} s={P ? 24 : 26} w={900} anchor="start" mono fill={A.on(k) ? layerColor(3) : 'var(--text-primary)'}>{last}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {lanO > 0 && (
        <g opacity={lanO}>
          {['A', 'B', 'C', 'D'].map(k => <line key={k} x1={S.mid[0]} y1={S.mid[1]} x2={S[k][0]} y2={S[k][1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />)}
          <Device type="switch" x={S.mid[0]} y={S.mid[1]} label="Switch" labelSide={P ? 'right' : undefined} t={t} reduced={A.reduced} />
          <Device type="pc" x={S.A[0]} y={S.A[1]} label="Front desk .11" t={t} reduced={A.reduced} labelSide={P ? 'right' : undefined} glow={b === 4 ? bump(A.since('answers') - 1.4, 1) : 0} glowColor="var(--success)" />
          {devs.map(([k, label, type], i) => (
            <g key={k}>
              <Device type={type} x={S[k][0]} y={S[k][1]} label={label} labelSide={S.side} fs={P ? 19 : 21} t={t} reduced={A.reduced} />
              {b === 3 && <Ring x={S[k][0]} y={S[k][1]} s={A.since('bc') - 1.7 - i * 0.05} reduced={A.reduced} />}
              {b === 4 && k === 'B' && <circle cx={S[k][0]} cy={S[k][1] - 4} r={46} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.p('answers', 0.3) * (1 - A.p('me', 0.4, 1.5))} />}
              {b === 4 && k !== 'B' && <Txt x={S[k][0]} y={S[k][1] - 50} s={19} w={700} fill="var(--text-secondary)" o={A.p('hears', 0.3, 0.4) * (1 - A.p('me', 0.3, 1.5))}>not me</Txt>}
            </g>
          ))}
          {b === 3 && A.on('bc') && toSw < 1 && (() => { const [x, y] = along(seg(S.A, 'A', S.mid, 'mid'), toSw); return <Chip x={x} y={y} parts={[{ t: 'FF:FF…', w: 96, c: layerColor(2), mono: true }]} /> })()}
          {b === 3 && toSw >= 1 && fan < 1 && devs.map(([k]) => { const [x, y] = along(seg(S.mid, 'mid', S[k], k), fan); return <Chip key={k} x={x} y={y} parts={[{ t: 'FF:FF…', w: 96, c: layerColor(2), mono: true }]} s={0.85} /> })}
          {b === 4 && A.on('answers') && reply < 1 && (() => { const pts = [seg(S.B, 'B', S.mid, 'mid')[0], S.mid, seg(S.mid, 'mid', S.A, 'A')[1]]; const [x, y] = along(pts, reply); return <Chip x={x} y={y} parts={[{ t: 'Reply', w: 84, c: layerColor(2) }]} /> })()}
          {b === 5 && A.on('go') && go < 1 && (() => { const pts = [seg(S.A, 'A', S.mid, 'mid')[0], S.mid, seg(S.mid, 'mid', S.B, 'B')[1]]; const [x, y] = along(pts, go); return <Chip x={x} y={y} parts={[{ t: 'Frame to 9E:22:0A', w: 196, c: layerColor(2), mono: true }]} s={0.85} /> })()}
        </g>
      )}
      {thinkO > 0 && (
        <g opacity={thinkO}>
          <rect x={L.think[0] - 110} y={L.think[1] - 44} width="220" height="84" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={L.think[0] - 90} y={L.think[1] - 10} s={22} w={800} anchor="start">IP: .10 ✓</Txt>
          <Txt x={L.think[0] - 90} y={L.think[1] + 24} s={22} w={800} anchor="start" o={A.p('mac', 0.35)}>MAC: ?</Txt>
          {b === 2 && <circle cx={L.think[0] + 34} cy={L.think[1] + 16} r={22 + 4 * bump(A.since('where'), 0.6)} fill="none" stroke="var(--warning)" strokeWidth="3" opacity={A.p('where', 0.3)} />}
        </g>
      )}
      {card && card.o > 0 && (
        <g opacity={card.o}>
          <rect x={L.card[0] - (P ? 240 : 270)} y={L.card[1] - 40} width={P ? 480 : 540} height="80" rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={L.card[0]} y={L.card[1] - 8} s={P ? 19 : 21} w={800} fill="var(--text-secondary)" mono={false}>{card.lines[0]}</Txt>
          {card.lines[1] && <Txt x={L.card[0]} y={L.card[1] + 24} s={P ? 19 : 22} w={900} mono={b === 4}>{card.lines[1]}</Txt>}
        </g>
      )}
      {cacheO > 0 && (
        <g opacity={cacheO}>
          <rect x={L.cache[0] - (P ? 220 : 150)} y={L.cache[1] - 40} width={P ? 440 : 300} height="84" rx="12" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={L.cache[0]} y={L.cache[1] - 10} s={20} w={800} fill="var(--text-secondary)">ARP cache</Txt>
          <Txt x={L.cache[0]} y={L.cache[1] + 22} s={P ? 20 : 19} w={800} mono>.10 → 00:0C:85:9E:22:0A</Txt>
        </g>
      )}
      {b === 6 && (
        <g>
          {recapPanel(0, 'r1', 'Layer 1: bits on the wire', (x, y) => { let d = ''; '101100'.split('').forEach((c, k) => { const yy = y + (c === '1' ? -16 : 16); const xx = x - 90 + k * 30; d += `${k ? 'L' : 'M'} ${xx} ${yy} L ${xx + 30} ${yy} ` }); return <path d={d} fill="none" stroke="var(--text-primary)" strokeWidth="4" /> })}
          {recapPanel(1, 'r2', 'Layer 2: frames + MAC addresses', (x, y) => (
            <g>{[['To', 42, layerColor(2)], ['From', 54, layerColor(2)], ['Data', 64, 'var(--warning)'], ['✓', 30, layerColor(2)]].reduce((acc, [lab, w, c]) => { acc.els.push(<g key={lab}><rect x={acc.x} y={y - 20} width={w} height="40" rx="6" fill={tint(c, 32)} stroke={c} strokeWidth="2.5" /><Txt x={acc.x + w / 2} y={y + 7} s={19} w={800}>{lab}</Txt></g>); acc.x += w + 3; return acc }, { x: x - 100, els: [] }).els}</g>
          ))}
          {recapPanel(2, 'r3', 'ARP: IP address → MAC address', (x, y) => (
            <g>
              <rect x={x - 100} y={y - 44} width="200" height="34" rx="17" fill="var(--surface)" stroke={layerColor(3)} strokeWidth="2.5" />
              {/* "another network → ask for the router": the question changes on "router's" and the gateway appears */}
              <Txt x={x} y={y - 20} s={19} w={800} o={1 - A.p('gw', 0.3)}>Who has .10?</Txt>
              <Txt x={x} y={y - 20} s={19} w={800} o={A.p('gw', 0.3, 0.2)}>Who has .1?</Txt>
              {!P && A.on('gw') && <g opacity={A.p('gw', 0.4, 0.2)}><Device type="router" x={x - 60} y={y - 92} s={0.55} label="Gateway .1" labelSide="right" fs={19} /></g>}
              <rect x={x - 100} y={y + 8} width="200" height="34" rx="17" fill="var(--surface)" stroke={layerColor(2)} strokeWidth="2.5" />
              <Txt x={x} y={y + 32} s={19} w={800}>That&apos;s me</Txt>
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------------------------------------------------
// FULL 1.1 VIDEO, SECOND HALF (layer 3, layer 4, layers 5–7, unwrapping, troubleshooting, OSI vs TCP/IP, final recap).
// Same rules as the first half: the set is drawn from the first frame, one main thing moves at a time, and nothing appears
// before its word is spoken.

function Pill({ x, y, text, o = 1, s = 21, c = 'var(--text-secondary)', fill = 'var(--surface)', anchor = 'middle', w }) {
  if (o <= 0.001) return null
  const width = w || Math.round(String(text).length * s * 0.56 + 28)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2
  return (
    <g opacity={o}>
      <rect x={x0} y={y - s * 0.95} width={width} height={s * 1.55} rx={s * 0.75} fill={fill} stroke={c} strokeWidth="2" />
      <Txt x={x0 + width / 2} y={y + s * 0.12} s={s} w={800}>{text}</Txt>
    </g>
  )
}
function Check({ x, y, o = 1, s = 1, bad }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="16" fill="var(--background)" stroke={bad ? 'var(--error)' : 'var(--text-primary)'} strokeWidth="3" />
      <Txt x={0} y={7} s={19} w={900} fill={bad ? 'var(--error-text)' : 'var(--text-primary)'}>{bad ? '✕' : '✓'}</Txt>
    </g>
  )
}
function Arrow({ x1, y1, x2, y2, p = 1, c = 'var(--text-primary)', w = 3, label, ls = 20, lo = 1, dash }) {
  if (p <= 0.001) return null
  const ex = mix(x1, x2, p), ey = mix(y1, y2, p)
  const a = Math.atan2(y2 - y1, x2 - x1)
  const hx = ex - 14 * Math.cos(a), hy = ey - 14 * Math.sin(a)
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M ${ex} ${ey} L ${hx - 8 * Math.sin(a)} ${hy + 8 * Math.cos(a)} L ${hx + 8 * Math.sin(a)} ${hy - 8 * Math.cos(a)} Z`} fill={c} />
      {label && <Txt x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 12} s={ls} w={800} o={lo * clamp(p * 2 - 1)}>{label}</Txt>}
    </g>
  )
}

// Layer 3: the clinic map, the address split into network + device, the router's table, then the TTL hop counter.
function IpRoute({ A, P }) {
  const t = A.t, b = A.b
  const L = clinic(P)
  const mapO = b <= 5 ? 1 : b === 6 ? 1 - A.p('#6', 0.5) : 0
  const zoneO = b === 0 ? A.p('nb', 0.5) : b <= 5 ? 1 : 0
  const bkO = b === 0 ? A.p('bk', 0.4) : b <= 5 ? 1 : 0
  const tagO = b === 0 ? A.p('l3', 0.4) : b === 1 ? 1 - A.p('ip', 0.3) : 0
  const cardO = b === 1 ? A.p('ip', 0.4) : b === 2 ? 1 : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const stO = b === 1 ? A.p('st', 0.4) : b === 2 || b === 3 ? 1 : 0
  const hsO = b === 1 ? A.p('hs', 0.4) : b === 2 || b === 3 ? 1 : 0
  const sameO = b === 2 ? A.p('same', 0.4) : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const ipTags = b === 2 ? A.p('same', 0.4) : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const bkTag = b === 2 ? A.p('bks', 0.4) : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const other = b === 2 ? A.p('other', 0.35) : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const gwO = b === 3 ? A.p('gw', 0.4) : b === 4 ? 1 - A.p('#4', 0.3) : 0
  const tblO = b === 4 ? A.p('tbl', 0.45) : b === 5 ? 1 : 0
  const rowP = i => (b === 4 ? A.p('list', 0.35, i * 0.35) : b === 5 ? 1 : 0)
  const pick = b === 5 ? A.p('last', 0.35) : 0
  const dfltO = b === 5 ? A.p('dflt', 0.4) : 0
  // the packet: front desk → switch → router (b3), waits while the router reads (b4), then out to the internet (b5)
  const pIn = b === 3 ? A.p('gw', 1.5, 0, easeInOut) : b > 3 ? 1 : 0
  const pOut = b === 5 ? A.p('inet', 1.1, 0, easeInOut) : 0
  const pkt = b >= 3 && b <= 5 && (b > 3 || A.on('gw'))
  const R = [L.R[0], L.R[1]]
  const p0 = [L.PC[0] + (P ? 60 : 44), L.PC[1] - 40], p1 = P ? [L.SW[0] + 40, L.SW[1] + 46] : [L.SW[0], L.SW[1] - 40], p2 = P ? [430, R[1] + 104] : [R[0] - 10, R[1] - 46]
  const NO = P ? [450, 486] : [810, 450]
  const northO = b === 5 ? A.p('#5', 0.4) : 0
  const northP = b === 5 ? A.p('north', 1.1, 0, easeInOut) : 0
  // out to the internet: along the link on desktop, fading as it reaches the cloud; on phones it fades where it is
  const [kx, ky] = pOut > 0 && !P ? along([p2, [R[0] + 50, R[1]], [L.NET[0] - 60, R[1]]], pOut) : along([p0, p1, p2], pIn)
  const pktO = pOut > 0 ? 1 - clamp((pOut - (P ? 0 : 0.7)) / (P ? 0.6 : 0.3)) : 1
  const zone = P ? [30, 272, 330, 318] : [40, 196, 500, 330]
  const card = P ? { cx: 270, y: 100, w: 470, fs: 36, cut: 300, lab: 19 } : { cx: 480, y: 112, w: 640, fs: 44, cut: 505, lab: 21 }
  const tbl = P ? { x: 30, y: 26, w: 480, h: 128, rows: [78, 106, 134], c2: 300, tt: 50 } : { x: 560, y: 36, w: 360, h: 140, rows: [96, 128, 160], c2: 760, tt: 62 }
  const rows = [['192.168.10.x', 'this network'], ['10.62.x.x', 'North clinic'], ['anything else', 'the internet']]
  // TTL chain (b6–b8)
  const chainO = b === 6 ? A.p('#6', 0.45, 0.5) : b >= 7 ? 1 : 0
  const C = P
    ? { y: 250, xs: [56, 160, 262, 364, 466], s: 0.8, chipY: 186, fs: 19, loopY: 470, lx: [170, 370] }
    : { y: 270, xs: [110, 290, 480, 670, 850], s: 1, chipY: 196, fs: 20, loopY: 440, lx: [380, 580] }
  const stops = [C.xs[0] + 40, C.xs[1], (C.xs[1] + C.xs[2]) / 2, C.xs[2], C.xs[3], C.xs[4] - 46]
  let cx = stops[0], ttl = 64
  // b6: the counter waits at the front desk while the question is asked; b7 counts along with the narrator: the chip
  // reaches each router on its spoken number ("sixty-three", "sixty-two", "sixty-one"), then goes on to the booking site
  if (b >= 7) {
    const q = k => easeInOut(clamp((A.since(k) + 0.45) / 0.45))
    if (b > 7) cx = stops[5]
    else if (A.on('r61')) cx = mix(stops[4], stops[5], easeInOut(clamp(A.since('r61') / 0.5)))
    else if (A.on('r62')) cx = mix(stops[3], stops[4], q('r61'))
    else if (A.on('r63')) cx = mix(stops[1], stops[3], q('r62'))
    else cx = mix(stops[0], stops[1], q('r63'))
    ttl = b > 7 || A.on('r61') ? 61 : A.on('r62') ? 62 : A.on('r63') ? 63 : 64
  }
  const minusO = i => (b === 6 ? A.p('one', 0.35, 0.15 + i * 0.25) : b >= 7 ? 1 : 0)
  const chipShow = b === 6 ? A.p('ttl', 0.4) : b >= 7 ? 1 : 0
  const arrived = b === 7 ? A.p('r61', 0.4, 0.5, backOut) : b > 7 ? 1 : 0
  // TTL loop (b7 'zero' onward): two routers bounce a packet whose counter runs out
  const loopO = b === 7 ? A.p('loop', 0.4) : b > 7 ? 1 : 0
  const ls = b === 7 ? A.since('loop') : 99
  const hopIdx = Math.max(0, Math.min(3, Math.floor(ls / 0.5)))
  const lttl = 3 - hopIdx
  const dropped = ls >= 1.6
  const lp = clamp((ls % 0.5) / 0.5)
  const lFrom = hopIdx % 2 === 0 ? C.lx[0] + 40 : C.lx[1] - 40, lTo = hopIdx % 2 === 0 ? C.lx[1] - 40 : C.lx[0] + 40
  const lxPos = dropped ? C.lx[1] - 40 : mix(lFrom, lTo, easeInOut(lp))
  return (
    <g>
      <g opacity={mapO}>
        {zoneO > 0 && (
          <g opacity={zoneO}>
            <rect x={zone[0]} y={zone[1]} width={zone[2]} height={zone[3]} rx="20" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />
            <Txt x={zone[0] + 16} y={zone[1] + zone[3] - 14} s={19} w={700} anchor="start" fill="var(--text-secondary)">Local network</Txt>
          </g>
        )}
        <ClinicMap L={L} P={P} A={A} t={t} used={pkt && pIn < 1 ? ['PCSW', 'SWR'] : pOut > 0 && pOut < 1 ? ['RNET'] : []} />
        {bkO > 0 && <Txt x={P ? 402 : L.NET[0]} y={P ? 196 : L.NET[1] - 54} s={P ? 19 : 21} w={800} anchor={P ? 'end' : 'middle'} o={bkO}>Booking site</Txt>}
        {northO > 0 && (
          <g opacity={northO}>
            <line x1={R[0]} y1={R[1]} x2={NO[0]} y2={NO[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" strokeDasharray="10 8" />
            <Device type="router" x={NO[0]} y={NO[1]} s={0.8} label="North clinic" fs={P ? 19 : 20} />
            {northP > 0 && northP < 1 && <Chip x={mix(R[0], NO[0], northP)} y={mix(R[1], NO[1], northP) - 30} s={P ? 1 : 0.9} parts={[{ t: 'To 10.62.x.x', w: 150, c: layerColor(3), mono: true }]} />}
          </g>
        )}
        {gwO > 0 && <Pill x={P ? 420 : R[0]} y={P ? R[1] - 52 : R[1] - 104} text="Default gateway" s={19} o={gwO} c="var(--accent-purple)" />}
        <circle cx={R[0]} cy={R[1] - 4} r={44} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={b === 4 ? A.p('read', 0.3) * (1 - A.p('tbl', 0.3, 0.6)) : b === 3 ? A.p('rtr', 0.3) * (1 - A.p('rtr', 0.3, 1)) : 0} />
        {ipTags > 0 && (
          <g opacity={ipTags}>
            <g transform={`translate(${P ? 30 : L.PC[0] - 74} ${P ? 414 : L.PC[1] + 92})`}>
              <Txt x={0} y={0} s={19} w={800} anchor="start" mono fill={sameO > 0.5 ? 'var(--purple-text)' : 'var(--text-primary)'}>192.168.10</Txt>
              <Txt x={P ? 115 : 115} y={0} s={19} w={800} anchor="start" mono>.11</Txt>
            </g>
            <g transform={`translate(${P ? 205 : L.SRV[0] + 54} ${P ? 600 : L.SRV[1] + 8})`}>
              <Txt x={0} y={0} s={19} w={800} anchor="start" mono fill={sameO > 0.5 ? 'var(--purple-text)' : 'var(--text-primary)'}>192.168.10</Txt>
              <Txt x={115} y={0} s={19} w={800} anchor="start" mono>.10</Txt>
            </g>
          </g>
        )}
        {bkTag > 0 && (
          <g opacity={bkTag}>
            <rect x={P ? 352 : L.NET[0] - 82} y={P ? 258 : L.NET[1] + 72} width="164" height="32" rx="8" fill="var(--surface)" stroke={other > 0.5 ? 'var(--warning)' : 'var(--border)'} strokeWidth="2.5" />
            <Txt x={P ? 434 : L.NET[0]} y={P ? 280 : L.NET[1] + 94} s={19} w={800} mono>203.0.113.50</Txt>
            <Txt x={P ? 334 : L.NET[0] - 104} y={P ? 282 : L.NET[1] + 96} s={26} w={900} fill="var(--warning)" o={other}>≠</Txt>
          </g>
        )}
        {pkt && pktO > 0 && <Chip x={kx} y={ky} o={pktO} s={P ? 1 : 0.9} parts={[{ t: 'To 203.0.113.50', w: 182, c: layerColor(3), mono: true }]} />}
        {P && b === 5 && <Ring x={L.NET[0]} y={L.NET[1]} s={A.since('inet') - 0.3} reduced={A.reduced} />}
        {tblO > 0 && (
          <g opacity={tblO} transform={`translate(0 ${-10 * (1 - tblO)})`}>
            <rect x={tbl.x} y={tbl.y} width={tbl.w} height={tbl.h} rx="14" fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="2.5" />
            <Txt x={tbl.x + 16} y={tbl.tt} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={P ? 1 - dfltO : 1}>Routing table</Txt>
            {P && dfltO > 0 && <Txt x={tbl.x + 16} y={tbl.tt} s={19} w={800} anchor="start" fill="var(--purple-text)" o={dfltO}>Last line = the default route</Txt>}
            {rows.map(([d, h], i) => {
              const northHl = b === 5 ? A.p('north', 0.35) : 0
              const spec = b === 5 ? A.p('spec', 0.35) : 0
              const hl = i === 2 ? pick * (1 - 0.6 * spec) : i === 1 ? northHl : 0
              const dim = i < 2 ? 1 - 0.55 * pick * (i === 1 ? 1 - northHl : 1) : 1
              return (
                <g key={d} opacity={rowP(i) * dim}>
                  {hl > 0 && <rect x={tbl.x + 8} y={tbl.rows[i] - 23} width={tbl.w - 16} height="32" rx="8" fill={tint('var(--accent-purple)', 30)} stroke="var(--accent-purple)" strokeWidth="2" opacity={hl} />}
                  {i === 2 && b >= 5
                    ? <><Txt x={tbl.x + 18} y={tbl.rows[i]} s={19} w={800} anchor="start" o={b === 5 ? 1 - A.p('zeros', 0.3) : 0}>{d}</Txt><Txt x={tbl.x + 18} y={tbl.rows[i]} s={19} w={800} anchor="start" mono o={b === 5 ? A.p('zeros', 0.3, 0.2) : 1}>0.0.0.0/0</Txt></>
                    : <Txt x={tbl.x + 18} y={tbl.rows[i]} s={19} w={800} anchor="start" mono={i < 2}>{d}</Txt>}
                  <Txt x={tbl.c2} y={tbl.rows[i]} s={19} w={700} anchor="start">{`→ ${h}`}</Txt>
                </g>
              )
            })}
            {dfltO > 0 && !P && <Pill x={tbl.x + 4} y={tbl.y + 170} anchor="start" text="the default route" s={19} o={dfltO} c="var(--accent-purple)" />}
          </g>
        )}
        {tagO > 0 && <Pill x={P ? 270 : 480} y={50} text="Layer 3 · Network" s={22} o={tagO} c={layerColor(3)} />}
        {cardO > 0 && (
          <g opacity={cardO}>
            <rect x={card.cx - card.w / 2} y={card.y - 62} width={card.w} height={P ? 128 : 124} rx="16" fill="var(--surface)" stroke={layerColor(3)} strokeWidth="2.5" />
            <Txt x={card.cut} y={card.y} s={card.fs} w={900} anchor="end" mono fill={stO > 0.5 ? 'var(--purple-text)' : 'var(--text-primary)'}>192.168.10</Txt>
            <Txt x={card.cut + 8} y={card.y} s={card.fs} w={900} anchor="start" mono>.11</Txt>
            <line x1={card.cut - (P ? 228 : 262)} y1={card.y + 14} x2={card.cut} y2={card.y + 14} stroke={layerColor(3)} strokeWidth="4" opacity={stO} />
            <line x1={card.cut + 10} y1={card.y + 14} x2={card.cut + (P ? 76 : 88)} y2={card.y + 14} stroke="var(--text-primary)" strokeWidth="4" opacity={hsO} />
            <Txt x={card.cut - (P ? 114 : 131)} y={card.y + 44} s={card.lab} w={800} o={stO}>Network: the street</Txt>
            <Txt x={card.cut + (P ? 80 : 30)} y={card.y + 44} s={card.lab} w={800} o={hsO} anchor="start">{P ? 'Device' : 'Device: the house'}</Txt>
          </g>
        )}
      </g>
      {chainO > 0 && (
        <g opacity={chainO}>
          <line x1={C.xs[0]} y1={C.y} x2={C.xs[4]} y2={C.y} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.55" />
          <Device type="pc" x={C.xs[0]} y={C.y} s={C.s} label={P ? 'PC' : 'Front desk'} fs={C.fs} />
          {[1, 2, 3].map(i => (
            <g key={i}>
              <Device type="router" x={C.xs[i]} y={C.y} s={C.s} label={P ? `R${i}` : `Router ${i}`} fs={C.fs} />
              <Ring x={C.xs[i]} y={C.y} s={b === 7 ? A.since('#7') - (i === 1 ? 0.25 : i === 2 ? 0.6 : 1.0) : -1} reduced={A.reduced} />
              <Txt x={C.xs[i]} y={C.y + (P ? 78 : 84)} s={19} w={900} fill="var(--warning)" o={minusO(i)}>−1</Txt>
            </g>
          ))}
          <Device type="cloud" x={C.xs[4]} y={C.y} s={C.s * 0.85} label={P ? 'Booking' : 'Booking site'} fs={C.fs} glow={arrived} glowColor="var(--success)" />
          {chipShow > 0 && <Chip x={cx} y={C.chipY} o={chipShow} parts={[{ t: `TTL ${ttl}`, w: P ? 98 : 110, c: layerColor(3), mono: true }]} />}
          {b === 7 && <Burst x={stops[5]} y={C.chipY} r={22} s={A.since('#7') - 1.6} reduced={A.reduced} />}
        </g>
      )}
      {loopO > 0 && (
        <g opacity={loopO}>
          <Device type="router" x={C.lx[0]} y={C.loopY} s={0.85} />
          <Device type="router" x={C.lx[1]} y={C.loopY} s={0.85} />
          <path d={`M ${C.lx[0] + 34} ${C.loopY - 30} Q ${(C.lx[0] + C.lx[1]) / 2} ${C.loopY - 74} ${C.lx[1] - 34} ${C.loopY - 30}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 6" />
          <path d={`M ${C.lx[1] - 34} ${C.loopY + 30} Q ${(C.lx[0] + C.lx[1]) / 2} ${C.loopY + 74} ${C.lx[0] + 34} ${C.loopY + 30}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 6" />
          {!dropped && <Chip x={lxPos} y={C.loopY - (hopIdx % 2 === 0 ? 62 : -62)} s={P ? 1 : 0.85} parts={[{ t: `TTL ${lttl}`, w: 96, c: lttl === 0 ? 'var(--error)' : layerColor(3), mono: true }]} />}
          {dropped && (
            <g opacity={A.p('zero', 0.3, 1.6)}>
              <XBadge x={P ? (C.lx[0] + C.lx[1]) / 2 - 92 : C.lx[1] + 64} y={P ? C.loopY + 112 : C.loopY - 6} />
              <Txt x={P ? (C.lx[0] + C.lx[1]) / 2 - 64 : C.lx[1] + 92} y={P ? C.loopY + 120 : C.loopY + 2} s={20} w={800} anchor="start" fill="var(--error-text)">TTL 0: dropped</Txt>
            </g>
          )}
        </g>
      )}
    </g>
  )
}

// Layer 4: a server as an apartment building with service doors, the temporary client port, then TCP vs UDP.
function PortsTcp({ A, P }) {
  const t = A.t, b = A.b
  const bldO = b <= 2 ? 1 : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const G = P
    ? { pc: [100, 96], bx: [40, 200, 460, 430], rooms: [282, 400, 518], rx: 150, rw: 330, door: [60, 120], hdrY: 236, chipY: 170 }
    : { pc: [120, 290], bx: [430, 84, 470, 426], rooms: [172, 294, 416], rx: 540, rw: 330, door: [446, 524], hdrY: 120, chipY: 290 }
  const rooms = [['web', 'Website', '80/443', 'p80'], ['mail', 'Email', '25', 'p25'], ['file', 'File sharing', '445', 'p445']]
  const roomO = k => (b === 0 ? A.p(k, 0.35, 0, backOut) : 1)
  const doorO = k => (b === 1 ? A.p(k, 0.35, 0, backOut) : b >= 2 ? 1 : 0)
  const doorX = (G.door[0] + G.door[1]) / 2
  // the request: front desk → the building wall (b0), into the web door on "eighty" (b1); the reply goes back (b2)
  const wall = P ? [270, G.bx[1] - 24] : [G.bx[0] - 60, G.chipY]
  const start = P ? [G.pc[0] + 120, G.pc[1] + 20] : [G.pc[0] + 60, G.chipY]
  const inP = b === 0 ? A.p('pc', 1.2, 0, easeInOut) : 1
  const doorP = b === 1 ? A.p('p80', 0.9, 0, easeInOut) : b > 1 ? 1 : 0
  const at443 = [doorX, G.rooms[0]]
  const [qx0, qy] = doorP > 0 ? along([wall, at443], doorP) : along([start, wall], inP)
  // the chip vanishes into its door, so the door number and the building header stay readable
  const qO = doorP > 0.7 ? 1 - (doorP - 0.7) / 0.3 : 1
  const qx = P ? Math.max(qx0, 118) : qx0
  const portPart = b === 1 ? (A.on('p80') ? 'Port 80' : A.on('port') ? 'Port ?' : null) : b >= 1 ? 'Port 80' : null
  const reqParts = [{ t: 'To .10', w: P ? 78 : 84, c: layerColor(3), mono: true }, ...(portPart ? [{ t: portPart, w: P ? 100 : 108, c: layerColor(4) }] : [])]
  const repP = b === 2 ? A.p('reply', 1.3, 0, easeInOut) : 0
  const [rx0, ry] = along([at443, wall, start], repP)
  const rx = P ? Math.max(rx0, 100) : rx0
  const rO = clamp(repP / 0.2)
  const tmpO = b === 2 ? A.p('tmp', 0.4) : 0
  const bldLab = b === 1 ? A.p('bld', 0.4) : b === 2 ? 1 : 0
  // TCP ladder (b3–b4)
  const T = P
    ? { cl: 110, sv: 430, top: 80, bot: 560, hs: [[130, 172], [196, 238], [262, 304]], dy: 360, tray: [166, 490, 52], ack: 440 }
    : { cl: 250, sv: 650, top: 70, bot: 470, hs: [[110, 150], [170, 210], [230, 270]], dy: 330, tray: [690, 380, 46], ack: 410 }
  // the two ladder lines stay for UDP, so the comparison happens on the same picture
  const frameO = b === 3 ? A.p('#3', 0.5, 0.2) : b === 4 || b === 5 ? 1 : b === 6 ? 1 - A.p('#6', 0.4) : 0
  const tcpO = b === 3 ? A.p('#3', 0.5, 0.2) : b === 4 ? 1 : b === 5 ? 1 - A.p('#5', 0.4) : 0
  const arrowP = k => (b === 3 ? A.p(k, 0.45, -0.1, easeInOut) : b >= 4 ? 1 : 0)
  const segs = [1, 2, 3, 4, 5]
  const segP = i => (b === 4 ? A.p('num', 1.1, i * 0.32, easeInOut) : b > 4 ? 1 : 0)
  const lostP = b === 4 ? A.p('miss', 0.6, 0, easeIn) : b > 4 ? 1 : 0
  const againP = b === 4 ? A.p('again', 0.9, 0, easeInOut) : b > 4 ? 1 : 0
  const ackP = b === 4 ? A.p('acks', 0.9, 0, easeInOut) : b > 4 ? 1 : 0
  const trayX = i => (P ? T.tray[0] + i * T.tray[2] : T.tray[0] + i * T.tray[2])
  const trayY = P ? T.tray[1] : T.tray[1]
  // UDP (b5) and the two columns (b6)
  const udpO = b === 5 ? A.p('udp', 0.4) : b === 6 ? 1 - A.p('#6', 0.4) : 0
  const colO = b === 6 ? A.p('#6', 0.4, 0.2) : b > 6 ? 1 : 0
  const K = P ? { x: [140, 400], y0: 120, dy: 74 } : { x: [270, 690], y0: 150, dy: 82 }
  const tcpItems = ['Web pages', 'Email', 'File transfers'], udpItems = ['Live calls', 'DNS lookups']
  const itemO = (col, i) => (b === 6 ? (col === 0 ? A.p('tcpL', 0.35, i * 0.3) : i === 0 ? A.p('udpL', 0.35) : A.p('dns', 0.35)) : b > 6 ? 1 : 0)
  return (
    <g>
      {bldO > 0 && (
        <g opacity={bldO}>
          <rect x={G.bx[0]} y={G.bx[1]} width={G.bx[2]} height={G.bx[3]} rx="16" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Txt x={G.bx[0] + G.bx[2] / 2} y={G.hdrY - (P ? 0 : 6)} s={21} w={800} fill="var(--text-secondary)" o={1 - bldLab}>Server · 192.168.10.10</Txt>
          <Txt x={G.bx[0] + G.bx[2] / 2} y={G.hdrY - (P ? 0 : 6)} s={21} w={800} o={bldLab}>192.168.10.10 = the building</Txt>
          {rooms.map(([k, name, num, cue], i) => {
            const y = G.rooms[i]
            const o = roomO(k)
            return (
              <g key={k} opacity={Math.min(1, o)}>
                <rect x={G.rx} y={y - 40} width={G.rw} height="80" rx="12" fill="var(--surface)" stroke={i === 0 && doorP >= 1 ? layerColor(4) : 'var(--border)'} strokeWidth={i === 0 && doorP >= 1 ? 3 : 2} />
                <Txt x={G.rx + G.rw / 2} y={y + 8} s={22} w={800}>{name}</Txt>
                <rect x={G.door[0]} y={y - 30} width={G.door[1] - G.door[0]} height="60" rx="8" fill={tint(layerColor(4), 26 * doorO(i === 0 ? 'p80' : cue))} stroke={layerColor(4)} strokeWidth="2.5" opacity={0.4 + 0.6 * doorO(i === 0 ? 'p80' : cue)} />
                {i === 0
                  ? <><Txt x={doorX} y={y - 4} s={20} w={900} mono o={doorO('p80')}>80</Txt><Txt x={doorX} y={y + 22} s={20} w={900} mono o={doorO('p443')}>443</Txt></>
                  : <Txt x={doorX} y={y + 8} s={22} w={900} mono o={doorO(cue)}>{num}</Txt>}
              </g>
            )
          })}
          <Device type="pc" x={G.pc[0]} y={G.pc[1]} label="Front desk" labelSide={P ? 'right' : undefined} t={t} reduced={A.reduced} glow={b === 2 ? bump(A.since('reply') - 1.3, 0.8) : 0} glowColor="var(--success)" />
          {b === 0 && A.on('which') && <Qmark x={wall[0] + (P ? 110 : 0)} y={wall[1] - (P ? 6 : 56)} s={0.8} o={A.p('which', 0.3)} />}
          {b <= 1 && (b === 1 || A.on('pc')) && qO > 0 && <Chip x={qx} y={qy} o={qO} s={P ? 1 : 0.9} parts={reqParts} />}
          {b === 1 && <Burst x={at443[0]} y={at443[1]} r={28} s={A.since('p80') - 0.9} reduced={A.reduced} />}
          {tmpO > 0 && (() => {
            const tabsO = b === 2 ? A.p('tabs', 0.3) : 0, sockO = b === 2 ? A.p('sock', 0.3) : 0, convO = b === 2 ? A.p('conv', 0.4) : 0
            const twoTabs = !P && tabsO > 0.5 && sockO < 0.5
            const text = sockO > 0.5 ? (P ? 'Socket: .11 : 51544' : 'Socket: 192.168.10.11 : 51544') : tabsO > 0.5 ? (P ? 'Tabs: 51544 and 51545' : 'Tab 1 → port 51544') : 'Your side: port 51544'
            const px = P ? G.pc[0] + 50 : 40, py = P ? G.pc[1] + 64 : G.pc[1] + 100
            const sx = G.bx[0] + G.bx[2] / 2, sy = P ? 600 : 484
            return (
              <g>
                <Pill x={px} y={py} anchor="start" text={text} s={19} o={tmpO} c={layerColor(4)} />
                {twoTabs && <Pill x={px} y={py + 40} anchor="start" text="Tab 2 → port 51545" s={19} o={tmpO * clamp(tabsO * 2 - 1)} c={layerColor(4)} />}
                {sockO > 0 && <Txt x={sx} y={sy} s={19} w={800} mono o={sockO}>{P ? 'Socket: .10 : 80' : 'Socket: 192.168.10.10 : 80'}</Txt>}
                {convO > 0 && !P && <line x1={px + 150} y1={py + 22} x2={sx - 150} y2={sy - 6} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" opacity={convO} />}
                {convO > 0 && <Txt x={P ? sx : (px + sx) / 2 - 60} y={P ? sy + 28 : (py + sy) / 2 + 34} s={19} w={800} fill="var(--purple-text)" o={convO}>{P ? '↔ one conversation' : 'one conversation'}</Txt>}
              </g>
            )
          })()}
          {b === 2 && A.on('reply') && repP < 1 && <Chip x={rx} y={ry} o={rO} s={P ? 1 : 0.9} parts={[{ t: 'To port 51544', w: 150, c: layerColor(4) }]} />}
          {b === 0 && <Pill x={P ? 270 : 480} y={50} text="Layer 4 · Transport" s={21} c={layerColor(4)} o={A.p('l4', 0.4)} />}
        </g>
      )}
      {frameO > 0 && (
        <g opacity={frameO}>
          {[[T.cl, 'Front desk'], [T.sv, 'Server']].map(([x, l]) => (
            <g key={l}>
              <Txt x={x} y={T.top + (P ? 14 : 0)} s={20} w={800} fill="var(--text-secondary)">{l}</Txt>
              <line x1={x} y1={T.top + 18} x2={x} y2={T.bot} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity="0.6" />
            </g>
          ))}
        </g>
      )}
      {tcpO > 0 && (
        <g opacity={tcpO}>
          <Pill x={P ? 270 : 110} y={P ? 46 : 48} text="TCP" s={22} c={layerColor(4)} o={1} />
          {[['syn', 'SYN', 1], ['synack', 'SYN-ACK', -1], ['ack', 'ACK', 1]].map(([k, l, dir], i) => {
            const [y1, y2] = T.hs[i]
            const a = dir > 0 ? [T.cl, T.sv] : [T.sv, T.cl]
            return <Arrow key={k} x1={a[0] + (dir > 0 ? 6 : -6)} y1={y1} x2={a[1] - (dir > 0 ? 6 : -6)} y2={y2} p={arrowP(k)} c={layerColor(4)} label={l} ls={20} />
          })}
          {b >= 4 && segs.map((n, i) => {
            const p = segP(i)
            if (p <= 0) return null
            const lost = n === 3
            const y = T.dy + (P ? 0 : 0)
            let x = mix(T.cl + 30, lost ? (T.cl + T.sv) / 2 : T.sv - 30, lost ? Math.min(p, 1) : p)
            let yy = y + (lost ? 120 * lostP : 0)
            let o = lost ? 1 - lostP : p < 1 ? 1 : 0
            if (lost && lostP >= 1) o = 0
            return <g key={n} opacity={o}><Chip x={x} y={yy} s={P ? 1 : 0.8} parts={[{ t: String(n), w: 40, c: layerColor(4) }]} /></g>
          })}
          {b >= 4 && A.on('miss') && lostP >= 1 && againP <= 0 && <XBadge x={(T.cl + T.sv) / 2} y={T.dy + (P ? 8 : 0)} o={1} />}
          {againP > 0 && againP < 1 && <Chip x={mix(T.cl + 30, T.sv - 30, againP)} y={T.dy} s={P ? 1 : 0.8} parts={[{ t: '3', w: 40, c: layerColor(4) }]} />}
          {b >= 4 && (
            <g>
              {segs.map((n, i) => {
                const got = n === 3 ? againP >= 1 : segP(i) >= 1
                return (
                  <g key={n}>
                    <rect x={trayX(i) - 20} y={trayY - 20} width="40" height="40" rx="7" fill={got ? tint(layerColor(4), 34) : 'none'} stroke={n === 3 && !got && A.on('miss') ? 'var(--error)' : layerColor(4)} strokeWidth="2.5" strokeDasharray={got ? undefined : '5 5'} />
                    {got && <Txt x={trayX(i)} y={trayY + 7} s={19} w={900}>{n}</Txt>}
                  </g>
                )
              })}
              <Txt x={trayX(2)} y={trayY + (P ? 52 : 50)} s={19} w={700} fill="var(--text-secondary)">Received</Txt>
              {againP >= 1 && <Check x={trayX(4) + 46} y={trayY} o={A.p('again', 0.3, 0.9, backOut)} />}
            </g>
          )}
          {b >= 4 && <Arrow x1={T.sv - 6} y1={T.ack} x2={T.cl + 6} y2={T.ack + (P ? 0 : 0)} p={ackP} c="var(--text-primary)" label="Got 1 and 2" ls={19} dash="8 6" />}
        </g>
      )}
      {udpO > 0 && (
        <g opacity={udpO}>
          <Pill x={P ? 270 : 110} y={P ? 46 : 48} text="UDP" s={22} c={layerColor(4)} />
          {['No handshake', 'No acknowledgments', 'No resends'].map((l, k) => <Txt key={l} x={(T.cl + T.sv) / 2} y={T.hs[0][0] + 22 + k * 40} s={P ? 21 : 23} w={800} o={A.p('no', 0.35, k * 0.5)}>{l}</Txt>)}
          <Pill x={(T.cl + T.sv) / 2} y={T.hs[2][1] + 14} text="Faster, lighter" s={20} o={A.p('fast', 0.4)} c="var(--text-primary)" />
          {segs.map((n, k) => {
            const s = A.reduced ? 9 : A.since('just') - k * 0.25
            if (!(s >= 0)) return null
            const lost = n === 3
            const p = clamp(s / 0.8)
            if (!lost && p >= 1) return null
            const x = mix(T.cl + 30, T.sv - 30, lost ? Math.min(p, 0.5) : p)
            const fall = lost ? clamp((s - 0.4) / 0.5) : 0
            if (lost && fall >= 1) return null
            return <g key={n} opacity={1 - fall}><Chip x={x} y={T.dy + 110 * fall} s={P ? 1 : 0.8} parts={[{ t: String(n), w: 40, c: layerColor(4) }]} /></g>
          })}
          {A.on('just', 0.9) && <XBadge x={(T.cl + T.sv) / 2} y={T.dy + (P ? 30 : 40)} />}
          {segs.map((n, k) => {
            const got = n !== 3 && (A.reduced || A.since('just') - k * 0.25 >= 0.8)
            return (
              <g key={n}>
                <rect x={trayX(k) - 20} y={trayY - 20} width="40" height="40" rx="7" fill={got ? tint(layerColor(4), 34) : 'none'} stroke={n === 3 && A.on('just', 0.9) ? 'var(--error)' : layerColor(4)} strokeWidth="2.5" strokeDasharray={got ? undefined : '5 5'} />
                {got && <Txt x={trayX(k)} y={trayY + 7} s={19} w={900}>{n}</Txt>}
              </g>
            )
          })}
          <Txt x={trayX(2)} y={trayY + (P ? 52 : 50)} s={19} w={700} fill="var(--text-secondary)">Received</Txt>
        </g>
      )}
      {colO > 0 && (
        <g opacity={colO}>
          {[['TCP', tcpItems], ['UDP', udpItems]].map(([h, items], c) => (
            <g key={h}>
              <Pill x={K.x[c]} y={K.y0} text={h} s={24} c={layerColor(4)} />
              {items.map((it, i) => (
                <g key={it} opacity={itemO(c, i)} transform={`translate(0 ${8 * (1 - itemO(c, i))})`}>
                  <rect x={K.x[c] - (P ? 120 : 150)} y={K.y0 + 40 + i * K.dy} width={P ? 240 : 300} height="56" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
                  <Txt x={K.x[c]} y={K.y0 + 76 + i * K.dy} s={22} w={800}>{it}</Txt>
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

// Layers 5–7: a stack on one side, one panel per layer on the other.
function UpperThree({ A, P }) {
  const t = A.t, b = A.b
  const S = P ? { x: 20, w: 500, y0: 30, h: 30, g: 4 } : { x: 40, w: 300, y0: 60, h: 52, g: 8 }
  const row = n => ({ x: S.x, y: S.y0 + (7 - n) * (S.h + S.g), w: S.w, h: S.h })
  const on = n => {
    if (b === 0) return n >= 5 ? A.p('top', 0.4) : 0
    if (b === 1) return n === 5 ? 1 : 0
    if (b === 2) return n === 6 ? 1 : 0
    if (b === 3) return n === 7 ? 1 : 0
    if (b === 4 && n === 7 && A.on('http4', 0.6)) return 1
    return n >= 5 ? 0.6 : 0
  }
  const dim = n => (n <= 4 ? (b === 0 ? 1 - 0.55 * A.p('top', 0.4) : 0.45) : 1)
  const panel = P ? { x: 20, y: 280, w: 500, h: 370, cx: 270 } : { x: 380, y: 60, w: 540, h: 420, cx: 650 }
  const pO = k => (b === k ? A.p(`#${k}`, 0.4, 0.15) : 0)
  const title = (txt, o, n) => <Pill x={panel.cx} y={panel.y + 38} text={txt} s={22} c={layerColor(n)} o={o} />
  // b1 session bars
  const bar1 = P ? { x0: 80, x1: 480, y: panel.y + 140 } : { x0: 440, x1: 880, y: 210 }
  const bar2 = P ? { x0: 80, x1: 480, y: panel.y + 280 } : { x0: 440, x1: 880, y: 380 }
  const fill1 = b === 1 ? A.p('start', 1.4, 0, easeInOut) * (A.on('ends') ? 1 : 0.85) : 0
  const endO = b === 1 ? A.p('ends', 0.3) : 0
  const saveO = b === 1 ? A.p('save', 0.35, 0, backOut) : 0
  const resume = b === 1 ? A.since('resume') : -1
  let fill2 = b === 1 ? A.p('save', 1.0, 0, easeInOut) * 0.75 : 0
  const broke = b === 1 && A.on('save', 1.1)
  if (resume >= 0) fill2 = A.reduced ? 1 : resume < 0.3 ? 0.5 : mix(0.5, 1, clamp((resume - 0.3) / 1.2))
  // b2 presentation tiles
  const tiles = [['enc', 'Encoding', 'A → 01000001'], ['jpg', 'Image format', 'JPEG'], ['zip', 'Compression', 'big → small'], ['lock', 'Encryption', '🔒']]
  const tile = i => P
    ? { x: 20 + (i % 2) * 254, y: panel.y + 76 + Math.floor(i / 2) * 150, w: 246, h: 140 }
    : { x: 400 + (i % 2) * 262, y: 120 + Math.floor(i / 2) * 176, w: 250, h: 162 }
  // b3 protocol chips
  const protos = [['http', 'HTTP', 'web pages'], ['dns', 'DNS', 'names'], ['dhcp', 'DHCP', 'addresses'], ['smtp', 'SMTP', 'email']]
  const pr = i => P ? { x: 40, y: panel.y + 80 + i * 72, w: 460 } : { x: 420, y: 128 + i * 86, w: 460 }
  const quizO = b === 4 ? A.p('trick', 0.4) : b === 5 ? 1 : 0
  return (
    <g>
      {[7, 6, 5, 4, 3, 2, 1].map(n => <StackRow key={n} r={row(n)} n={n} on={on(n)} o={dim(n)} />)}
      {b === 0 && A.on('app') && <g opacity={A.p('app', 0.4)} transform={`translate(${panel.cx} ${P ? 450 : 270}) scale(${1.6 * A.p('app', 0.45, 0, backOut)})`}><MediaIcon kind="browser" full t={t} reduced c="var(--text-primary)" /></g>}
      {b === 1 && (
        <g opacity={pO(1)}>
          {title('Layer 5 · Session', 1, 5)}
          <g opacity={A.p('host', 0.35)}>
            <circle cx={bar1.x0 + 18} cy={bar1.y - 62} r="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" />
            <path d={`M ${bar1.x0} ${bar1.y - 30} q 18 -26 36 0`} fill="none" stroke="var(--text-primary)" strokeWidth="3" />
            <Txt x={bar1.x0 + 48} y={bar1.y - 40} s={20} w={800} anchor="start">The host</Txt>
          </g>
          <rect x={bar1.x0} y={bar1.y - 12} width={bar1.x1 - bar1.x0} height="24" rx="12" fill="none" stroke="var(--border)" strokeWidth="2" opacity={A.p('start', 0.3)} />
          <rect x={bar1.x0} y={bar1.y - 12} width={(bar1.x1 - bar1.x0) * fill1} height="24" rx="12" fill={tint(layerColor(5), 50)} />
          <Txt x={bar1.x0} y={bar1.y + 44} s={19} w={800} anchor="start" o={A.p('start', 0.3)}>Start</Txt>
          <Txt x={bar1.x1} y={bar1.y + 44} s={19} w={800} anchor="end" o={endO}>End</Txt>
          <g opacity={saveO > 0 ? 1 : 0}>
            <Txt x={bar2.x0} y={bar2.y - 26} s={19} w={800} anchor="start" fill="var(--text-secondary)">Long transfer</Txt>
            <rect x={bar2.x0} y={bar2.y - 12} width={bar2.x1 - bar2.x0} height="24" rx="12" fill="none" stroke="var(--border)" strokeWidth="2" />
            <rect x={bar2.x0} y={bar2.y - 12} width={(bar2.x1 - bar2.x0) * fill2} height="24" rx="12" fill={tint(layerColor(5), 50)} />
            <g transform={`translate(${mix(bar2.x0, bar2.x1, 0.5)} ${bar2.y - 12}) scale(${Math.min(1.15, saveO)})`}>
              <line x1="0" y1="0" x2="0" y2="-30" stroke="var(--text-primary)" strokeWidth="3" />
              <path d="M 0 -30 L 22 -24 L 0 -18 Z" fill="var(--text-primary)" />
            </g>
            <Txt x={mix(bar2.x0, bar2.x1, 0.5)} y={bar2.y + 44} s={19} w={800} o={saveO}>Save point</Txt>
            {broke && resume < 0.3 && <XBadge x={mix(bar2.x0, bar2.x1, 0.75)} y={bar2.y} o={A.p('save', 0.2, 1.1)} s={0.8} />}
            {resume >= 1.5 && <Check x={bar2.x1 + (P ? -16 : 22)} y={bar2.y - (P ? 34 : 0)} o={clamp((resume - 1.5) / 0.3)} />}
          </g>
        </g>
      )}
      {b === 2 && (
        <g opacity={pO(2)}>
          {title('Layer 6 · Presentation', 1, 6)}
          {A.on('https') && (() => {
            const r7 = row(7), r6 = row(6)
            const hx = r7.x + r7.w - (P ? 60 : 72)
            const lockP = A.p('job', 0.6, 0, easeInOut)
            return (
              <g opacity={A.p('https', 0.3)}>
                <Pill x={hx} y={r7.y + r7.h / 2} text="HTTPS" s={19} c={layerColor(7)} />
                <g transform={`translate(${P ? hx - 70 : r7.x + r7.w - 16} ${mix(r7.y + r7.h / 2, r6.y + r6.h / 2, lockP)})`}>
                  <rect x="-11" y="-6" width="22" height="18" rx="4" fill={tint(layerColor(6), 50)} stroke="var(--text-primary)" strokeWidth="2.5" />
                  <path d="M -7 -6 v -5 a 7 7 0 0 1 14 0 v 5" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
                </g>
              </g>
            )
          })()}
          {tiles.map(([k, h, v], i) => {
            const r = tile(i)
            const o = A.p(k, 0.35, 0, backOut)
            return o > 0 && (
              <g key={k} opacity={Math.min(1, o)} transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${0.92 + 0.08 * Math.min(1.1, o)}) translate(${-(r.x + r.w / 2)} ${-(r.y + r.h / 2)})`}>
                <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
                <Txt x={r.x + r.w / 2} y={r.y + 40} s={20} w={800} fill="var(--text-secondary)">{h}</Txt>
                {k === 'lock'
                  ? <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2 + 26})`}><rect x="-20" y="-12" width="40" height="32" rx="6" fill={tint(layerColor(6), 40)} stroke="var(--text-primary)" strokeWidth="3" /><path d="M -12 -12 v -10 a 12 12 0 0 1 24 0 v 10" fill="none" stroke="var(--text-primary)" strokeWidth="3" /></g>
                  : k === 'zip'
                  ? <g transform={`translate(${r.x + r.w / 2} ${r.y + r.h / 2 + 26})`}><rect x="-62" y="-22" width="44" height="44" rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="3" /><Txt x={0} y={7} s={20} w={900}>→</Txt><rect x="26" y="-12" width="24" height="24" rx="4" fill="none" stroke="var(--text-primary)" strokeWidth="3" /></g>
                  : <Txt x={r.x + r.w / 2} y={r.y + r.h / 2 + 34} s={k === 'jpg' ? 30 : 22} w={900} mono={k === 'enc'}>{v}</Txt>}
              </g>
            )
          })}
        </g>
      )}
      {b === 3 && (
        <g opacity={pO(3)}>
          {title('Layer 7 · Application', 1, 7)}
          {protos.map(([k, n, d], i) => {
            const r = pr(i)
            const o = A.p(k, 0.35, 0, backOut)
            return o > 0 && (
              <g key={k} opacity={Math.min(1, o)} transform={`translate(${12 * (1 - Math.min(1, o))} 0)`}>
                <rect x={r.x} y={r.y} width={r.w} height="60" rx="12" fill="var(--surface)" stroke={layerColor(7)} strokeWidth="2.5" />
                <Txt x={r.x + 22} y={r.y + 39} s={24} w={900} anchor="start" mono>{n}</Txt>
                <Txt x={r.x + r.w - 22} y={r.y + 39} s={21} w={700} anchor="end" fill="var(--text-secondary)">{d}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {quizO > 0 && (
        <g opacity={quizO}>
          <g transform={`translate(${panel.cx} ${P ? 430 : 250}) scale(2)`}><MediaIcon kind="browser" full t={t} reduced c="var(--text-primary)" /></g>
          <Qmark x={panel.cx + (P ? 110 : 130)} y={P ? 360 : 170} s={0.9} o={quizO * (b === 4 ? 1 - A.p('prog', 0.3) : 0)} />
          <Txt x={panel.cx} y={P ? 560 : 390} s={22} w={800}>Your web browser</Txt>
          <Pill x={panel.cx} y={P ? 600 : 430} text="a program, not a layer" s={19} c="var(--text-primary)" o={b === 4 ? A.p('prog', 0.35) : 1} />
          {b === 4 && A.on('http4') && (() => {
            const r7 = row(7), p = A.p('http4', 0.6, 0, easeInOut)
            const [hx, hy] = along([[panel.cx, P ? 430 : 250], [r7.x + r7.w - 60, r7.y + r7.h / 2]], p)
            return <Chip x={hx} y={hy} s={P ? 1 : 0.9} parts={[{ t: 'HTTP', w: 70, c: layerColor(7), mono: true }]} />
          })()}
        </g>
      )}
    </g>
  )
}

// Unwrapping at the server: the frame climbs the server's stack, each layer checks and peels its own header and leaves a
// ✓ trail, the data reaches the web service, the reply goes back down, and the devices on the way unwrap only as far as
// they need.
function Firewall({ x, y, label, o = 1 }) {
  return (
    <g opacity={o} data-obj={label}>
      <rect x={x - 34} y={y - 24} width="68" height="48" rx="5" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      {[-8, 8].map(dy => <line key={dy} x1={x - 34} y1={y + dy} x2={x + 34} y2={y + dy} stroke="var(--text-secondary)" strokeWidth="2" />)}
      {[[-12, -24, -8], [12, -24, -8], [0, -8, 8], [-22, 8, 24], [22, 8, 24]].map(([dx, a, z], i) => <line key={i} x1={x + dx} y1={y + a} x2={x + dx} y2={y + z} stroke="var(--text-secondary)" strokeWidth="2" />)}
      <Txt x={x} y={y - 36} s={20}>{label}</Txt>
    </g>
  )
}
function DecapServer({ A, P }) {
  const t = A.t, b = A.b
  const S = P ? { x: 20, w: 214, y0: 58, h: 54, g: 8 } : { x: 40, w: 280, y0: 66, h: 56, g: 8 }
  const row = n => ({ x: S.x, y: S.y0 + (7 - n) * (S.h + S.g), w: S.w, h: S.h })
  const yOf = n => row(n).y + S.h / 2
  const W = P ? { eth: 50, ip: 40, tcp: 50, data: 62, fcs: 48 } : { eth: 70, ip: 90, tcp: 86, data: 80, fcs: 60 }
  const LBL = P ? { eth: 'Eth', ip: 'IP', tcp: 'TCP', data: 'Data', fcs: 'FCS' } : { eth: 'MAC', ip: 'IP .10', tcp: 'TCP :80', data: 'Data', fcs: 'FCS' }
  const cx = P ? 382 : 600
  const peel2 = b === 1 ? A.p('up2', 0.6, 0, easeIn) : b > 1 ? 1 : 0
  const peel3 = b === 2 ? A.p('up3', 0.6, 0, easeIn) : b > 2 ? 1 : 0
  const peel4 = b === 3 ? A.p('web', 0.6, 0, easeIn) : b > 3 ? 1 : 0
  const arrive = b === 0 ? A.p('srv', 1.2, 0, easeInOut) : 1
  let level = 1
  if (b === 1) level = mix(1, 2, A.p('#1', 0.5, 0, easeInOut)) + (A.on('up2') ? A.p('up2', 0.7, 0.3, easeInOut) : 0)
  else if (b === 2) level = 3 + A.p('up3', 0.7, 0.3, easeInOut)
  else if (b === 3) level = 4 + 3 * A.p('web', 0.9, 0.3, easeInOut)
  else if (b >= 4) level = 7
  const yb = mix(yOf(Math.floor(level)), yOf(Math.min(7, Math.ceil(level))), level - Math.floor(level))
  const cur = Math.round(level)
  const parts = [['eth', 2, peel2], ['ip', 3, peel3], ['tcp', 4, peel4], ['data', 7, 0], ['fcs', 2, peel2]]
  const live = parts.filter(p => p[2] < 1)
  const totalW = live.reduce((s, p) => s + W[p[0]] + 4, -4)
  let x = cx - totalW / 2 + (1 - arrive) * (P ? 260 : 380)
  const hl = k => (k === 'fcs' ? (b === 1 ? A.p('fcs', 0.3) * (1 - A.p('mac', 0.3)) : 0) : k === 'eth' ? (b === 1 ? A.p('mac', 0.3) : 0) : k === 'ip' ? (b === 2 ? A.p('ip', 0.3) : 0) : k === 'tcp' ? (b === 3 ? A.p('port', 0.3) : 0) : 0)
  const bundleO = b <= 3 ? 1 : b === 4 ? 1 - A.p('page', 0.3) : 0
  const note = b === 1 ? ['Type: IPv4', A.p('type', 0.4) * (1 - A.p('up2', 0.3))] : b === 2 ? ['Protocol: TCP', A.p('proto', 0.4) * (1 - A.p('up3', 0.3))] : b === 3 ? ['Port 80', A.p('p80', 0.4) * (1 - A.p('web', 0.3))] : null
  const me = b === 1 ? A.p('me2', 0.35, 0, backOut) * (1 - A.p('up2', 0.3)) : b === 2 ? A.p('me3', 0.35, 0, backOut) * (1 - A.p('up3', 0.3)) : 0
  // the ✓ trail each layer leaves once it has handed the rest up
  const trail = [
    [2, P ? 'IPv4 inside' : 'MAC is mine · IPv4 inside', b === 1 ? A.p('up2', 0.35, 0.9) : b > 1 ? 1 : 0],
    [3, P ? 'TCP inside' : 'IP is mine · TCP inside', b === 2 ? A.p('up3', 0.35, 0.9) : b > 2 ? 1 : 0],
    [4, P ? 'Port 80' : 'Port 80 · web service', b === 3 ? A.p('web', 0.35, 1.0) : b > 3 ? 1 : 0],
  ]
  const webO = b === 3 ? A.p('web', 0.4, 1.1) : b === 4 ? 1 - A.p('page', 0.3) : 0
  const pageO = b === 4 ? A.p('page', 0.4, 0, backOut) : b === 5 ? 1 - A.p('#5', 0.4) : 0
  // The reply steps DOWN the server's stack, picking up a header at each layer (encapsulation again, the other way).
  const RSTEP = 0.5
  const rs = b === 4 && A.on('reply') ? A.since('reply') : b > 4 ? 99 : 0
  const replyP = b === 4 ? clamp(rs / (4 * RSTEP + 0.3)) : b > 4 ? 1 : 0
  const RL = [7, 4, 3, 2, 1]
  const rk = Math.min(3, Math.floor(rs / RSTEP))
  const rLvl = mix(RL[rk], RL[rk + 1], easeInOut(clamp((rs - rk * RSTEP) / 0.32)))
  const rAt = Math.round(rLvl)
  const rParts = P
    ? [{ t: rAt >= 5 ? 'Data' : rAt === 4 ? 'Segment' : rAt === 3 ? 'Packet' : rAt === 2 ? 'Frame' : 'Bits', w: 104, c: rAt >= 5 ? 'var(--warning)' : layerColor(Math.max(1, rAt)) }]
    : [rAt <= 2 && { t: 'Eth', w: 54, c: layerColor(2) }, rAt <= 3 && { t: 'IP', w: 44, c: layerColor(3) }, rAt <= 4 && { t: 'TCP', w: 54, c: layerColor(4) }, { t: 'Page', w: 64, c: 'var(--warning)' }, rAt <= 2 && { t: 'FCS', w: 52, c: layerColor(2) }].filter(Boolean)
  const ackP = b === 3 ? A.p('ack', 1.0, 0, easeInOut) : 0
  const sideX = P ? 470 : 860
  const midO = b === 5 ? A.p('way', 0.4) : b > 5 ? 1 : 0
  const M = P ? { y: 580, xs: [110, 270, 430] } : { y: 440, xs: [470, 640, 810] }
  const readsO = b >= 6 ? A.p('#6', 0.4) : 0
  const stackO = b >= 5 ? 1 - 0.5 * A.p('#5', 0.4) : 1
  return (
    <g>
      <g opacity={stackO}>
        <Txt x={S.x + S.w / 2} y={S.y0 - (P ? 12 : 14)} s={19} w={800} fill="var(--text-secondary)">{P ? 'Records server' : 'Inside the records server'}</Txt>
        {[7, 6, 5, 4, 3, 2, 1].map(n => {
          const active = b <= 4 && arrive >= 1 && (b === 4 && A.on('reply') && replyP < 1 ? rAt === n : cur === n)
          const done = trail.some(([tn, , o]) => tn === n && o > 0.5)
          // how far each device on the way unwraps: switch → 2, router → 3, firewall → 4
          const depth = b === 5 ? (A.on('rt') ? 3 : A.on('sw') ? 2 : 0) : b >= 6 ? 4 : 0
          return <StackRow key={n} r={row(n)} n={n} on={active || (depth && n <= depth) ? 1 : 0} o={active || done || b > 4 ? 1 : 0.55} />
        })}
        {trail.map(([n, text, o]) => o > 0 && b < 6 && (
          <g key={n} opacity={o * (b === 5 ? 1 - A.p('#5', 0.4) : 1)}>
            <Check x={S.x + S.w + 22} y={yOf(n)} s={P ? 1 : 0.8} />
            <Txt x={S.x + S.w + 44} y={yOf(n) + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)">{text}</Txt>
          </g>
        ))}
      </g>
      <Pill x={P ? 382 : 760} y={P ? 46 : 50} text="Decapsulation" s={22} c="var(--text-primary)" o={b === 0 ? A.p('dec', 0.4) : P ? 0 : b <= 4 ? 1 : 0} />
      {bundleO > 0 && (
        <g opacity={bundleO}>
          {parts.map(([k, n, peel]) => {
            const w = W[k]
            const myX = x
            if (peel < 1) x += w + 4
            if (peel >= 1) return null
            const c = n === 7 ? 'var(--warning)' : layerColor(n)
            const label = k === 'data' && b >= 3 && A.on('web') ? 'GET' : LBL[k]
            return (
              <g key={k} opacity={1 - peel} transform={`translate(${peel * (P ? 60 : 120)} ${-peel * 30})`}>
                <rect x={myX} y={yb - 22} width={w} height="44" rx="7" fill={tint(c, 30 + 30 * hl(k))} stroke={hl(k) > 0.5 ? 'var(--text-primary)' : c} strokeWidth={hl(k) > 0.5 ? 3.5 : 2.5} />
                <Txt x={myX + w / 2} y={yb + 7} s={19} w={800} mono={label === 'GET'}>{label}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {me > 0 && <Pill x={cx} y={yb - 48} text="It's for me" s={19} o={Math.min(1, me) * (P && note ? 1 - note[1] : 1)} c="var(--success)" />}
      {note && note[1] > 0 && (P
        ? <Pill x={cx} y={yb - 48} text={note[0]} s={19} o={note[1]} c="var(--text-secondary)" />
        : <Pill x={cx + totalW / 2 + 14} y={yb} anchor="start" text={note[0]} s={19} o={note[1]} c="var(--text-secondary)" />)}
      {webO > 0 && <Pill x={P ? cx : cx + 60} y={P ? yOf(7) + 50 : yOf(7)} anchor={P ? 'middle' : 'start'} text="→ Web service" s={19} o={webO} c="var(--warning)" />}
      {ackP > 0 && ackP < 1 && <Chip x={P ? sideX - 20 : sideX - 70} y={mix(yOf(4), yOf(1), ackP)} o={1 - clamp((ackP - 0.85) / 0.15)} s={P ? 1 : 1.05} parts={[{ t: P ? 'ACK →' : 'ACK → front desk', w: P ? 84 : 170, c: 'var(--success)' }]} />}
      {pageO > 0 && (
        <g opacity={Math.min(1, pageO)} transform={`translate(${cx} ${yOf(7)})`}>
          <rect x="-80" y="-26" width="160" height="52" rx="8" fill="var(--surface)" stroke="var(--warning)" strokeWidth="3" />
          <Txt x={0} y={7} s={19} w={800}>Records page</Txt>
        </g>
      )}
      {b === 4 && A.on('reply') && replyP < 1 && (
        <Chip x={P ? sideX - 20 : sideX - 90} y={mix(yOf(Math.floor(rLvl)), yOf(Math.ceil(rLvl)), rLvl - Math.floor(rLvl))} s={P ? 1 : 0.95} parts={rParts} />
      )}
      {replyP >= 1 && b <= 4 && <Pill x={P ? 270 : 640} y={P ? 530 : yOf(1)} text="Reply heads back to the front desk" s={19} o={b === 4 ? A.p('reply', 0.3, 4 * RSTEP + 0.3) : 1} c="var(--text-primary)" />}
      {midO > 0 && (
        <g opacity={midO}>
          <Device type="switch" x={M.xs[0]} y={M.y} label="Switch" labelSide="above" t={t} reduced={A.reduced} fs={20} />
          <Device type="router" x={M.xs[1]} y={M.y} label="Router" labelSide="above" fs={20} />
          <Firewall x={M.xs[2]} y={M.y} label="Firewall" o={readsO} />
          <Pill x={M.xs[0]} y={M.y + 52} text="reads MAC" s={19} c={layerColor(2)} o={b === 5 ? A.p('sw', 0.35) : readsO} />
          <Pill x={M.xs[1]} y={M.y + 52} text="reads IP" s={19} c={layerColor(3)} o={b === 5 ? A.p('rt', 0.35) : readsO} />
          <Pill x={M.xs[2]} y={M.y + 52} text="reads ports" s={19} c={layerColor(4)} o={readsO} />
        </g>
      )}
    </g>
  )
}

// Troubleshooting: what breaks at the bottom breaks everything above; three ways to search; symptoms land on layers.
function LayerDetective({ A, P }) {
  const t = A.t, b = A.b
  const S = P ? { x: 20, w: 224, y0: 36, h: 52, g: 8 } : { x: 40, w: 300, y0: 46, h: 56, g: 8 }
  const row = n => ({ x: S.x, y: S.y0 + (7 - n) * (S.h + S.g), w: S.w, h: S.h })
  const yOf = n => row(n).y + S.h / 2
  const crack = b === 0 ? A.p('cable', 0.3) : 0
  const gone = n => (b === 0 ? A.p('cable', 0.25, 0.25 + (n - 2) * 0.14) : 0)
  const R = P ? { x: 262, w: 248 } : { x: 400, w: 500 }
  const cardsO = b === 0 ? 1 : 0
  // b1: three search orders with a marker running over the stack
  const legO = b === 1 ? A.p('bu', 0.4) : 0
  const marker = () => {
    if (b !== 1) return null
    const run = (k, from, to) => { const p = A.p(k, 1.4, 0.1, easeInOut); return p > 0 && p < 1 ? mix(yOf(from), yOf(to), p) : null }
    const dc = A.since('dc')
    let y = run('bu', 1, 7)
    if (A.on('td')) y = run('td', 7, 1)
    if (A.on('dc')) y = dc < 0.2 ? yOf(3) : dc < 1.2 ? mix(yOf(3), yOf(4), easeInOut(clamp((dc - 0.2) / 0.8))) : null
    if (y == null) return null
    const y0 = A.on('dc') ? yOf(3) : A.on('td') ? yOf(7) : yOf(1)
    const mx = S.x + S.w + 22
    return <g><line x1={mx} y1={y0} x2={mx} y2={y} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" opacity="0.7" /><circle cx={mx} cy={y} r="10" fill="var(--text-primary)" /></g>
  }
  const legend = [['bu', '↑', 'Bottom-up', 'from the cable'], ['td', '↓', 'Top-down', 'from the app'], ['dc', '↕', 'Divide and conquer', 'from the middle (ping)']]
  // b2–b4: symptom cards land on their layers
  const sym = [
    { k: 'l1', bt: 2, text: 'No link light', n: [1], label: 'Layer 1' },
    { k: 'l47', bt: 3, text: P ? 'Ping works, page won’t load' : 'Ping works, page won’t load', n: [4, 7], label: 'Layers 4–7' },
    { k: 'ipok', bt: 4, text: 'Works by IP, not by name', n: [7], label: 'DNS · layer 7' },
  ]
  const symO = i => (b < sym[i].bt ? 0 : b === sym[i].bt ? A.p(sym[i].k, 0.45, 0, backOut) : b < 6 ? 1 : b === 6 ? 1 - A.p('try', 0.35) : 0)
  const symIntro = i => (b === sym[i].bt ? A.p(`#${sym[i].bt}`, 0.4) : b > sym[i].bt ? 1 : 0)
  const cardY = i => (P ? [470, 300, 140][i] : [yOf(1), (yOf(4) + yOf(5)) / 2, yOf(7)][i])
  const lit = n => {
    let v = 0
    sym.forEach((s, i) => { if (i < 2 && (s.n.length === 1 ? s.n[0] === n : n >= s.n[0] && n <= s.n[1])) v = Math.max(v, b === s.bt ? A.p(s.k, 0.3) : 0) })
    if (b === 5 && n === 7) v = A.p('dns', 0.3)
    if (b === 7) v = n === 3 ? A.p('#7', 0.4) : 0
    return v
  }
  const quizO = b === 6 ? A.p('try', 0.4) : b >= 7 ? 1 : 0
  const quizAns = b === 6 ? A.p('l3', 0.4) : b >= 7 ? 1 : 0
  const dnsKnown = b >= 5 ? (b === 5 ? A.p('dns', 0.3) : 1) : 0
  return (
    <g>
      {[7, 6, 5, 4, 3, 2, 1].map(n => {
        const r = row(n)
        return <StackRow key={n} r={r} n={n} on={lit(n)} o={n === 1 ? 1 : 1 - 0.65 * gone(n)} alert={n === 1 ? crack : 0} dx={n === 1 && b === 0 ? shake(A.since('cable'), 6) : 0} />
      })}
      {cardsO > 0 && (
        <g>
          {[['crash', P ? 150 : yOf(6), 'server'], ['cable', P ? 430 : yOf(2), 'unplugged']].map(([k, y, kind]) => {
            const o = A.p(k, 0.4, k === 'cable' ? 1.1 : 0)
            return o > 0 && (
              <g key={k} opacity={o}>
                <rect x={R.x} y={y - (P ? 60 : 46)} width={R.w} height={P ? 120 : 92} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
                <g transform={`translate(${R.x + (P ? 62 : 70)} ${y - (kind === 'server' ? 12 : 4)}) scale(${kind === 'server' ? 0.6 : P ? 0.8 : 0.9})`}>{kind === 'server' ? <DevShape type="server" /> : <MediaIcon kind="unplugged" />}</g>
                <Txt x={R.x + (P ? 128 : 170)} y={y + 8} s={26} w={900}>→</Txt>
                <g transform={`translate(${R.x + R.w - (P ? 64 : 110)} ${y}) scale(0.9)`}><MediaIcon kind="browser" reduced /></g>
                <XBadge x={R.x + R.w - (P ? 30 : 64)} y={y - (P ? 34 : 28)} o={o} s={0.8} />
                <Txt x={P ? R.x + R.w / 2 : R.x + 70} y={y + (P ? 50 : 40)} s={19} w={700} fill="var(--text-secondary)">{kind === 'server' ? 'Server crashed' : 'Cable out'}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {marker()}
      {legO > 0 && (
        <g opacity={legO}>
          {legend.map(([k, g, name, how], i) => {
            const o = A.p(k, 0.35)
            const y = P ? 510 + i * 52 : 150 + i * 110
            return (
              <g key={k} opacity={o} transform={`translate(${10 * (1 - o)} 0)`}>
                <Txt x={P ? 40 : R.x + 30} y={y} s={P ? 28 : 34} w={900}>{g}</Txt>
                <Txt x={P ? 70 : R.x + 70} y={y - (P ? 0 : 4)} s={P ? 20 : 24} w={800} anchor="start">{P ? `${name}: ${how}` : name}</Txt>
                {!P && <Txt x={R.x + 70} y={y + 26} s={20} w={700} anchor="start" fill="var(--text-secondary)">{`Starts ${how}`}</Txt>}
              </g>
            )
          })}
        </g>
      )}
      {sym.map((s, i) => {
        const o = symO(i)
        if (o <= 0) return null
        const y = cardY(i)
        const ty = s.n.length === 1 ? yOf(s.n[0]) : (yOf(s.n[0]) + yOf(s.n[1])) / 2
        return (
          <g key={s.k} opacity={Math.min(1, o) * (i === 0 || symIntro(i) > 0 ? 1 : 0)} transform={`translate(${16 * (1 - Math.min(1, o))} 0)`}>
            {s.n.length > 1 && <path d={`M ${S.x + S.w + 10} ${yOf(s.n[1]) - 18} h 12 V ${yOf(s.n[0]) + 18} h -12`} fill="none" stroke="var(--text-primary)" strokeWidth="3" />}
            <line x1={S.x + S.w + (s.n.length > 1 ? 22 : 8)} y1={ty} x2={R.x} y2={y} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 6" />
            <rect x={R.x} y={y - (P ? 44 : 34)} width={R.w} height={P ? 88 : 68} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            {(P ? wrapText(s.text, 18) : [s.text]).map((l, j, arr) => <Txt key={l} x={R.x + 18} y={y - (P ? 12 + (arr.length - 1) * 12 : 2) + j * 24} s={P ? 19 : 22} w={800} anchor="start">{l}</Txt>)}
            {i < 2 || dnsKnown >= 1 ? <Txt x={R.x + 18} y={y + (P ? 32 : 24)} s={19} w={800} anchor="start" fill="var(--text-secondary)">{`→ ${s.label}`}</Txt> : <>
              <Txt x={R.x + 18} y={y + (P ? 32 : 24)} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={1 - dnsKnown}>→ ?</Txt>
              <Txt x={R.x + 18} y={y + (P ? 32 : 24)} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={dnsKnown}>{`→ ${s.label}`}</Txt>
            </>}
          </g>
        )
      })}
      {quizO > 0 && (
        <g opacity={quizO}>
          <rect x={R.x} y={P ? 200 : 190} width={R.w} height={P ? 160 : 150} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={R.x + 22} y={P ? 242 : 236} s={P ? 20 : 22} w={800} anchor="start">{P ? 'Own network:' : 'Everything on its own network:'}</Txt>
          <Check x={R.x + R.w - 36} y={P ? 235 : 229} />
          <Txt x={R.x + 22} y={P ? 296 : 290} s={P ? 20 : 22} w={800} anchor="start">{P ? 'Other networks:' : 'Anything on other networks:'}</Txt>
          <Check x={R.x + R.w - 36} y={P ? 289 : 283} bad />
          <Txt x={R.x + 22} y={P ? 342 : 324} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={1 - quizAns}>Which layer first?</Txt>
          <Txt x={R.x + 22} y={P ? 342 : 324} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={quizAns}>{P ? '→ Layer 3 · gateway' : '→ Layer 3 · check the default gateway'}</Txt>
        </g>
      )}
    </g>
  )
}

// OSI next to TCP/IP: the four TCP/IP layers line up against the seven OSI rows.
function OsiTcpip({ A, P }) {
  const b = A.b
  const S = P ? { x: 20, w: 236, y0: 80, h: 58, g: 8, tx: 292, tw: 228 } : { x: 60, w: 330, y0: 80, h: 48, g: 8, tx: 560, tw: 330 }
  const row = n => ({ x: S.x, y: S.y0 + (7 - n) * (S.h + S.g), w: S.w, h: S.h })
  const blocks = [['app', 'Application', 7, 5, 5], ['tr', 'Transport', 4, 4, 4], ['inet', 'Internet', 3, 3, 3], ['na', 'Network access', 2, 1, 2]]
  const shellP = i => (b === 0 ? A.p('four', 0.4, i * 0.15, backOut) : 1)
  const nameP = k => (b === 1 ? A.p(k, 0.35) : b > 1 ? 1 : 0)
  const osiHi = b === 0 ? A.p('osi', 0.4) * (1 - A.p('tcpip', 0.3)) : 0
  const l3 = b === 2 ? A.p('pair', 0.4) : b === 3 ? 1 : 0
  const rtrO = b === 2 ? A.p('pair', 0.45, 0, backOut) : b === 3 ? 1 : 0
  const inetRing = b === 2 ? A.p('inet2', 0.4) : b === 3 ? 1 : 0
  return (
    <g>
      <Txt x={S.x + S.w / 2} y={S.y0 - 22} s={22} w={900} o={1}>OSI · 7 layers</Txt>
      <Txt x={S.tx + S.tw / 2} y={S.y0 - 22} s={22} w={900} o={b === 0 ? A.p('tcpip', 0.4) : 1}>TCP/IP · 4 layers</Txt>
      {[7, 6, 5, 4, 3, 2, 1].map(n => <StackRow key={n} r={row(n)} n={n} on={Math.max(osiHi, n === 3 ? l3 : 0)} o={1} />)}
      {blocks.map(([k, name, top, bot, cn], i) => {
        const p = shellP(i)
        if (p <= 0) return null
        const y0 = row(top).y, y1 = row(bot).y + S.h
        const n = nameP(k)
        const c = layerColor(cn)
        return (
          <g key={k} opacity={Math.min(1, p)}>
            <rect x={S.tx} y={y0} width={S.tw} height={y1 - y0} rx="12" fill={tint(c, 6 + 22 * n)} stroke={n > 0.5 ? c : 'var(--border)'} strokeWidth={n > 0.5 ? 3 : 2} />
            <Txt x={S.tx + S.tw / 2} y={(y0 + y1) / 2 + 8} s={P ? 20 : 24} w={800} o={n}>{name}</Txt>
            <path d={`M ${S.x + S.w + 8} ${y0 + 6} h 10 V ${y1 - 6} h -10`} fill="none" stroke={c} strokeWidth="3" opacity={n} />
            <line x1={S.x + S.w + 18} y1={(y0 + y1) / 2} x2={S.tx - 6} y2={(y0 + y1) / 2} stroke={c} strokeWidth="2.5" strokeDasharray="6 6" opacity={n} />
          </g>
        )
      })}
      {rtrO > 0 && (
        <g opacity={Math.min(1, rtrO)}>
          <Device type="router" x={P ? 270 : 480} y={P ? 604 : 494} s={0.75} />
          {b === 2 && <Qmark x={(P ? 270 : 480) + 46} y={(P ? 604 : 494) - 14} s={0.55} o={rtrO * (1 - A.p('inet2', 0.3))} />}
        </g>
      )}
      {inetRing > 0 && (() => { const y0 = row(3).y, y1 = y0 + S.h; return <rect x={S.tx - 6} y={y0 - 6} width={S.tw + 12} height={y1 - y0 + 12} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={inetRing} /> })()}
    </g>
  )
}

// Final recap: the three callback panels, then "start at the bottom and climb".
function FinalRecap({ A, P }) {
  const b = A.b
  const panelsO = b <= 2 ? 1 : b === 3 ? 1 - A.p('#3', 0.4) : 0
  const climbO = b === 3 ? A.p('#3', 0.4, 0.2) : b > 3 ? 1 : 0
  const r = n => rowRect(P, 'center', n)
  const climb = b === 3 ? A.p('bot', 1.4, 0.3, easeInOut) : b > 3 ? 1 : 0
  const startO = b === 3 ? A.p('bot', 0.35, 0, backOut) : b > 3 ? 1 : 0
  const y1 = r(1).y + r(1).h / 2, y7 = r(7).y + r(7).h / 2
  const dotY = mix(y1, y7, climb)
  const mx = r(1).x + r(1).w + (P ? -34 : 40)
  return (
    <g>
      {panelsO > 0 && <g opacity={panelsO}><RecapMontage A={A} P={P} /></g>}
      {climbO > 0 && (
        <g opacity={climbO}>
          {[7, 6, 5, 4, 3, 2, 1].map(n => {
            const ry = r(n).y + r(n).h / 2
            const reached = climb > 0 && dotY <= ry + 2
            return <StackRow key={n} r={r(n)} n={n} on={n === 1 ? startO : reached ? 1 : 0} />
          })}
          {startO > 0 && <Pill x={P ? 270 : r(1).x - 100} y={P ? r(1).y + r(1).h + 40 : y1 + 7} text="Start here" s={20} o={Math.min(1, startO)} c="var(--text-primary)" />}
          {climb > 0 && <line x1={mx} y1={y1} x2={mx} y2={dotY} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />}
          {climb > 0 && <circle cx={mx} cy={dotY} r="11" fill="var(--text-primary)" />}
          {b === 3 && <Burst x={mx} y={y7} r={20} s={A.since('bot') - 1.7} reduced={A.reduced} />}
        </g>
      )}
    </g>
  )
}

// Payoff burst: a ring and short rays that fire once when a moment lands (✓, NEW, CLOSED). `s` = seconds since the cue.
// `up` fires only upward rays (no ring), for a tag that sits right above other text.
function Burst({ x, y, s, r = 26, color = 'var(--text-primary)', dur = 0.45, reduced, up }) {
  if (reduced || !(s >= 0 && s <= dur)) return null
  const p = easeOut(s / dur)
  const angles = up ? [215, 243, 270, 297, 325] : [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]
  return (
    <g opacity={1 - s / dur} aria-hidden="true">
      {!up && <circle cx={x} cy={y} r={r * (1 + 0.9 * p)} fill="none" stroke={color} strokeWidth={3 * (1 - p) + 1} />}
      {angles.map(a => {
        const c = Math.cos((a * Math.PI) / 180), sn = Math.sin((a * Math.PI) / 180)
        const r1 = r * (1.25 + 0.45 * p), r2 = r * (1.5 + 0.7 * p)
        return <line key={a} x1={x + c * r1} y1={y + sn * r1} x2={x + c * r2} y2={y + sn * r2} stroke={color} strokeWidth="3" strokeLinecap="round" />
      })}
    </g>
  )
}

// CAMERA. A scene's static `cam(A, P)` returns { x, y, z }: the point the camera looks at and its zoom. Moves are cue-timed
// [cueKey, { x, y, z }, seconds, delay] steps applied in order, each easing from wherever the camera was; `{}` = home (whole
// frame). AnimScreen clamps the view so the frame is always filled, and reduced motion keeps the camera at home.
export function camera(A, P, moves) {
  const W = P ? 540 : 960, H = P ? 675 : 540
  let cur = { x: W / 2, y: H / 2, z: 1 }
  if (A.reduced) return cur
  for (const [k, to, dur = 1.2, delay = -0.2] of moves) {
    const p = A.p(k, dur, delay, easeInOut)
    if (p <= 0) continue
    cur = { x: mix(cur.x, to.x ?? W / 2, p), y: mix(cur.y, to.y ?? H / 2, p), z: mix(cur.z, to.z ?? 1, p) }
  }
  return cur
}
const HOME = {}
ClickOpen.cam = (A, P) => camera(A, P, P
  ? []
  : [['req', { x: 300, y: 200, z: 1.6 }, 1.0], ['go', HOME, 1.4], ['c1', { x: 500, y: 400, z: 1.7 }, 0.9], ['#3', HOME, 1.0]])
TitleScene.cam = (A, P) => camera(A, P, [['#0', { z: 1.07 }, 9]])
EncapLane.cam = (A, P) => camera(A, P, P ? [] : [['e1', { x: 645, y: 360, z: 1.52 }, 0.9], ['bits', HOME, 1.0]])
FrameXray.cam = (A, P) => camera(A, P, P
  ? [['#0', { x: 170, y: 64, z: 1.6 }, 1.0, 1.45], ['inside', HOME, 0.8]]
  : [['#0', { x: 265, y: 70, z: 1.8 }, 1.0, 1.45], ['inside', HOME, 0.8]])
// HUD: a scene may set Comp.hud({ A, P, ctx }) for things drawn above the camera (never zoomed or cropped).
CaseClosed.hud = ({ A, P, ctx }) => {
  const guess = ctx?.answers?.['ticket-guess']?.[0]
  if (!guess || A.b < 1 || A.b > 4) return null
  const right = guess === 'The cable'
  const x = P ? 282 : 620, y = P ? 40 : 30, w = P ? 234 : 300
  return (
    <g opacity={A.b === 1 ? A.p('#1', 0.4) : 1}>
      <rect x={x} y={y} width={w} height={A.b >= 2 ? 70 : 42} rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2" />
      <Txt x={x + w / 2} y={y + 28} s={19} w={800} fill="var(--text-secondary)">{`Your guess: ${guess.replace(/^The /, 'the ')}`}</Txt>
      {A.b >= 2 && <Txt x={x + w / 2} y={y + 58} s={20} w={900} fill={right ? 'var(--success)' : 'var(--text-primary)'} o={A.b === 2 ? A.p('phys', 0.4) : 1}>{right ? '✓ You called it' : 'Pros check layer 1 first'}</Txt>}
    </g>
  )
}
SwitchLearn.cam = (A, P) => camera(A, P, P ? [] : [['note', { x: 330, y: 380, z: 1.3 }, 0.9], ['#3', HOME, 0.9]])
MacHop.cam = (A, P) => camera(A, P, P ? [] : [['off', { x: 600, y: 193, z: 1.4 }, 0.9], ['hop', HOME, 1.1]])
CaseClosed.cam = (A, P) => camera(A, P, P
  ? []
  : [['look', { x: 395, y: 290, z: 2.3 }, 1.0], ['cable', { x: 600, y: 400, z: 1.4 }, 1.0], ['thru', HOME, 1.2]])

export const LESSON_ANIMS = {
  'click-open': ClickOpen,
  title: TitleScene,
  ladder: Ladder,
  'vendor-islands': VendorIslands,
  'osi-stack': OsiStack,
  'encap-lane': EncapLane,
  'frame-xray': FrameXray,
  'mac-hop': MacHop,
  'case-closed': CaseClosed,
  'layer-one': LayerOne,
  'frame-anatomy': FrameAnatomy,
  'switch-learn': SwitchLearn,
  'arp-ask': ArpAsk,
  'ip-route': IpRoute,
  'ports-tcp': PortsTcp,
  'upper-three': UpperThree,
  'decap-server': DecapServer,
  'layer-detective': LayerDetective,
  'osi-tcpip': OsiTcpip,
  'final-recap': FinalRecap,
}

// CHAPTER FILES: each chapter's own scenes live in src/components/guide/lessonAnims/<cert>-<chapter>.js. They import the
// shared drawings from KIT (so every chapter speaks the same visual language) and add themselves with registerAnims().
// LessonPlayer imports each chapter file once, after this module, so there is no import cycle.
export const KIT = {
  Txt, Device, DevShape, Pill, Check, Arrow, Chip, Burst, Ring, XBadge, Qmark, DanaBubble, Firewall, Parcel, MiniStack, StackRow, rowRect,
  TicketCard, ticketShot, clinic, MediaIcon,
  tint, clamp, mix, bump, shake, typed, along, wrapText, edgeSeg, camera, HOME, supSpans,
}
export function registerAnims(map) { Object.assign(LESSON_ANIMS, map) }

// Renders one animated scene at 60 fps while playing (reads the playback clock each frame) or frozen at `frozenT`.
// The view a scene's camera asks for, clamped so the frame is always filled.
function camView(sc, A, P, W, H) {
  const Comp = LESSON_ANIMS[sc.visual.name]
  const c = Comp && Comp.cam ? Comp.cam(A, P) : null
  if (!c || c.z <= 1.001) return { x: W / 2, y: H / 2, z: 1 }
  const hw = W / (2 * c.z), hh = H / (2 * c.z)
  return { x: clamp(c.x, hw, W - hw), y: clamp(c.y, hh, H - hh), z: c.z }
}

// TEACHER MARKS (Phase 213): the narrator "draws" on the picture like a teacher at a whiteboard. A beat may carry
// `marks: [{ cue, kind: 'circle' | 'underline' | 'box' | 'arrow', x, y, w, h, from?, to?, p?: { …phone overrides }, out?, delay? }]`
// in scene coordinates (960×540, or 540×675 with `p`). Each mark draws itself in over ~0.55 s from its cue word and stays
// until the beat ends (or fades on `out`). Drawn in the teacher's pen colour (--purple-text), inside the camera so it
// tracks zooms. Use marks to point at the ONE thing being talked about, never to decorate.
function markPath(m, seed) {
  if (m.kind === 'underline') {
    const y = m.y + m.h + 6
    return `M ${m.x - 4} ${y + 2} Q ${m.x + m.w / 2} ${y + 7} ${m.x + m.w + 6} ${y}`
  }
  if (m.kind === 'box') {
    const x0 = m.x - 10, y0 = m.y - 8, x1 = m.x + m.w + 10, y1 = m.y + m.h + 8
    return `M ${x0 + 12} ${y0} L ${x1 - 10} ${y0 + 2} Q ${x1} ${y0} ${x1 + 1} ${y0 + 12} L ${x1 - 1} ${y1 - 10} Q ${x1} ${y1} ${x1 - 12} ${y1} L ${x0 + 10} ${y1 - 1} Q ${x0} ${y1} ${x0 + 1} ${y1 - 12} L ${x0 - 1} ${y0 + 14} Q ${x0} ${y0} ${x0 + 16} ${y0 - 1}`
  }
  if (m.kind === 'arrow') {
    const [ax, ay] = m.from, [bx, by] = m.to
    const mx = (ax + bx) / 2 - (by - ay) * 0.18, my = (ay + by) / 2 + (bx - ax) * 0.18
    return `M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`
  }
  const cx = m.x + m.w / 2, cy = m.y + m.h / 2, rx = m.w / 2 + 14, ry = m.h / 2 + 10
  const pts = []
  for (let i = 0; i <= 52; i++) {
    const th = -0.5 + (i / 52) * (Math.PI * 2 + 0.75)
    const k = 1 + 0.035 * Math.sin(2 * th + seed) + (i / 52) * 0.05
    pts.push(`${(cx + Math.cos(th) * rx * k).toFixed(1)} ${(cy + Math.sin(th) * ry * k).toFixed(1)}`)
  }
  return 'M ' + pts.join(' L ')
}
function Marks({ sc, A, P }) {
  const ms = sc.beats[A.b]?.marks
  if (!ms) return null
  return (
    <g aria-hidden="true" data-marks="1">
      {ms.map((raw, i) => {
        if (P && raw.p === null) return null
        const m = P && raw.p ? { ...raw, ...raw.p } : raw
        const on = A.on(m.cue, m.delay || 0)
        if (!on) return null
        const p = A.reduced ? 1 : A.p(m.cue, 0.55, m.delay || 0, easeInOut)
        // once a newer mark starts drawing, older ones step back so the board doesn't get cluttered
        const started = n => A.since(n.cue) - (n.delay || 0)
        const newer = ms.some((n, j) => j !== i && !(P && n.p === null) && A.on(n.cue, n.delay || 0) && started(n) < started(m))
        const o = (m.out ? 1 - A.p(m.out, 0.3) : 1) * (newer ? 0.45 : 1)
        if (o <= 0.001) return null
        // a board note: a short line the teacher writes on the frame (numbers or facts the picture doesn't show)
        if (m.kind === 'note') {
          const lines = String(m.text).split('\n')
          const total = lines.join(' ').length
          let left = Math.round(total * (A.reduced ? 1 : clamp((A.since(m.cue) - (m.delay || 0)) / 0.9)))
          return (
            <g key={i} opacity={o}>
              {lines.map((l, j) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s && <Txt key={j} x={m.x} y={m.y + j * (m.s ? m.s + 8 : 28)} s={m.s || 20} w={800} anchor={m.anchor || 'middle'} fill="var(--purple-text)">{s}</Txt> })}
            </g>
          )
        }
        const d = markPath(m, i * 1.3 + 0.7)
        const head = m.kind === 'arrow' && p > 0.85 ? (() => {
          const [ax, ay] = m.from, [bx, by] = m.to
          const ang = Math.atan2(by - ay, bx - ax), L = 16
          return `M ${bx - L * Math.cos(ang - 0.45)} ${by - L * Math.sin(ang - 0.45)} L ${bx} ${by} L ${bx - L * Math.cos(ang + 0.45)} ${by - L * Math.sin(ang + 0.45)}`
        })() : null
        return (
          <g key={i} opacity={o}>
            <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} fill="none" stroke="var(--purple-text)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
            {head && <path d={head} fill="none" stroke="var(--purple-text)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        )
      })}
    </g>
  )
}

function CamScene({ sc, A, P, ctx, W, H }) {
  const Comp = LESSON_ANIMS[sc.visual.name]
  if (!Comp) return <Txt x={W / 2} y={H / 2} s={24}>{sc.title}</Txt>
  const c = camView(sc, A, P, W, H)
  const body = <><Comp A={A} P={P} scene={sc} ctx={ctx} /><Marks sc={sc} A={A} P={P} /></>
  if (c.z <= 1.001) return body
  return <g data-zoom={c.z.toFixed(2)} transform={`translate(${W / 2} ${H / 2}) scale(${c.z}) translate(${-c.x} ${-c.y})`}>{body}</g>
}

// PARALLAX: the dot grid sits "further away" than the scene, so it follows the camera at 30% of its move and zoom.
function DotGrid({ cam, W, H }) {
  const k = 0.3
  const z = 1 + (cam.z - 1) * k, cx = W / 2 + (cam.x - W / 2) * k, cy = H / 2 + (cam.y - H / 2) * k
  return (
    <g aria-hidden="true">
      <defs><pattern id="lp-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.1" fill="var(--text-secondary)" opacity="0.5" /></pattern></defs>
      <rect x={-W} y={-H} width={W * 3} height={H * 3} fill="url(#lp-dots)" opacity="0.5" transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`} />
    </g>
  )
}

// TRANSITIONS. Unless a scene sets `visual.enter: 'cut'`, its first 0.4 s DISSOLVES: the previous scene's last frame
// (`prev` = { scene, cues, t: length of its last beat }) fades out while the new scene fades in, their opacities always
// summing to 1 so the frame never dips to black. Every scene must therefore draw its set from its first frame. Use 'cut' when the new scene
// opens on the same picture the last one ended on (seven → wrap: the same stack), so the cut is invisible.
// 'match' = a MATCH CUT: the new scene starts by drawing the previous scene's hero object exactly where it ended, at full
// strength, while the rest of the old scene fades off on top of it (MATCH_FADE). The object then moves on: wrap's finished
// frame shrinks onto the cable and becomes the frame the X-ray freezes.
const XFADE = 0.4
const MATCH_FADE = 0.45

export function AnimScreen({ scene, b, cues, clockRef, frozenT, playing, beatKey, portrait, reduced, ctx, prev }) {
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
  const W = portrait ? 540 : 960, H = portrait ? 675 : 540
  const enter = scene.visual.enter
  const mixing = prev && prev.scene?.visual?.kind === 'anim' && b === 0 && !reduced && enter !== 'cut'
  const match = mixing && enter === 'match'
  const span = match ? MATCH_FADE : XFADE
  const fadeIn = mixing ? clamp(t / span) : 1
  const prevA = fadeIn < 1 ? makeA({ cues: prev.cues, b: prev.scene.beats.length - 1, t: prev.t, reduced }) : null
  // DISSOLVE (Phase 209): the new scene fades in exactly as the old one fades out (the two always add up to 1), so the
  // frame never dips. The old fade-through (old out over 0–0.3 s, new in over 0.15–0.45 s) left both under 10% visible
  // for ~0.15 s, which read as a black flash between scenes.
  const mixA = fadeIn * fadeIn * (3 - 2 * fadeIn)
  const prevO = match ? 1 - easeInOut(fadeIn) : 1 - mixA
  const newO = match ? 1 : mixA
  const cam = reduced ? { x: W / 2, y: H / 2, z: 1 } : camView(scene, A, portrait, W, H)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Animation: ${scene.title}`} data-xfade={fadeIn < 1 ? '1' : undefined} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}>
      <DotGrid cam={cam} W={W} H={H} />
      <MinFont.Provider value={portrait ? 19 : 0}>
        {match ? (
          <>
            <CamScene sc={scene} A={A} P={portrait} ctx={ctx} W={W} H={H} />
            {LESSON_ANIMS[scene.visual.name]?.hud && LESSON_ANIMS[scene.visual.name].hud({ A, P: portrait, ctx })}
            {prevA && <g opacity={prevO}><CamScene sc={prev.scene} A={prevA} P={portrait} ctx={ctx} W={W} H={H} /></g>}
          </>
        ) : (
          <>
            {prevA && prevO > 0 && <g opacity={prevO}><CamScene sc={prev.scene} A={prevA} P={portrait} ctx={ctx} W={W} H={H} /></g>}
            <g opacity={newO}><CamScene sc={scene} A={A} P={portrait} ctx={ctx} W={W} H={H} /></g>
            {LESSON_ANIMS[scene.visual.name]?.hud && <g opacity={newO}>{LESSON_ANIMS[scene.visual.name].hud({ A, P: portrait, ctx })}</g>}
          </>
        )}
      </MinFont.Provider>
    </svg>
  )
}
