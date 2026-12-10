'use client'
import { Suspense } from 'react'
import Link from 'next/link'
import { useParams, useSearchParams } from 'next/navigation'
import { getGuide, getChapter, chapterFromSlug } from '@/data/guides'
import { getLesson, getLessonParts } from '@/data/guides/lessons'
import { labsForChapter } from '@/data/labs'
import LessonPlayer from '@/components/guide/LessonPlayer'

function ChapterLessonInner() {
  const params = useParams()
  const search = useSearchParams()
  const cert = params.cert
  const guide = getGuide(cert)
  const chapter = getChapter(cert, chapterFromSlug(params.chapter))
  const lesson = chapter && chapter.ready !== false ? getLesson(cert, chapter.id, search.get('part')) : null

  if (!guide || !chapter || !lesson) {
    return (
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>There&apos;s no video lesson for this chapter yet.</p>
        <Link href={chapter ? `/study-hub/guide/${cert}/${params.chapter}` : '/study-hub/guide'} style={{ color: 'var(--accent-blue)', fontSize: '15px' }}>← Back to the {chapter ? 'chapter' : 'study guide'}</Link>
      </div>
    )
  }

  const labs = labsForChapter(cert, chapter.id).map(l => ({ id: l.id, number: l.number, title: l.title, file: l.startFrom?.file || null, duration: l.duration || null, href: `/study-hub/labs/${l.setId}/${l.id}` }))
  const firstLab = labs[0] || null
  const parts = getLessonParts(cert, chapter.id)
  const partHref = n => `/study-hub/guide/${cert}/${params.chapter}/lesson${n > 1 ? `?part=${n}` : ''}`
  const nextPart = lesson.part < parts.length ? { href: partHref(lesson.part + 1), label: `Part ${lesson.part + 1}: ${parts[lesson.part].partTitle || parts[lesson.part].title}` } : null

  return (
    <div style={{ maxWidth: '980px' }}>
      <Link href={`/study-hub/guide/${cert}/${params.chapter}`} style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>← Back to the chapter</Link>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '14px 0 4px' }}>{guide.title} · Chapter {chapter.id} · Video lesson{parts.length > 1 ? ` · Part ${lesson.part} of ${parts.length}` : ''}</div>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: 700, margin: '0 0 6px' }}>{lesson.title}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>{lesson.blurb} About {lesson.minutes} minutes.</p>
      {parts.length > 1 && (
        <nav aria-label="Parts of this lesson" className="m-col" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '0 0 16px' }}>
          {parts.map((p, i) => {
            const on = i + 1 === lesson.part
            return (
              <Link key={i} href={partHref(i + 1)} aria-current={on ? 'page' : undefined} style={{ padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 700, textDecoration: 'none', border: `1.5px solid ${on ? 'var(--accent-purple)' : 'var(--border)'}`, backgroundColor: on ? 'color-mix(in srgb, var(--accent-purple) 14%, transparent)' : 'var(--surface)', color: on ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                Part {i + 1}: {p.partTitle || p.title} · {p.minutes} min
              </Link>
            )
          })}
        </nav>
      )}
      <LessonPlayer key={lesson.part} lesson={lesson} chapter={chapter} cert={cert} firstLab={firstLab} labs={labs} nextPart={nextPart} />
    </div>
  )
}

export default function ChapterLessonPage() {
  return <Suspense><ChapterLessonInner /></Suspense>
}
