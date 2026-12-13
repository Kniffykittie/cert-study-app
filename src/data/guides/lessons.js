import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'
import AUDIO_NP_2_2 from './network-plus/lessons/ch-2-2-audio'
import LESSON_NP_1_1 from './network-plus/lessons/ch-1-1-lesson'
import AUDIO_NP_1_1 from './network-plus/lessons/ch-1-1-audio'
import LESSON_NP_1_1B from './network-plus/lessons/ch-1-1b-lesson'
import AUDIO_NP_1_1B from './network-plus/lessons/ch-1-1b-audio'
import LESSON_NP_1_2 from './network-plus/lessons/ch-1-2-lesson'
import AUDIO_NP_1_2 from './network-plus/lessons/ch-1-2-audio'
import LESSON_NP_1_3 from './network-plus/lessons/ch-1-3-lesson'
import AUDIO_NP_1_3 from './network-plus/lessons/ch-1-3-audio'
import LESSON_NP_1_4 from './network-plus/lessons/ch-1-4-lesson'
import LESSON_NP_1_4B from './network-plus/lessons/ch-1-4b-lesson'
import AUDIO_NP_1_4 from './network-plus/lessons/ch-1-4-audio'
import AUDIO_NP_1_4B from './network-plus/lessons/ch-1-4b-audio'
import LESSON_NP_1_5 from './network-plus/lessons/ch-1-5-lesson'
import AUDIO_NP_1_5 from './network-plus/lessons/ch-1-5-audio'
import LESSON_NP_1_6 from './network-plus/lessons/ch-1-6-lesson'
import AUDIO_NP_1_6 from './network-plus/lessons/ch-1-6-audio'
import MARKS_NP_1_1 from './network-plus/lessons/ch-1-1-marks'
import MARKS_NP_1_1B from './network-plus/lessons/ch-1-1b-marks'
import MARKS_NP_1_2 from './network-plus/lessons/ch-1-2-marks'
import { chapterList } from './index'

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
    '1.3': { ...LESSON_NP_1_3, audio: AUDIO_NP_1_3 },
    '1.4': [{ ...LESSON_NP_1_4, audio: AUDIO_NP_1_4 }, { ...LESSON_NP_1_4B, audio: AUDIO_NP_1_4B }],
    // not recorded yet: the audio module (ch-1-5-audio.js) is added after recording
    '1.5': { ...LESSON_NP_1_5, audio: AUDIO_NP_1_5 },
    // draft until it passes its checks and the panel; not recorded yet: the audio module (ch-1-6-audio.js) is added after
    // recording. One lesson, no PATHS entry (the default path is right: plan "Component changes" 5)
    '1.6': { ...LESSON_NP_1_6, audio: AUDIO_NP_1_6, draft: true },
    '2.2': { ...LESSON_NP_2_2, audio: AUDIO_NP_2_2 },
  },
}

// Every recorded lesson: [{ cert, chapter, parts }] (used by scripts/lesson-qa to check them all)
export function lessonIndex() {
  return Object.entries(LESSONS).flatMap(([cert, chs]) => Object.entries(chs).map(([chapter, v]) => ({ cert, chapter, parts: Array.isArray(v) ? v.length : 1 })))
}

// A lesson marked `draft: true` is still being built: hidden from learners unless the build sets
// NEXT_PUBLIC_DRAFT_LESSONS=1 (scripts/lesson-qa/run.sh does, so drafts can be captured and checked before they ship).
// Remove `draft` when the video passes its checks and the panel.
const SHOW_DRAFTS = process.env.NEXT_PUBLIC_DRAFT_LESSONS === '1'

export function getLessonParts(cert, chapterId) {
  const entry = LESSONS[cert]?.[chapterId]
  if (!entry) return []
  if ((Array.isArray(entry) ? entry[0] : entry).draft && !SHOW_DRAFTS) return []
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
    '1.4': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 6 },
      { kind: 'labs', ids: ['ch1-4-every-door-has-a-number'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 7, to: 13 },
      { kind: 'labs', ids: ['ch1-4-doors-only-where-needed', 'ch1-4-keeping-watch'] },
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

// THE CLASS PLAN (Phase 217, user: "the video is the class session, the book and Packet Tracer are the homework"). The
// learning path expanded into rows the `class-plan` lesson scene draws and the lesson's end screen links to, so the
// teacher's spoken plan, the homework list and the chapter checklist always come from the same data. `labs` are the
// lesson page's lab objects ({ id, number, title, href }). homework = the rows between this part's video and the next
// video (or the end), next = the next part, else the next written chapter.
export function classPlan(cert, chapter, labs = [], part = 1) {
  const parts = getLessonParts(cert, chapter.id)
  const steps = getLearningPath(cert, chapter.id, { parts: parts.length, pages: chapter.sections.length, labs: labs.map(l => l.id) })
  const rows = []
  for (const st of steps) {
    if (st.kind === 'video') rows.push({ kind: 'video', part: st.part, label: parts.length > 1 ? `Class: video part ${st.part}` : 'Class: this video', sub: parts.length > 1 ? parts[st.part - 1]?.partTitle || '' : '' })
    else if (st.kind === 'pages') rows.push({ kind: 'pages', from: st.from, to: st.to, label: st.from === st.to ? `Read page ${st.from}` : `Read pages ${st.from}–${st.to}`, sub: 'in the chapter', desc: [chapter.sections[st.from - 1]?.heading, st.to > st.from ? chapter.sections[st.to - 1]?.heading : null].filter(Boolean).join(' → ') })
    else if (st.kind === 'labs') for (const id of st.ids) { const l = labs.find(x => x.id === id); if (l) { const [name, ...rest] = String(l.title).split(':'); rows.push({ kind: 'lab', id, href: l.href, label: `Lab ${l.number}: ${name.trim()}`, sub: l.duration ? `in Packet Tracer · ~${l.duration}` : 'in Packet Tracer', desc: rest.join(':').trim(), file: l.file === undefined ? undefined : l.file, time: l.duration || null, opens: l.file === undefined ? undefined : `Packet Tracer${l.duration ? ` · ~${l.duration}` : ''} · ${l.file ? `opens ${l.file}` : 'new empty file'}` }) } }
    else if (st.kind === 'quiz') rows.push({ kind: 'quiz', label: 'Chapter quiz', sub: '80% finishes the chapter', desc: 'Covers every page of the chapter' })
  }
  const current = rows.findIndex(r => r.kind === 'video' && r.part === part)
  const nextVid = rows.findIndex((r, i) => i > current && r.kind === 'video')
  const homework = rows.slice(current + 1, nextVid < 0 ? rows.length : nextVid)
  const list = chapterList(cert)
  const nc = list.slice(list.findIndex(c => c.id === chapter.id) + 1).find(c => c.ready !== false)
  const next = nextVid >= 0
    ? { kind: 'next', label: `Next class: video part ${part + 1}`, sub: parts[part]?.partTitle || '', desc: parts[part]?.partTitle || '' }
    : nc ? { kind: 'next', label: `Next class: chapter ${nc.id}`, sub: nc.title, desc: nc.title } : null
  return { rows, current, homework, next }
}
