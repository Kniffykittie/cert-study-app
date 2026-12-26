// chapter 2.2's v1 pilot (one legacy lesson): what learners see until the two new parts ship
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
import LESSON_NP_1_7 from './network-plus/lessons/ch-1-7-lesson'
import LESSON_NP_1_7B from './network-plus/lessons/ch-1-7b-lesson'
import LESSON_NP_1_7C from './network-plus/lessons/ch-1-7c-lesson'
import AUDIO_NP_1_7 from './network-plus/lessons/ch-1-7-audio'
import AUDIO_NP_1_7B from './network-plus/lessons/ch-1-7b-audio'
import AUDIO_NP_1_7C from './network-plus/lessons/ch-1-7c-audio'
import LESSON_NP_1_8 from './network-plus/lessons/ch-1-8-lesson'
import LESSON_NP_1_8B from './network-plus/lessons/ch-1-8b-lesson'
import AUDIO_NP_1_8 from './network-plus/lessons/ch-1-8-audio'
import AUDIO_NP_1_8B from './network-plus/lessons/ch-1-8b-audio'
import LESSON_NP_2_1 from './network-plus/lessons/ch-2-1-lesson'
import LESSON_NP_2_1B from './network-plus/lessons/ch-2-1b-lesson'
import AUDIO_NP_2_1 from './network-plus/lessons/ch-2-1-audio'
import AUDIO_NP_2_1B from './network-plus/lessons/ch-2-1b-audio'
import LESSON_NP_2_2 from './network-plus/lessons/ch-2-2-lesson'
import LESSON_NP_2_2B from './network-plus/lessons/ch-2-2b-lesson'
import AUDIO_NP_2_2 from './network-plus/lessons/ch-2-2-audio'
import AUDIO_NP_2_2B from './network-plus/lessons/ch-2-2b-audio'
import LESSON_NP_2_3 from './network-plus/lessons/ch-2-3-lesson'
import LESSON_NP_2_3B from './network-plus/lessons/ch-2-3b-lesson'
import AUDIO_NP_2_3 from './network-plus/lessons/ch-2-3-audio'
import AUDIO_NP_2_3B from './network-plus/lessons/ch-2-3b-audio'
import LESSON_NP_2_4 from './network-plus/lessons/ch-2-4-lesson'
import LESSON_NP_2_4B from './network-plus/lessons/ch-2-4b-lesson'
import AUDIO_NP_2_4 from './network-plus/lessons/ch-2-4-audio'
import AUDIO_NP_2_4B from './network-plus/lessons/ch-2-4b-audio'
import AUDIO_NP_3_1 from './network-plus/lessons/ch-3-1-audio'
import AUDIO_NP_3_1B from './network-plus/lessons/ch-3-1b-audio'
import LESSON_NP_3_1 from './network-plus/lessons/ch-3-1-lesson'
import LESSON_NP_3_1B from './network-plus/lessons/ch-3-1b-lesson'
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

// A lesson marked `draft: true` is still being built: hidden from learners unless the build sets
// NEXT_PUBLIC_DRAFT_LESSONS=1 (scripts/lesson-qa/run.sh does, so drafts can be captured and checked before they ship).
// Remove `draft` when the video passes its checks and the panel.
const SHOW_DRAFTS = process.env.NEXT_PUBLIC_DRAFT_LESSONS === '1'

