// STATIC CHECKS (no browser): node --import ./scripts/lesson-qa/register.mjs scripts/lesson-qa/static.mjs [cert chapter [part]]
// With no arguments every recorded lesson is checked. Exit code 1 on any FAIL.
// FAIL: a cue word that isn't spoken in its beat; a cue key used in two beats of one scene (scene-scoped: the later beat
//       silently wins); a mark / mark `out` / sfx pointing at a missing cue; more than 3 marks on screen at once; a beat
//       whose narration changed since it was recorded (hash mismatch → re-record) or that has no recording; a phone
//       subtitle with an unbreakable block (a spoken number kept together) over 38 characters, which can't wrap on a phone.
// WARN: stretches over 6 s with no cue (stillness risk), predicts (their answer must be spoken; listed for a read).
import { lessonIndex, loadLesson, cueTime, textHash, schedule, beatTiming } from './lib.mjs'
import { phraseChunks, keepNumbersTogether } from '../../src/components/guide/LessonAnims.js'

// --draft (or QA_DRAFT=1): a lesson that isn't recorded yet; missing or out-of-date recordings are warnings, and cue
// times use the player's estimate
const DRAFT = process.argv.includes('--draft') || process.env.QA_DRAFT === '1'
const [cert, chapter, part] = process.argv.slice(2).filter(a => a !== '--draft')
const targets = cert
  ? (part ? [Number(part)] : Array.from({ length: lessonIndex().find(x => x.cert === cert && x.chapter === chapter.replace('-', '.'))?.parts || 1 }, (_, i) => i + 1)).map(p => ({ cert, chapter, part: p }))
  : lessonIndex().flatMap(x => Array.from({ length: x.parts }, (_, i) => ({ cert: x.cert, chapter: x.chapter, part: i + 1 })))

let fails = 0, warns = 0
const FAIL = (...a) => { fails++; console.log('FAIL', ...a) }
const WARN = (...a) => { warns++; console.log('warn', ...a) }
for (const t of targets) {
  const L = loadLesson(t.cert, t.chapter, t.part)
  if (L.version !== 2) { console.log(`skip ${t.cert} ${t.chapter} p${t.part} (legacy lesson)`); continue }
  const id = `${t.chapter} p${t.part}`
  const au = L.audio?.beats?.heart || {}
  for (const sc of L.scenes) {
    const seen = {}
    sc.beats.forEach((b, i) => {
      const key = `${sc.id}-${i}`, cues = b.cues || {}
      for (const k of Object.keys(cues)) { if (k in seen) FAIL(id, key, `cue key "${k}" also in beat ${seen[k]} (scene-scoped: rename one)`); seen[k] = i }
      if (b.say) {
        const a = au[key]
        const miss = !a ? 'no recording' : a.h !== textHash(b.say) ? 'narration changed since recording (re-record)' : null
        if (miss) (DRAFT ? WARN : FAIL)(id, key, miss)
        const tm = beatTiming(L, sc, i)
        for (const ch of phraseChunks(b.say, 8, 72, 40)) for (const blk of keepNumbersTogether(typeof ch === 'string' ? ch : ch.text).split(' ')) if (blk.length > 38) FAIL(id, key, `phone subtitle block too wide to wrap (${blk.length} chars): "${blk.replace(/\u00a0/g, ' ')}"`)
        for (const [k, spec] of Object.entries(cues)) if (typeof spec === 'string' && !spec.startsWith('#') && cueTime(b, spec, tm) == null) FAIL(id, key, `cue ${k}: "${spec}" isn't spoken in this beat`)
      }
      for (const m of b.marks || []) {
        if (!(m.cue in cues)) FAIL(id, key, `mark cue ${m.cue} missing`)
        if (m.out && !(m.out in cues)) FAIL(id, key, `mark out cue ${m.out} missing`)
      }
      for (const s of Array.isArray(b.sfx) ? b.sfx : []) if (s[1] && !String(s[1]).startsWith('#') && !(s[1] in cues)) FAIL(id, key, `sfx cue ${s[1]} missing`)
      // at most 3 marks visible at once (desktop and phone): a mark is live from its cue until its `out` cue or the beat end
      const a = beatTiming(L, sc, i)
      if ((b.marks || []).length > 3 && a) for (const view of ['d', 'p']) {
        const live = (b.marks || []).filter(m => !(view === 'p' && m.p === null)).map(m => ({ s: (cueTime(b, cues[m.cue], a) ?? 0) + (m.delay || 0), e: m.out ? cueTime(b, cues[m.out], a) ?? 1e9 : 1e9 }))
        const most = Math.max(0, ...live.map(x => live.filter(y => y.s <= x.s + 0.01 && y.e > x.s + 0.01).length))
        if (most > 3) FAIL(id, key, `${most} marks on screen at once (${view === 'd' ? 'desktop' : 'phone'}); give older ones an \`out\``)
      }
      if (b.predict) WARN(id, key, `predict "${b.predict.q}" — answer must be spoken here or next: "${(sc.beats[i + 1]?.say || '').slice(0, 90)}…"`)
    })
  }
  for (const g of schedule(L).gaps) WARN(id, 'cue gap', g)
}
console.log(`${fails ? 'FAIL' : 'PASS'}: ${fails} fail, ${warns} warn`)
process.exit(fails ? 1 : 0)
