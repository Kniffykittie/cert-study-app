// node --import ./scripts/lesson-qa/register.mjs scripts/lesson-qa/prep.mjs <cert> <chapter> <part> <outDir>
// Writes <outDir>/sched.json (capture times), <outDir>/marks.json (every teacher mark with its draw time) and
// <outDir>/meta.json (url, tag) for the browser checks.
import fs from 'node:fs'
import { loadLesson, schedule, markList, urlFor, tagFor } from './lib.mjs'
const [cert, chapter, part = '1', out] = process.argv.slice(2)
const L = loadLesson(cert, chapter, part)
const sched = schedule(L)
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(`${out}/sched.json`, JSON.stringify(sched))
fs.writeFileSync(`${out}/marks.json`, JSON.stringify(markList(L, sched)))
fs.writeFileSync(`${out}/meta.json`, JSON.stringify({ url: urlFor(cert, chapter, part), tag: tagFor(cert, chapter, part), total: sched.total }))
console.log(`${tagFor(cert, chapter, part)}: ${(sched.total / 60).toFixed(1)} min, ${sched.shots.length} capture points, ${markList(L, sched).length} marks`)
