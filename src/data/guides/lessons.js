import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'
import AUDIO_NP_2_2 from './network-plus/lessons/ch-2-2-audio'
import LESSON_NP_1_1 from './network-plus/lessons/ch-1-1-lesson'
import AUDIO_NP_1_1 from './network-plus/lessons/ch-1-1-audio'
import LESSON_NP_1_1B from './network-plus/lessons/ch-1-1b-lesson'
import AUDIO_NP_1_1B from './network-plus/lessons/ch-1-1b-audio'
import LESSON_NP_1_2 from './network-plus/lessons/ch-1-2-lesson'
import AUDIO_NP_1_2 from './network-plus/lessons/ch-1-2-audio'
import MARKS_NP_1_1 from './network-plus/lessons/ch-1-1-marks'
import MARKS_NP_1_1B from './network-plus/lessons/ch-1-1b-marks'
import MARKS_NP_1_2 from './network-plus/lessons/ch-1-2-marks'

// Teacher marks found by the stillness check (Phase 215) live in a generated <lesson>-marks.js next to each lesson:
// { 'sceneId-beatIdx': { cues, marks } }, merged into the beats here so the lesson scripts stay readable.
function withMarks(lesson, marks) {
  return {
    ...lesson,
    scenes: lesson.scenes.map(sc => ({
      ...sc,
      beats: sc.beats.map((b, i) => {
        const m = marks[`${sc.id}-${i}`]
        if (!m) return b
        // cue names are shared by the whole scene, so prefix them with the beat or a later beat's marks would steal the timing
        const key = k => `b${i}:${k}`
        const cues = Object.fromEntries(Object.entries(m.cues).map(([k, v]) => [key(k), v]))
        return { ...b, cues: { ...(b.cues || {}), ...cues }, marks: [...(b.marks || []), ...m.marks.map(mk => ({ ...mk, cue: key(mk.cue), ...(mk.out ? { out: key(mk.out) } : {}) }))] }
      }),
    })),
  }
}

// A chapter's entry is one lesson, or an array of lessons when the chapter is split into parts (Part 1, Part 2…).
const LESSONS = {
  'network-plus': {
    '1.1': [{ ...withMarks(LESSON_NP_1_1, MARKS_NP_1_1), audio: AUDIO_NP_1_1 }, { ...withMarks(LESSON_NP_1_1B, MARKS_NP_1_1B), audio: AUDIO_NP_1_1B }],
    '1.2': { ...withMarks(LESSON_NP_1_2, MARKS_NP_1_2), audio: AUDIO_NP_1_2 },
    '2.2': { ...LESSON_NP_2_2, audio: AUDIO_NP_2_2 },
  },
}

export function getLessonParts(cert, chapterId) {
  const entry = LESSONS[cert]?.[chapterId]
  if (!entry) return []
  return Array.isArray(entry) ? entry : [entry]
}

// part is 1-based. Returns the lesson plus { part, parts } so the player can link to the next part.
export function getLesson(cert, chapterId, part = 1) {
  const all = getLessonParts(cert, chapterId)
  const n = Math.min(Math.max(1, Number(part) || 1), all.length)
  return all.length ? { ...all[n - 1], part: n, parts: all.length } : null
}

// LEARNING PATHS (Phase 213): the order a chapter's pieces are best done in, shown on the chapter's first page. Steps:
// { kind: 'video', part } · { kind: 'pages', from, to } · { kind: 'labs', ids: [labId…] } · { kind: 'quiz' }.
// Split each multi-part chapter so every video part is followed by the pages and labs it prepares you for. A chapter
// with no entry here gets the default: every video part, then all pages, then all labs, then the quiz.
const PATHS = {
  'network-plus': {
    '1.1': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 8 },
      { kind: 'labs', ids: ['ch1-1-day-one', 'ch1-1-watch-the-conversation'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 9, to: 16 },
      { kind: 'labs', ids: ['ch1-1-ticket-1042', 'ch1-1-under-the-hood'] },
      { kind: 'quiz' },
    ],
  },
}

export function getLearningPath(cert, chapterId, { parts = 0, pages = 0, labs = [] } = {}) {
  const custom = PATHS[cert]?.[chapterId]
  if (custom) return custom
  const steps = []
  for (let p = 1; p <= parts; p++) steps.push({ kind: 'video', part: p })
  if (pages) steps.push({ kind: 'pages', from: 1, to: pages })
  if (labs.length) steps.push({ kind: 'labs', ids: labs })
  steps.push({ kind: 'quiz' })
  return steps
}
