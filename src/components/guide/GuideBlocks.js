'use client'
import { useMemo, useState } from 'react'
import GuideDiagram from '@/components/guide/GuideDiagram'
import { RichText } from '@/components/guide/GuideTerms'
import dynamic from 'next/dynamic'
import QuestionText from '@/components/QuestionText'
import { isAnswered, scoreAnswer } from '@/lib/scoreAnswer'
import { toAnswerQuestion } from '@/data/guides'

const AnswerArea = dynamic(() => import('@/components/study/AnswerArea'), { ssr: false })

const P = { color: 'var(--text-primary)', fontSize: '16px', lineHeight: 1.75, margin: '0 0 14px' }
const BOX_LABEL = { fontSize: '12px', fontWeight: '700', letterSpacing: '0.6px', textTransform: 'uppercase', margin: '0 0 6px' }

function RowCards({ b }) {
  return (
    <div className="m-only" style={{ minWidth: 0 }}>
      {b.rows.map((r, i) => (
        <div key={i} style={{ border: '1px solid var(--border)', borderRadius: '10px', padding: '12px 14px', marginBottom: '8px', backgroundColor: 'var(--background)' }}>
          <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', marginBottom: '8px', lineHeight: 1.45 }}><RichText text={r[0]} /></div>
          {r.slice(1).map((cell, j) => (
            <div key={j} style={{ marginBottom: '8px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}><RichText text={b.head[j + 1]} /></div>
              <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.55 }}><RichText text={cell} /></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function Table({ b }) {
  const longest = Math.max(0, ...b.rows.flat().map(c => String(c).length))
  const cardsOnPhone = b.head.length > 3 || (b.head.length === 3 && longest > 45)
  return (
    <div style={{ margin: '0 0 16px', minWidth: 0 }}>
      {b.title && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '700', margin: '0 0 6px' }}><RichText text={b.title} /></div>}
      {cardsOnPhone && <RowCards b={b} />}
      <div className={cardsOnPhone ? 'm-hide' : undefined} style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: cardsOnPhone ? '560px' : '300px', fontSize: '14px' }}>
          <thead>
            <tr>{b.head.map((h, i) => <th key={i} style={{ textAlign: 'left', padding: '10px 12px', color: 'var(--text-secondary)', fontWeight: '700', borderBottom: '2px solid var(--border)', verticalAlign: 'bottom' }}><RichText text={h} /></th>)}</tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>{r.map((cell, j) => (
                <td key={j} style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', color: j === 0 ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: j === 0 ? '600' : '400', verticalAlign: 'top', lineHeight: 1.55, width: j === 0 && r.length === 2 && String(r[1]).length > 24 ? '40%' : undefined, whiteSpace: j === 0 && String(cell).length <= 24 ? 'nowrap' : 'normal' }}>
                  <RichText text={cell} />
                </td>
              ))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Callout({ icon, label, color, children }) {
  return (
    <div className="m-pad" style={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderLeft: `4px solid ${color}`, borderRadius: '10px', padding: '16px 18px', margin: '4px 0 18px', minWidth: 0 }}>
      <p style={{ ...BOX_LABEL, color }}><span aria-hidden="true">{icon} </span>{label}</p>
      {children}
    </div>
  )
}

function Drill({ b }) {
  const question = useMemo(() => toAnswerQuestion(b.question, ''), [b])
  const [answer, setAnswer] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const ready = isAnswered(question, answer)
  const correct = revealed && scoreAnswer(question, answer)
  return (
    <Callout icon="🧩" label="Try it" color="var(--warning)">
      <p style={{ color: 'var(--text-primary)', fontSize: '17px', fontWeight: '700', margin: '0 0 10px', lineHeight: 1.4 }}><RichText text={b.title} /></p>
      <QuestionText text={question.question} />
      <AnswerArea key={attempt} question={question} value={answer} onChange={setAnswer} revealed={revealed} explanationScope="all" />
      {revealed && <p role="status" style={{ color: correct ? 'var(--success)' : 'var(--warning)', fontSize: '15px', fontWeight: '700', margin: '12px 0 0' }}>{correct ? '✓ All correct' : '✗ Not quite. Check the explanation above.'}</p>}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
        {!revealed
          ? <button onClick={() => setRevealed(true)} disabled={!ready} style={{ backgroundColor: 'var(--accent-blue)', color: 'var(--on-accent)', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '14px', fontWeight: '600', cursor: ready ? 'pointer' : 'not-allowed', opacity: ready ? 1 : 0.5 }}>Check</button>
          : <button onClick={() => { setAnswer(null); setRevealed(false); setAttempt(a => a + 1) }} style={{ backgroundColor: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Try again</button>}
      </div>
    </Callout>
  )
}

export default function GuideBlock({ b }) {
  if (b.type === 'drill') return <Drill b={b} />
  if (b.type === 'p') return <p style={P}><RichText text={b.text} /></p>
  if (b.type === 'diagram') return <GuideDiagram name={b.name} />
  if (b.type === 'table') return <Table b={b} />
  if (b.type === 'list' || b.type === 'steps') {
    const Tag = b.type === 'steps' ? 'ol' : 'ul'
    return (
      <Tag style={{ margin: '0 0 14px', paddingLeft: '22px', listStyleType: b.type === 'steps' ? 'decimal' : 'disc' }}>
        {b.items.map((it, i) => <li key={i} style={{ ...P, margin: '0 0 10px', paddingLeft: '2px' }}><RichText text={it} /></li>)}
      </Tag>
    )
  }
  if (b.type === 'example') {
    return (
      <Callout icon="🔎" label="Example" color="var(--accent-blue)">
        <p style={{ color: 'var(--text-primary)', fontSize: '17px', fontWeight: '700', margin: '0 0 10px', lineHeight: 1.4 }}><RichText text={b.title} /></p>
        {b.blocks.map((inner, i) => <GuideBlock key={i} b={inner} />)}
      </Callout>
    )
  }
  if (b.type === 'analogy') {
    return (
      <Callout icon="💭" label="Think of it like this" color="var(--accent-purple)">
        <p style={{ ...P, margin: 0 }}><RichText text={b.text} /></p>
      </Callout>
    )
  }
  if (b.type === 'recap') {
    return (
      <Callout icon="🧠" label="What you just learned" color="var(--accent-blue)">
        <ul style={{ margin: 0, paddingLeft: '20px', listStyleType: 'disc' }}>
          {b.items.map((it, i) => <li key={i} style={{ ...P, margin: '0 0 6px' }}><RichText text={it} /></li>)}
        </ul>
      </Callout>
    )
  }
  if (b.type === 'note') {
    return (
      <Callout icon="📌" label="Key point" color="var(--success)">
        <p style={{ ...P, margin: 0 }}><RichText text={b.text} /></p>
      </Callout>
    )
  }
  return null
}
