'use client'
import { useState, useRef, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import BookmarkModal from '@/components/BookmarkModal'
import QuestionExhibit from '@/components/QuestionExhibit'
import QuestionText from '@/components/QuestionText'
import AnswerArea from '@/components/study/AnswerArea'
import { scoreAnswer, isAnswered } from '@/lib/scoreAnswer'
import { showToast } from '@/components/Toast'
import FloatingReferencePanel from '@/components/FloatingReferencePanel'

const DOMAINS = {
  ccna: [
    { id: '1.0', name: 'Network Fundamentals', weight: 20 },
    { id: '2.0', name: 'Network Access', weight: 20 },
    { id: '3.0', name: 'IP Connectivity', weight: 25 },
    { id: '4.0', name: 'IP Services', weight: 10 },
    { id: '5.0', name: 'Security Fundamentals', weight: 15 },
    { id: '6.0', name: 'Automation & Programmability', weight: 10 },
  ],
  'network-plus': [
    { id: '1.0', name: 'Networking Concepts', weight: 23 },
    { id: '2.0', name: 'Network Implementation', weight: 20 },
    { id: '3.0', name: 'Network Operations', weight: 19 },
    { id: '4.0', name: 'Network Security', weight: 14 },
    { id: '5.0', name: 'Network Troubleshooting', weight: 24 },
  ],
  'security-plus': [
    { id: '1.0', name: 'General Security Concepts', weight: 12 },
    { id: '2.0', name: 'Threats, Vulnerabilities & Mitigations', weight: 22 },
    { id: '3.0', name: 'Security Architecture', weight: 18 },
    { id: '4.0', name: 'Security Operations', weight: 28 },
    { id: '5.0', name: 'Security Program Management & Oversight', weight: 20 },
  ],
}

const domainKey = d => `${d.id} ${d.name}`
const CERT_LABELS = { ccna: 'CCNA', 'network-plus': 'Network+', 'security-plus': 'Security+', mixed: 'Mixed — All Certs' }
const CERT_COLORS = { ccna: 'var(--accent-blue)', 'network-plus': 'var(--accent-purple)', 'security-plus': 'var(--error)', mixed: 'var(--success)' }
const COUNTS = [10, 25, 50]
const letters = ['A', 'B', 'C', 'D']
const REAL_EXAM = {
  ccna: { questions: 110, minutes: 120 },
  'network-plus': { questions: 90, minutes: 90 },
  'security-plus': { questions: 90, minutes: 90 },
}

// Raw-% equivalents of the scaled passing scores (CompTIA/Cisco don't publish exact scaling — these approximate)
const PASS_THRESHOLD = { ccna: 82.5, 'network-plus': 80, 'security-plus': 83.3, mixed: 82 }

// Display helpers for answers (letter for MC, array for multi/ordering, term→def for matching)
function fmtAnswer(a, q) {
  const type = q?.question_type || 'mc'
  if (type === 'cli') return Array.isArray(a) && a.some(l => (l || '').trim()) ? 'see terminal' : 'No answer'
  if (type === 'ordering') return Array.isArray(a) && a.length ? a.join(' → ') : 'No answer'
  if (type === 'matching') return Array.isArray(a) && a.some(x => x != null) ? 'see below' : 'No answer'
  if (Array.isArray(a)) return a.length ? [...a].sort().join(', ') : 'No answer'
  return a || 'No answer'
}
function correctDisplay(q) {
  if (q.question_type === 'cli') return (q.type_payload?.goal || []).map(g => g.cmd).join('; ')
  if (q.question_type === 'ordering') return (q.type_payload?.items || []).join(' → ')
  if (q.question_type === 'matching') return (q.type_payload?.terms || []).map((t, i) => `${t} = ${q.type_payload.defs[i]}`).join('; ')
  if (q.question_type === 'multi') return [...(q.correct_answers || [])].sort().join(', ')
  return q.correct
}
function explForResult(q) {
  if (q.question_type === 'ordering' || q.question_type === 'matching' || q.question_type === 'cli') return q.rationale || null
  if (q.question_type === 'multi') {
    const parts = (q.correct_answers || []).map(l => q.explanations?.[l]).filter(Boolean)
    return parts.length ? parts.join(' ') : null
  }
  return q.explanations?.[q.correct] || null
}

// Honest pass-likelihood estimate: accuracy weighted by official domain %, vs the pass threshold.
// Returns null when there isn't enough signal to be meaningful.
function passEstimate(cert, domainBreakdown) {
  const domains = DOMAINS[cert]
  if (!domains) return null
  const covered = Object.entries(domainBreakdown)
    .map(([topic, s]) => ({ w: domains.find(d => `${d.id} ${d.name}` === topic)?.weight, acc: s.correct / s.total, total: s.total }))
    .filter(d => d.w != null)
  if (!covered.length) return null
  const totalSample = covered.reduce((s, d) => s + d.total, 0)
  const weighted = covered.reduce((s, d) => s + d.w * d.acc, 0) / covered.reduce((s, d) => s + d.w, 0) * 100
  const threshold = PASS_THRESHOLD[cert] ?? 82
  const domainsCovered = covered.length
  const totalDomains = domains.length
  return { weighted: Math.round(weighted), threshold, totalSample, domainsCovered, totalDomains }
}

// Overlap domains used for Mixed mode — maps each cert to its shared-topic domains
const MIXED_DOMAINS = {
  ccna: ['1.0 Network Fundamentals', '3.0 IP Connectivity', '5.0 Security Fundamentals'],
  'network-plus': ['1.0 Networking Concepts', '4.0 Network Security', '5.0 Network Troubleshooting'],
  'security-plus': ['1.0 General Security Concepts', '2.0 Threats, Vulnerabilities & Mitigations', '3.0 Security Architecture'],
}

function ChatPanel({ cert, question, topic, options, isMobile, isOpen, onClose }) {
  const [messages, setMessages] = useState([{ role: 'assistant', text: "Ask me anything about this question or topic. I won't give away the answer, but I can help you understand the concepts." }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  async function send() {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setLoading(true)
    try {
      const res = await fetch('/api/test-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, cert, topic, question, options })
      })
      const data = await res.json().catch(() => ({}))
      const text = res.ok && data.reply ? data.reply : (data.error || 'Something went wrong. Try again.')
      setMessages(prev => [...prev, { role: 'assistant', text }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Something went wrong. Try again.' }])
    }
    setLoading(false)
  }

  const panelStyle = isMobile
    ? { position: 'fixed', bottom: 0, left: 0, right: 0, height: '60vh', borderRadius: '14px 14px 0 0', zIndex: 900, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderTop: '1px solid var(--border)', transform: isOpen ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.25s ease' }
    : { width: '320px', minWidth: '320px', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }

  return (
    <>
      {isMobile && isOpen && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 899 }} />}
      <div style={panelStyle}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'var(--accent-blue)', fontSize: '13px', fontWeight: '600' }}>Tutor Chat</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px' }}>Ask about this question — no spoilers</div>
          </div>
          {isMobile && <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '20px', cursor: 'pointer', lineHeight: 1, padding: '4px' }}>✕</button>}
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '85%', padding: '8px 12px', borderRadius: '8px', backgroundColor: m.role === 'user' ? 'var(--accent-blue)' : 'var(--background)', color: m.role === 'user' ? '#E8E8E8' : 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.5' }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'var(--background)', color: 'var(--text-secondary)', fontSize: '13px' }}>Thinking...</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div style={{ padding: '10px', borderTop: '1px solid var(--border)', display: 'flex', gap: '8px' }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask a question..."
            style={{ flex: 1, backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '6px', padding: '8px 12px', color: 'var(--text-primary)', fontSize: '13px', outline: 'none' }} />
          <button onClick={send} disabled={!input.trim() || loading}
            style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '6px', padding: '8px 14px', fontSize: '13px', fontWeight: '600', cursor: !input.trim() || loading ? 'not-allowed' : 'pointer', opacity: !input.trim() || loading ? 0.5 : 1 }}>
            Send
          </button>
        </div>
      </div>
    </>
  )
}

function useTimer(initialSeconds, onExpire) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const intervalRef = useRef(null)
  const secondsRef = useRef(initialSeconds)
  // Keep the latest onExpire so the interval (bound once) fires the current
  // closure — otherwise a timeout saves the initial (empty) answers.
  const onExpireRef = useRef(onExpire)
  useEffect(() => { onExpireRef.current = onExpire }, [onExpire])

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft(s => {
        const next = s <= 1 ? 0 : s - 1
        secondsRef.current = next
        if (next === 0) { clearInterval(intervalRef.current); onExpireRef.current() }
        return next
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [])

  const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0')
  const s = (secondsLeft % 60).toString().padStart(2, '0')
  const urgent = secondsLeft <= 300
  return { display: `${m}:${s}`, urgent, secondsLeft, secondsRef }
}

