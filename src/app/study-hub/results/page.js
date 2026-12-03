'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { showToast } from '@/components/Toast'
import EmptyState from '@/components/EmptyState'

const CERT_LABELS = { ccna: 'CCNA', 'network-plus': 'Network+', 'security-plus': 'Security+', mixed: 'Mixed — All Certs' }
const CERT_COLORS = { ccna: 'var(--accent-blue)', 'network-plus': 'var(--accent-purple)', 'security-plus': 'var(--error)', mixed: 'var(--success)' }
const CERT_ORDER = ['ccna', 'network-plus', 'security-plus', 'mixed']
const MODE_LABELS = { practice: 'Practice', simulation: 'Simulation', real: 'Real Exam', guide: 'Guide Quiz' }
const MODE_COLORS = { practice: 'var(--accent-blue)', simulation: 'var(--warning)', real: 'var(--error)', guide: 'var(--accent-purple)' }

function scoreColor(pct) {
  if (pct >= 80) return 'var(--success)'
  if (pct >= 65) return 'var(--warning)'
  return 'var(--error)'
}

export default function ResultsPage() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [discarding, setDiscarding] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }
    const { data } = await supabase
      .from('test_sessions')
      .select('id, cert, mode, score_pct, correct, total_questions, completed_at')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
    setSessions(data ?? [])
    setLoading(false)
  }

  async function discard(id) {
    setDiscarding(id)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const session = sessions.find(s => s.id === id)
    if (!user || !session) { setDiscarding(null); return }

    // Back the discarded answers out of topic_performance so readiness / weak domains forget this test
    const { data: answers } = await supabase.from('question_answers').select('topic, is_correct').eq('session_id', id).eq('user_id', user.id)
    const byTopic = {}
    for (const a of answers ?? []) {
      if (!byTopic[a.topic]) byTopic[a.topic] = { total: 0, correct: 0 }
      byTopic[a.topic].total++
      if (a.is_correct) byTopic[a.topic].correct++
    }
    for (const [topic, t] of Object.entries(byTopic)) {
      await supabase.rpc('upsert_topic_performance', { p_user_id: user.id, p_cert: session.cert, p_topic: topic, p_total: -t.total, p_correct: -t.correct })
    }

    const { error: answersErr } = await supabase.from('question_answers').delete().eq('session_id', id).eq('user_id', user.id)
    const { error: sessionErr } = await supabase.from('test_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (answersErr || sessionErr) {
      showToast("Couldn't fully discard that test — try again", 'error')
    } else {
      setSessions(prev => prev.filter(s => s.id !== id))
    }
    setDiscarding(null)
  }

  const grouped = {}
  for (const s of sessions) {
    if (!grouped[s.cert]) grouped[s.cert] = []
    grouped[s.cert].push(s)
  }

  const totalTests = sessions.length
  const avgScore = totalTests
    ? Math.round(sessions.reduce((sum, s) => sum + s.score_pct, 0) / totalTests)
    : null

  return (
    <div>
      <style>{`
        @media (max-width: 768px) {
          .res-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ color: 'var(--accent-blue)', fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>Test History</h1>
        <p style={{ color: 'var(--text-secondary)' }}>All completed tests. Use Discard to remove test sessions from your stats.</p>
      </div>

      {/* Summary row */}
      {!loading && totalTests > 0 && (
        <div className="res-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Tests Taken', value: totalTests, color: 'var(--accent-blue)' },
            { label: 'Average Score', value: `${avgScore}%`, color: scoreColor(avgScore) },
            { label: 'Certs Studied', value: Object.keys(grouped).length, color: 'var(--accent-purple)' },
          ].map(stat => (
            <div key={stat.label} style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '6px' }}>{stat.label}</div>
              <div style={{ color: stat.color, fontSize: '24px', fontWeight: '600' }}>{stat.value}</div>
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Loading...</div>
      ) : totalTests === 0 ? (
        <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px' }}>
          <EmptyState icon="📊" title="No completed tests yet" subtitle="Take your first test and your scores, history, and trends will show up here." ctaLabel="Take a Test →" ctaHref="/study-hub/test" />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {CERT_ORDER.filter(c => grouped[c]).map(cert => {
            const certSessions = grouped[cert]
            const certAvg = Math.round(certSessions.reduce((s, t) => s + t.score_pct, 0) / certSessions.length)
            const color = CERT_COLORS[cert]
            return (
              <div key={cert} style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
                {/* Cert header */}
                <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ color, fontSize: '18px', fontWeight: '700' }}>{CERT_LABELS[cert]}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{certSessions.length} test{certSessions.length !== 1 ? 's' : ''}</span>
                  </div>
                  <span style={{ color: scoreColor(certAvg), fontSize: '16px', fontWeight: '700' }}>Avg {certAvg}%</span>
                </div>

                {/* Sessions table */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {certSessions.map((s, i) => {
                    const date = new Date(s.completed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
                    return (
                      <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)', borderBottom: i < certSessions.length - 1 ? '1px solid var(--border)' : 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{ color: '#E8E8E8', fontSize: '14px', fontWeight: '500' }}>{s.correct} / {s.total_questions} correct</span>
                          {s.mode && (
                            <span style={{ fontSize: '11px', fontWeight: '600', color: MODE_COLORS[s.mode], backgroundColor: 'var(--background)', border: `1px solid ${MODE_COLORS[s.mode]}`, borderRadius: '4px', padding: '2px 7px', opacity: 0.85 }}>
                              {MODE_LABELS[s.mode] ?? s.mode}
                            </span>
                          )}
                          <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{date}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ color: scoreColor(s.score_pct), fontSize: '18px', fontWeight: '700', minWidth: '48px', textAlign: 'right' }}>{s.score_pct}%</span>
                          <button
                            onClick={() => discard(s.id)}
                            disabled={discarding === s.id}
                            style={{ backgroundColor: 'var(--background)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '5px 12px', fontSize: '12px', cursor: discarding === s.id ? 'not-allowed' : 'pointer', opacity: discarding === s.id ? 0.5 : 1 }}>
                            {discarding === s.id ? 'Removing...' : 'Discard'}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
