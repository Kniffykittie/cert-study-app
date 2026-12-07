'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getGuide, getChapter, chapterFromSlug } from '@/data/guides'
import { getLesson } from '@/data/guides/lessons'
import { labsForChapter } from '@/data/labs'
import LessonPlayer from '@/components/guide/LessonPlayer'

export default function ChapterLessonPage() {
  const params = useParams()
  const cert = params.cert
  const guide = getGuide(cert)
  const chapter = getChapter(cert, chapterFromSlug(params.chapter))
  const lesson = chapter && chapter.ready !== false ? getLesson(cert, chapter.id) : null

  if (!guide || !chapter || !lesson) {
    return (
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>There&apos;s no video lesson for this chapter yet.</p>
        <Link href={chapter ? `/study-hub/guide/${cert}/${params.chapter}` : '/study-hub/guide'} style={{ color: 'var(--accent-blue)', fontSize: '15px' }}>← Back to the {chapter ? 'chapter' : 'study guide'}</Link>
      </div>
    )
  }

  const labs = labsForChapter(cert, chapter.id).map(l => ({ id: l.id, number: l.number, title: l.title, href: `/study-hub/labs/${l.setId}/${l.id}` }))
  const firstLab = labs[0] || null

  return (
    <div style={{ maxWidth: '980px' }}>
      <Link href={`/study-hub/guide/${cert}/${params.chapter}`} style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>← Back to the chapter</Link>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '14px 0 4px' }}>{guide.title} · Chapter {chapter.id} · Video lesson</div>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: 700, margin: '0 0 6px' }}>{lesson.title}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 16px' }}>{lesson.blurb} About {lesson.minutes} minutes.</p>
      <LessonPlayer lesson={lesson} chapter={chapter} cert={cert} firstLab={firstLab} labs={labs} />
    </div>
  )
}