// A chapter's entry is one lesson, or an array of lessons when the chapter is split into parts (Part 1, Part 2…).
const LESSONS = {
  'network-plus': {
    '1.1': [{ ...withMarks(LESSON_NP_1_1, MARKS_NP_1_1), audio: AUDIO_NP_1_1 }, { ...withMarks(LESSON_NP_1_1B, MARKS_NP_1_1B), audio: AUDIO_NP_1_1B }],
    '1.2': { ...withMarks(LESSON_NP_1_2, MARKS_NP_1_2), audio: AUDIO_NP_1_2 },
    '1.3': { ...LESSON_NP_1_3, audio: AUDIO_NP_1_3 },
    '1.4': [{ ...LESSON_NP_1_4, audio: AUDIO_NP_1_4 }, { ...LESSON_NP_1_4B, audio: AUDIO_NP_1_4B }],
    // not recorded yet: the audio module (ch-1-5-audio.js) is added after recording
    '1.5': { ...LESSON_NP_1_5, audio: AUDIO_NP_1_5 },
    // one lesson, no PATHS entry (the default path is right: plan "Component changes" 5)
    '1.6': { ...LESSON_NP_1_6, audio: AUDIO_NP_1_6 },
    // three parts, still being built (not recorded yet: the audio modules ch-1-7-audio.js … ch-1-7c-audio.js are added
    // after recording, as `audio:` on each part; remove `draft` when each video ships)
    '1.7': [{ ...LESSON_NP_1_7, audio: AUDIO_NP_1_7 }, { ...LESSON_NP_1_7B, audio: AUDIO_NP_1_7B }, { ...LESSON_NP_1_7C, audio: AUDIO_NP_1_7C }],
    // two parts (shipped 2026-12-19)
    '1.8': [{ ...LESSON_NP_1_8, audio: AUDIO_NP_1_8 }, { ...LESSON_NP_1_8B, audio: AUDIO_NP_1_8B }],
    // two parts
    '2.1': [{ ...LESSON_NP_2_1, audio: AUDIO_NP_2_1 }, { ...LESSON_NP_2_1B, audio: AUDIO_NP_2_1B }],
    // two parts (shipped 2026-12-21 after the full panel in two rounds; they replaced the v1 pilot)
    '2.2': [{ ...LESSON_NP_2_2, audio: AUDIO_NP_2_2 }, { ...LESSON_NP_2_2B, audio: AUDIO_NP_2_2B }],
    // two parts (shipped 2026-12-25 after the full panel in two rounds)
    '2.3': [{ ...LESSON_NP_2_3, audio: AUDIO_NP_2_3 }, { ...LESSON_NP_2_3B, audio: AUDIO_NP_2_3B }],
    '2.4': [{ ...LESSON_NP_2_4, audio: AUDIO_NP_2_4 }, { ...LESSON_NP_2_4B, audio: AUDIO_NP_2_4B }],
    // two parts, still being built (not recorded yet: add `audio:` to each part after recording; remove `draft` when each
    // video ships)
    '3.1': [{ ...LESSON_NP_3_1, audio: AUDIO_NP_3_1, draft: true }, { ...LESSON_NP_3_1B, audio: AUDIO_NP_3_1B, draft: true }],
  },
}

