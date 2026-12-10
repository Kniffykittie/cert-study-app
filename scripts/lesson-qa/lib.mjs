// Shared helpers for the lesson checks. Run every script from the repo root with --import ./scripts/lesson-qa/register.mjs
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const lessonsMod = await import(pathToFileURL(resolve('src/data/guides/lessons.js')).href)
export const { lessonIndex, getLessonParts } = lessonsMod

export const norm = w => String(w).toLowerCase().replace(/[^a-z0-9]/g, '')
// '1-3' or '1.3' → '1.3'
export const chapterId = c => String(c).replace('-', '.')
export const slug = c => chapterId(c).replace('.', '-')
export function loadLesson(cert, chapter, part = 1) {
  const L = getLessonParts(cert, chapterId(chapter))[Number(part) - 1]
  if (!L) throw new Error(`no lesson ${cert} ${chapter} part ${part}`)
  return L
}
export const urlFor = (cert, chapter, part = 1) => `/study-hub/guide/${cert}/${slug(chapter)}/lesson${Number(part) > 1 ? `?part=${part}` : ''}`
export const tagFor = (cert, chapter, part = 1) => `${cert}-${slug(chapter)}-p${part}`

export function textHash(text) {
  let h = 0x811c9dc5
  for (const b of new TextEncoder().encode(text)) h = Math.imul(h ^ b, 0x01000193) >>> 0
  return h.toString(16).padStart(8, '0')
}

// word index of a cue spec ('word' | 'word#2') in the beat's narration, or -1
export function cueIndex(say, spec) {
  const [w, n] = String(spec).split('#'); let c = 0
  return String(say || '').split(/\s+/).findIndex(x => norm(x) === norm(w) && ++c === (Number(n) || 1))
}
// seconds into the beat a cue resolves to (number = seconds; '#k' handled by the caller), or null
export function cueTime(beat, spec, au) {
  if (typeof spec === 'number') return spec
  if (typeof spec !== 'string' || spec.startsWith('#') || !au) return null
  const i = cueIndex(beat.say, spec)
  return i >= 0 ? au.w[i] : null
}
// A beat's word times: the recording when its hash matches the narration, else the player's own estimate (2.6 words a
// second, as LessonPlayer's beatSeconds), so a lesson can be captured and checked BEFORE it is recorded (draft mode).
export function beatTiming(L, sc, bi) {
  const b = sc.beats[bi]
  if (!b.say) return null
  const a = L.audio?.beats?.heart?.[`${sc.id}-${bi}`]
  if (a && a.h === textHash(b.say)) return { w: a.w, d: a.d, recorded: true }
  const n = b.say.trim().split(/\s+/).length, d = Math.max(3, n / 2.6)
  return { w: Array.from({ length: n }, (_, i) => (i * d) / n), d, recorded: false }
}
export const pinSeconds = b => b.hold || Math.max(3.5, Math.min(4.5, String(b.pin?.text || '').split(/\s+/).length / 3.5 + 1.2))

// Capture schedule: for every beat, sample times just after each cue word and near the beat end.
export function schedule(L) {
  let t = 0; const shots = [], gaps = []
  L.scenes.forEach(sc => sc.beats.forEach((b, bi) => {
    const c = beatTiming(L, sc, bi)
    const dur = b.say ? (c ? c.d : 3) : pinSeconds(b)
    const times = new Set()
    if (!b.say || !c) times.add(Math.min(1.2, dur / 2))
    else {
      const ts = [0, dur]
      for (const spec of Object.values(b.cues || {})) {
        const x = cueTime(b, spec, c); if (x == null) continue
        times.add(Math.min(dur - 0.15, x + 0.75)); ts.push(x)
      }
      times.add(Math.max(0.3, dur - 0.25))
      if (!Object.keys(b.cues || {}).length) times.add(Math.min(1.2, dur / 2))
      ts.sort((a, z) => a - z)
      for (let k = 1; k < ts.length; k++) if (ts[k] - ts[k - 1] > 6) gaps.push(`${sc.id}-${bi}: ${ts[k - 1].toFixed(1)}→${ts[k].toFixed(1)} s with no cue`)
    }
    const sorted = [...times].sort((a, z) => a - z).filter((x, i, arr) => i === 0 || x - arr[i - 1] > 0.7)
    sorted.forEach(x => shots.push({ scene: sc.id, beat: bi, at: +x.toFixed(2), abs: +(t + x).toFixed(2), say: b.say ? (b.pin ? `[narrated ${b.pin.type} card] ${b.say}` : b.say) : `[silent pin] ${b.pin?.type}: ${b.pin?.text}`, pin: !!b.pin }))
    t += dur
  }))
  return { total: t, shots, gaps }
}

// Every merged teacher mark with the absolute video time it finishes drawing and its beat's end.
export function markList(L, sched) {
  const start = {}
  for (const s of sched.shots) start[`${s.scene}-${s.beat}`] ??= s.abs - s.at
  const keys = Object.keys(start).sort((a, b) => start[a] - start[b])
  const endOf = k => { const i = keys.indexOf(k); return i >= 0 && i + 1 < keys.length ? start[keys[i + 1]] - 0.35 : sched.total - 0.5 }
  const out = []
  for (const sc of L.scenes) sc.beats.forEach((b, bi) => {
    const key = `${sc.id}-${bi}`
    ;(b.marks || []).forEach((m, mi) => {
      const t = cueTime(b, (b.cues || {})[m.cue], beatTiming(L, sc, bi))
      if (t == null || start[key] == null) return
      const { p, ...d } = m
      out.push({ sc: sc.id, b: bi, mi, kind: m.kind, cue: m.cue, n: (b.marks || []).length, abs: start[key] + t + (m.delay || 0) + 0.75, end: endOf(key), d, p: p === null ? null : p ? { ...d, ...p } : d })
    })
  })
  return out
}
