'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { getGuide, getChapter, chapterList, chapterSlug, chapterFromSlug } from '@/data/guides'
import GuideDiagram from '@/components/guide/GuideDiagram'
import GuideQuiz from '@/components/guide/GuideQuiz'
import { showToast } from '@/components/Toast'

const H2 = { color: 'var(--text-primary)', fontSize: '20px', fontWeight: '700', margin: '0 0 12px' }
const P = { color: 'var(--text-primary)', fontSize: '16px', lineHeight: 1.75, margin: '0 0 14px' }
const CARD = { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '22px 24px', marginBottom: '18px' }

function Block({ b }) {
  if (b.type === 'p') return <p style={P}>{b.text}</p>
  if (b.type === 'diagram') return <GuideDiagram name={b.name} />
  if (b.type === 'list' || b.type === 'steps') {
    const Tag = b.type === 'steps' ? 'ol' : 'ul'
    return (
      <Tag style={{ margin: '0 0 14px', paddingLeft: '22px', listStyleType: b.type === 'steps' ? 'decimal' : 'disc' }}>
        {b.items.map((it, i) => <li key={i} style={{ ...P, margin: '0 0 8px' }}>{it}</li>)}
      </Tag>
    )
  }
  if (b.type === 'table') {
    return (
      <div style={{ overflowX: 'auto', margin: '0 0 16px', minWidth: 0 }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '480px', fontSize: '14px' }}>
          <thead>
            <tr>{b.head.map((h, i) => <th key={i} style={{ textAlign: 'left', padding: '10px 12px', color: 'var(--text-secondary)', fontWeight: '700', borderBottom: '2px solid var(--border)' }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>{r.map((cell, j) => <td key={j} style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', color: j === 0 ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: j === 0 ? '600' : '400', verticalAlign: 'top', lineHeight: 1.55 }}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return null
}

function Callout({ title, items, color }) {
  return (
    <div className="m-pad" style={{ ...CARD, borderLeft: `4px solid ${color}` }}>
      <h2 style={{ ...H2, color }}>{title}</h2>
      <ul style={{ margin: 0, paddingLeft: '22px', listStyleType: 'disc' }}>
        {items.map((t, i) => <li key={i} style={{ ...P, margin: '0 0 8px' }}>{t}</li>)}
      </ul>
    </div>
  )
}

export default function GuideChapterPage() {
  const params = useParams()
  const cert = params.cert
  const id = chapterFromSlug(params.chapter)
  const guide = getGuide(cert)
  const chapter = getChapter(cert, id)
  const [user, setUser] = useState(null)
  const [complete, setComplete] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user || cancelled) return
      setUser(user)
      const { data } = await supabase.from('guide_progress').select('chapter_id')
        .eq('user_id', user.id).eq('cert', cert).eq('chapter_id', id).maybeSingle()
      if (!cancelled) setComplete(!!data)
    }
    load()
    window.scrollTo(0, 0)
    return () => { cancelled = true }
  }, [cert, id])

  async function toggleComplete() {
    if (!user || saving) return
    setSaving(true)
    const supabase = createClient()
    const { error } = complete
      ? await supabase.from('guide_progress').delete().eq('user_id', user.id).eq('cert', cert).eq('chapter_id', id)
      : await supabase.from('guide_progress').upsert({ user_id: user.id, cert, chapter_id: id })
    setSaving(false)
    if (error) { showToast('Could not save progress', 'error'); return }
    setComplete(!complete)
    if (!complete) showToast('Chapter marked complete')
  }

  if (!guide || !chapter) {
    return (
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>That chapter doesn&apos;t exist.</p>
        <Link href="/study-hub/guide" style={{ color: 'var(--accent-blue)', fontSize: '15px' }}>← Back to the study guide</Link>
      </div>
    )
  }

  const readyList = chapterList(cert).filter(c => c.ready !== false)
  const idx = readyList.findIndex(c => c.id === id)
  const prev = idx > 0 ? readyList[idx - 1] : null
  const next = idx >= 0 && idx < readyList.length - 1 ? readyList[idx + 1] : null
  const navLink = { color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '600', textDecoration: 'none' }

  if (chapter.ready === false) {
    return (
      <div style={{ maxWidth: '820px' }}>
        <Link href="/study-hub/guide" style={navLink}>← Study Guide</Link>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: '700', margin: '14px 0 8px' }}>{chapter.id} {chapter.title}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>This chapter is being written. Check back soon.</p>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '820px', paddingBottom: '72px' }}>
      <Link href="/study-hub/guide" style={navLink}>← Study Guide</Link>

      <div style={{ margin: '14px 0 22px' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
          {guide.title} · {chapter.domain}
        </div>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '28px', fontWeight: '700', margin: '0 0 10px', lineHeight: 1.25 }}>{chapter.id} {chapter.title}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: '0 0 6px', lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Exam objective:</strong> {chapter.objective}
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>About {chapter.minutes} minutes{complete && ' · ✓ Completed'}</p>
      </div>

      {chapter.sections.map((s, i) => (
        <section key={i} className="m-pad" style={CARD}>
          <h2 style={H2}>{s.heading}</h2>
          {s.blocks.map((b, j) => <Block key={j} b={b} />)}
        </section>
      ))}

      {chapter.tips?.length > 0 && <Callout title="💡 Exam tips" items={chapter.tips} color="var(--success)" />}
      {chapter.traps?.length > 0 && <Callout title="⚠️ Common traps" items={chapter.traps} color="var(--warning)" />}

      {chapter.keyTerms?.length > 0 && (
        <div className="m-pad" style={CARD}>
          <h2 style={H2}>Key terms</h2>
          <dl style={{ margin: 0 }}>
            {chapter.keyTerms.map(k => (
              <div key={k.term} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <dt style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', marginBottom: '3px' }}>{k.term}</dt>
                <dd style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.6 }}>{k.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <h2 style={{ ...H2, marginTop: '28px' }}>Check yourself</h2>
      <GuideQuiz cert={cert} subObjective={chapter.id} />

      <h2 style={{ ...H2, marginTop: '28px' }}>Practice it</h2>
      <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '28px' }}>
        {(chapter.labs ?? []).map(l => (
          <Link key={l.href} href={l.href} style={{ ...CARD, marginBottom: 0, textDecoration: 'none', display: 'block' }}>
            <div style={{ color: 'var(--accent-blue)', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>🖧 PACKET TRACER LAB</div>
            <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.5 }}>{l.label}</div>
          </Link>
        ))}
        <Link href={`/study-hub/flashcards/${cert}`} style={{ ...CARD, marginBottom: 0, textDecoration: 'none', display: 'block' }}>
          <div style={{ color: 'var(--accent-purple)', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>🃏 FLASHCARDS</div>
          <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.5 }}>Drill the {guide.title.split(' ')[0]} flashcard deck</div>
        </Link>
      </div>

      <div className="m-col" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '18px 0', borderTop: '1px solid var(--border)' }}>
        {prev ? <Link href={`/study-hub/guide/${cert}/${chapterSlug(prev.id)}`} style={navLink}>← {prev.id} {prev.title}</Link> : <span />}
        <button onClick={toggleComplete} disabled={!user || saving} aria-pressed={complete}
          style={{ padding: '11px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: '700', cursor: user ? 'pointer' : 'not-allowed',
            border: complete ? '1px solid var(--success)' : 'none', backgroundColor: complete ? 'transparent' : 'var(--success)', color: complete ? 'var(--success)' : '#0D0D0D' }}>
          {complete ? '✓ Completed — undo' : 'Mark chapter complete'}
        </button>
        {next ? <Link href={`/study-hub/guide/${cert}/${chapterSlug(next.id)}`} style={navLink}>{next.id} {next.title} →</Link> : <span />}
      </div>
    </div>
  )
}
