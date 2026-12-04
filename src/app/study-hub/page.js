'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getChapter, chapterSlug } from '@/data/guides'
import { createClient } from '@/lib/supabase/client'
import DailyStreak from '@/components/DailyStreak'
import { aggregateTopicRows, weightOf, getDomains } from '@/data/examVersions'
import { useExamVersions } from '@/lib/useExamVersions'
import { WORKSPACES } from '@/lib/studyNav'
import { LAB_SETS } from '@/data/labs'
import useLabProgress, { labStatus } from '@/lib/useLabProgress'

const CERT_KEYS = ['ccna', 'network-plus', 'security-plus']
const CERT_LABELS = { ccna: 'CCNA', 'network-plus': 'Network+', 'security-plus': 'Security+' }
const CERT_FULL = { ccna: 'Cisco Certified Network Associate', 'network-plus': 'CompTIA Network+', 'security-plus': 'CompTIA Security+' }
const CERT_COLORS = { ccna: 'var(--accent-blue)', 'network-plus': 'var(--accent-purple)', 'security-plus': 'var(--error)' }
const CERT_HREF = { ccna: '/study-hub/ccna', 'network-plus': '/study-hub/network-plus', 'security-plus': '/study-hub/security-plus' }
const PASSING_PCT = { ccna: 82.5, 'network-plus': 80, 'security-plus': 83.3 }

function scoreColor(pct) {
  if (pct === null) return 'var(--text-secondary)'
  if (pct >= 80) return 'var(--success)'
  if (pct >= 65) return 'var(--warning)'
  return 'var(--error)'
}

function accuracy(rows) {
  if (!rows?.length) return null
  const total = rows.reduce((s, r) => s + r.total_seen, 0)
  const correct = rows.reduce((s, r) => s + r.total_correct, 0)
  return total ? Math.round((correct / total) * 100) : null
}

function predicted(rows, cert, versionId) {
  if (!rows?.length) return null
  const covered = rows.filter(r => weightOf(cert, versionId, r.topic) && r.total_seen >= 3)
  if (!covered.length) return null
  const num = covered.reduce((s, r) => s + weightOf(cert, versionId, r.topic) * (r.total_correct / r.total_seen), 0)
  const den = covered.reduce((s, r) => s + weightOf(cert, versionId, r.topic), 0)
  return den ? Math.round((num / den) * 100) : null
}

function daysUntil(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr + 'T00:00:00')
  if (isNaN(d)) return null
  return Math.ceil((d - new Date(new Date().toDateString())) / 86400000)
}

