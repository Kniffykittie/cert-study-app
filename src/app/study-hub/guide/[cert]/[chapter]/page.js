'use client'
import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { getGuide, getChapter, chapterList, chapterSlug, chapterFromSlug } from '@/data/guides'
import GuideBlock from '@/components/guide/GuideBlocks'
import GuideQuiz from '@/components/guide/GuideQuiz'
import { TermProvider, RichText, useGuideTerms } from '@/components/guide/GuideTerms'
import { showToast } from '@/components/Toast'

const H2 = { color: 'var(--text-primary)', fontSize: '21px', fontWeight: '700', margin: '0 0 14px', lineHeight: 1.3 }
const P = { color: 'var(--text-primary)', fontSize: '16px', lineHeight: 1.75, margin: '0 0 14px' }
const CARD = { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px 26px', marginBottom: '18px' }
const NAV_LINK = { color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '600', textDecoration: 'none' }

function Callout({ title, items, color }) {
  return (
    <div className="m-pad" style={{ ...CARD, borderLeft: `4px solid ${color}` }}>
      <h2 style={{ ...H2, color }}>{title}</h2>
      <ul style={{ margin: 0, paddingLeft: '22px', listStyleType: 'disc' }}>
        {items.map((t, i) => <li key={i} style={{ ...P, margin: '0 0 8px' }}><RichText text={t} /></li>)}
      </ul>
    </div>
  )
}

function PageKeys({ page, total, goTo }) {
  const { isOpen } = useGuideTerms()
  useEffect(() => {
    function onKey(e) {
      if (isOpen || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return
      if (e.key === 'ArrowRight' && page < total) goTo(page + 1)
      if (e.key === 'ArrowLeft' && page > 1) goTo(page - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, page, total, goTo])
  return null
}

function ChapterInner() {
  const params = useParams()
  const search = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const cert = params.cert
  const id = chapterFromSlug(params.chapter)
  const guide = getGuide(cert)
  const chapter = getChapter(cert, id)
  const [user, setUser] = useState(null)
  const [complete, setComplete] = useState(false)
  const [saving, setSaving] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)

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
    return () => { cancelled = true }
  }, [cert, id])

  const sections = chapter?.sections ?? []
  const total = sections.length + 1
  const requested = parseInt(search.get('p') ?? '1', 10)
  const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), total) : 1
  const isReview = page === total
  const pageTitle = n => (n === total ? 'Chapter review and quiz' : sections[n - 1]?.heading)

  function goTo(n) {
    setTocOpen(false)
    router.replace(`${pathname}?p=${n}`, { scroll: false })
    window.scrollTo({ top: 0 })
  }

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
        <Link href="/study-hub/guide" style={{ ...NAV_LINK, fontSize: '15px' }}>← Back to the study guide</Link>
      </div>
    )
  }

  if (chapter.ready === false) {
    return (
      <div style={{ maxWidth: '820px' }}>
        <Link href="/study-hub/guide" style={NAV_LINK}>← Study Guide</Link>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: '700', margin: '14px 0 8px' }}>{chapter.id} {chapter.title}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>This chapter is being written. Check back soon.</p>
      </div>
    )
  }

  const readyList = chapterList(cert).filter(c => c.ready !== false)
  const idx = readyList.findIndex(c => c.id === id)
  const prevChapter = idx > 0 ? readyList[idx - 1] : null
  const nextChapter = idx >= 0 && idx < readyList.length - 1 ? readyList[idx + 1] : null
  const section = isReview ? null : sections[page - 1]

  const pagerBtn = { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '3px', padding: '14px 16px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', cursor: 'pointer', textAlign: 'left', textDecoration: 'none' }
  const pagerHint = { color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }
  const pagerTitle = { color: 'var(--accent-blue)', fontSize: '15px', fontWeight: '600', lineHeight: 1.4 }

  return (
    <TermProvider glossary={guide.glossary}>
      <PageKeys page={page} total={total} goTo={goTo} />
      <div style={{ maxWidth: '820px', paddingBottom: '72px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <Link href="/study-hub/guide" style={NAV_LINK}>← Study Guide</Link>
          <button onClick={() => setTocOpen(o => !o)} aria-expanded={tocOpen} aria-controls="guide-toc"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '8px 14px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            ☰ Contents
          </button>
        </div>

        <div style={{ margin: '14px 0 16px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
            {guide.title} · {chapter.domain}
          </div>
          <h1 style={{ color: 'var(--text-primary)', fontSize: page === 1 ? '28px' : '22px', fontWeight: '700', margin: 0, lineHeight: 1.25 }}>
            {chapter.id} {chapter.title}{complete && <span style={{ color: 'var(--success)', fontSize: '15px', fontWeight: '600', marginLeft: '10px', whiteSpace: 'nowrap' }}>✓ Completed</span>}
          </h1>
        </div>

        {tocOpen && (
          <nav id="guide-toc" aria-label="Chapter contents" className="m-pad" style={{ ...CARD, padding: '12px' }}>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {Array.from({ length: total }, (_, i) => i + 1).map(n => (
                <li key={n}>
                  <button onClick={() => goTo(n)} aria-current={n === page ? 'page' : undefined}
                    style={{ width: '100%', display: 'flex', gap: '12px', alignItems: 'baseline', textAlign: 'left', padding: '10px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                      backgroundColor: n === page ? 'var(--background)' : 'transparent', color: n === page ? 'var(--accent-blue)' : 'var(--text-primary)', fontSize: '15px', fontWeight: n === page ? '700' : '500' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px', minWidth: '22px' }}>{n}</span>
                    <span>{pageTitle(n)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
          <div style={{ display: 'flex', gap: '3px', flex: 1, minWidth: 0 }}>
            {Array.from({ length: total }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => goTo(n)} aria-label={`Page ${n}: ${pageTitle(n)}`} aria-current={n === page ? 'page' : undefined}
                style={{ flex: 1, minWidth: 0, padding: '8px 0', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                <span style={{ display: 'block', height: '6px', borderRadius: '3px', backgroundColor: n <= page ? 'var(--accent-blue)' : 'var(--border)', opacity: n === page ? 1 : n < page ? 0.55 : 1 }} />
              </button>
            ))}
          </div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', whiteSpace: 'nowrap' }}>Page {page} of {total}</span>
        </div>

        {page === 1 && (
          <div className="m-pad" style={{ ...CARD, backgroundColor: 'var(--background)' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: '0 0 8px', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text-primary)' }}>Exam objective:</strong> {chapter.objective}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: '0 0 8px' }}>{total} pages · about {chapter.minutes} minutes</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0, lineHeight: 1.6 }}>
              Tap any <span style={{ color: 'var(--accent-purple)', fontWeight: '600', borderBottom: '1.5px dotted var(--accent-purple)' }}>highlighted term</span> for a quick definition. Use Next at the bottom of each page{' '}
              <span className="m-hide">(or your arrow keys) </span>to move through the chapter.
            </p>
          </div>
        )}

        {section && (
          <section className="m-pad" style={CARD}>
            <h2 style={H2}><RichText text={section.heading} /></h2>
            {section.blocks.map((b, j) => <GuideBlock key={j} b={b} />)}
          </section>
        )}

        {isReview && (
          <>
            <h2 style={{ ...H2, fontSize: '24px' }}>Chapter review</h2>
            {chapter.tips?.length > 0 && <Callout title="💡 Exam tips" items={chapter.tips} color="var(--success)" />}
            {chapter.traps?.length > 0 && <Callout title="⚠️ Common traps" items={chapter.traps} color="var(--warning)" />}

            {chapter.keyTerms?.length > 0 && (
              <div className="m-pad" style={CARD}>
                <h2 style={H2}>Key terms</h2>
                <dl style={{ margin: 0 }}>
                  {chapter.keyTerms.filter(k => guide.glossary?.[k]).map(k => (
                    <div key={k} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                      <dt style={{ fontSize: '15px', marginBottom: '3px' }}><RichText text={`[[${k}]]`} /></dt>
                      <dd style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.6 }}>{guide.glossary[k].def}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <h2 style={{ ...H2, marginTop: '28px' }}>Check yourself</h2>
            <GuideQuiz cert={cert} subObjective={chapter.id} />

            <h2 style={{ ...H2, marginTop: '28px' }}>Practice it</h2>
            <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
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

            <button onClick={toggleComplete} disabled={!user || saving} aria-pressed={complete}
              style={{ width: '100%', padding: '14px 22px', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: user ? 'pointer' : 'not-allowed', marginBottom: '18px',
                border: complete ? '1px solid var(--success)' : 'none', backgroundColor: complete ? 'transparent' : 'var(--success)', color: complete ? 'var(--success)' : '#0D0D0D' }}>
              {complete ? '✓ Chapter completed — tap to undo' : 'Mark chapter complete'}
            </button>
          </>
        )}

        <div className="m-col" style={{ display: 'flex', gap: '12px', alignItems: 'stretch' }}>
          {page > 1
            ? <button onClick={() => goTo(page - 1)} style={pagerBtn}><span style={pagerHint}>← Previous</span><span style={{ ...pagerTitle, color: 'var(--text-primary)' }}>{pageTitle(page - 1)}</span></button>
            : prevChapter
              ? <Link href={`/study-hub/guide/${cert}/${chapterSlug(prevChapter.id)}`} style={pagerBtn}><span style={pagerHint}>← Previous chapter</span><span style={{ ...pagerTitle, color: 'var(--text-primary)' }}>{prevChapter.id} {prevChapter.title}</span></Link>
              : <span className="m-hide" style={{ flex: 1 }} />}
          {!isReview
            ? <button onClick={() => goTo(page + 1)} style={{ ...pagerBtn, textAlign: 'right', alignItems: 'flex-end', borderColor: 'var(--accent-blue)' }}><span style={pagerHint}>Next →</span><span style={pagerTitle}>{pageTitle(page + 1)}</span></button>
            : nextChapter
              ? <Link href={`/study-hub/guide/${cert}/${chapterSlug(nextChapter.id)}`} style={{ ...pagerBtn, textAlign: 'right', alignItems: 'flex-end', borderColor: 'var(--accent-blue)' }}><span style={pagerHint}>Next chapter →</span><span style={pagerTitle}>{nextChapter.id} {nextChapter.title}</span></Link>
              : <Link href="/study-hub/guide" style={{ ...pagerBtn, textAlign: 'right', alignItems: 'flex-end' }}><span style={pagerHint}>Done</span><span style={pagerTitle}>Back to all chapters</span></Link>}
        </div>
      </div>
    </TermProvider>
  )
}

export default function GuideChapterPage() {
  return <Suspense><ChapterInner /></Suspense>
}
