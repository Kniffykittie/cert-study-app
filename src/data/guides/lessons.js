import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'

const LESSONS = {
  'network-plus': { '2.2': LESSON_NP_2_2 },
}

export function getLesson(cert, chapterId) {
  return LESSONS[cert]?.[chapterId] ?? null
}
