// PLAN CHECK (before review): cue words are spoken in their beat, no duplicate keys in a scene, no long run without a cue,
// subtitles wrap on a phone, no cue in a beat's last 4 words (LATE: it would never finish drawing), no beat over 65 words.
//   node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/plan/check.mjs <plan.md>
import fs from 'node:fs'
import { phraseChunks, keepNumbersTogether, normWord } from '../../../src/components/guide/LessonAnims.js'
const file = process.argv[2]
const lines = fs.readFileSync(file, 'utf8').split('\n')
const scenes = []; let sc = null, beat = null
for (const ln of lines) {
  let m = ln.match(/^### (\d+) · ([a-z0-9-]+) — /)
  if (m) { sc = { n: +m[1], id: m[2], beats: [] }; scenes.push(sc); beat = null; continue }
  if (/^## /.test(ln)) { sc = null; beat = null; continue }
  if (!sc) continue
  m = ln.match(/^b(\d+)( \(([^)]*)\))? SAY: "(.*)"\s*$/)
  if (m) { beat = { b: +m[1], kind: m[3] || '', say: m[4], cues: [] }; sc.beats.push(beat); continue }
  if (beat && /^- PIN \(/.test(ln)) { beat.kind = 'pin'; continue }
  m = ln.match(/^\| «([^»]+)»/)
  if (m && beat) beat.cues.push(m[1])
}
let problems = 0, totW = 0, totBeats = 0, pins = 0
const P = s => { problems++; console.log('PROBLEM', s) }
const rows = []
for (const s of scenes) {
  const keys = new Set(); let stream = [], events = [0], words = 0
  s.beats.forEach((bt, bi) => {
    if (bt.b !== bi) P(`${s.id}: beat numbering b${bt.b} at index ${bi}`)
    const toks = bt.say.split(/\s+/).filter(Boolean)
    words += toks.length; totBeats++
    const isPin = /pin/.test(bt.kind); if (isPin) pins++
    const norm = toks.map(normWord)
    if (!isPin && toks.length > 65) console.log(`  LONG ${s.id} b${bt.b}: ${toks.length} words (over 24 s): two ideas? split it now, it can't be split after recording`)
    let prevIdx = -1, prevC = ''
    for (const c of bt.cues) {
      let [w, key] = c.split('→'); let nth = 1
      const mm = w.match(/^(.*)#(\d+)$/); if (mm) { w = mm[1]; nth = +mm[2] }
      const nw = normWord(w)
      let idx = -1, cnt = 0
      for (let i = 0; i < norm.length; i++) if (norm[i] === nw && ++cnt === nth) { idx = i; break }
      if (idx < 0) P(`${s.id} b${bt.b}: cue «${c}» not found (${nw}#${nth})`)
      if (idx >= 0 && idx < prevIdx) console.log(`  ORDER ${s.id} b${bt.b}: «${c}» (word ${idx}) before «${prevC}» (word ${prevIdx})`)
      if (idx >= 0) { prevIdx = idx; prevC = c }
      if (!key) key = nw + bt.b + (nth > 1 ? 'k' + nth : '')
      if (keys.has(key)) P(`${s.id} b${bt.b}: duplicate key ${key}`)
      keys.add(key)
      if (!isPin && idx >= 0) events.push(stream.length + idx)
      if (!isPin && idx >= 0 && idx > norm.length - 5) console.log(`  LATE ${s.id} b${bt.b}: «${c}» is word ${idx + 1} of ${norm.length}: draw it at once, or cue an earlier word`)
    }
    if (!isPin) { if (bt.cues.length === 0 && toks.length > 12) P(`${s.id} b${bt.b}: no cues, ${toks.length} words`); stream = stream.concat(toks) }
    for (const [mx, mc] of [[8, 72], [9, 90]]) for (const ch of phraseChunks(bt.say, mx, mc, 40)) {
      const t = typeof ch === 'string' ? ch : ch.text
      if (t.length > mc) P(`${s.id} b${bt.b}: chunk over ${mc} chars (${t.length}): ${t}`)
      if (mx === 8) for (const blk of keepNumbersTogether(t).split(' ')) if (blk.length > 38) P(`${s.id} b${bt.b}: wide block ${blk}`)
    }
  })
  events.sort((a, b) => a - b); events.push(stream.length)
  let gap = 0, at = 0
  for (let i = 1; i < events.length; i++) { const g = events[i] - events[i - 1]; if (g === 12) console.log(`  EQ12 ${s.id}`); if (g > 12) console.log(`  RUN ${s.id} ${g}: ${stream.slice(events[i - 1], events[i]).join(' ')}`); if (g > gap) { gap = g; at = events[i - 1] } }
  const ctx = stream.slice(at, at + Math.min(gap, 14)).join(' ')
  rows.push([s.n, s.id, s.beats.length, words, gap, ctx]); totW += words
}
for (const r of rows) console.log(`${String(r[0]).padStart(2)} ${r[1].padEnd(13)} beats ${String(r[2]).padStart(2)} words ${String(r[3]).padStart(4)} longest ${String(r[4]).padStart(2)} | ${r[5]}`)
console.log(`TOTAL scenes ${scenes.length} beats ${totBeats} (pins ${pins}) words ${totW} ≈ ${(totW / 152).toFixed(1)} min @152, ${(totW / 160).toFixed(1)} @160; problems ${problems}`)
