'use client'
// The chapter's learning path (Phase 213): one ordered checklist that interleaves the video parts, the reading pages, the
// Packet Tracer labs and the quiz, so a big chapter becomes a row of small steps and the learner always knows the next one.
// Steps come from getLearningPath() (src/data/guides/lessons.js). Video and page progress are per-device conveniences in
// localStorage (`lesson_done:<cert>:<chapter>:p<N>`, `guide_maxpage:<cert>:<chapter>`); labs and the quiz use the database.
import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { chapterSlug } from '@/data/guides'
import { getLearningPath, getLessonParts, pagesStepLabel, pagesStepLast, labShortName } from '@/data/guides/lessons'
import { labStatus } from '@/lib/useLabProgress'

const EVENTS = ['lessonprogresschange', 'guidepagechange', 'storage']
function subscribe(cb) {
  EVENTS.forEach(e => window.addEventListener(e, cb))
  return () => EVENTS.forEach(e => window.removeEventListener(e, cb))
}
function readLocal(cert, chapterId, parts) {
  try {
    const done = parts.map((_, i) => localStorage.getItem(`lesson_done:${cert}:${chapterId}:p${i + 1}`) === '1' ? '1' : '0').join('')
    const started = parts.map((_, i) => (localStorage.getItem(`lesson_pos:${cert}:${chapterId}${i ? `:p${i + 1}` : ''}`) ? '1' : '0')).join('')
    const max = localStorage.getItem(`guide_maxpage:${cert}:${chapterId}`) || '0'
    return `${done}|${started}|${max}`
  } catch { return '' }
}

const ICON = { done: '✓', started: '◐', next: '▶', todo: '○' }

export default function LearningPath({ cert, chapter, progress, labs, labProgress }) {
  const parts = getLessonParts(cert, chapter.id)
  const snap = useSyncExternalStore(subscribe, () => readLocal(cert, chapter.id, parts), () => '')
  const [doneStr = '', startedStr = '', maxStr = '0'] = snap.split('|')
  const maxPage = Number(maxStr) || 0
  const steps = getLearningPath(cert, chapter.id, { parts: parts.length, pages: chapter.sections.length, labs: labs.map(l => l.id) })
  const slug = chapterSlug(chapter.id)
  const base = `/study-hub/guide/${cert}/${slug}`
  const labById = Object.fromEntries(labs.map(l => [l.id, l]))
  const sectionTitle = n => chapter.sections[n - 1]?.heading || `page ${n}`

  const rows = steps.map(st => {
    if (st.kind === 'video') {
      const l = parts[st.part - 1]
      const state = doneStr[st.part - 1] === '1' ? 'done' : startedStr[st.part - 1] === '1' ? 'started' : 'todo'
      return { state, href: `${base}/lesson${st.part > 1 ? `?part=${st.part}` : ''}`, title: parts.length > 1 ? `Watch Part ${st.part}: ${l.partTitle || l.title}` : `Watch the lesson: ${l.title}`, sub: `Video · about ${l.minutes} min` }
    }
    if (st.kind === 'pages') {
      const last = pagesStepLast(st)
      const state = maxPage >= last || progress?.completed_at ? 'done' : maxPage > st.from || (st.from > 1 && maxPage === st.from) ? 'started' : 'todo'
      const resume = maxPage >= st.from && maxPage < st.to ? maxPage : st.from
      const span = st.from === st.to ? sectionTitle(st.from) : `${sectionTitle(st.from)} → ${sectionTitle(st.to)}`
      return { state, href: `${base}?p=${resume}`, title: pagesStepLabel(st), sub: `${span}${(st.also || []).map(n => ` + ${sectionTitle(n)}`).join('')} · each page ends with a quick check` }
    }
    if (st.kind === 'labs') {
      const ls = st.ids.map(id => labById[id]).filter(Boolean)
      const states = ls.map(l => labStatus(labProgress || {}, l.setId, l).state)
      const state = ls.length && states.every(s => s === 'done') ? 'done' : states.some(s => s !== 'todo') ? 'started' : 'todo'
      const first = ls.find((l, i) => states[i] !== 'done') || ls[0]
      return { state, href: first ? `/study-hub/labs/${first.setId}/${first.id}` : base, title: `Practise in Packet Tracer: ${ls.map(l => `Lab ${l.number}`).join(' and ')}`, sub: ls.map(l => labShortName(l.title).name).join(' · ') }
    }
    const state = progress?.completed_at ? 'done' : progress?.best_score != null ? 'started' : 'todo'
    return { state, href: `${base}?p=${chapter.sections.length + 1}`, title: 'Take the chapter quiz', sub: '80% or better completes the chapter. You can retake it.' }
  })
  const nextIdx = rows.findIndex(r => r.state !== 'done')
  const totalMin = parts.reduce((s, l) => s + (l.minutes || 0), 0) + (chapter.minutes || 0)
  const big = parts.length > 1 || totalMin > 90

  return (
    <section aria-labelledby="lp-path-h" className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)', borderRadius: '12px', padding: '18px 20px', marginBottom: '16px' }}>
      <h2 id="lp-path-h" style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 700, margin: '0 0 4px' }}>Your path through this chapter</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: '0 0 12px' }}>
        {big
          ? `This is a big chapter: about ${Math.round(totalMin / 6) / 10} hours across ${rows.length} steps. Nobody gets it all in one sitting, and needing a second pass is normal. Take it one step at a time; the video and the reading teach the same ideas in different ways, so each one makes the other easier.`
          : 'Watch, read, practise, then check yourself. The video and the reading teach the same ideas in different ways.'}
      </p>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {rows.map((r, i) => {
          const isNext = i === nextIdx
          const shown = isNext && r.state !== 'started' ? 'next' : r.state
          return (
            <li key={i}>
              <Link href={r.href} aria-current={isNext ? 'step' : undefined} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '10px 12px', borderRadius: '10px', textDecoration: 'none', border: `1.5px solid ${isNext ? 'var(--purple-text)' : 'var(--border)'}`, backgroundColor: isNext ? 'color-mix(in srgb, var(--accent-purple) 10%, transparent)' : 'var(--background)' }}>
                <span aria-hidden="true" style={{ flex: '0 0 26px', height: '26px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800, color: r.state === 'done' ? 'var(--success)' : isNext ? 'var(--purple-text)' : 'var(--text-secondary)', border: `2px solid ${r.state === 'done' ? 'var(--success)' : isNext ? 'var(--purple-text)' : 'var(--border)'}` }}>{ICON[shown]}</span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700 }}>
                    {i + 1}. {r.title}
                    <span className="sr-only">{r.state === 'done' ? ' (done)' : r.state === 'started' ? ' (in progress)' : isNext ? ' (up next)' : ''}</span>
                    {isNext && <span aria-hidden="true" style={{ marginLeft: '8px', color: 'var(--purple-text)', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Up next</span>}
                  </span>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, marginTop: '2px' }}>{r.sub}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