// Every recorded lesson: [{ cert, chapter, parts }] (used by scripts/lesson-qa to check them all)
export function lessonIndex() {
  return Object.entries(LESSONS).flatMap(([cert, chs]) => Object.entries(chs).map(([chapter, v]) => ({ cert, chapter, parts: Array.isArray(v) ? v.length : 1 })))
}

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
// { kind: 'video', part } · { kind: 'pages', from, to, also? } · { kind: 'labs', ids: [labId…] } · { kind: 'quiz' }.
// `also: [n, …]` (chapter 1.7, CC1) adds pages outside the from–to range to the same step, so one "read" step stays one
// row: { from: 5, to: 10, also: [12] } reads "Read pages 5–10 + 12" (pagesStepLabel) and is done once every listed page
// has been reached (pagesStepLast = the highest of them). Without `also` nothing changes. Chapter 1.8 (its CC1): an
// `also` entry may also be a [from, to] pair, and consecutive extra pages collapse into one range, so
// { from: 1, to: 3, also: [[5, 8]] } reads "Read pages 1–3 + 5–8" (pagesAlso gives the pieces).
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
    // the same block is in all three 1.7 plans (Part 1's "Shared sections → The learning path"): page 11 = patterns,
    // 12 = scenarios, 13 = compare
    '1.7': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 4 },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 5, to: 10, also: [12] },
      { kind: 'labs', ids: ['ch1-7-what-kind-of-address', 'ch1-7-carve-the-block', 'ch1-7-one-route-for-four'] },
      { kind: 'video', part: 3 },
      { kind: 'pages', from: 11, to: 11, also: [13] },
      { kind: 'quiz' },
    ],
    // the same block is in both 1.8 plans (Part 1's "Shared sections → The learning path"): page 4 = vxlan (Part 2's),
    // so each "read" step is two ranges
    '1.8': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 3, also: [[5, 8]] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 4, to: 4, also: [[9, 11]] },
      { kind: 'labs', ids: ['ch1-8-two-stacks', 'ch1-8-across-the-ipv4-sea', 'ch1-8-golden-config'] },
      { kind: 'quiz' },
    ],
    // the same block is in both 2.1 plans (Part 1's "Shared sections → The learning path"): 1.4's shape, one lab after
    // video 1, two after video 2; the three labs open three different earlier files, so number order is kept
    '2.1': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 6 },
      { kind: 'labs', ids: ['ch2-1-let-the-routers-talk'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 7, to: 11 },
      { kind: 'labs', ids: ['ch2-1-two-doors', 'ch2-1-one-cable-two-routers'] },
      { kind: 'quiz' },
    ],
    // the same block is in both 2.2 plans (Part 1's "Shared sections → The learning path"): 2.1's shape. Lab 30 opens Lab
    // 29's save (a chain); Lab 31 is a new file.
    '2.2': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 6 },
      { kind: 'labs', ids: ['ch2-2-vlans-done-properly'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 7, to: 12 },
      { kind: 'labs', ids: ['ch2-2-two-switches-one-loop', 'ch2-2-switch-that-routes'] },
      { kind: 'quiz' },
    ],
    // the same block is in both 2.3 plans (Part 1's "Shared sections → The learning path"): 2.1 / 2.2's shape. Lab 32 opens
    // Lab 27's save; Lab 33 goes back to Lab 31's core switch file (not Lab 32's), and Lab 34 opens Lab 33's save (a chain).
    '2.3': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 7 },
      { kind: 'labs', ids: ['ch2-3-two-aps-one-network'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 8, to: 12 },
      { kind: 'labs', ids: ['ch2-3-controller-takes-over', 'ch2-3-logins-and-guests'] },
      { kind: 'quiz' },
    ],
    // the same block is in both 2.4 plans (Part 1's "Shared sections → The learning path"): 2.1–2.3's shape. The three labs
    // are one chain: Lab 35 opens Lab 34's save, Lab 36 opens Lab 35's, Lab 37 opens Lab 36's.
    '2.4': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 6 },
      { kind: 'labs', ids: ['ch2-4-two-closets'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 7, to: 11 },
      { kind: 'labs', ids: ['ch2-4-power-and-air', 'ch2-4-healthy-closets'] },
      { kind: 'quiz' },
    ],
    // the same block is in both 3.1 plans (Part 1's "Shared sections → The learning path"): 2.1–2.4's shape. The three labs
    // are one chain: Lab 38 opens Lab 37's save, Lab 39 opens Lab 38's, Lab 40 opens Lab 39's.
    '3.1': [
      { kind: 'video', part: 1 },
      { kind: 'pages', from: 1, to: 7 },
      { kind: 'labs', ids: ['ch3-1-draw-it-three-ways'] },
      { kind: 'video', part: 2 },
      { kind: 'pages', from: 8, to: 12 },
      { kind: 'labs', ids: ['ch3-1-the-change-window', 'ch3-1-golden-and-retired'] },
      { kind: 'quiz' },
    ],
  },
}

