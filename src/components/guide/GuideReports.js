'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { chapterSlug } from '@/data/guides'
import { showToast } from '@/components/Toast'

export default function GuideReports() {
  const [reports, setReports] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/owner/guide-feedback')
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled) setReports(d?.reports ?? null) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  async function dismiss(id) {
    const res = await fetch(`/api/owner/guide-feedback?id=${id}`, { method: 'DELETE' })
    if (!res.ok) { showToast('Could not dismiss that report', 'error'); return }
    setReports(rs => rs.filter(r => r.id !== id))
  }

  if (!reports?.length) return null
  return (
    <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)', borderRadius: '12px', padding: '18px 20px', marginBottom: '20px' }}>
      <h2 style={{ color: 'var(--accent-purple)', fontSize: '17px', fontWeight: '700', margin: '0 0 4px' }}>📖 Study guide reports ({reports.length})</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 12px' }}>Problems readers flagged on guide pages. Only you can see this.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {reports.map(r => (
          <div key={r.id} style={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <Link href={`/study-hub/guide/${r.cert}/${chapterSlug(r.chapter_id)}${r.page ? `?p=${r.page}` : ''}`} style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '600', textDecoration: 'none' }}>
                {r.chapter_id} · page {r.page ?? '?'}{r.page_title ? ` · ${r.page_title}` : ''} →
              </Link>
              <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{new Date(r.created_at).toLocaleString()}</span>
            </div>
            <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '0 0 8px', whiteSpace: 'pre-wrap' }}>{r.message}</p>
            <button onClick={() => dismiss(r.id)} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '5px 12px', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer' }}>Dismiss</button>
          </div>
        ))}
      </div>
    </div>
  )
}
