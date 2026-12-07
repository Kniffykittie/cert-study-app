'use client'
import { useState } from 'react'
import AnswerArea from '@/components/study/AnswerArea'
import QuestionText from '@/components/QuestionText'
import { isAnswered, scoreAnswer } from '@/lib/scoreAnswer'

const PRIMARY = { backgroundColor: 'var(--accent-blue)', color: 'var(--on-accent)', border: 'none', borderRadius: '8px', padding: '11px 22px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }

export default function QuestionRunner({ questions, onDone, label = 'Question', finishLabel = 'See results' }) {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [results, setResults] = useState([])

  const q = questions[i]
  if (!q) return null
  const ready = isAnswered(q, answer)
  const last = i + 1 === questions.length

  function check() {
    setResults(r => [...r, { question: q, answer, correct: scoreAnswer(q, answer) }])
    setRevealed(true)
  }
  function next() {
    if (last) { onDone(results); return }
    setI(n => n + 1); setAnswer(null); setRevealed(false)
  }
  const result = revealed ? results[results.length - 1] : null

  return (
    <div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '10px' }}>{label} {i + 1} of {questions.length}</div>
      <QuestionText text={q.question} />
      <AnswerArea key={i} question={q} value={answer} onChange={setAnswer} revealed={revealed} explanationScope="all" />
      {result && (
        <p role="status" style={{ color: result.correct ? 'var(--success)' : 'var(--warning)', fontSize: '15px', fontWeight: '700', margin: '12px 0 0' }}>
          {result.correct ? '✓ Correct' : '✗ Not quite. Read the explanations above.'}
        </p>
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
        {!revealed
          ? <button onClick={check} disabled={!ready} style={{ ...PRIMARY, opacity: ready ? 1 : 0.5, cursor: ready ? 'pointer' : 'not-allowed' }}>Check answer</button>
          : <button onClick={next} style={{ ...PRIMARY, backgroundColor: 'var(--success)', color: '#0D0D0D' }}>{last ? finishLabel : 'Next →'}</button>}
      </div>
    </div>
  )
}
