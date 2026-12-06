import GLOSSARY from './glossary'
import ch_1_1 from './ch-1-1'
import * as practice_1_1 from './ch-1-1-practice'
import ch_1_2 from './ch-1-2'
import * as practice_1_2 from './ch-1-2-practice'
import ch_1_3 from './ch-1-3'
import * as practice_1_3 from './ch-1-3-practice'
import ch_1_4 from './ch-1-4'
import * as practice_1_4 from './ch-1-4-practice'
import ch_1_5 from './ch-1-5'
import * as practice_1_5 from './ch-1-5-practice'
import ch_1_6 from './ch-1-6'
import * as practice_1_6 from './ch-1-6-practice'
import ch_1_7 from './ch-1-7'
import * as practice_1_7 from './ch-1-7-practice'
import ch_1_8 from './ch-1-8'
import * as practice_1_8 from './ch-1-8-practice'
import ch_2_1 from './ch-2-1'
import * as practice_2_1 from './ch-2-1-practice'
import ch_2_2 from './ch-2-2'
import ch_2_3 from './ch-2-3'
import ch_2_4 from './ch-2-4'
import ch_3_1 from './ch-3-1'
import ch_3_2 from './ch-3-2'
import ch_3_3 from './ch-3-3'
import ch_3_4 from './ch-3-4'
import ch_3_5 from './ch-3-5'
import ch_4_1 from './ch-4-1'
import ch_4_2 from './ch-4-2'
import ch_4_3 from './ch-4-3'
import ch_5_1 from './ch-5-1'
import ch_5_2 from './ch-5-2'
import ch_5_3 from './ch-5-3'
import ch_5_4 from './ch-5-4'
import ch_5_5 from './ch-5-5'
import * as practice_2_2 from './ch-2-2-practice'
import * as practice_2_3 from './ch-2-3-practice'
import * as practice_2_4 from './ch-2-4-practice'
import * as practice_3_1 from './ch-3-1-practice'
import * as practice_3_2 from './ch-3-2-practice'
import * as practice_3_3 from './ch-3-3-practice'
import * as practice_3_4 from './ch-3-4-practice'
import * as practice_3_5 from './ch-3-5-practice'
import * as practice_4_1 from './ch-4-1-practice'
import * as practice_4_2 from './ch-4-2-practice'
import * as practice_4_3 from './ch-4-3-practice'
import * as practice_5_1 from './ch-5-1-practice'
import * as practice_5_2 from './ch-5-2-practice'
import * as practice_5_3 from './ch-5-3-practice'
import * as practice_5_4 from './ch-5-4-practice'
import * as practice_5_5 from './ch-5-5-practice'

function withPractice(chapter, { PRETEST = [], CHECKS = {}, QUIZ = [] }) {
  return {
    ...chapter,
    pretest: PRETEST,
    quiz: QUIZ,
    sections: chapter.sections.map(s => ({ ...s, check: CHECKS[s.id] ?? [] })),
  }
}

const NETWORK_PLUS_GUIDE = {
  cert: 'network-plus',
  title: 'Network+ N10-009 Study Guide',
  glossary: GLOSSARY,
  domains: [
    {
      key: '1.0 Networking Concepts',
      chapters: [
        withPractice(ch_1_1, practice_1_1),
        withPractice(ch_1_2, practice_1_2),
        withPractice(ch_1_3, practice_1_3),
        withPractice(ch_1_4, practice_1_4),
        withPractice(ch_1_5, practice_1_5),
        withPractice(ch_1_6, practice_1_6),
        withPractice(ch_1_7, practice_1_7),
        withPractice(ch_1_8, practice_1_8),
      ],
    },
    {
      key: '2.0 Network Implementation',
      chapters: [
        withPractice(ch_2_1, practice_2_1),
        withPractice(ch_2_2, practice_2_2),
        withPractice(ch_2_3, practice_2_3),
        withPractice(ch_2_4, practice_2_4),
      ],
    },
    {
      key: '3.0 Network Operations',
      chapters: [
        withPractice(ch_3_1, practice_3_1),
        withPractice(ch_3_2, practice_3_2),
        withPractice(ch_3_3, practice_3_3),
        withPractice(ch_3_4, practice_3_4),
        withPractice(ch_3_5, practice_3_5),
      ],
    },
    {
      key: '4.0 Network Security',
      chapters: [
        withPractice(ch_4_1, practice_4_1),
        withPractice(ch_4_2, practice_4_2),
        withPractice(ch_4_3, practice_4_3),
      ],
    },
    {
      key: '5.0 Network Troubleshooting',
      chapters: [
        withPractice(ch_5_1, practice_5_1),
        withPractice(ch_5_2, practice_5_2),
        withPractice(ch_5_3, practice_5_3),
        withPractice(ch_5_4, practice_5_4),
        withPractice(ch_5_5, practice_5_5),
      ],
    },
  ],
}

export default NETWORK_PLUS_GUIDE
