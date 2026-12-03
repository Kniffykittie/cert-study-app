'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { fillTemplate } from '@/lib/fillTemplate'
import { isAnswered, scoreAnswer } from '@/lib/scoreAnswer'
import AnswerArea from '@/components/study/AnswerArea'
import QuestionText from '@/components/QuestionText'
import QuestionExhibit from '@/components/QuestionExhibit'

const MAX_QUESTIONS = 5

export default function GuideQuiz({ cert, subObjective }) {
  const [questions, setQuestions] = useState(null)
  const [started, setStarted] = useState(false)
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const supabase = createClient()
      const { data } = await supabase.from('question_templates').select('*')
        .eq('cert', cert).eq('sub_objective', subObjective).eq('is_retired', false)
      if (cancelled) return
      const pool = (data ?? []).sort(() => Math.random() - 0.5).slice(0, MAX_QUESTIONS)
      setQuestions(pool.map(fillTemplate))
    }
    load()
    return () => { cancelled = true }
  }, [cert, subObjective])

  function restart() {
    setQuestions(qs => [...qs].sort(() => Math.random() - 0.5))
    setI(0); setAnswer(null); setRevealed(false); setCorrectCount(0); setStarted(true)
  }

  const box = { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }
  const primaryBtn = { backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '11px 22px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }

  if (questions === null) return <div className="m-pad" style={box}><p style={{ color: 'var(--text-secondary)', margin: 0 }}>Loading questions…</p></div>
  if (questions.length === 0) return <div className="m-pad" style={box}><p style={{ color: 'var(--text-secondary)', margin: 0 }}>Practice questions for this chapter are coming soon.</p></div>

  if (!started) {
    return (
      <div className="m-pad" style={box}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: '0 0 14px', lineHeight: 1.6 }}>
          {questions.length} question{questions.length === 1 ? '' : 's'} on this chapter, with an explanation for every answer. Nothing is recorded — use it to check yourself.
        </p>
        <button onClick={() => setStarted(true)} style={primaryBtn}>Start Check →</button>
      </div>
    )
  }

  if (i >= questions.length) {
    const pct = Math.round((correctCount / questions.length) * 100)
    const color = pct >= 80 ? 'var(--success)' : pct >= 60 ? 'var(--warning)' : 'var(--error)'
    return (
      <div className="m-pad" style={box}>
        <div style={{ color, fontSize: '28px', fontWeight: '800', marginBottom: '4px' }}>{correctCount}/{questions.length}</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: '0 0 14px', lineHeight: 1.6 }}>
          {pct >= 80 ? 'Solid — you know this chapter.' : 'Worth another read of the sections you missed before moving on.'}
        </p>
        <button onClick={restart} style={primaryBtn}>Try Again</button>
      </div>
    )
  }

  const q = questions[i]
  function check() {
    if (scoreAnswer(q, answer)) setCorrectCount(c => c + 1)
    setRevealed(true)
  }
  function next() {
    setI(n => n + 1); setAnswer(null); setRevealed(false)
  }

  return (
    <div className="m-pad" style={box}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '10px' }}>Question {i + 1} of {questions.length}</div>
      <QuestionText text={q.question} />
      <QuestionExhibit exhibit={q.exhibit} />
      <AnswerArea question={q} value={answer} onChange={setAnswer} revealed={revealed} explanationScope="all" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
        {!revealed
          ? <button onClick={check} disabled={!isAnswered(q, answer)} style={{ ...primaryBtn, opacity: isAnswered(q, answer) ? 1 : 0.5, cursor: isAnswered(q, answer) ? 'pointer' : 'not-allowed' }}>Check Answer</button>
          : <button onClick={next} style={{ ...primaryBtn, backgroundColor: 'var(--success)', color: '#0D0D0D' }}>{i + 1 === questions.length ? 'See Score' : 'Next →'}</button>}
      </div>
    </div>
  )
}