export default function StudyHubPage() {
  const { versionFor } = useExamVersions()
  const [topicPerf, setTopicPerf] = useState({})
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [examDates, setExamDates] = useState({})
  const [pausedTest, setPausedTest] = useState(null)
  const [guideResume, setGuideResume] = useState(null)
  const labProgress = useLabProgress()

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }
      const [{ data: perf }, { data: sess }, { data: profile }, { data: paused }, { data: reading }] = await Promise.all([
        supabase.from('topic_performance').select('cert, topic, total_seen, total_correct, last_seen').eq('user_id', user.id),
        supabase.from('test_sessions').select('cert, score_pct, total_questions, correct, completed_at').eq('user_id', user.id).order('completed_at', { ascending: false }).limit(20),
        supabase.from('profiles').select('exam_dates').eq('id', user.id).single(),
        supabase.from('paused_tests').select('id, cert, mode, total_questions, answered_count, paused_at').eq('user_id', user.id).order('paused_at', { ascending: false }).limit(1).maybeSingle(),
        supabase.from('guide_progress').select('cert, chapter_id, last_page').eq('user_id', user.id).is('completed_at', null).gt('last_page', 1).order('updated_at', { ascending: false }).limit(1).maybeSingle(),
      ])
      if (profile?.exam_dates) setExamDates(profile.exam_dates)
      if (paused) setPausedTest(paused)
      if (reading) { const ch = getChapter(reading.cert, reading.chapter_id); if (ch && ch.ready !== false) setGuideResume({ ...reading, title: ch.title }) }

      const grouped = {}
      for (const row of perf ?? []) {
        if (!grouped[row.cert]) grouped[row.cert] = []
        grouped[row.cert].push(row)
      }
      setTopicPerf(grouped)
      const allSessions = sess ?? []
      setSessions(allSessions)
      setLoading(false)
    }
    load()
  }, [])

  // Rows from older blueprints are merged into each cert's selected version
  const perfByCert = Object.fromEntries(CERT_KEYS.map(c => [c, aggregateTopicRows(c, versionFor(c), topicPerf[c])]))
  const totalQuestions = Object.values(perfByCert).flat().reduce((s, r) => s + r.total_seen, 0)
  const testsTaken = sessions.length

  const recentSessions = sessions.slice(0, 5)

  const certCards = CERT_KEYS.map(cert => {
    const rows = perfByCert[cert]
    return {
      cert,
      acc: accuracy(rows),
      pred: predicted(rows, cert, versionFor(cert)),
      weakCount: (rows ?? []).filter(r => r.total_seen >= 3 && (r.total_correct / r.total_seen) < 0.65).length,
      domainCount: getDomains(cert, versionFor(cert)).length,
      coveredDomains: (rows ?? []).filter(r => weightOf(cert, versionFor(cert), r.topic) && r.total_seen >= 3).length,
    }
  })

  const allWeak = Object.values(perfByCert).flat()
    .filter(r => r.total_seen >= 3 && (r.total_correct / r.total_seen) < 0.65)
    .sort((a, b) => (a.total_correct / a.total_seen) - (b.total_correct / b.total_seen))
  const worstTopic = allWeak[0] ?? null

  const guideSet = LAB_SETS.find(s => s.guide)
  const nextLabIdx = guideSet ? guideSet.labs.findIndex(l => labStatus(labProgress, guideSet.id, l).state !== 'done') : -1
  const nextLab = nextLabIdx >= 0 ? guideSet.labs[nextLabIdx] : null
  const allRows = Object.values(perfByCert).flat()
  const overallAcc = accuracy(allRows)
  const lastSession = sessions[0]
  const hints = {
    study: guideResume ? `Continue ${guideResume.chapter_id} · page ${guideResume.last_page}` : 'Reading, flashcards, reference',
    test: pausedTest ? `Paused test · ${pausedTest.answered_count}/${pausedTest.total_questions} answered` : lastSession ? `Last test: ${lastSession.score_pct}%` : 'Take your first practice test',
    labs: nextLab ? `Up next: ${nextLab.title.split(':')[0]}` : 'Every guide lab done',
    overview: overallAcc !== null ? `${overallAcc}% overall accuracy` : 'Progress and cert pages',
  }

  if (loading) {
    const shimmer = { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', animation: 'sh-pulse 1.4s ease-in-out infinite' }
    return (
      <div>
        <style>{`@keyframes sh-pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.5 } } @media (max-width:768px){ .sk-cert{ grid-template-columns:1fr !important } .sk-stats{ grid-template-columns:repeat(2,1fr) !important } }`}</style>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ color: 'var(--accent-blue)', fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>Study Hub</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Your cert readiness command center.</p>
        </div>
        <div style={{ ...shimmer, height: '72px', marginBottom: '24px' }} />
        <div className="sk-cert" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {[0, 1, 2].map(i => <div key={i} style={{ ...shimmer, height: '150px' }} />)}
        </div>
        <div style={{ ...shimmer, height: '180px' }} />
      </div>
    )
  }

  return (
    <div>
      <style>{`
        @media (max-width: 768px) {
          .sh-cert-grid { grid-template-columns: 1fr !important; }
          .sh-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .sh-cert-card-inner { flex-direction: row !important; align-items: center !important; gap: 12px !important; }
          .sh-cert-score { font-size: 28px !important; min-width: 56px !important; }
          .sh-cert-bar { display: none !important; }
          .sh-cert-pred { display: none !important; }
          .sh-ws-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; }
          .sh-ws-card { padding: 14px !important; }
        }
        @media (min-width: 769px) and (max-width: 1100px) {
          .sh-ws-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: 'var(--accent-blue)', fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>Study Hub</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          {testsTaken > 0 ? `${totalQuestions.toLocaleString()} questions answered · ${testsTaken} test${testsTaken === 1 ? '' : 's'} taken` : 'Your cert readiness command center.'}
        </p>
      </div>

      <h2 style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px' }}>Where do you want to start?</h2>
      <nav aria-label="Workspaces" className="sh-ws-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {WORKSPACES.map(w => (
          <Link key={w.key} href={w.home} className="sh-ws-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '6px', textDecoration: 'none', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderTop: `4px solid ${w.color}`, borderRadius: '12px', padding: '16px', minWidth: 0 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = w.color }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.borderTopColor = w.color }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span aria-hidden="true" style={{ fontSize: '24px', lineHeight: 1 }}>{w.icon}</span>
              <span style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: '800' }}>{w.label}</span>
            </span>
            <span className="m-hide" style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.45 }}>{w.blurb}</span>
            <span style={{ color: w.color, fontSize: '13px', fontWeight: '700', lineHeight: 1.4, marginTop: 'auto' }}>{hints[w.key]} →</span>
          </Link>
        ))}
      </nav>

      {guideResume && (
        <Link href={`/study-hub/guide/${guideResume.cert}/${chapterSlug(guideResume.chapter_id)}?p=${guideResume.last_page}`}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', textDecoration: 'none', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)', borderRadius: '10px', padding: '12px 18px', marginBottom: '16px' }}>
          <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600' }}>
            <span style={{ color: 'var(--accent-purple)', fontWeight: '700' }}>📖 Continue reading:</span> {guideResume.chapter_id} {guideResume.title} · page {guideResume.last_page}
          </span>
          <span style={{ color: 'var(--accent-purple)', fontSize: '13px', fontWeight: '700' }}>Open →</span>
        </Link>
      )}

      <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: pausedTest && worstTopic ? 'repeat(2, minmax(0, 1fr))' : '1fr', gap: '16px', marginBottom: (pausedTest || worstTopic) ? '24px' : 0 }}>
      {/* Jump back in — resume a paused test */}
      {pausedTest && (
        <Link href={`/study-hub/test?resume=${pausedTest.id}`} style={{ textDecoration: 'none' }}>
          <div style={{ backgroundColor: 'rgba(241,196,15,0.08)', border: '1px solid var(--warning-border)', borderLeft: '4px solid var(--warning)', borderRadius: '10px', padding: '16px 20px', height: '100%', boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', cursor: 'pointer' }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--warning)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>↩ Jump back in</div>
              <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600' }}>
                Resume your {CERT_LABELS[pausedTest.cert] ?? 'Mixed'} {{ practice: 'practice test', simulation: 'simulation', real: 'real exam' }[pausedTest.mode] ?? 'test'}
                <span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}> — {pausedTest.answered_count}/{pausedTest.total_questions} answered</span>
              </div>
            </div>
            <span style={{ backgroundColor: 'var(--warning)', color: '#0D0D0D', borderRadius: '8px', padding: '9px 16px', fontSize: '13px', fontWeight: '700', whiteSpace: 'nowrap' }}>Resume →</span>
          </div>
        </Link>
      )}

      {/* Recommended Focus — top of page */}
      {worstTopic && (() => {
        const certLabel = CERT_LABELS[worstTopic.cert]
        const color = CERT_COLORS[worstTopic.cert]
        const pct = Math.round((worstTopic.total_correct / worstTopic.total_seen) * 100)
        const passing = PASSING_PCT[worstTopic.cert]
        return (
          <div style={{ backgroundColor: 'var(--surface)', border: `1px solid ${color}`, borderLeft: `4px solid ${color}`, borderRadius: '10px', padding: '16px 20px', height: '100%', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>⚡ Recommended Next</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', marginBottom: '2px' }}>{certLabel} — {worstTopic.topic}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                  {pct}% accuracy · passing is {passing}% · {worstTopic.total_seen} questions seen
                </div>
              </div>
              <Link href="/study-hub/test" style={{ textDecoration: 'none', flexShrink: 0 }}>
                <button style={{ backgroundColor: color, color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  Practice Now →
                </button>
              </Link>
            </div>
          </div>
        )
      })()}
      </div>

      {/* Cert Readiness Cards */}
      <div className="sh-cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {certCards.map(({ cert, acc, pred, weakCount, domainCount, coveredDomains }) => {
          const color = CERT_COLORS[cert]
          const accColor = acc !== null ? scoreColor(acc) : color
          const predColor = pred !== null ? scoreColor(pred) : 'var(--text-secondary)'
          return (
            <Link key={cert} href={CERT_HREF[cert]} style={{ textDecoration: 'none' }}>
              <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px', cursor: 'pointer', height: '100%', boxSizing: 'border-box' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = color}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div className="sh-cert-card-inner" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <div style={{ color, fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{CERT_LABELS[cert]}</div>
                      {(() => {
                        const d = daysUntil(examDates[cert])
                        if (d == null) return null
                        const cc = d < 0 ? 'var(--text-secondary)' : d <= 14 ? 'var(--error)' : d <= 45 ? 'var(--warning)' : 'var(--success)'
                        const txt = d < 0 ? 'past' : d === 0 ? 'today!' : d === 1 ? 'tomorrow' : `${d}d`
                        return <span style={{ fontSize: '12px', fontWeight: '700', color: cc, backgroundColor: `${cc}18`, border: `1px solid ${cc}40`, borderRadius: '4px', padding: '2px 7px', whiteSpace: 'nowrap', flexShrink: 0 }}>📅 {txt}</span>
                      })()}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{CERT_FULL[cert]}</div>
                    <div className="sh-cert-score" style={{ color: accColor, fontSize: '36px', fontWeight: '800', lineHeight: 1, marginBottom: '8px' }}>
                      {acc !== null ? `${acc}%` : '—'}
                    </div>
                    <div className="sh-cert-bar" style={{ height: '5px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
                      {acc !== null && <div style={{ height: '100%', width: `${acc}%`, backgroundColor: accColor, borderRadius: '3px' }} />}
                    </div>
                    <div className="sh-cert-pred" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {pred !== null && (
                        <span style={{ fontSize: '12px', color: predColor, backgroundColor: `${predColor}18`, border: `1px solid ${predColor}40`, borderRadius: '4px', padding: '2px 6px', fontWeight: '700' }}>
                          ~{pred}% predicted
                        </span>
                      )}
                      {weakCount > 0 && (
                        <span style={{ fontSize: '12px', color: 'var(--error)', backgroundColor: 'rgba(204,0,0,0.1)', border: '1px solid rgba(204,0,0,0.25)', borderRadius: '4px', padding: '2px 6px' }}>
                          {weakCount} weak
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '12px' }}>
                    {acc !== null ? `${coveredDomains}/${domainCount} domains · View →` : 'No data yet — take a test'}
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <DailyStreak />

      {/* Recent Tests */}
      <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '18px' }}>
        <h2 style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '700', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Recent Tests</h2>
        {recentSessions.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>No activity yet. Take your first test to get started.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recentSessions.map((s, i) => {
              const color = scoreColor(s.score_pct)
              const date = new Date(s.completed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              return (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', backgroundColor: 'var(--background)', borderRadius: '8px', border: '1px solid var(--border)', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', minWidth: 0 }}>
                    <span style={{ color: CERT_COLORS[s.cert] ?? 'var(--success)', fontSize: '12px', fontWeight: '700', flexShrink: 0 }}>{CERT_LABELS[s.cert] ?? 'Mixed'}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{s.correct}/{s.total_questions}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{date}</span>
                    <span style={{ color, fontSize: '14px', fontWeight: '700', minWidth: '38px', textAlign: 'right' }}>{s.score_pct}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
