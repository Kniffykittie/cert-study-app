// node --import ./scripts/lesson-qa/register.mjs scripts/lesson-review/quizpack.mjs <chapter e.g. 1.3> <fromPage> <toPage> <out dir>
// Writes quiz.txt (the chapter quiz + page-check items for those pages, NO answers), key.json, and chapter.txt (the
// chapter's reading pages in that range as plain text, for the SME to check the video against the book).
import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path'
const [ch, from, to, out] = process.argv.slice(2)
const slug = ch.replace('.', '-')
const C = (await import(pathToFileURL(resolve(`src/data/guides/network-plus/ch-${slug}.js`)).href)).default
const P = await import(pathToFileURL(resolve(`src/data/guides/network-plus/ch-${slug}-practice.js`)).href)
fs.mkdirSync(out, { recursive: true })
const idx = id => C.sections.findIndex(s => s.id === id) + 1
// <fromPage> may also be a page list such as "1-3,5-8" (then <toPage> is ignored), for a part whose pages aren't one range
const pageSet = /[,-]/.test(from) ? new Set(from.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) })) : null
const inRange = id => { const n = idx(id); return pageSet ? pageSet.has(n) : n >= Number(from) && n <= Number(to) }
const items = [...P.QUIZ.filter(q => inRange(q.page)), ...C.sections.filter(s => inRange(s.id)).flatMap(s => (P.CHECKS[s.id] || []).map(c => ({ ...c, page: c.page || s.id })))]
const strip = s => String(s).replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\*\*/g, '').replace(/`/g, '')
const q = [], key = []
items.forEach((it, i) => {
  const n = i + 1
  q.push(`Q${n}. ${strip(it.q)}`)
  if (it.options) for (const [k, v] of Object.entries(it.options)) q.push(`   ${k}. ${strip(v)}`)
  if (it.items) q.push(`   Put these in order: ${it.items.map(strip).join(' | ')}`)
  if (it.terms) { q.push(`   Match each term: ${it.terms.map(strip).join(' | ')}`); q.push(`   to one of: ${it.defs.map(strip).join(' | ')}`) }
  if (it.answers) q.push('   (choose ALL that apply)')
  q.push('')
  key.push({ n, answer: it.answer ?? it.answers ?? null, page: idx(it.page), type: it.answers ? 'multi' : it.items ? 'ordering' : it.terms ? 'matching' : 'mc' })
})
fs.writeFileSync(`${out}/quiz.txt`, q.join('\n'))
fs.writeFileSync(`${out}/key.json`, JSON.stringify(key, null, 1))
const flat = b => {
  if (!b) return []
  if (typeof b === 'string') return [strip(b)]
  const o = []
  if (b.title) o.push(`[${b.title}]`)
  if (b.text) o.push(strip(b.text))
  if (b.items) b.items.forEach(x => o.push('- ' + (typeof x === 'string' ? strip(x) : flat(x).join(' '))))
  if (b.head) o.push(b.head.map(strip).join(' | '))
  if (b.rows) b.rows.forEach(r => o.push(r.map(strip).join(' | ')))
  if (b.blocks) b.blocks.forEach(x => o.push(...flat(x)))
  if (b.question) o.push('(drill question)')
  if (b.name) o.push(`(interactive diagram: ${b.name})`)
  return o
}
const txt = []
C.sections.forEach((s, i) => { if (i + 1 < Number(from) || i + 1 > Number(to)) return; txt.push(`\n##### Page ${i + 1}: ${s.heading || s.title} (${s.id})`); (s.blocks || []).forEach(b => txt.push(...flat(b))) })
fs.writeFileSync(`${out}/chapter.txt`, `Chapter ${ch}: ${C.title}\nObjective: ${C.objective}\n` + txt.join('\n'))
console.log(out, items.length, 'quiz items, pages', from, '-', to)
