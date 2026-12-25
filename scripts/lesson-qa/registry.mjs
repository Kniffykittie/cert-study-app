// REGISTRY CHECK (~1 s): node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-qa/registry.mjs
// Every lesson file on disk must be registered in src/data/guides/lessons.js, and every recorded one (it has an -audio.js
// beside it) must be registered WITH its audio (a draft may still wait for it).
// Why: the other checks list lessons from that same registry, so a deleted entry is invisible to them (Phase 231: shipping
// 2.3 silently removed 2.1 and 2.2 from the site). Run by .githooks/pre-push. Exit 1 on a problem.
import { readdirSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { getLesson } from '../../src/data/guides/lessons.js'

const root = path.resolve('src/data/guides')
const sig = l => l.scenes.map(s => `${s.id}:${s.beats.length}`).join()
let bad = 0, n = 0
for (const cert of readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)) {
  const dir = path.join(root, cert, 'lessons')
  if (!existsSync(dir)) continue
  for (const f of readdirSync(dir).filter(f => /^ch-\d+-\d+[a-z]?-lesson\.js$/.test(f))) {
    n++
    const [, a, b, letter] = f.match(/^ch-(\d+)-(\d+)([a-z]?)-/)
    const chapter = `${a}.${b}`, part = letter ? letter.charCodeAt(0) - 96 : 1
    const file = (await import(pathToFileURL(path.join(dir, f)).href)).default
    const reg = getLesson(cert, chapter, part)
    const recorded = existsSync(path.join(dir, f.replace('-lesson.js', '-audio.js')))
    if (!reg || sig(reg) !== sig(file)) { bad++; console.log(`FAIL ${cert} ${f}: not registered as ${chapter} part ${part} in lessons.js, so the site has no such video`) }
    else if (recorded && !reg.audio && !reg.draft) { bad++; console.log(`FAIL ${cert} ${f}: has a recording but is registered without \`audio\``) }
  }
}
console.log(`registry: ${n} lesson files, ${bad} problem(s)`)
process.exit(bad ? 1 : 0)
