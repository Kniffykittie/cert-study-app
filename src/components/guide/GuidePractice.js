'use client'
import { useMemo, useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toAnswerQuestion, pageNumberOf } from '@/data/guides'
import { RichText, useGuideTerms } from '@/components/guide/GuideTerms'
import QuestionRunner from '@/components/guide/QuestionRunner'
import useEscapeKey from '@/lib/useEscapeKey'
import { showToast } from '@/components/Toast'

const CARD = { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '22px 24px', marginBottom: '18px' }
const H3 = { color: 'var(--text-primary)', fontSize: '18px', fontWeight: '700', margin: '0 0 8px' }
const BODY = { color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65, margin: '0 0 14px' }
const PRIMARY = { backgroundColor: 'var(--accent-blue)', color: 'var(--on-accent)', border: 'none', borderRadius: '8px', padding: '11px 22px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }
const GHOST = { backgroundColor: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }
const LINK_BTN = { background: 'none', border: 'none', padding: 0, color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '600', cursor: 'pointer', textAlign: 'left' }

function pageLabel(chapter, id) {
  const n = pageNumberOf(chapter, id)
  const s = chapter.sections.find(x => x.id === id)
  return n ? `page ${n}: ${s.heading}` : ''
}

export function PreTest({ chapter, goToSection }) {
  const [stage, setStage] = useState('intro')
  const [results, setResults] = useState([])
  const questions = useMemo(() => (chapter.pretest ?? []).map(q => toAnswerQuestion(q, chapter.domain)), [chapter])
  if (!questions.length) return null
  const score = results.filter(r => r.correct).length

  return (
    <div className="m-pad" style={{ ...CARD, borderLeft: '4px solid var(--accent-purple)' }}>
      <h2 style={{ ...H3, color: 'var(--accent-purple)' }}>🧭 What do you already know?</h2>
      {stage === 'intro' && (
        <>
          <p style={BODY}>
            A {questions.length}-question warm-up before you start. <strong style={{ color: 'var(--text-primary)' }}>Don&apos;t worry if you don&apos;t know these yet. That&apos;s exactly what this chapter will teach you.</strong> Your answers aren&apos;t recorded. At the end you&apos;ll see which pages cover what you missed, and which ones you can skim.
          </p>
          <div className="m-col" style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setStage('run')} style={PRIMARY}>Start the warm-up</button>
            <button onClick={() => setStage('skipped')} style={GHOST}>Skip, start reading</button>
          </div>
        </>
      )}
      {stage === 'skipped' && <p style={{ ...BODY, margin: 0 }}>No problem. You can come back to the warm-up any time from page 1. <button onClick={() => setStage('intro')} style={LINK_BTN}>Take it now</button></p>}
      {stage === 'run' && <QuestionRunner questions={questions} label="Warm-up question" finishLabel="See what to focus on" onDone={r => { setResults(r); setStage('done') }} />}
      {stage === 'done' && (
        <>
          <p style={{ ...BODY, color: 'var(--text-primary)' }}>
            You got <strong>{score} of {questions.length}</strong>.{' '}
            {score === questions.length
              ? 'You already know the basics. Read on anyway: the exam goes deeper than these warm-up questions, and the examples will sharpen what you know.'
              : score === 0
                ? 'That is completely normal before reading the chapter. Everything below is taught step by step.'
                : 'A good start. The pages listed below teach the parts you missed.'}
          </p>
          <ul style={{ listStyle: 'none', margin: '0 0 14px', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {results.map((r, i) => (
              <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'baseline', fontSize: '14px', lineHeight: 1.5 }}>
                <span aria-hidden="true" style={{ color: r.correct ? 'var(--success)' : 'var(--warning)', fontWeight: '700' }}>{r.correct ? '✓' : '→'}</span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {r.correct ? 'You already know this. You can skim ' : 'You\'ll learn this on '}
                  <button onClick={() => goToSection(r.question.page)} style={LINK_BTN}>{pageLabel(chapter, r.question.page)}</button>
                </span>
              </li>
            ))}
          </ul>
          <button onClick={() => { setResults([]); setStage('run') }} style={GHOST}>Take it again</button>
        </>
      )}
    </div>
  )
}

