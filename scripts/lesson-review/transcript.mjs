// node --import ./scripts/lesson-qa/register.mjs scripts/lesson-review/transcript.mjs <chapter> <part> <transcript out> <stats out> <stillscan.log>
// The reviewer pack's transcript (every beat: narration, length, cue words, marks, predicts, pins, class-plan rows) and stats.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path'
const [ch, part, outT, outS, still] = process.argv.slice(2)
const { getLessonParts, classPlan } = await import(pathToFileURL(resolve('src/data/guides/lessons.js')).href)
const { getChapter } = await import(pathToFileURL(resolve('src/data/guides/index.js')).href)
const { labsForChapter } = await import(pathToFileURL(resolve('src/data/labs/index.js')).href)
const L = getLessonParts('network-plus', ch)[Number(part) - 1]
const chapter = getChapter('network-plus', ch)
const labs = labsForChapter('network-plus', ch).map(l => ({ id: l.id, number: l.number, title: l.title, href: '#' }))
const plan = classPlan('network-plus', chapter, labs, Number(part))
const A = L.audio.beats.heart
const pageOf = id => chapter.sections.findIndex(s => s.id === id) + 1
const out = []
const w = s => out.push(s)
let total = 0, nCues = 0, nMarks = 0, nPred = 0, longest = []
w(`VIDEO: Network+ chapter ${ch} — ${L.title}${L.partTitle ? ` (part ${part}: ${L.partTitle})` : ''}`)
w(`Blurb: ${L.blurb}`)
w(`Question pauses are OFF by default (a setting turns them on); with them off, the video plays straight through and every predict's answer is spoken.`)
w(`Chapter pages: ${chapter.sections.length}. Labs: ${labs.map(l => `Lab ${l.number} ${l.title}`).join('; ')}.`)
w(`What the plan/homework scenes draw (class-plan rows, in order): ${plan.rows.map(r => r.label + (r.sub ? ` (${r.sub})` : '')).join(' | ')}. Homework rows for this part: ${plan.homework.map(r => r.label).join(' | ')}. Next: ${plan.next ? plan.next.label + ' ' + plan.next.sub : 'none'}.`)
w('')
L.scenes.forEach((sc, si) => {
  const v = sc.visual || {}
  w(`=== SCENE ${si + 1}: ${sc.id} — "${sc.title}"${sc.page ? ` (chapter page ${pageOf(sc.page)})` : ''} · animation: ${v.name || v.kind}${v.mode ? ` (${v.mode})` : ''}`)
  sc.beats.forEach((b, bi) => {
    const a = A[`${sc.id}-${bi}`]
    const d = a ? a.d : 4
    total += d
    const cues = Object.entries(b.cues || {}).filter(([k]) => !k.includes(':'))
    nCues += cues.length
    nMarks += (b.marks || []).length
    longest.push([d, `${sc.id} b${bi}`])
    w(`  b${bi} [${d.toFixed(1)} s]${b.pin ? ` PIN(${b.pin.type}${b.pin.lab ? ' ' + b.pin.lab : ''})` : ''} SAY: ${b.say || '(silent card) ' + (b.pin?.text || '')}`)
    if (cues.length) w(`      animation events on the words: ${cues.map(([k, s]) => `${k}←"${s}"`).join(', ')}`)
    if ((b.marks || []).length) w(`      teacher marks (hand-drawn ${[...new Set(b.marks.map(m => m.kind))].join('/')}): on the words ${b.marks.map(m => `"${(b.cues || {})[m.cue]}"`).join(', ')}${b.marks.some(m => m.p === null) ? ' (some desktop only)' : ''}`)
    if (b.predict) { nPred++; const p = b.predict; w(`      PREDICT (only when pauses are on; kind ${p.kind || 'choice'}): Q: ${p.q} | options: ${JSON.stringify(p.options || p.items)} | answer: ${JSON.stringify(p.answer)} | reveal: ${p.reveal}`) }
  })
  if (sc.question) w(`  END-OF-SCENE QUESTION: ${JSON.stringify(sc.question).slice(0, 400)}`)
})
// the answers go to a separate file so the blind beginner, who reads transcript.txt before the quiz, never sees them
if (L.readyCheck?.length) {
  // the questions stay out of the transcript: the blind beginner reads it before taking the quiz
  w(''); w('READY CHECK: an optional 5-question card under the player after the video ends. Questions and answers are in readycheck-answers.txt (the beginner reviewer must not open it).')
  fs.writeFileSync(outT.replace(/[^/]*$/, 'readycheck-answers.txt'), L.readyCheck.map((q, i) => `${i + 1}. ${q.q} | options ${JSON.stringify(q.options)} | rewatch: ${q.rewatch} → ${JSON.stringify(q.answer)}`).join('\n') + '\n')
}
fs.writeFileSync(outT, out.join('\n') + '\n')
longest.sort((x, y) => y[0] - x[0])
const words = L.scenes.flatMap(s => s.beats.map(b => b.say || '')).join(' ').split(/\s+/).length
const st = []
st.push(`Narration: ${(total / 60).toFixed(1)} min, ${words} words (${Math.round(words / (total / 60))} words/min), ${L.scenes.length} scenes, ${L.scenes.reduce((n, s) => n + s.beats.length, 0)} beats.`)
st.push(`Animation events (cue words): ${nCues} (${(nCues / (total / 60)).toFixed(1)} per minute). Teacher marks: ${nMarks}. Predicts: ${nPred} (off by default).`)
st.push(`Longest beats: ${longest.slice(0, 8).map(([d, k]) => `${k} ${d.toFixed(1)} s`).join(', ')}.`)
st.push('')
st.push('Stillness scan (plays the video at 1.75x and reports every stretch of 6 s or more of video time where nothing on the frame changes; pin cards excluded):')
st.push(fs.existsSync(still) ? fs.readFileSync(still, 'utf8').trim() : '(not run)')
fs.writeFileSync(outS, st.join('\n') + '\n')
console.log('wrote', outT, outS)
