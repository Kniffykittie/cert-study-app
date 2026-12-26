// CUT-OFF TEXT: finds labels that are still typing when their beat ends and never finish, because their cue word is too
// close to the end of the beat (reviewers found these by eye in every round of chapters 2.1 to 2.3).
//   node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/cuts.mjs <chapter> [part]
// A label counts when it is a cut-short start of the text the same beat would show 8 s later, and the next beat doesn't
// show it complete either (text that finishes in the next beat's first second is fine). Also reports any frame with a NaN
// coordinate (a shape that silently doesn't draw) and siblings that share a React key (ghost copies in the browser). Exit code 1 when anything is found.
import { getLessonParts, chapterId } from '../lesson-qa/lib.mjs'
import { dupKeys, openLesson, textsOf } from './render.mjs'
const [chapter, only] = process.argv.slice(2)
let found = 0
for (let part = 1; part <= getLessonParts('network-plus', chapterId(chapter)).length; part++) {
  if (only && Number(only) !== part) continue
  const { L, timing, cuesOf, frame } = openLesson(chapter, part)
  for (const sc of L.scenes) {
    if (sc.visual?.kind !== 'anim') continue
    const cues = cuesOf(sc)
    sc.beats.forEach((b, bi) => {
      const d = timing(sc, bi).d
      for (const P of [false, true]) {
        dupKeys()
        for (const t of [0.4, d / 2]) frame(sc, cues, bi, t, P)
        const m = frame(sc, cues, bi, d - 0.05, P)
        for (const k of dupKeys()) { found++; console.log(`DUPKEY ${chapter} p${part} ${sc.id} b${bi} ${P ? 'phone' : 'desktop'}: two siblings share the key "${k}"`) }
        if (/="[^"]*NaN/.test(m)) { found++; console.log(`NAN ${chapter} p${part} ${sc.id} b${bi} ${P ? 'phone' : 'desktop'}: a coordinate is NaN at the beat's end`) }
        const end = textsOf(m), later = textsOf(frame(sc, cues, bi, d + 8, P))
        const cut = [...new Set(end)].filter(e => !later.includes(e)).map(e => [e, later.find(l => l.length > e.length && l.startsWith(e) && !end.includes(l))]).filter(x => x[1])
        if (!cut.length) continue
        const next = bi + 1 < sc.beats.length ? textsOf(frame(sc, cues, bi + 1, 1, P)) : []
        for (const [e, full] of cut) if (!next.includes(full)) { found++; console.log(`CUT ${chapter} p${part} ${sc.id} b${bi} ${P ? 'phone' : 'desktop'}: ends on "${e}", never reaches "${full}"`) }
      }
    })
  }
}
console.log(`${found ? 'FAIL' : 'PASS'}: ${found} problem(s): text cut off at a beat's end, NaN coordinates, or duplicate keys`)
process.exit(found ? 1 : 0)