// A pages step's extra pieces as [from, to] pairs, in order: each `also` entry is a page number or a [from, to] pair, and
// consecutive pieces merge into one range ([12, 13] → [[12, 13]]; [[5, 8]] stays [[5, 8]]).
export function pagesAlso(st) {
  const out = []
  for (const e of st.also || []) {
    const [a, b] = Array.isArray(e) ? e : [e, e]
    const last = out[out.length - 1]
    if (last && a === last[1] + 1) last[1] = b
    else out.push([a, b])
  }
  return out
}

const pageSpan = ([a, b]) => (a === b ? `${a}` : `${a}–${b}`)

// A pages step's label: "Read page 3", "Read pages 1–4", and with `also` "Read pages 5–10 + 12" / "Read pages 11 + 13" /
// "Read pages 1–3 + 5–8" / "Read pages 4 + 9–11".
export function pagesStepLabel(st) {
  const also = pagesAlso(st)
  if (!also.length) return st.from === st.to ? `Read page ${st.from}` : `Read pages ${st.from}–${st.to}`
  return `Read pages ${pageSpan([st.from, st.to])} + ${also.map(pageSpan).join(' + ')}`
}

// The last page a pages step needs reached before it counts as done (its `to`, or the highest `also` page).
export function pagesStepLast(st) {
  return Math.max(st.to, ...pagesAlso(st).map(p => p[1]))
}

// The extra pieces' headings for a description line: " + C" per single page, " + C → D" per range (`title` = page
// number → heading). Empty without `also`.
export function pagesAlsoText(st, title) {
  return pagesAlso(st).map(([a, b]) => ` + ${a === b ? title(a) : `${title(a)} → ${title(b)}`}`).join('')
}

// A lab's short name (CC6): its title up to the first ":" or up to and including the first "?", whichever comes first;
// `rest` = the remainder (the row's description). "What Kind of Address Is That? APIPA, Loopback, and DHCP" →
// { name: 'What Kind of Address Is That?', rest: 'APIPA, Loopback, and DHCP' }; "Day One: …" → { name: 'Day One', … }.
export function labShortName(title) {
  const s = String(title)
  const c = s.indexOf(':'), q = s.indexOf('?')
  if (q >= 0 && (c < 0 || q < c)) return { name: s.slice(0, q + 1).trim(), rest: s.slice(q + 1).trim() }
  const [name, ...rest] = s.split(':')
  return { name: name.trim(), rest: rest.join(':').trim() }
}

export function getLearningPath(cert, chapterId, { parts = 0, pages = 0, labs = [] } = {}) {
  const custom = PATHS[cert]?.[chapterId]
  if (custom) return parts ? custom : custom.filter(st => st.kind !== 'video')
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
    else if (st.kind === 'pages') {
      // CC1: the extra pages' headings follow the range's ("A → B + C", and "A → B + C → D" for a second range)
      const heading = n => chapter.sections[n - 1]?.heading
      const also = pagesAlso(st).map(([a, b]) => [heading(a), b > a ? heading(b) : null].filter(Boolean).join(' → ')).filter(Boolean)
      const desc = [heading(st.from), st.to > st.from ? heading(st.to) : null].filter(Boolean).join(' → ') + also.map(h => ` + ${h}`).join('')
      rows.push({ kind: 'pages', from: st.from, to: st.to, ...(st.also?.length ? { also: st.also } : {}), label: pagesStepLabel(st), sub: 'in the chapter', desc })
    }
    else if (st.kind === 'labs') for (const id of st.ids) { const l = labs.find(x => x.id === id); if (l) { const { name, rest } = labShortName(l.title); rows.push({ kind: 'lab', id, href: l.href, label: `Lab ${l.number}: ${name}`, sub: l.duration ? `in Packet Tracer · ~${l.duration}` : 'in Packet Tracer', desc: rest, file: l.file === undefined ? undefined : l.file, time: l.duration || null, opens: l.file === undefined ? undefined : `Packet Tracer${l.duration ? ` · ~${l.duration}` : ''} · ${l.file ? `opens ${l.file}` : 'new empty file'}` }) } }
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
