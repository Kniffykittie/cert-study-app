// The listening script of a plan: scene titles, every SAY line, and what appears on which word; no goals, quiz map or
// answers, so the blind beginner reviewer never sees what pairs with the quiz. Usage: script.mjs <plan.md> <out.txt>
import fs from 'node:fs'
const [plan, out] = process.argv.slice(2)
const lines = fs.readFileSync(plan, 'utf8').split('\n'), res = []
let on = false, table = 0
for (const ln of lines.slice(lines.findIndex(l => /^## Scenes/.test(l)))) {
  const h = ln.match(/^### (\d+ · [\w-]+ — .+?) \(`/)
  if (h) { on = true; res.push('', '', `SCENE ${h[1]}`); continue }
  if (/^## /.test(ln)) on = false
  if (!on) continue
  const b = ln.match(/^b(\d+)(?: \(([^)]*)\))? SAY: "(.*)"\s*$/)
  if (b) { res.push('', `b${b[1]}${b[2] ? ` (${b[2]})` : ''}  ${b[3]}`); table = 0; continue }
  if (/^\| «/.test(ln)) { const c = ln.split('|').map(x => x.trim()); res.push(`      [${c[1].replace(/→[^»]*/g, '')} shows: ${c[3]}]`) }
}
fs.writeFileSync(out, res.join('\n').trim() + '\n')
console.log(out, res.filter(l => /^b\d/.test(l)).length, 'beats')
