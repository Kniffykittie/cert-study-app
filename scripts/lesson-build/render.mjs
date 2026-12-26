// Offline rendering of lesson scenes (no server, no browser): shared by preview.mjs, cuts.mjs and regress.mjs.
// Imports every animation file, so a new chapter needs no change here.
import { readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { beatTiming, chapterId, getLessonParts, loadLesson, cueTime } from '../lesson-qa/lib.mjs'

// DUPLICATE KEYS: two siblings with the same React key render fine here but pile up as ghost copies in the browser
// (chapters 2.3 and 3.1), so every element's children are checked while a frame renders. dupKeys() returns and clears them.
const dups = new Set()
const checkKeys = kids => {
  if (!Array.isArray(kids)) return
  const seen = new Set()
  for (const k of kids) {
    if (Array.isArray(k)) checkKeys(k)
    else if (k && typeof k === 'object' && k.key != null) { if (seen.has(k.key)) dups.add(k.key); seen.add(k.key) }
  }
}
export const dupKeys = () => { const d = [...dups]; dups.clear(); return d }
const jsxRuntime = createRequire(import.meta.url)('react/jsx-runtime')
for (const fn of ['jsx', 'jsxs']) { const real = jsxRuntime[fn]; jsxRuntime[fn] = (type, props, key) => { checkKeys(props?.children); return real(type, props, key) } }

const { AnimScreen, resolveCues } = await import('@/components/guide/LessonAnims')
await import('@/components/guide/lessonAnims/teach')
for (const f of readdirSync('src/components/guide/lessonAnims').filter(f => f.endsWith('.js') && f !== 'teach.js').sort()) await import(`@/components/guide/lessonAnims/${f.slice(0, -3)}`)
const { getChapter } = await import('@/data/guides')
const { labsForChapter } = await import('@/data/labs')
const { classPlan } = await import('@/data/guides/lessons')

export function openLesson(chapter, part = 1, cert = 'network-plus') {
  const ch = chapterId(chapter), L = loadLesson(cert, ch, part)
  const labs = labsForChapter(cert, ch).map(l => ({ id: l.id, number: l.number, title: l.title, file: l.startFrom?.file || null, duration: l.duration || null }))
  const g = getChapter(cert, ch)
  const plan = g ? classPlan(cert, g, labs, getLessonParts(cert, ch).length > 1 ? Number(part) : 1) : null
  const timing = (sc, bi) => beatTiming(L, sc, bi) || { w: [0], d: 3 }
  const cuesOf = sc => resolveCues(sc, bi => { const t = timing(sc, bi); return { words: t.w, d: t.d } })
  // one frame's markup: scene, beat, seconds into the beat, portrait?
  const frame = (sc, cues, bi, t, P, prefix) => renderToStaticMarkup(React.createElement(AnimScreen, { scene: sc, b: bi, cues, clockRef: { current: null }, frozenT: t, playing: false, beatKey: `${sc.id}-${bi}`, portrait: P, reduced: false, ctx: { plan, answers: {} }, prev: null }), prefix ? { identifierPrefix: prefix } : undefined)
  // the capture times of a beat: just after each cue word, and near the end
  const times = (sc, bi) => {
    const b = sc.beats[bi], tm = timing(sc, bi), s = new Set([Math.max(0.3, tm.d - 0.25)])
    for (const spec of Object.values(b.cues || {})) { const x = cueTime(b, spec, tm); if (x != null) s.add(Math.min(tm.d - 0.15, x + 0.75)) }
    return [...s].sort((x, y) => x - y).filter((x, i, a) => i === 0 || x - a[i - 1] > 0.7)
  }
  return { L, plan, timing, cuesOf, frame, times }
}
const unesc = s => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
// every text on a frame, in order
export const textsOf = markup => [...markup.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => unesc(m[1].replace(/<[^>]+>/g, '')).trim()).filter(Boolean)