export function PageCheck({ section, chapter }) {
  const [stage, setStage] = useState('intro')
  const [results, setResults] = useState([])
  const questions = useMemo(() => (section.check ?? []).map(q => toAnswerQuestion(q, chapter.domain)), [section, chapter])
  if (!questions.length) return null
  const allRight = results.length && results.every(r => r.correct)

  return (
    <div className="m-pad" style={{ ...CARD, borderLeft: '4px solid var(--success)' }}>
      <h2 style={{ ...H3, color: 'var(--success)' }}>✅ Quick check</h2>
      {stage === 'intro' && (
        <>
          <p style={BODY}>{questions.length === 1 ? 'One question' : `${questions.length} questions`} on this page before you move on. Answering from memory is one of the best ways to make it stick.</p>
          <button onClick={() => setStage('run')} style={PRIMARY}>Check myself</button>
        </>
      )}
      {stage === 'run' && <QuestionRunner questions={questions} label="Check" finishLabel="Done" onDone={r => { setResults(r); setStage('done') }} />}
      {stage === 'done' && (
        <>
          <p style={{ ...BODY, color: allRight ? 'var(--success)' : 'var(--text-primary)' }}>
            {allRight ? '✓ Nice work. You\'re ready for the next page.' : 'Worth another look at this page before you move on. The explanations point to the part to reread.'}
          </p>
          <button onClick={() => { setResults([]); setStage('run') }} style={GHOST}>Try again</button>
        </>
      )}
    </div>
  )
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export function ChapterQuiz({ cert, chapter, progress, onSaved, goToSection }) {
  const [stage, setStage] = useState('intro')
  const [results, setResults] = useState([])
  const [saving, setSaving] = useState(false)
  const startedAt = useRef(null)
  const build = () => shuffle((chapter.quiz ?? []).map(q => toAnswerQuestion(q, chapter.domain)))
  const [questions, setQuestions] = useState(build)
  if (!questions.length) return null
  const PASS = 80

  async function save(res) {
    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setSaving(false); showToast('Signed out — your score was not saved', 'error'); return }
    const correct = res.filter(r => r.correct).length
    const pct = Math.round((correct / res.length) * 100)
    const duration = startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : null
    const { data: session } = await supabase.from('test_sessions').insert({
      user_id: user.id, cert, mode: 'guide', total_questions: res.length, correct, score_pct: pct, duration_seconds: duration,
    }).select().single()
    if (session) {
      const { error } = await supabase.from('question_answers').insert(res.map(({ question: q, answer, correct: ok }) => ({
        session_id: session.id, user_id: user.id, cert, topic: chapter.domain,
        question_text: q.question,
        correct_answer: q.correct ?? (q.correct_answers ? JSON.stringify(q.correct_answers) : ''),
        user_answer: Array.isArray(answer) ? JSON.stringify(answer) : (answer ?? ''),
        is_correct: ok,
        question_snapshot: ok ? null : { question: q.question, options: q.options, correct: q.correct, correct_answers: q.correct_answers ?? null, question_type: q.question_type, type_payload: q.type_payload ?? null, rationale: q.rationale ?? null, topic: chapter.domain, explanations: q.explanations ?? {}, exhibit: null },
      })))
      if (error) showToast('Some answers couldn\'t be saved to your history', 'error')
      await supabase.rpc('upsert_topic_performance', { p_user_id: user.id, p_cert: cert, p_topic: chapter.domain, p_total: res.length, p_correct: correct })
    }
    const best = Math.max(progress?.best_score ?? 0, pct)
    const row = { user_id: user.id, cert, chapter_id: chapter.id, best_score: best, updated_at: new Date().toISOString() }
    if (pct >= PASS && !progress?.completed_at) row.completed_at = new Date().toISOString()
    const { error: progErr } = await supabase.from('guide_progress').upsert(row)
    setSaving(false)
    if (progErr || !session) { showToast('Couldn\'t save your quiz result — check your connection', 'error'); return }
    onSaved({ ...progress, ...row })
    window.dispatchEvent(new Event('guideprogresschange'))
    if (pct >= PASS && !progress?.completed_at) showToast('Chapter complete!')
  }

  const score = results.filter(r => r.correct).length
  const pct = results.length ? Math.round((score / results.length) * 100) : 0
  const missedPages = [...new Set(results.filter(r => !r.correct).map(r => r.question.page).filter(Boolean))]
    .sort((a, b) => pageNumberOf(chapter, a) - pageNumberOf(chapter, b))

  return (
    <div className="m-pad" style={{ ...CARD, borderLeft: '4px solid var(--accent-blue)' }}>
      <h2 style={{ ...H3, color: 'var(--accent-blue)' }}>📝 Chapter quiz</h2>
      {stage === 'intro' && (
        <>
          <p style={BODY}>
            {questions.length} questions covering the whole chapter. Score <strong style={{ color: 'var(--text-primary)' }}>{PASS}% or higher</strong> to complete it. Your answers count toward your Network+ progress, and anything you miss is linked back to the page that teaches it.
            {progress?.best_score != null && <> Your best so far: <strong style={{ color: 'var(--text-primary)' }}>{progress.best_score}%</strong>.</>}
          </p>
          <button onClick={() => { startedAt.current = Date.now(); setStage('run') }} style={PRIMARY}>{progress?.best_score != null ? 'Retake the quiz' : 'Start the quiz'}</button>
        </>
      )}
      {stage === 'run' && <QuestionRunner questions={questions} label="Question" finishLabel="See my score" onDone={r => { setResults(r); setStage('done'); save(r) }} />}
      {stage === 'done' && (
        <>
          <div style={{ color: pct >= PASS ? 'var(--success)' : 'var(--warning)', fontSize: '30px', fontWeight: '800', marginBottom: '4px' }}>{score}/{results.length} · {pct}%</div>
          <p style={{ ...BODY, color: 'var(--text-primary)' }}>
            {pct >= PASS ? '✓ Passed. This chapter is complete.' : `Not quite ${PASS}% yet. Review the pages below, then retake the quiz. You'll get the questions in a new order.`}
            {saving && ' Saving…'}
          </p>
          {missedPages.length > 0 && (
            <>
              <p style={{ ...BODY, margin: '0 0 8px', fontWeight: '700', color: 'var(--text-primary)' }}>Review these pages:</p>
              <ul style={{ margin: '0 0 14px', paddingLeft: '20px', listStyleType: 'disc' }}>
                {missedPages.map(p => (
                  <li key={p} style={{ marginBottom: '6px' }}><button onClick={() => goToSection(p)} style={LINK_BTN}>{pageLabel(chapter, p)}</button></li>
                ))}
              </ul>
            </>
          )}
          <button onClick={() => { setResults([]); setQuestions(build()); startedAt.current = Date.now(); setStage('run') }} style={GHOST}>Retake the quiz</button>
        </>
      )}
    </div>
  )
}

