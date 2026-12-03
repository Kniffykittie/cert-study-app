'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getGuide, getChapter, chapterFromSlug, pageNumberOf } from '@/data/guides'
import { TermProvider, RichText } from '@/components/guide/GuideTerms'
import GuideBlock from '@/components/guide/GuideBlocks'

const H2 = { color: 'var(--text-primary)', fontSize: '18px', fontWeight: '700', margin: '22px 0 10px', breakAfter: 'avoid' }
const TXT = { color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6 }

export default function ChapterSummaryPage() {
  const params = useParams()
  const cert = params.cert
  const guide = getGuide(cert)
  const chapter = getChapter(cert, chapterFromSlug(params.chapter))

  if (!guide || !chapter || chapter.ready === false) {
    return (
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>No summary is available for that chapter yet.</p>
        <Link href="/study-hub/guide" style={{ color: 'var(--accent-blue)', fontSize: '15px' }}>← Back to the study guide</Link>
      </div>
    )
  }

  const sheet = chapter.cheatSheet

  return (
    <TermProvider glossary={guide.glossary}>
      <div style={{ maxWidth: '900px' }}>
        <div className="no-print m-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Link href={`/study-hub/guide/${cert}/${params.chapter}?p=${chapter.sections.length + 1}`} style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '600', textDecoration: 'none' }}>← Back to the chapter</Link>
          <button onClick={() => window.print()} style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>🖨 Print or save as PDF</button>
        </div>

        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{guide.title} · {chapter.domain}</div>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: '700', margin: '4px 0 6px' }}>{chapter.id} {chapter.title}: summary</h1>
        <p style={{ ...TXT, color: 'var(--text-secondary)', margin: 0 }}><strong style={{ color: 'var(--text-primary)' }}>Objective:</strong> {chapter.objective}</p>

        {sheet && (
          <>
            <h2 style={H2}>Cheat sheet</h2>
            <GuideBlock b={{ type: 'table', head: sheet.head, rows: sheet.rows }} />
          </>
        )}

        {chapter.objectives?.length > 0 && (
          <>
            <h2 style={H2}>Objective coverage</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', listStyleType: 'disc' }}>
              {chapter.objectives.map(o => (
                <li key={o.bullet} style={{ ...TXT, marginBottom: '4px' }}>{o.bullet}: pages {o.pages.map(p => pageNumberOf(chapter, p)).join(', ')}</li>
              ))}
            </ul>
          </>
        )}

        <h2 style={H2}>Key terms</h2>
        <dl className="m-stack" style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 20px' }}>
          {(chapter.keyTerms ?? []).filter(k => guide.glossary[k]).map(k => (
            <div key={k} style={{ breakInside: 'avoid' }}>
              <dt style={{ ...TXT, fontWeight: '700' }}>{guide.glossary[k].term}</dt>
              <dd style={{ ...TXT, color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>{guide.glossary[k].def}</dd>
            </div>
          ))}
        </dl>

        {chapter.tips?.length > 0 && (
          <>
            <h2 style={H2}>Exam tips</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', listStyleType: 'disc' }}>{chapter.tips.map((t, i) => <li key={i} style={{ ...TXT, marginBottom: '4px' }}><RichText text={t} /></li>)}</ul>
          </>
        )}
        {chapter.traps?.length > 0 && (
          <>
            <h2 style={H2}>Common traps</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', listStyleType: 'disc' }}>{chapter.traps.map((t, i) => <li key={i} style={{ ...TXT, marginBottom: '4px' }}><RichText text={t} /></li>)}</ul>
          </>
        )}
      </div>
    </TermProvider>
  )
}
