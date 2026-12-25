// Say-diff: every lesson beat's `say` against the plan's SAY lines, read independently of gen.mjs.
// node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/plan/saydiff.mjs <plan.md> <lesson.js> [<plan.md> <lesson.js>…]
import fs from 'node:fs'
const args = process.argv.slice(2), pairs = []
for (let i = 0; i < args.length; i += 2) pairs.push([args[i], args[i + 1]])
let bad = 0, total = 0
for (const [plan, les] of pairs) {
  const txt = fs.readFileSync(plan, 'utf8')
  const sc = txt.slice(txt.indexOf('\n## Scenes'))
  const planBeats = []
  let cur = null
  for (const ln of sc.split('\n')) {
    const h = ln.match(/^### \d+ · ([\w-]+) — /); if (h) { cur = h[1]; continue }
    const m = ln.match(/^b(\d+)[^"]*SAY: "(.*)"\s*$/); if (m && cur) planBeats.push([cur, +m[1], m[2]])
  }
  const L = (await import(new URL(les, `file://${process.cwd()}/`).href)).default
  const lesBeats = L.scenes.flatMap(s => s.beats.map((b, i) => [s.id, i, b.say]))
  if (planBeats.length !== lesBeats.length) { bad++; console.log(plan, 'COUNT', planBeats.length, lesBeats.length) }
  for (let i = 0; i < Math.max(planBeats.length, lesBeats.length); i++) {
    total++
    const p = planBeats[i], l = lesBeats[i]
    if (!p || !l || p[0] !== l[0] || p[1] !== l[1] || p[2] !== l[2]) { bad++; console.log('MISMATCH', JSON.stringify(p), JSON.stringify(l)) }
  }
  console.log(plan, 'plan beats', planBeats.length, 'lesson beats', lesBeats.length)
}
console.log('compared', total, 'mismatches', bad)
process.exit(bad ? 1 : 0)
