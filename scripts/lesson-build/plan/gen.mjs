// Generate a lesson file from an APPROVED plan: every `say`, cue and sound comes from the plan word for word.
//   node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/plan/gen.mjs <chapter> <plan.md> <cfg.mjs> <out.js>
// cfg.mjs exports `cfg = { pageCol, predictSection, head({ scenes, beats, words }) → string, scenes: { id: { title?, short?, noIntro?,
// page?, comment?, visual? } }, tail }`: the scene-level data a plan gives as prose (map / class-plan options, ready check,
// exports). pageCol = the "## Scenes" table column that holds the page id; predictSection = true when the predict objects are
// in "## Predicts". Model for the head/scene/tail content: src/data/guides/network-plus/lessons/ch-2-3-lesson.js.
import fs from 'node:fs'
import { parsePlan, predictsFromSection, COLLISIONS } from './parse.mjs'
import { pathToFileURL } from 'node:url'
import { getChapter } from '../../../src/data/guides/index.js'

const [CHAPTER, PLAN, CFG, OUT] = process.argv.slice(2)
const SECTIONS = getChapter('network-plus', CHAPTER.replace('-', '.')).sections.map(s => s.id)
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"
const key = k => (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : q(k))

function pagesFromTable(text, col) {
  const out = {}
  const sec = text.split('\n## Scenes')[1].split('\n### ')[0]
  for (const ln of sec.split('\n')) {
    if (!/^\| \d+ \|/.test(ln)) continue
    const cells = ln.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())
    const m = cells[col].match(/^[a-z0-9-]+/)
    out[cells[1]] = m && SECTIONS.includes(m[0]) ? m[0] : null
  }
  return out
}

function beatJs(sc, b) {
  const I = ' '.repeat(8)
  const note = b.predict ? ` (spoken guess G${b.g}, answered in b${b.n + 1})` : b.pin ? ` (${b.pin.type} pin)` : ''
  const out = [`${I}// b${b.n}${note}`]
  if (b.pin) {
    if (b.pin.type === 'exam' && !b.say.startsWith('On the exam')) throw new Error(`${sc.id} b${b.n}: exam pin without "On the exam"`)
    // a pin may have its own said → shown table (chapter 3.1): the picture in the free band answers the card's words
    if (b.sfx.length) throw new Error(`${sc.id} b${b.n}: pin with sfx`)
    const cues = b.cues.length ? `, cues: { ${b.cues.map(([k, s]) => `${key(k)}: ${q(s)}`).join(', ')} }` : ''
    const pin = Object.entries(b.pin).map(([k, v]) => `${k}: ${q(v)}`).join(', ')
    out.push(`${I}{ pin: { ${pin} }, say: ${q(b.say)}${cues} },`)
    return out.join('\n')
  }
  if (b.say.startsWith('On the exam')) throw new Error(`${sc.id} b${b.n}: "On the exam" without a pin`)
  if (b.kind === 'predict' && !b.predict) throw new Error(`${sc.id} b${b.n}: predict beat without an object`)
  out.push(`${I}{`, `${I}  say: ${q(b.say)},`)
  if (b.cues.length) out.push(`${I}  cues: { ${b.cues.map(([k, s]) => `${key(k)}: ${q(s)}`).join(', ')} },`)
  for (const [, c] of b.sfx) if (!b.cues.some(x => x[0] === c)) throw new Error(`${sc.id} b${b.n}: sfx on missing cue ${c}`)
  if (b.sfx.length) out.push(`${I}  sfx: [${b.sfx.map(([k, c]) => `[${q(k)}, ${q(c)}]`).join(', ')}],`)
  if (b.predict) out.push(`${I}  predict: ${b.predict},`)
  out.push(`${I}},`)
  return out.join('\n')
}

function sceneJs(sc, cfg, page) {
  const I = '    '
  const out = [`${I}{`]
  if (cfg.comment) for (const ln of cfg.comment.trim().split('\n')) out.push(`${I}  // ${ln}`.trimEnd())
  out.push(`${I}  id: ${q(sc.id)},`, `${I}  title: ${q(cfg.title || sc.title)},`)
  if (cfg.short) out.push(`${I}  short: ${q(cfg.short)},`)
  if (cfg.noIntro) out.push(`${I}  noIntro: true,`)
  if (page) out.push(`${I}  page: ${q(page)},`)
  const vis = cfg.visual || `{ kind: 'anim', name: ${q(sc.anim)} }`
  if (!vis.includes(`name: '${sc.anim}'`)) throw new Error(`${sc.id}: visual name ≠ ${sc.anim}`)
  out.push(`${I}  visual: ${vis.trim()},`, `${I}  beats: [`)
  for (const b of sc.beats) out.push(beatJs(sc, b))
  out.push(`${I}  ],`, `${I}},`)
  return out.join('\n')
}

export function build(planFile, P, pageCol, predictSection) {
  const { scenes, text } = parsePlan(planFile)
  if (predictSection) for (const p of predictsFromSection(text)) {
    const b = scenes.find(s => s.id === p.scene).beats[p.beat]
    if (b.predict) throw new Error('predict twice ' + p.scene)
    b.predict = p.obj; b.g = p.g
  } else {
    // Part 1: G numbers in beat order
    let g = 0
    for (const s of scenes) for (const b of s.beats) if (b.predict) b.g = ++g
  }
  const pages = pagesFromTable(text, pageCol)
  const missing = scenes.filter(s => !(s.id in P.scenes)).map(s => s.id)
  if (missing.length) throw new Error('no cfg for ' + missing)
  const extra = Object.keys(P.scenes).filter(id => !scenes.some(s => s.id === id))
  if (extra.length) throw new Error('cfg for unknown scenes ' + extra)
  const body = scenes.map(sc => sceneJs(sc, P.scenes[sc.id], P.scenes[sc.id].page === undefined ? pages[sc.id] : P.scenes[sc.id].page)).join('\n')
  const nb = scenes.reduce((a, s) => a + s.beats.length, 0)
  const words = scenes.reduce((a, s) => a + s.beats.reduce((x, b) => x + b.say.split(/\s+/).filter(Boolean).length, 0), 0)
  return { js: P.head({ scenes: scenes.length, beats: nb, words }) + body + '\n' + P.tail, scenes, nb, words }
}

const { cfg } = await import(pathToFileURL(CFG).href)
const r = build(PLAN, cfg, cfg.pageCol, cfg.predictSection)
fs.writeFileSync(OUT, r.js)
console.log(`${OUT}: ${r.scenes.length} scenes, ${r.nb} beats, ${r.words} words; key collisions resolved: ${COLLISIONS.length}`, COLLISIONS)
