'use client'
import { useState } from 'react'
import { EXAM_VERSIONS, listVersions } from '@/data/examVersions'
import { useExamVersions, saveExamVersion } from '@/lib/useExamVersions'

const LABELS = { ccna: 'CCNA', 'network-plus': 'Network+', 'security-plus': 'Security+' }
const COLORS = { ccna: 'var(--accent-blue)', 'network-plus': 'var(--accent-purple)', 'security-plus': 'var(--error)' }

// Exam date vs the chosen blueprint's start/last-day → a heads-up if they don't line up
function mismatch(version, examDate) {
  if (!examDate || !version) return null
  if (version.startDate && examDate < version.startDate) return `Your exam date is before ${version.short} starts (${version.startDate}) — you'd sit the older version.`
  if (version.lastDay && examDate > version.lastDay) return `Your exam date is after ${version.short} retires (${version.lastDay}) — switch to the newer version.`
  return null
}

export default function ExamVersionPicker({ examDates = {} }) {
  const { versionFor } = useExamVersions()
  const [saving, setSaving] = useState(null)
  const [error, setError] = useState('')

  async function choose(cert, id) {
    setSaving(cert)
    setError('')
    const { error: err } = await saveExamVersion(cert, id)
    if (err) setError(err)
    setSaving(null)
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '4px' }}>EXAM VERSION</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '12px', margin: '0 0 12px' }}>
        Domains, weights, Real Exam mode and your predicted score follow the version you pick. Progress from older versions carries over.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Object.keys(EXAM_VERSIONS).map(cert => {
          const versions = listVersions(cert)
          const current = versionFor(cert)
          const chosen = versions.find(v => v.id === current)
          const warn = mismatch(chosen, examDates[cert])
          return (
            <div key={cert}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ color: COLORS[cert], fontSize: '13px', fontWeight: '600', width: '90px', flexShrink: 0 }}>{LABELS[cert]}</span>
                <div role="radiogroup" aria-label={`${LABELS[cert]} exam version`} style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {versions.map(v => {
                    const on = v.id === current
                    return (
                      <button key={v.id} role="radio" aria-checked={on} disabled={saving === cert || versions.length === 1}
                        onClick={() => !on && choose(cert, v.id)}
                        style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: on ? '700' : '500', cursor: versions.length === 1 ? 'default' : 'pointer', border: `1px solid ${on ? COLORS[cert] : 'var(--border)'}`, backgroundColor: on ? 'var(--background)' : 'transparent', color: on ? COLORS[cert] : 'var(--text-secondary)' }}>
                        {v.short}
                      </button>
                    )
                  })}
                </div>
              </div>
              {chosen?.note && <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px', paddingLeft: '100px' }} className="m-full">{chosen.label} — {chosen.note}</div>}
              {warn && <div style={{ color: 'var(--warning)', fontSize: '12px', marginTop: '4px', paddingLeft: '100px' }} className="m-full">⚠ {warn}</div>}
            </div>
          )
        })}
      </div>
      {error && <p style={{ color: 'var(--error)', fontSize: '12px', marginTop: '8px' }}>Couldn&apos;t save: {error}</p>}
    </div>
  )
}