function RealExam({ cert, questions, answers, setAnswers, current, setCurrent, saving, onTimeout, onSubmit, onPause, initialSeconds, templateBar, liveSecondsRef }) {
  const { display, urgent, secondsRef } = useTimer(initialSeconds ?? REAL_EXAM[cert].minutes * 60, onTimeout)
  const q = questions[current]
  const isLast = current === questions.length - 1
  // Mirror the live remaining seconds up so the navigate-away localStorage
  // snapshot can restore the clock where the user left it (not full time).
  useEffect(() => { if (liveSecondsRef) liveSecondsRef.current = secondsRef.current })

  return (
    <div>
      <div className="m-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
            <h1 style={{ color: 'var(--accent-blue)', fontSize: '20px', fontWeight: '700' }}>{CERT_LABELS[cert]} Real Exam</h1>
            <span style={{ backgroundColor: 'rgba(204,0,0,0.15)', border: '1px solid var(--error-border)', color: 'var(--error)', fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '4px' }}>REAL EXAM</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Question {current + 1} of {questions.length}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px 16px', flexWrap: 'wrap', minWidth: 0 }}>
          {templateBar}
          <div className="m-only" style={{ width: '100%', height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((current + 1) / questions.length) * 100}%`, backgroundColor: 'var(--accent-blue)' }} />
          </div>
          <div className="m-hide" style={{ display: 'flex', gap: '3px', flexWrap: 'wrap', maxWidth: '220px' }}>
            {questions.map((_, i) => (
              <div key={i} style={{ width: '16px', height: '16px', borderRadius: '3px', backgroundColor: i === current ? 'var(--accent-blue)' : i < current ? 'var(--success)' : 'var(--border)', opacity: i <= current ? 1 : 0.3 }} />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ backgroundColor: urgent ? 'rgba(204,0,0,0.15)' : 'var(--surface)', border: `2px solid ${urgent ? 'var(--error)' : 'var(--border)'}`, borderRadius: '8px', padding: '8px 16px', textAlign: 'center', minWidth: '90px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '10px', fontWeight: '600', letterSpacing: '0.08em', marginBottom: '2px' }}>TIME LEFT</div>
              <div style={{ color: urgent ? 'var(--error)' : 'var(--text-primary)', fontSize: '22px', fontWeight: '700', fontVariantNumeric: 'tabular-nums' }}>{display}</div>
            </div>
            <button onClick={() => onPause(secondsRef.current)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', cursor: 'pointer' }}>⏸ Pause</button>
          </div>
        </div>
      </div>

      <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '24px', marginBottom: '16px' }}>
        {(q.from_template || q.source_cert) && (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
            {q.from_template && <span style={{ color: 'var(--accent-blue)', fontSize: '11px', fontWeight: '600', opacity: 0.7 }}>⚡ Template</span>}
            {q.source_cert && <span style={{ fontSize: '11px', fontWeight: '700', color: CERT_COLORS[q.source_cert], backgroundColor: 'var(--background)', border: `1px solid ${CERT_COLORS[q.source_cert]}`, borderRadius: '4px', padding: '1px 7px', opacity: 0.9 }}>{CERT_LABELS[q.source_cert]}</span>}
          </div>
        )}
        <QuestionText text={q.question} />
        <QuestionExhibit exhibit={q.exhibit} />
        <AnswerArea question={q} value={answers[current]} onChange={letter => setAnswers(prev => ({ ...prev, [current]: letter }))} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          🔒 Real exam — you can't return to a question once you move on
        </span>
        {!isLast ? (
          <button onClick={() => setCurrent(c => c + 1)} disabled={!isAnswered(q, answers[current])}
            style={{ backgroundColor: !isAnswered(q, answers[current]) ? 'var(--border)' : 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: !isAnswered(q, answers[current]) ? 'not-allowed' : 'pointer', opacity: !isAnswered(q, answers[current]) ? 0.6 : 1 }}>
            Next Question →
          </button>
        ) : (
          <button onClick={onSubmit} disabled={saving || !isAnswered(q, answers[current])}
            style={{ backgroundColor: (saving || !isAnswered(q, answers[current])) ? 'var(--border)' : 'var(--success)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: (saving || !isAnswered(q, answers[current])) ? 'not-allowed' : 'pointer', opacity: !isAnswered(q, answers[current]) ? 0.6 : 1 }}>
            {saving ? 'Saving...' : 'Submit Exam'}
          </button>
        )}
      </div>
    </div>
  )
}

function TestPageInner() {
  const [cert, setCert] = useState(null)
  const [count, setCount] = useState(10)
  const [selectedTopics, setSelectedTopics] = useState([])
  const [mode, setMode] = useState('practice')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [questions, setQuestions] = useState(null)
  const [finalDuration, setFinalDuration] = useState(null)
  const [current, setCurrent] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)
  const [saving, setSaving] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [showPauseConfirm, setShowPauseConfirm] = useState(false)
  const [pendingPauseSeconds, setPendingPauseSeconds] = useState(null)
  const [pausedTestId, setPausedTestId] = useState(null)
  const [initialSeconds, setInitialSeconds] = useState(null)
  const [mostRecentPaused, setMostRecentPaused] = useState(null)
  const [reviewMode, setReviewMode] = useState(false)
  const [reviewIndex, setReviewIndex] = useState(0)
  const [weakLoading, setWeakLoading] = useState(false)
  const [difficulty, setDifficulty] = useState('hard')
  const [flagModal, setFlagModal] = useState(null) // { questionIndex }
  const [flagFeedbackType, setFlagFeedbackType] = useState('')
  const [flagFeedbackText, setFlagFeedbackText] = useState('')
  const [flagSubmitting, setFlagSubmitting] = useState(false)
  const [bookmarked, setBookmarked] = useState({})
  const [bookmarkPending, setBookmarkPending] = useState(null) // idx waiting for modal
  const [weaknessLoading, setWeaknessLoading] = useState(false)
  const [weaknessSummary, setWeaknessSummary] = useState(null)
  const [wrongReviewCert, setWrongReviewCert] = useState(null)
  const [wrongReviewCount, setWrongReviewCount] = useState(null)
  const [wrongReviewLoading, setWrongReviewLoading] = useState(false)
  const [markedLearned, setMarkedLearned] = useState({})
  const [isMobile, setIsMobile] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const searchParams = useSearchParams()

  // Refs so unmount cleanup can read latest state without stale closures
  const questionsRef = useRef(null)
  const answersRef = useRef({})
  const currentRef = useRef(0)
  const certRef = useRef(null)
  const modeRef = useRef('practice')
  const doneRef = useRef(false)
  const manualPausedRef = useRef(false)
  const savingRef = useRef(false)
  const startTimeRef = useRef(null)
  const liveSecondsRef = useRef(null) // Real Exam: latest remaining seconds, mirrored from the timer

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => { questionsRef.current = questions }, [questions])
  useEffect(() => { answersRef.current = answers }, [answers])
  useEffect(() => { currentRef.current = current }, [current])
  useEffect(() => { certRef.current = cert }, [cert])
  useEffect(() => { modeRef.current = mode }, [mode])
  useEffect(() => { doneRef.current = done }, [done])

  // Track active test in sessionStorage so sidebar can detect it
  useEffect(() => {
    if (questions && !done) {
      sessionStorage.setItem('testInProgress', '1')
    } else {
      sessionStorage.removeItem('testInProgress')
    }
  }, [questions, done])

  // Save full snapshot to localStorage on every state change so navigation-away can restore instantly
  // Only write when test is active — never clear reactively (clearing happens explicitly on pause/done/resume)
  useEffect(() => {
    if (!questions || done) return
    localStorage.setItem('interruptedTest', JSON.stringify({
      cert, mode, questions, answers, current,
      seconds: mode === 'real' ? liveSecondsRef.current : null
    }))
  }, [questions, answers, current, done, cert, mode])

  // Warn on browser refresh/close when test is active
  useEffect(() => {
    if (!questions || done) return
    function handleBeforeUnload(e) { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [questions, done])

  // Clear snapshot when test finishes (done = true)
  useEffect(() => {
    if (done) localStorage.removeItem('interruptedTest')
  }, [done])

  // On unmount: clear sessionStorage flag (localStorage snapshot already written above)
  useEffect(() => {
    return () => { sessionStorage.removeItem('testInProgress') }
  }, [])

  // Auto-resume if ?resume=id is in the URL
  useEffect(() => {
    const resumeId = searchParams.get('resume')
    if (resumeId) resumeTest(resumeId)
  }, [])

  // Load most recent paused test on mount for "Return to Test" button
  // Also check localStorage for an interrupted test (navigation-away mid-test)
  useEffect(() => {
    async function loadMostRecent() {
      setMostRecentPaused(null)
      // Check localStorage first — set synchronously so no timing issues
      const raw = localStorage.getItem('interruptedTest')
      if (raw) {
        try {
          const snap = JSON.parse(raw)
          if (snap.questions && !snap.done) {
            setMostRecentPaused({
              id: '__local__',
              cert: snap.cert,
              mode: snap.mode,
              total_questions: snap.questions.length,
              answered_count: Object.keys(snap.answers || {}).length,
              paused_at: new Date().toISOString(),
              _local: true,
            })
            return
          }
        } catch { localStorage.removeItem('interruptedTest') }
      }
      // Fall back to Supabase paused_tests
      const supabase = createClient()
      const { data } = await supabase.from('paused_tests').select('id, cert, mode, total_questions, answered_count, paused_at').order('paused_at', { ascending: false }).limit(1).single()
      if (data) setMostRecentPaused(data)
    }
    loadMostRecent()
  }, [questions])

  // Keyboard shortcuts during a test
  useEffect(() => {
    if (!questions || done || showPauseConfirm) return
    function handleKey(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      const q = questions[current]
      const qType = q?.question_type || 'mc'
      const isMulti = qType === 'multi'
      const usesLetters = qType === 'mc' || qType === 'multi'
      const num = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key]
      if (num !== undefined && usesLetters) {
        const letter = letters[num]
        // Multi-select: number keys toggle the letter in/out of the array
        const apply = (prevVal) => {
          if (!isMulti) return letter
          const arr = Array.isArray(prevVal) ? prevVal : []
          return arr.includes(letter) ? arr.filter(l => l !== letter) : [...arr, letter]
        }
        if (mode === 'practice' && !revealed) setSelectedAnswer(prev => apply(prev))
        if (mode === 'simulation') simSelectAnswer(apply(answers[current]))
        if (mode === 'real') setAnswers(prev => ({ ...prev, [current]: apply(prev[current]) }))
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        if (mode === 'practice') {
          if (!revealed && isAnswered(q, selectedAnswer)) submitAnswer()
          else if (revealed) nextQuestion()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [questions, done, showPauseConfirm, mode, revealed, selectedAnswer, current])

  function resetPerTestState() {
    setBookmarked({})
    setMarkedLearned({})
  }

  async function saveToSupabase(secondsLeft) {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null
    const answeredCount = Object.keys(answers).length
    const row = {
      user_id: user.id,
      cert,
      mode,
      questions: questions,
      answers: answers,
      current_index: current,
      seconds_remaining: mode === 'real' ? secondsLeft : null,
      total_questions: questions.length,
      answered_count: answeredCount,
    }
    const { data } = await supabase.from('paused_tests').insert(row).select('id').single()
    return data?.id
  }

  async function confirmPause() {
    const id = await saveToSupabase(pendingPauseSeconds)
    if (!id) {
      showToast("Couldn't save your test — check your connection and try again", 'error')
      setShowPauseConfirm(false)
      return
    }
    manualPausedRef.current = true
    localStorage.removeItem('interruptedTest')
    setPausedTestId(id)
    setQuestions(null)
    setShowPauseConfirm(false)
    setPendingPauseSeconds(null)
  }

  async function resumeTest(testId) {
    // Resume from localStorage snapshot (navigation-away case)
    if (testId === '__local__') {
      const raw = localStorage.getItem('interruptedTest')
      if (!raw) return
      const snap = JSON.parse(raw)
      localStorage.removeItem('interruptedTest')
      startTimeRef.current = Date.now()
      setQuestions(snap.questions)
      setCurrent(snap.current)
      setAnswers(snap.answers)
      setMode(snap.mode)
      setCert(snap.cert)
      setSelectedAnswer(snap.answers?.[snap.current] || null)
      setRevealed(false)
      resetPerTestState()
      setDone(false)
      setTimedOut(false)
      if (snap.mode === 'real' && snap.seconds) setInitialSeconds(snap.seconds)
      setMostRecentPaused(null)
      return
    }
    // Resume from Supabase paused_tests (manual pause case)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase.from('paused_tests').select('*').eq('id', testId).eq('user_id', user.id).single()
    if (!data) return
    resetPerTestState()
    setQuestions(data.questions)
    setCurrent(data.current_index)
    setAnswers(data.answers)
    setMode(data.mode)
    setCert(data.cert)
    setSelectedAnswer(data.answers[data.current_index] || null)
    setRevealed(false)
    setDone(false)
    setTimedOut(false)
    startTimeRef.current = Date.now()
    if (data.mode === 'real' && data.seconds_remaining) setInitialSeconds(data.seconds_remaining)
    await supabase.from('paused_tests').delete().eq('id', testId).eq('user_id', user.id)
    setMostRecentPaused(null)
  }

  function triggerPause(secondsLeft) {
    setPendingPauseSeconds(secondsLeft ?? null)
    setShowPauseConfirm(true)
  }

  function toggleTopic(topic) {
    setSelectedTopics(prev => prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic])
  }

  async function loadWeakDomains() {
    if (!cert) return
    setWeakLoading(true)
    const supabase = createClient()
    const { data } = await supabase.from('topic_performance').select('topic, total_seen, total_correct').eq('cert', cert)
    const weak = (data ?? []).filter(r => r.total_seen >= 3 && (r.total_correct / r.total_seen) < 0.65)
    const domains = DOMAINS[cert] ?? []
    const matched = domains.filter(d =>
      weak.some(w => w.topic.toLowerCase().includes(d.name.toLowerCase()) || d.name.toLowerCase().includes(w.topic.toLowerCase()))
    )
    if (matched.length > 0) {
      setSelectedTopics(matched.map(d => domainKey(d)))
    } else {
      showToast('Not enough data yet — take a few tests first to identify weak domains', 'error')
    }
    setWeakLoading(false)
  }

  async function submitFlag() {
    if (!flagModal || !flagFeedbackType) return
    setFlagSubmitting(true)
    const q = questions[flagModal.questionIndex]
    const usedTemplateIds = questions.filter(q => q.template_id).map(q => q.template_id)
    try {
      const res = await fetch('/api/flag-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question_snapshot: { ...q, user_answer: answers[flagModal.questionIndex] },
          feedback_type: flagFeedbackType,
          feedback_text: flagFeedbackText,
          cert,
          domain: q.topic,
          difficulty,
          exclude_template_ids: usedTemplateIds,
        })
      })
      const data = await res.json()
      if (data.replacement) {
        setQuestions(prev => {
          const updated = [...prev]
          updated[flagModal.questionIndex] = data.replacement
          return updated
        })
        // Clear any answer for this question since it's now a new question
        setAnswers(prev => { const a = { ...prev }; delete a[flagModal.questionIndex]; return a })
        if (flagModal.questionIndex === current) {
          setSelectedAnswer(null)
          setRevealed(false)
        }
      }
    } catch (e) { console.error(e) }
    setFlagModal(null)
    setFlagFeedbackType('')
    setFlagFeedbackText('')
    setFlagSubmitting(false)
  }

  async function toggleBookmark(idx) {
    if (bookmarked[idx]) {
      await fetch('/api/bookmarks', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: bookmarked[idx] }) })
      setBookmarked(prev => { const n = { ...prev }; delete n[idx]; return n })
    } else {
      setBookmarkPending(idx)
    }
  }

  async function saveBookmark({ reason, notes }) {
    const idx = bookmarkPending
    setBookmarkPending(null)
    if (idx === null) return
    const q = questions[idx]
    const res = await fetch('/api/bookmarks', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cert, topic: q.topic, question_text: q.question, options: q.options, correct_answer: q.correct, correct_answers: q.correct_answers ?? null, question_type: q.question_type ?? 'mc', type_payload: q.type_payload ?? null, rationale: q.rationale ?? null, explanations: q.explanations ?? {}, exhibit: q.exhibit ?? null, difficulty, reason, notes })
    })
    const data = await res.json()
    if (data.id) setBookmarked(prev => ({ ...prev, [idx]: data.id }))
  }

  async function discardTest(paused) {
    if (paused.id === '__local__') {
      localStorage.removeItem('interruptedTest')
    } else {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      await supabase.from('paused_tests').delete().eq('id', paused.id).eq('user_id', user.id)
    }
    setMostRecentPaused(null)
  }

  async function fixMyWeaknesses() {
    setWeaknessLoading(true)
    setWeaknessSummary(null)
    const supabase = createClient()
    const { data } = await supabase.from('topic_performance').select('cert, topic, total_seen, total_correct')
    const weakByCert = {}
    for (const c of ['ccna', 'network-plus', 'security-plus']) {
      const rows = (data ?? []).filter(r => r.cert === c && r.total_seen >= 5)
      weakByCert[c] = rows.filter(r => (r.total_correct / r.total_seen) < 0.65)
    }
    const [targetCert] = Object.entries(weakByCert).sort((a, b) => b[1].length - a[1].length)
    if (!targetCert || targetCert[1].length === 0) {
      setError('Not enough data yet — take a few tests first to identify weak domains.')
      setWeaknessLoading(false)
      return
    }
    const [targetCertKey, weakRows] = targetCert
    const domains = DOMAINS[targetCertKey] ?? []
    const matched = domains
      .filter(d => weakRows.some(w => w.topic === domainKey(d)))
      .sort((a, b) => {
        const rA = weakRows.find(w => w.topic === domainKey(a))
        const rB = weakRows.find(w => w.topic === domainKey(b))
        return (rA.total_correct / rA.total_seen) - (rB.total_correct / rB.total_seen)
      })
    setCert(targetCertKey)
    setMode('practice')
    setSelectedTopics(matched.map(d => domainKey(d)))
    setWeaknessSummary({
      cert: targetCertKey,
      domains: matched.map(d => {
        const r = weakRows.find(w => w.topic === domainKey(d))
        return { name: d.name, pct: Math.round((r.total_correct / r.total_seen) * 100) }
      })
    })
    setWeaknessLoading(false)
  }

  async function checkWrongCount(certKey) {
    if (!certKey) { setWrongReviewCount(null); return }
    const res = await fetch(`/api/wrong-answers?cert=${certKey}`)
    const data = await res.json()
    setWrongReviewCount(data.total ?? 0)
  }

  async function markAsLearned(idx) {
    const id = questions[idx]?._wrongAnswerId
    if (!id) return
    setMarkedLearned(prev => ({ ...prev, [idx]: true }))
    await fetch('/api/wrong-answers', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
  }

  async function startWrongReview() {
    if (!wrongReviewCert) return
    setWrongReviewLoading(true)
    setError('')
    const res = await fetch(`/api/wrong-answers?cert=${wrongReviewCert}`)
    const data = await res.json()
    if (!data.questions?.length) {
      setError('No wrong answers saved yet for this cert. Take a practice test first.')
      setWrongReviewLoading(false)
      return
    }
    startTimeRef.current = Date.now()
    setWeaknessSummary(null)
    resetPerTestState()
    setQuestions(data.questions)
    setCert(wrongReviewCert)
    setMode('practice')
    setCurrent(0)
    setSelectedAnswer(null)
    setRevealed(false)
    setAnswers({})
    setDone(false)
    setTimedOut(false)
    setInitialSeconds(null)
    setWrongReviewLoading(false)
  }

  async function generateTest() {
    if (!cert) { setError('Please select a certification.'); return }
    setLoading(true)
    setError('')
    try {
      let allQuestions = []
      if (cert === 'mixed') {
        const certKeys = ['ccna', 'network-plus', 'security-plus']
        const perCert = Math.ceil(count / certKeys.length)
        const results = await Promise.all(certKeys.map(c =>
          fetch('/api/generate-questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cert: c, count: perCert, topics: MIXED_DOMAINS[c], difficulty })
          }).then(r => r.json()).then(data => ({ ...data, _cert: c }))
        ))
        for (const res of results) {
          if (res.error) throw new Error(res.error)
          // Tag each question with its source cert; CLI is CCNA-specific so exclude from Mixed
          allQuestions.push(...(res.questions ?? []).filter(q => q.question_type !== 'cli').map(q => ({ ...q, source_cert: res._cert })))
        }
        // Shuffle merged questions
        for (let i = allQuestions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]]
        }
      } else {
        const actualCount = mode === 'real' ? REAL_EXAM[cert].questions : count
        // Real Exam: all domains (official weighting), no personalization, medium+hard blend (authentic level, not hard-only)
        const actualTopics = mode === 'real' ? [] : selectedTopics
        const body = mode === 'real'
          ? { cert, count: actualCount, topics: actualTopics, difficulties: ['medium', 'hard'], personalize: false }
          : { cert, count: actualCount, topics: actualTopics, difficulty, personalize: true }
        const res = await fetch('/api/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to generate questions')
        allQuestions = data.questions
        // Real exam opens with performance-based questions — front-load PBQ/CLI, keep the rest in order
        if (mode === 'real') {
          const pbqFirst = t => (['cli', 'ordering', 'matching'].includes(t.question_type) ? 0 : 1)
          allQuestions = [...allQuestions].sort((a, b) => pbqFirst(a) - pbqFirst(b))
        }
      }
      if (!allQuestions?.length) throw new Error('No questions available. Try adding more templates for this cert and difficulty.')
      startTimeRef.current = Date.now()
      setWeaknessSummary(null)
      resetPerTestState()
      setQuestions(allQuestions)
      setCurrent(0)
      setSelectedAnswer(null)
      setRevealed(false)
      setAnswers({})
      setDone(false)
      setTimedOut(false)
      setInitialSeconds(null)
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  async function saveResults(finalAnswers) {
    if (savingRef.current) return
    savingRef.current = true
    setSaving(true)
    try {
      await persistResults(finalAnswers)
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  async function persistResults(finalAnswers) {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { showToast('Signed out — results were not saved', 'error'); return }
    const correct = questions.filter((q, i) => scoreAnswer(q, finalAnswers[i])).length
    const scorePct = Math.round((correct / questions.length) * 100)
    const durationSeconds = startTimeRef.current ? Math.round((Date.now() - startTimeRef.current) / 1000) : null
    setFinalDuration(durationSeconds)
    const { data: session } = await supabase.from('test_sessions').insert({
      user_id: user.id, cert, mode, total_questions: questions.length, correct, score_pct: scorePct, duration_seconds: durationSeconds
    }).select().single()
    if (session) {
      const { error: answersError } = await supabase.from('question_answers').insert(questions.map((q, i) => {
        const isCorrect = scoreAnswer(q, finalAnswers[i])
        return {
          session_id: session.id, user_id: user.id, cert, topic: q.topic,
          question_text: q.question, correct_answer: q.correct ?? (q.correct_answers ? JSON.stringify(q.correct_answers) : ''),
          user_answer: Array.isArray(finalAnswers[i]) ? JSON.stringify(finalAnswers[i]) : (finalAnswers[i] || ''), is_correct: isCorrect,
          question_snapshot: isCorrect ? null : { question: q.question, options: q.options, correct: q.correct, correct_answers: q.correct_answers ?? null, question_type: q.question_type ?? 'mc', type_payload: q.type_payload ?? null, rationale: q.rationale ?? null, topic: q.topic, explanations: q.explanations ?? {}, exhibit: q.exhibit ?? null },
        }
      }))
      if (answersError) showToast("Some answers couldn't be saved to your history", 'error')
      const topicMap = {}
      questions.forEach((q, i) => {
        if (!topicMap[q.topic]) topicMap[q.topic] = { total: 0, correct: 0 }
        topicMap[q.topic].total++
        if (scoreAnswer(q, finalAnswers[i])) topicMap[q.topic].correct++
      })
      for (const [topic, stats] of Object.entries(topicMap)) {
        await supabase.rpc('upsert_topic_performance', { p_user_id: user.id, p_cert: cert, p_topic: topic, p_total: stats.total, p_correct: stats.correct })
      }
    } else {
      showToast("Couldn't save this test — check your connection", 'error')
    }
  }

  function submitAnswer() {
    if (!isAnswered(questions[current], selectedAnswer)) return
    setAnswers(prev => ({ ...prev, [current]: selectedAnswer }))
    setRevealed(true)
  }

  async function nextQuestion() {
    if (savingRef.current) return
    const finalAnswers = { ...answers, [current]: selectedAnswer }
    if (current < questions.length - 1) {
      // After jumping back via a dot, later questions may already be answered — keep them revealed
      const nextIdx = current + 1
      const already = finalAnswers[nextIdx]
      setCurrent(nextIdx)
      setSelectedAnswer(already ?? null)
      setRevealed(already !== undefined && already !== null)
    } else {
      manualPausedRef.current = true
      localStorage.removeItem('interruptedTest')
      await saveResults(finalAnswers)
      setAnswers(finalAnswers)
      setDone(true)
    }
  }

  function simSelectAnswer(letter) {
    setAnswers(prev => ({ ...prev, [current]: letter }))
    setSelectedAnswer(letter)
  }

  async function submitSimulation() {
    if (savingRef.current) return
    manualPausedRef.current = true
    localStorage.removeItem('interruptedTest')
    const finalAnswers = { ...answers }
    await saveResults(finalAnswers)
    setAnswers(finalAnswers)
    setDone(true)
  }

  const pauseModal = showPauseConfirm && (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '32px', maxWidth: '400px', width: '90%', textAlign: 'center' }}>
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>⏸</div>
        <h2 style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Pause Test?</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>Your progress will be saved to your account and you can resume any time from the cert page.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button onClick={() => setShowPauseConfirm(false)} style={{ backgroundColor: 'var(--background)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>No, Keep Going</button>
          <button onClick={confirmPause} style={{ backgroundColor: 'var(--warning)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Yes, Pause</button>
        </div>
      </div>
    </div>
  )

  const flagModalEl = flagModal && (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '32px', maxWidth: '460px', width: '90%' }}>
        <h2 style={{ color: 'var(--warning)', fontSize: '18px', fontWeight: '700', marginBottom: '6px' }}>⚑ Flag This Question</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '20px' }}>This question will be replaced immediately. Your feedback goes to the review queue.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          {[
            { key: 'wrong_answer', label: 'Wrong answer marked correct' },
            { key: 'confusing', label: 'Confusing or ambiguous wording' },
            { key: 'outdated', label: 'Outdated or inaccurate info' },
            { key: 'other', label: 'Other' },
          ].map(opt => (
            <div key={opt.key} onClick={() => setFlagFeedbackType(opt.key)}
              style={{ padding: '10px 14px', backgroundColor: flagFeedbackType === opt.key ? 'rgba(241,196,15,0.1)' : 'var(--background)', border: `1px solid ${flagFeedbackType === opt.key ? 'var(--warning)' : 'var(--border)'}`, borderRadius: '6px', color: flagFeedbackType === opt.key ? 'var(--warning)' : 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: flagFeedbackType === opt.key ? '600' : '400' }}>
              {opt.label}
            </div>
          ))}
        </div>
        <textarea value={flagFeedbackText} onChange={e => setFlagFeedbackText(e.target.value)}
          placeholder="Additional details (optional)..." rows={3}
          style={{ width: '100%', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '6px', padding: '10px 12px', color: 'var(--text-primary)', fontSize: '13px', outline: 'none', resize: 'vertical', boxSizing: 'border-box', marginBottom: '16px' }} />
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button onClick={() => { setFlagModal(null); setFlagFeedbackType(''); setFlagFeedbackText('') }}
            style={{ backgroundColor: 'var(--background)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 20px', fontSize: '13px', cursor: 'pointer' }}>Cancel</button>
          <button onClick={submitFlag} disabled={!flagFeedbackType || flagSubmitting}
            style={{ backgroundColor: 'var(--warning)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '13px', fontWeight: '700', cursor: !flagFeedbackType || flagSubmitting ? 'not-allowed' : 'pointer', opacity: !flagFeedbackType || flagSubmitting ? 0.5 : 1 }}>
            {flagSubmitting ? 'Submitting...' : 'Submit & Replace'}
          </button>
        </div>
      </div>
    </div>
  )

  // Config screen
  if (!questions) {
    const modeLabel = mostRecentPaused ? { practice: 'Practice', simulation: 'Simulation', real: 'Real Exam' }[mostRecentPaused.mode] : null
    return (
      <div>
        <style>{`
          @media (max-width: 768px) {
            .test-mode-grid {
              grid-template-columns: 1fr !important;
            }
            .test-cert-count-grid {
              grid-template-columns: 1fr !important;
            }
            .test-difficulty-row {
              flex-direction: column !important;
            }
          }
        `}</style>
        <div className="m-col" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
          <div>
            <h1 style={{ color: 'var(--accent-blue)', fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>Take a Test</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Configure your practice test or exam simulation.</p>
          </div>
          {mostRecentPaused && (
            <div className="m-wrap" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button onClick={() => resumeTest(mostRecentPaused.id)}
                style={{ backgroundColor: 'var(--warning)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                ↩ Return to Test — {CERT_LABELS[mostRecentPaused.cert]} {modeLabel} ({mostRecentPaused.answered_count}/{mostRecentPaused.total_questions})
              </button>
              <button onClick={() => discardTest(mostRecentPaused)}
                style={{ backgroundColor: 'var(--background)', color: 'var(--error)', border: '1px solid var(--error-border)', borderRadius: '8px', padding: '10px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Discard
              </button>
            </div>
          )}
        </div>

        <div className="test-mode-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '16px' }}>
          {[
            { key: 'practice', label: 'Practice Mode', desc: 'Immediate feedback + tutor chat after each answer' },
            { key: 'simulation', label: 'Simulation Mode', desc: 'Real exam conditions — no feedback until the end' },
            { key: 'real', label: 'Real Exam', desc: cert && cert !== 'mixed' ? `${REAL_EXAM[cert]?.questions ?? '—'} questions, ${REAL_EXAM[cert]?.minutes ?? '—'} min timer` : cert === 'mixed' ? 'Not available for Mixed mode' : 'Full question count with countdown timer', disabled: cert === 'mixed' }
          ].map(m => (
            <div key={m.key} onClick={() => { if (!m.disabled) setMode(m.key) }}
              style={{ padding: '16px 20px', backgroundColor: mode === m.key && !m.disabled ? 'rgba(0,128,255,0.1)' : 'var(--surface)', border: `2px solid ${mode === m.key && !m.disabled ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '10px', cursor: m.disabled ? 'not-allowed' : 'pointer', opacity: m.disabled ? 0.4 : 1 }}>
              <div style={{ color: mode === m.key && !m.disabled ? 'var(--accent-blue)' : 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{m.label}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{m.desc}</div>
            </div>
          ))}
        </div>

        {/* Difficulty */}
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', marginBottom: '16px', opacity: mode === 'real' ? 0.4 : 1, pointerEvents: mode === 'real' ? 'none' : 'auto' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>{mode === 'real' ? 'Difficulty — Hard (fixed for Real Exam)' : 'Difficulty'}</h2>
          <div className="test-difficulty-row" style={{ display: 'flex', gap: '10px' }}>
            {[
              { key: 'easy', label: 'Easy', desc: 'Basic recall & definitions' },
              { key: 'medium', label: 'Medium', desc: 'Application & concepts' },
              { key: 'hard', label: 'Hard', desc: 'Scenarios, traps & analysis' },
            ].map(d => (
              <div key={d.key} onClick={() => setDifficulty(d.key)}
                style={{ flex: 1, padding: '12px', backgroundColor: difficulty === d.key ? 'rgba(0,128,255,0.1)' : 'var(--background)', border: `2px solid ${difficulty === d.key ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                <div style={{ color: difficulty === d.key ? 'var(--accent-blue)' : 'var(--text-primary)', fontSize: '14px', fontWeight: '600' }}>{d.label}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px' }}>{d.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="test-cert-count-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Certification</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.entries(CERT_LABELS).map(([key, label]) => (
                <div key={key} onClick={() => { setCert(key); setSelectedTopics([]); if (key === 'mixed' && mode === 'real') setMode('practice') }}
                  style={{ padding: '10px 14px', backgroundColor: cert === key ? `rgba(${key === 'mixed' ? '46,204,113' : '0,128,255'},0.1)` : 'var(--background)', border: `1px solid ${cert === key ? CERT_COLORS[key] : 'var(--border)'}`, borderRadius: '6px', color: cert === key ? CERT_COLORS[key] : 'var(--text-secondary)', fontSize: key === 'mixed' ? '13px' : '14px', cursor: 'pointer', fontWeight: cert === key ? '600' : '400' }}>
                  {label}
                  {key === 'mixed' && <div style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px', fontWeight: '400' }}>Shared overlap topics across all 3 certs</div>}
                </div>
              ))}
            </div>
          </div>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', opacity: mode === 'real' ? 0.4 : 1, pointerEvents: mode === 'real' ? 'none' : 'auto' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>{mode === 'real' && cert ? `Question Count — ${REAL_EXAM[cert].questions} (fixed)` : 'Question Count'}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {COUNTS.map(n => (
                <div key={n} onClick={() => setCount(n)}
                  style={{ padding: '10px 14px', backgroundColor: count === n ? 'rgba(0,128,255,0.1)' : 'var(--background)', border: `1px solid ${count === n ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '6px', color: count === n ? 'var(--accent-blue)' : 'var(--text-secondary)', fontSize: '14px', cursor: 'pointer', fontWeight: count === n ? '600' : '400' }}>
                  {n} questions
                </div>
              ))}
            </div>
          </div>
        </div>

        {cert === 'mixed' ? (
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--success)', borderRadius: '10px', padding: '20px', marginBottom: '24px' }}>
            <h2 style={{ color: 'var(--success)', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Overlap Domains — Locked</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '14px' }}>Questions are pulled evenly from all 3 certs using only the shared overlap domains. Results are tracked separately and won't affect your individual cert stats.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {Object.entries(MIXED_DOMAINS).map(([c, domains]) => (
                <div key={c}>
                  <div style={{ color: CERT_COLORS[c], fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>{CERT_LABELS[c]}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {domains.map(d => (
                      <div key={d} style={{ padding: '8px 14px', backgroundColor: 'rgba(46,204,113,0.06)', border: '1px solid rgba(46,204,113,0.25)', borderRadius: '6px', color: 'var(--success)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '10px' }}>🔒</span> {d}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : cert ? (
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', marginBottom: '24px', opacity: mode === 'real' ? 0.4 : 1, pointerEvents: mode === 'real' ? 'none' : 'auto' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{mode === 'real' ? 'Exam Domains — All domains covered (fixed)' : 'Exam Domains'}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '12px' }}>Leave all unselected to cover all domains weighted by official exam percentages, or pick specific domains to drill.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {DOMAINS[cert].map(d => {
                const key = domainKey(d)
                const isSelected = selectedTopics.includes(key)
                return (
                  <div key={key} onClick={() => toggleTopic(key)}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', backgroundColor: isSelected ? 'rgba(0,128,255,0.1)' : 'var(--background)', border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', cursor: 'pointer' }}>
                    <span style={{ color: isSelected ? 'var(--accent-blue)' : 'var(--text-primary)', fontSize: '14px', fontWeight: isSelected ? '600' : '400' }}>{d.id} {d.name}</span>
                    <span style={{ color: isSelected ? 'var(--accent-blue)' : 'var(--text-secondary)', fontSize: '12px', fontWeight: '600', backgroundColor: isSelected ? 'rgba(0,128,255,0.15)' : 'var(--surface)', padding: '2px 8px', borderRadius: '4px', border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--border)'}` }}>{d.weight}%</span>
                  </div>
                )
              })}
            </div>
            {selectedTopics.length > 0 && (
              <button onClick={() => setSelectedTopics([])} style={{ marginTop: '10px', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}>
                Clear selection (use all domains)
              </button>
            )}
          </div>
        ) : (
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', marginBottom: '24px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Select a certification above to see exam domains.</p>
          </div>
        )}

        {/* Fix My Weaknesses */}
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px', marginBottom: '24px' }}>
          <div className="m-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div>
              <div style={{ color: 'var(--error)', fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>🎯 Fix My Weaknesses</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Auto-selects your lowest-scoring domains across all certs and generates a targeted drill.</div>
            </div>
            <button onClick={fixMyWeaknesses} disabled={weaknessLoading}
              style={{ backgroundColor: 'rgba(204,0,0,0.1)', color: 'var(--error)', border: '1px solid var(--error-border)', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: '600', cursor: weaknessLoading ? 'not-allowed' : 'pointer', opacity: weaknessLoading ? 0.5 : 1, flexShrink: 0, marginLeft: '16px' }}>
              {weaknessLoading ? 'Analyzing...' : 'Find My Weak Spots'}
            </button>
          </div>
          {weaknessSummary && (
            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>
                Targeting <strong style={{ color: 'var(--text-primary)' }}>{weaknessSummary.domains.length} weak domain{weaknessSummary.domains.length !== 1 ? 's' : ''}</strong> in <strong style={{ color: CERT_COLORS[weaknessSummary.cert] }}>{CERT_LABELS[weaknessSummary.cert]}</strong> — select count and hit Generate Test:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {weaknessSummary.domains.map(d => (
                  <span key={d.name} style={{ backgroundColor: 'rgba(204,0,0,0.08)', border: '1px solid var(--error-border)', borderRadius: '5px', padding: '3px 10px', fontSize: '12px', color: 'var(--error)' }}>
                    {d.name} — {d.pct}%
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Wrong Answer Review */}
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px', marginBottom: '24px' }}>
          <div className="m-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'var(--accent-purple)', fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>🔁 Wrong Answer Review</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '12px' }}>Re-study questions you got wrong in past tests. Runs as practice mode with tutor chat and explanations.</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['ccna', 'network-plus', 'security-plus'].map(c => (
                  <div key={c} onClick={() => { setWrongReviewCert(c); checkWrongCount(c) }}
                    style={{ padding: '7px 14px', backgroundColor: wrongReviewCert === c ? 'rgba(167,139,250,0.1)' : 'var(--background)', border: `1px solid ${wrongReviewCert === c ? 'var(--accent-purple)' : 'var(--border)'}`, borderRadius: '6px', color: wrongReviewCert === c ? 'var(--accent-purple)' : 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: wrongReviewCert === c ? '600' : '400' }}>
                    {CERT_LABELS[c]}
                  </div>
                ))}
              </div>
              {wrongReviewCert && wrongReviewCount !== null && (
                <div style={{ marginTop: '10px', fontSize: '12px', color: wrongReviewCount === 0 ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                  {wrongReviewCount === 0 ? 'No wrong answers saved yet — take a practice test first.' : `${wrongReviewCount} unique wrong answer${wrongReviewCount !== 1 ? 's' : ''} saved for ${CERT_LABELS[wrongReviewCert]}`}
                </div>
              )}
            </div>
            <button onClick={startWrongReview} disabled={wrongReviewLoading || !wrongReviewCert || wrongReviewCount === 0}
              style={{ backgroundColor: wrongReviewCert && wrongReviewCount > 0 ? 'rgba(167,139,250,0.1)' : 'var(--background)', color: 'var(--accent-purple)', border: '1px solid rgba(167,139,250,0.4)', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: '600', cursor: (!wrongReviewCert || wrongReviewCount === 0 || wrongReviewLoading) ? 'not-allowed' : 'pointer', opacity: (!wrongReviewCert || wrongReviewCount === 0 || wrongReviewLoading) ? 0.4 : 1, flexShrink: 0 }}>
              {wrongReviewLoading ? 'Loading...' : 'Start Review'}
            </button>
          </div>
        </div>

        {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '12px' }}>{error}</p>}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={generateTest} disabled={loading || !cert}
            style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: loading || !cert ? 'not-allowed' : 'pointer', opacity: loading || !cert ? 0.5 : 1 }}>
            {loading ? 'Generating...' : 'Generate Test'}
          </button>
          {cert && mode !== 'real' && (
            <button onClick={loadWeakDomains} disabled={weakLoading || !cert}
              style={{ backgroundColor: 'rgba(241,196,15,0.1)', color: 'var(--warning)', border: '1px solid var(--warning-border)', borderRadius: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: '600', cursor: weakLoading ? 'not-allowed' : 'pointer', opacity: weakLoading ? 0.5 : 1 }}>
              {weakLoading ? 'Loading...' : '⚠ Focus Weak Domains'}
            </button>
          )}
        </div>
      </div>
    )
  }

  // Results screen
  if (done) {
    const correct = questions.filter((q, i) => scoreAnswer(q, answers[i])).length
    const pct = Math.round((correct / questions.length) * 100)
    const color = pct >= 80 ? 'var(--success)' : pct >= 65 ? 'var(--warning)' : 'var(--error)'
    const wrongAnswers = questions.map((q, i) => ({ ...q, idx: i, userAnswer: answers[i] })).filter(q => !scoreAnswer(q, q.userAnswer))

    if (reviewMode && wrongAnswers.length > 0) {
      const rq = wrongAnswers[reviewIndex]
      return (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <button onClick={() => setReviewMode(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', padding: 0, marginBottom: '8px', display: 'block' }}>← Back to Results</button>
              <h1 style={{ color: 'var(--accent-blue)', fontSize: '24px', fontWeight: '700' }}>Review Wrong Answers</h1>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{reviewIndex + 1} of {wrongAnswers.length}</div>
          </div>

          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--error-border)', borderRadius: '10px', padding: '24px', marginBottom: '16px' }}>
            <div style={{ color: 'var(--error)', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>{rq.topic}</div>
            <QuestionText text={rq.question} />
            <QuestionExhibit exhibit={rq.exhibit} />
            <AnswerArea question={rq} value={rq.userAnswer} revealed explanationScope="answered" verboseMarks />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setReviewIndex(i => i - 1)} disabled={reviewIndex === 0}
              style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', cursor: reviewIndex === 0 ? 'not-allowed' : 'pointer', opacity: reviewIndex === 0 ? 0.4 : 1 }}>
              ← Previous
            </button>
            {reviewIndex < wrongAnswers.length - 1 ? (
              <button onClick={() => setReviewIndex(i => i + 1)}
                style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                Next →
              </button>
            ) : (
              <button onClick={() => setReviewMode(false)}
                style={{ backgroundColor: 'var(--success)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                Done Reviewing ✓
              </button>
            )}
          </div>
        </div>
      )
    }

    // Domain breakdown
    const domainBreakdown = {}
    questions.forEach((q, i) => {
      if (!domainBreakdown[q.topic]) domainBreakdown[q.topic] = { correct: 0, total: 0 }
      domainBreakdown[q.topic].total++
      if (scoreAnswer(q, answers[i])) domainBreakdown[q.topic].correct++
    })
    const domainRows = Object.entries(domainBreakdown).sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))

    return (
      <div>
        <h1 style={{ color: 'var(--accent-blue)', fontSize: '28px', fontWeight: '700', marginBottom: '24px' }}>Test Complete</h1>
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '32px', marginBottom: '16px', textAlign: 'center' }}>
          <div style={{ color, fontSize: '72px', fontWeight: '700', lineHeight: 1 }}>{pct}%</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>{correct} / {questions.length} correct</div>
        </div>

        {/* Pass-likelihood estimate — weighted by official domain %, honest (not a real scaled score) */}
        {(() => {
          const est = passEstimate(cert, domainBreakdown)
          if (!est) return null
          const gap = est.weighted - est.threshold
          const verdict = gap >= 2 ? { c: 'var(--success)', t: 'On track to pass', bg: 'rgba(46,204,113,0.08)', bd: 'var(--success-border)' }
            : gap >= -7 ? { c: 'var(--warning)', t: 'Borderline — keep going', bg: 'rgba(241,196,15,0.08)', bd: 'var(--warning-border)' }
            : { c: 'var(--error)', t: 'Not ready yet', bg: 'rgba(204,0,0,0.08)', bd: 'var(--error-border)' }
          const lowConfidence = est.totalSample < 25 || est.domainsCovered < est.totalDomains
          return (
            <div style={{ backgroundColor: verdict.bg, border: `1px solid ${verdict.bd}`, borderRadius: '10px', padding: '18px 20px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ color: verdict.c, fontSize: '15px', fontWeight: '700' }}>{verdict.t}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                  <span style={{ color: verdict.c, fontWeight: '700' }}>{est.weighted}%</span> weighted · passing ≈ {est.threshold}%
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.5, margin: '8px 0 0' }}>
                Weighted by official domain percentages — an estimate, not the exam's real scaled score (CompTIA/Cisco don't publish that formula).
                {lowConfidence && ' Low confidence: build a bigger sample across all domains for a reliable read.'}
              </p>
            </div>
          )
        })()}

        {/* Pacing — avg time/question vs the real exam budget (Real Exam mode only) */}
        {mode === 'real' && finalDuration != null && questions.length > 0 && (() => {
          const perQ = finalDuration / questions.length
          const budget = REAL_EXAM[cert] ? (REAL_EXAM[cert].minutes * 60) / REAL_EXAM[cert].questions : 60
          const ratio = perQ / budget
          const pc = ratio <= 1.05 ? 'var(--success)' : ratio <= 1.4 ? 'var(--warning)' : 'var(--error)'
          const label = ratio <= 1.05 ? 'On exam pace' : ratio <= 1.4 ? 'A bit slow' : 'Too slow for the real exam'
          const fmt = s => s >= 60 ? `${Math.floor(s / 60)}m ${Math.round(s % 60)}s` : `${Math.round(s)}s`
          return (
            <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ color: pc, fontSize: '14px', fontWeight: '700' }}>⏱ {label}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                  <span style={{ color: pc, fontWeight: '700' }}>{fmt(perQ)}</span>/question · real exam ≈ {fmt(budget)}
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '12px', margin: '6px 0 0' }}>
                Total {fmt(finalDuration)} over {questions.length} questions.{['cli', 'ordering', 'matching'].some(t => questions.find(q => q.question_type === t)) ? ' PBQs eat extra time on the real exam, so bank speed on the multiple-choice.' : ''}
              </p>
            </div>
          )
        })()}

        {/* Domain breakdown */}
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', marginBottom: '24px' }}>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Score by Domain</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {domainRows.map(([topic, stats]) => {
              const domPct = Math.round((stats.correct / stats.total) * 100)
              const domColor = domPct >= 80 ? 'var(--success)' : domPct >= 65 ? 'var(--warning)' : 'var(--error)'
              return (
                <div key={topic} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '13px', flex: 1 }}>{topic}</span>
                  <div style={{ width: '120px', height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${domPct}%`, backgroundColor: domColor, borderRadius: '3px' }} />
                  </div>
                  <span style={{ color: domColor, fontSize: '13px', fontWeight: '600', minWidth: '60px', textAlign: 'right' }}>{stats.correct}/{stats.total} ({domPct}%)</span>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <button onClick={() => { localStorage.removeItem('interruptedTest'); setDone(false); setQuestions(null); setCert(null) }}
            style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            New Test
          </button>
          <button onClick={() => { setReviewMode(false); setQuestions(null); setDone(false); generateTest() }}
            style={{ backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', lineHeight: '1.3' }}>
            <div>New Test</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '400' }}>same settings again ↺</div>
          </button>
          {wrongAnswers.length > 0 && (
            <button onClick={() => { setReviewMode(true); setReviewIndex(0) }}
              style={{ backgroundColor: 'rgba(204,0,0,0.1)', color: 'var(--error)', border: '1px solid var(--error-border)', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
              Review {wrongAnswers.length} Wrong Answer{wrongAnswers.length !== 1 ? 's' : ''} →
            </button>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {questions.map((q, i) => {
            const isCorrect = scoreAnswer(q, answers[i])
            return (
              <div key={i} style={{ backgroundColor: 'var(--surface)', border: `1px solid ${isCorrect ? 'var(--success-border)' : 'var(--error-border)'}`, borderRadius: '10px', padding: '16px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '6px' }}>
                  <span style={{ color: isCorrect ? 'var(--success)' : 'var(--error)', fontWeight: '600' }}>{isCorrect ? '✓' : '✗'}</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '14px' }}>{q.question}</span>
                </div>
                {!isCorrect && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}>Your answer: <span style={{ color: 'var(--error)' }}>{fmtAnswer(answers[i], q)}</span> — Correct: <span style={{ color: 'var(--success)' }}>{correctDisplay(q)}</span></div>}
                {explForResult(q) && <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontStyle: 'italic' }}>{explForResult(q)}</div>}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const q = questions[current]
  const isLast = current === questions.length - 1
  const isPractice = mode === 'practice'
  const templateCount = questions.filter(q => q.from_template).length
  const templateBar = templateCount > 0 && (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', backgroundColor: 'rgba(0,128,255,0.06)', border: '1px solid rgba(0,128,255,0.2)', borderRadius: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
      <span style={{ color: 'var(--accent-blue)', fontWeight: '700' }}>⚡</span>
      <span><span style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>{templateCount}/{questions.length}</span> from template pool</span>
    </div>
  )

  const progressBar = (
    <div style={{ display: 'flex', gap: isMobile ? '3px' : '4px', overflowX: isMobile ? 'auto' : 'visible', WebkitOverflowScrolling: 'touch', maxWidth: isMobile ? '160px' : 'none', flexWrap: isMobile ? 'nowrap' : 'wrap', scrollbarWidth: 'none' }}>
      {questions.map((q, i) => {
        let bg = 'var(--border)'
        if (i === current) bg = 'var(--accent-blue)'
        else if (answers[i] !== undefined) bg = isPractice ? (scoreAnswer(q, answers[i]) ? 'var(--success)' : 'var(--error)') : 'var(--accent-blue)'
        const dotSize = isMobile ? '14px' : '20px'
        return <div key={i} style={{ width: dotSize, height: dotSize, borderRadius: '3px', backgroundColor: bg, opacity: i > current && answers[i] === undefined ? 0.3 : 1, cursor: 'pointer', flexShrink: 0 }} onClick={() => { if (isPractice && !revealed) return; setCurrent(i); setSelectedAnswer(answers[i] || null); setRevealed(!!answers[i]) }} />
      })}
    </div>
  )

  if (mode === 'real') {
    return (
      <>
        <RealExam cert={cert} questions={questions} answers={answers} setAnswers={setAnswers} current={current} setCurrent={setCurrent} saving={saving} onTimeout={async () => { manualPausedRef.current = true; localStorage.removeItem('interruptedTest'); setTimedOut(true); await saveResults(answers); setDone(true) }} onSubmit={async () => { manualPausedRef.current = true; localStorage.removeItem('interruptedTest'); await saveResults(answers); setDone(true) }} onPause={triggerPause} initialSeconds={initialSeconds} templateBar={templateBar} liveSecondsRef={liveSecondsRef} />
        {pauseModal}
      </>
    )
  }

  if (!isPractice) {
    const unanswered = questions.filter((_, i) => answers[i] === undefined).length
    return (
      <>
        <div>
          <div className="m-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <h1 style={{ color: 'var(--accent-blue)', fontSize: '20px', fontWeight: '700' }}>{CERT_LABELS[cert]} Simulation</h1>
                <span style={{ backgroundColor: 'rgba(241,196,15,0.15)', border: '1px solid var(--warning-border)', color: 'var(--warning)', fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '4px' }}>EXAM MODE</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Question {current + 1} of {questions.length}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', minWidth: 0 }}>
              {templateBar}
              {progressBar}
              <button onClick={() => triggerPause(null)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', cursor: 'pointer' }}>⏸ Pause</button>
            </div>
          </div>
          <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '24px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
              {(q.from_template || q.source_cert) && (
                <span style={{ marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {q.from_template && <span style={{ color: 'var(--accent-blue)', fontSize: '11px', fontWeight: '600' }}>⚡ Template</span>}
                  {q.source_cert && <span style={{ fontSize: '11px', fontWeight: '700', color: CERT_COLORS[q.source_cert], backgroundColor: 'var(--background)', border: `1px solid ${CERT_COLORS[q.source_cert]}`, borderRadius: '4px', padding: '1px 7px', opacity: 0.9 }}>{CERT_LABELS[q.source_cert]}</span>}
                </span>
              )}
              <button onClick={() => setFlagModal({ questionIndex: current })}
                style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text-secondary)', fontSize: '11px', padding: '2px 8px', cursor: 'pointer' }}>⚑ Flag</button>
            </div>
            <QuestionText text={q.question} />
        <QuestionExhibit exhibit={q.exhibit} />
            <AnswerArea question={q} value={answers[current]} onChange={simSelectAnswer} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => { setCurrent(c => c - 1); setSelectedAnswer(answers[current - 1] || null) }} disabled={current === 0}
                style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', cursor: current === 0 ? 'not-allowed' : 'pointer', opacity: current === 0 ? 0.4 : 1 }}>
                ← Previous
              </button>
              {!isLast && (
                <button onClick={() => { setCurrent(c => c + 1); setSelectedAnswer(answers[current + 1] || null) }}
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 20px', fontSize: '14px', cursor: 'pointer' }}>
                  Next →
                </button>
              )}
            </div>
            {isLast && (
              <button onClick={submitSimulation} disabled={saving}
                style={{ backgroundColor: unanswered > 0 ? 'var(--warning)' : 'var(--success)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: '600', cursor: saving ? 'not-allowed' : 'pointer' }}>
                {saving ? 'Saving...' : unanswered > 0 ? `Submit (${unanswered} unanswered)` : 'Submit Exam'}
              </button>
            )}
          </div>
        </div>
        {pauseModal}
        {flagModalEl}
        {bookmarkPending !== null && <BookmarkModal onSave={saveBookmark} onCancel={() => setBookmarkPending(null)} />}
      </>
    )
  }

  return (
    <>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {isMobile ? (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div>
                  <h1 style={{ color: 'var(--accent-blue)', fontSize: '18px', fontWeight: '700' }}>{CERT_LABELS[cert]} Practice</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>Question {current + 1} of {questions.length}</p>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <button onClick={() => setChatOpen(true)} style={{ backgroundColor: 'var(--surface)', color: 'var(--accent-blue)', border: '1px solid var(--accent-blue)', borderRadius: '6px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' }}>💬</button>
                  <button onClick={() => triggerPause(null)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', cursor: 'pointer' }}>⏸</button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', minWidth: 0 }}>
                {templateBar}
                {progressBar}
              </div>
            </div>
          ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h1 style={{ color: 'var(--accent-blue)', fontSize: '20px', fontWeight: '700' }}>{CERT_LABELS[cert]} Practice Test</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Question {current + 1} of {questions.length}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', minWidth: 0 }}>
              {templateBar}
              {progressBar}
              <button onClick={() => triggerPause(null)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', cursor: 'pointer' }}>⏸ Pause</button>
            </div>
          </div>
          )}
          <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '24px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: 'var(--accent-blue)', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{q.topic}</div>
                {q.from_template && <span style={{ color: 'var(--accent-blue)', fontSize: '11px', fontWeight: '600', opacity: 0.7 }}>⚡ Template</span>}
                {q.source_cert && <span style={{ fontSize: '11px', fontWeight: '700', color: CERT_COLORS[q.source_cert], backgroundColor: 'var(--background)', border: `1px solid ${CERT_COLORS[q.source_cert]}`, borderRadius: '4px', padding: '1px 7px', opacity: 0.9 }}>{CERT_LABELS[q.source_cert]}</span>}
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={() => toggleBookmark(current)}
                  style={{ background: 'none', border: `1px solid ${bookmarked[current] ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '6px', color: bookmarked[current] ? 'var(--accent-blue)' : 'var(--text-secondary)', fontSize: '12px', padding: '6px 10px', cursor: 'pointer', fontWeight: bookmarked[current] ? '600' : '400' }}>
                  🔖 {bookmarked[current] ? 'Saved' : 'Save'}
                </button>
                <button onClick={() => setFlagModal({ questionIndex: current })}
                  style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text-secondary)', fontSize: '12px', padding: '6px 10px', cursor: 'pointer' }}>⚑ Flag</button>
              </div>
            </div>
            <QuestionText text={q.question} />
        <QuestionExhibit exhibit={q.exhibit} />
            <AnswerArea question={q} value={selectedAnswer} onChange={setSelectedAnswer} revealed={revealed} explanationScope="all" />
          </div>
          <div style={{ display: 'flex', justifyContent: isMobile ? 'flex-end' : 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {!isMobile && <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>1–4 to select · Enter to submit/next</span>}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {revealed && q._wrongAnswerId && (
                <button
                  onClick={() => markAsLearned(current)}
                  disabled={markedLearned[current]}
                  style={{ backgroundColor: markedLearned[current] ? 'rgba(46,204,113,0.1)' : 'var(--surface)', color: markedLearned[current] ? 'var(--success)' : 'var(--accent-purple)', border: `1px solid ${markedLearned[current] ? 'rgba(46,204,113,0.4)' : 'rgba(167,139,250,0.4)'}`, borderRadius: '8px', padding: '12px 18px', fontSize: '13px', fontWeight: '600', cursor: markedLearned[current] ? 'default' : 'pointer' }}>
                  {markedLearned[current] ? '✓ Marked as Learned' : '✓ Mark as Learned'}
                </button>
              )}
              {!revealed ? (
                <button onClick={submitAnswer} disabled={!isAnswered(q, selectedAnswer)}
                  style={{ backgroundColor: 'var(--accent-blue)', color: '#E8E8E8', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: !isAnswered(q, selectedAnswer) ? 'not-allowed' : 'pointer', opacity: !isAnswered(q, selectedAnswer) ? 0.5 : 1 }}>
                  Submit Answer
                </button>
              ) : (
                <button onClick={nextQuestion} disabled={saving}
                  style={{ backgroundColor: 'var(--success)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: saving ? 'not-allowed' : 'pointer' }}>
                  {saving ? 'Saving...' : isLast ? 'Finish Test' : 'Next Question →'}
                </button>
              )}
            </div>
          </div>
        </div>
        {!isMobile && <ChatPanel cert={q.source_cert || cert} question={q.question} topic={q.topic} options={q.options} isMobile={false} />}
      </div>
      {isMobile && <ChatPanel cert={q.source_cert || cert} question={q.question} topic={q.topic} options={q.options} isMobile={true} isOpen={chatOpen} onClose={() => setChatOpen(false)} />}
      {pauseModal}
      {flagModalEl}
      {bookmarkPending !== null && <BookmarkModal onSave={saveBookmark} onCancel={() => setBookmarkPending(null)} />}
      {isPractice && <FloatingReferencePanel cert={cert} />}
    </>
  )
}

export default function TestPage() {
  return <Suspense><TestPageInner /></Suspense>
}
