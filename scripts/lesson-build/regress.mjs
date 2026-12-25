// REGRESSION over shipped lessons: after changing a shared drawing (LessonAnims.js, teach.js, an earlier chapter's file),
// prove that no shipped frame changed. Renders every beat at 0.3 s, after each cue and near its end, desktop and phone, and
// hashes the markup.
//   node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/regress.mjs snapshot before.json [skipChapter,…]
//   … make the change … then snapshot after.json, and: regress.mjs compare before.json after.json
import fs from 'node:fs'
import crypto from 'node:crypto'
const [mode, a, b] = process.argv.slice(2)
if (mode === 'compare') {
  const [x, y] = [a, b].map(f => JSON.parse(fs.readFileSync(f, 'utf8')))
  const diff = Object.keys(x).filter(k => k in y && x[k] !== y[k]), missing = Object.keys(x).filter(k => !(k in y)), by = {}
  for (const k of diff) { const s = k.replace(/-\d+@.*/, ''); by[s] = (by[s] || 0) + 1 }
  console.log(`${Object.keys(x).length} frames compared; ${diff.length} differ; ${missing.length} missing`)
  for (const [s, c] of Object.entries(by)) console.log('  ', s, c)
  process.exit(diff.length || missing.length ? 1 : 0)
}
const { lessonIndex } = await import('../lesson-qa/lib.mjs')
const { openLesson } = await import('./render.mjs')
const skip = (b || '').split(',').filter(Boolean), out = {}
for (const { cert, chapter, parts } of lessonIndex()) {
  if (skip.includes(chapter)) continue
  for (let p = 1; p <= parts; p++) {
    const { L, cuesOf, frame, times } = openLesson(chapter, p, cert)
    for (const sc of L.scenes) {
      if (sc.visual?.kind !== 'anim') continue
      const cues = cuesOf(sc)
      sc.beats.forEach((_, bi) => { for (const t of [0.3, ...times(sc, bi)]) for (const P of [false, true]) {
        let m; try { m = frame(sc, cues, bi, t, P) } catch (e) { m = 'ERR ' + e.message }
        out[`${chapter}/${p}/${sc.id}-${bi}@${t.toFixed(2)}${P ? 'p' : 'd'}`] = crypto.createHash('sha1').update(m).digest('hex').slice(0, 16)
      } })
    }
  }
}
fs.writeFileSync(a, JSON.stringify(out))
console.log(Object.keys(out).length, 'frames')