export function CoverageMap({ chapter, goToSection, collapsible = false }) {
  const [open, setOpen] = useState(!collapsible)
  if (!chapter.objectives?.length) return null
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} aria-expanded="false" style={{ ...GHOST, width: '100%', textAlign: 'left', marginBottom: '18px' }}>
        🎯 See which pages cover each official exam objective ▾
      </button>
    )
  }
  const Row = ({ title, pages }) => (
    <li style={{ display: 'flex', gap: '10px', alignItems: 'baseline', padding: '8px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
      <span aria-hidden="true" style={{ color: 'var(--success)', fontWeight: '700' }}>✓</span>
      <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '600', minWidth: '170px' }}>{title}</span>
      <span style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {pages.map(p => (
          <button key={p} onClick={() => goToSection(p)} aria-label={`Go to ${pageLabel(chapter, p)}`}
            style={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '14px', padding: '3px 10px', color: 'var(--accent-blue)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            p{pageNumberOf(chapter, p)}
          </button>
        ))}
      </span>
    </li>
  )
  return (
    <div className="m-pad" style={CARD}>
      <h2 style={H3}>🎯 Exam objective coverage</h2>
      <p style={{ ...BODY, fontSize: '14px' }}>Every bullet in the official objective, and the pages that teach it. Tap a page to jump there.</p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {chapter.objectives.map(o => <Row key={o.bullet} title={o.bullet} pages={o.pages} />)}
      </ul>
      {chapter.supporting?.length > 0 && (
        <>
          <p style={{ ...BODY, fontSize: '13px', fontWeight: '700', margin: '14px 0 2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Also covered</p>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {chapter.supporting.map(o => <Row key={o.topic} title={o.topic} pages={o.pages} />)}
          </ul>
        </>
      )}
    </div>
  )
}

export function ChapterFlashcards({ chapter }) {
  const { glossary } = useGuideTerms()
  const all = useMemo(() => (chapter.keyTerms ?? []).filter(k => glossary[k]), [chapter, glossary])
  const [deck, setDeck] = useState(all)
  const [flipped, setFlipped] = useState(false)
  if (!all.length) return null
  const current = deck[0] ? glossary[deck[0]] : null

  function gotIt() { setFlipped(false); setDeck(d => d.slice(1)) }
  function again() { setFlipped(false); setDeck(d => [...d.slice(1), d[0]]) }

  return (
    <div className="m-pad" style={CARD}>
      <h2 style={H3}>🃏 Key-term flashcards</h2>
      <p style={{ ...BODY, fontSize: '14px' }}>Say the meaning out loud before you flip. Cards you mark &quot;Again&quot; come back at the end of the deck. {all.length - deck.length} of {all.length} done.</p>
      {current ? (
        <>
          <div role="button" tabIndex={0} aria-pressed={flipped} aria-label={flipped ? `Definition of ${current.term}` : `${current.term}. Tap to flip`}
            onClick={() => setFlipped(f => !f)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) } }}
            style={{ minHeight: '150px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px', borderRadius: '12px', cursor: 'pointer',
              border: `2px solid ${flipped ? 'var(--accent-purple)' : 'var(--border)'}`, backgroundColor: 'var(--background)', marginBottom: '12px' }}>
            {!flipped
              ? <><div style={{ color: 'var(--text-primary)', fontSize: '21px', fontWeight: '700' }}>{current.term}</div><div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '8px' }}>Tap to flip</div></>
              : <><div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6 }}>{current.def}</div>{current.example && <div style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, marginTop: '10px' }}>Example: {current.example}</div>}</>}
          </div>
          {flipped && (
            <div className="m-col" style={{ display: 'flex', gap: '10px' }}>
              <button onClick={again} style={{ ...GHOST, flex: 1 }}>↺ Again</button>
              <button onClick={gotIt} style={{ ...PRIMARY, flex: 1, backgroundColor: 'var(--success)', color: '#0D0D0D' }}>✓ Got it</button>
            </div>
          )}
        </>
      ) : (
        <div>
          <p style={{ ...BODY, color: 'var(--success)', fontWeight: '700' }}>✓ All {all.length} terms done.</p>
          <button onClick={() => { setDeck(all); setFlipped(false) }} style={GHOST}>Go through them again</button>
        </div>
      )}
    </div>
  )
}

