import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'
import AUDIO_NP_2_2 from './network-plus/lessons/ch-2-2-audio'
import LESSON_NP_1_1 from './network-plus/lessons/ch-1-1-lesson'
import AUDIO_NP_1_1 from './network-plus/lessons/ch-1-1-audio'
import LESSON_NP_1_2 from './network-plus/lessons/ch-1-2-lesson'
import AUDIO_NP_1_2 from './network-plus/lessons/ch-1-2-audio'

const LESSONS = {
  'network-plus': {
    '1.1': { ...LESSON_NP_1_1, audio: AUDIO_NP_1_1 },
    '1.2': { ...LESSON_NP_1_2, audio: AUDIO_NP_1_2 },
    '2.2': { ...LESSON_NP_2_2, audio: AUDIO_NP_2_2 },
  },
}

export function getLesson(cert, chapterId) {
  return LESSONS[cert]?.[chapterId] ?? null
}
