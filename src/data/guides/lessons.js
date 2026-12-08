import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'
import AUDIO_NP_2_2 from './network-plus/lessons/ch-2-2-audio'
import LESSON_NP_1_1 from './network-plus/lessons/ch-1-1-lesson'
import AUDIO_NP_1_1 from './network-plus/lessons/ch-1-1-audio'
import LESSON_NP_1_1B from './network-plus/lessons/ch-1-1b-lesson'
import AUDIO_NP_1_1B from './network-plus/lessons/ch-1-1b-audio'
import LESSON_NP_1_2 from './network-plus/lessons/ch-1-2-lesson'
import AUDIO_NP_1_2 from './network-plus/lessons/ch-1-2-audio'

// A chapter's entry is one lesson, or an array of lessons when the chapter is split into parts (Part 1, Part 2…).
const LESSONS = {
  'network-plus': {
    '1.1': [{ ...LESSON_NP_1_1, audio: AUDIO_NP_1_1 }, { ...LESSON_NP_1_1B, audio: AUDIO_NP_1_1B }],
    '1.2': { ...LESSON_NP_1_2, audio: AUDIO_NP_1_2 },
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