function stripMarkup(text, glossary) {
  return String(text)
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, (_, id) => glossary[id]?.term ?? id)
    .replace(/\*\*/g, '').replace(/`/g, '')
}

export function pagePlainText(section, glossary) {
  const out = []
  const walk = blocks => blocks.forEach(b => {
    if (b.text) out.push(b.text)
    if (b.items) out.push(...b.items)
    if (b.type === 'table') out.push(...b.rows.map(r => r.join(' | ')))
    if (b.type === 'example') { out.push(`Example: ${b.title}`); walk(b.blocks) }
  })
  walk(section.blocks)
  return stripMarkup(out.join('\n'), glossary)
}

export function PageActions({ cert, chapter, section, pageNumber }) {
  const { glossary } = useGuideTerms()
  const [reportOpen, setReportOpen] = useState(false)

  function explain() {
    const heading = stripMarkup(section.heading, glossary)
    const context = pagePlainText(section, glossary).slice(0, 1400)
    window.dispatchEvent(new CustomEvent('ask-tutor', {
      detail: {
        label: `🤔 Explain "${heading}" differently`,
        message: `I'm studying for Network+ with my study guide, chapter ${chapter.id} (${chapter.title}), page "${heading}". The way it's explained isn't clicking for me. Please explain the main ideas of this page a different way: use a simple real-world analogy, then a short concrete example, then three key points to remember for the exam. Here is the page I'm reading:\n\n${context}`,
      },
    }))
  }

  return (
    <div className="m-col" style={{ display: 'flex', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' }}>
      <button onClick={explain} style={GHOST}>🤔 Explain this differently</button>
      <button onClick={() => setReportOpen(true)} style={{ ...GHOST, color: 'var(--text-secondary)' }}>⚑ Report a problem with this page</button>
      {reportOpen && <ReportProblem cert={cert} chapter={chapter} section={section} pageNumber={pageNumber} onClose={() => setReportOpen(false)} />}
    </div>
  )
}

function ReportProblem({ cert, chapter, section, pageNumber, onClose }) {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  useEscapeKey(onClose)

  async function submit() {
    const text = message.trim().slice(0, 2000)
    if (!text || sending) return
    setSending(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setSending(false); showToast('Please sign in again to send a report', 'error'); return }
    const { error } = await supabase.from('guide_feedback').insert({
      user_id: user.id, cert, chapter_id: chapter.id, page: pageNumber, page_title: String(section?.heading ?? 'Chapter review').slice(0, 200), message: text,
    })
    setSending(false)
    if (error) { showToast('Couldn\'t send your report — try again', 'error'); return }
    showToast('Thanks! Your report was sent.')
    onClose()
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 600, padding: '16px' }}>
      <div role="dialog" aria-modal="true" aria-label="Report a problem with this page" onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px 22px' }}>
        <h2 style={{ ...H3, marginBottom: '6px' }}>⚑ Report a problem</h2>
        <p style={{ ...BODY, fontSize: '14px' }}>Chapter {chapter.id}, page {pageNumber}. Something wrong, confusing, or out of date? Tell us what you noticed.</p>
        <label htmlFor="guide-report" style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>What&apos;s the problem?</label>
        <textarea id="guide-report" value={message} onChange={e => setMessage(e.target.value.slice(0, 2000))} rows={5} autoFocus
          placeholder="For example: the second example says port 80, but the step above says 443."
          style={{ width: '100%', boxSizing: 'border-box', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 12px', color: 'var(--text-primary)', fontSize: '15px', fontFamily: 'inherit', lineHeight: 1.5, resize: 'vertical' }} />
        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textAlign: 'right', margin: '4px 0 12px' }}>{message.length}/2000</div>
        <div className="m-col" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={GHOST}>Cancel</button>
          <button onClick={submit} disabled={!message.trim() || sending} style={{ ...PRIMARY, opacity: message.trim() ? 1 : 0.5 }}>{sending ? 'Sending…' : 'Send report'}</button>
        </div>
      </div>
    </div>
  )
}

export { RichText }
