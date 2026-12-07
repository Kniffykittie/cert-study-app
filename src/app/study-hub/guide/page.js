'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { GUIDE_CERTS, getGuide, chapterList, chapterSlug } from '@/data/guides'

export default function GuideLanding() {
  const [cert, setCert] = useState('network-plus')
  const [rows, setRows] = useState({})

  useEffect(() => {
    let cancelled = false
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('guide_progress').select('cert, chapter_id, completed_at, best_score, last_page, updated_at').eq('user_id', user.id)
      if (!cancelled) setRows(Object.fromEntries((data ?? []).map(r => [`${r.cert}:${r.chapter_id}`, r])))
    }
    load()
    return () => { cancelled = true }
  }, [])

  const guide = getGuide(cert)
  const ready = chapterList(cert).filter(c => c.ready !== false)
  const done = new Set(Object.entries(rows).filter(([, r]) => r.completed_at).map(([k]) => k))
  const doneCount = ready.filter(c => done.has(`${cert}:${c.id}`)).length
  const resume = ready
    .map(c => ({ c, r: rows[`${cert}:${c.id}`] }))
    .filter(({ r }) => r && !r.completed_at && r.last_page > 1)
    .sort((a, b) => String(b.r.updated_at).localeCompare(String(a.r.updated_at)))[0]

  return (
    <div>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: '700', margin: '0 0 6px' }}>Study Guide</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: '0 0 22px', lineHeight: 1.6, maxWidth: '680px' }}>
        Each chapter teaches one official exam objective with worked examples, quick checks on every page, a chapter quiz (pass with 80% to complete it), and story-based Packet Tracer labs.
      </p>

      {resume && (
        <Link href={`/study-hub/guide/${cert}/${chapterSlug(resume.c.id)}?p=${resume.r.last_page}`} className="m-pad"
          style={{ display: 'block', textDecoration: 'none', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-blue)', borderRadius: '12px', padding: '16px 20px', marginBottom: '20px' }}>
          <span style={{ display: 'block', color: 'var(--accent-blue)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>📖 Continue reading →</span>
          <span style={{ display: 'block', color: 'var(--text-primary)', fontSize: '16px', fontWeight: '600' }}>{resume.c.id} {resume.c.title} · page {resume.r.last_page} of {resume.c.sections.length + 1}</span>
        </Link>
      )}

      <div className="m-wrap" style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {GUIDE_CERTS.map(c => {
          const active = c.key === cert
          return (
            <button key={c.key} onClick={() => c.available && setCert(c.key)} disabled={!c.available} aria-pressed={active}
              style={{ padding: '9px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '600', cursor: c.available ? 'pointer' : 'not-allowed',
                border: `1px solid ${active ? 'var(--accent-blue)' : 'var(--border)'}`, backgroundColor: active ? 'var(--accent-blue)' : 'var(--surface)',
                color: active ? 'var(--on-accent)' : c.available ? 'var(--text-primary)' : 'var(--text-secondary)', opacity: c.available ? 1 : 0.6 }}>
              {c.label}{!c.available && ' · soon'}
            </button>
          )
        })}
      </div>

      {guide && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
            <h2 style={{ color: 'var(--text-primary)', fontSize: '19px', fontWeight: '700', margin: 0 }}>{guide.title}</h2>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{doneCount} of {ready.length} available chapter{ready.length === 1 ? '' : 's'} complete</span>
          </div>

          {cert === 'network-plus' && (
            <Link href="/study-hub/guide/network-plus/acronyms" className="m-pad"
              style={{ display: 'block', textDecoration: 'none', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px 16px', marginBottom: '22px' }}>
              <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '600' }}>📇 Official acronym list</span>
              <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '3px' }}>All 198 acronyms CompTIA lists for N10-009, with plain-English meanings, where each is taught, and a quiz →</span>
            </Link>
          )}

          {guide.domains.map(d => (
            <div key={d.key} style={{ marginBottom: '28px' }}>
              <h3 style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px' }}>{d.key}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {d.chapters.map(c => {
                  const isReady = c.ready !== false
                  const isDone = done.has(`${cert}:${c.id}`)
                  const inner = (
                    <>
                      <span aria-hidden="true" style={{ width: '26px', height: '26px', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700',
                        backgroundColor: isDone ? 'var(--success)' : 'transparent', color: isDone ? '#0D0D0D' : 'var(--text-secondary)', border: isDone ? 'none' : '1px solid var(--border)' }}>
                        {isDone ? '✓' : ''}
                      </span>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: '600', minWidth: '30px' }}>{c.id}</span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', color: isReady ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '15px', fontWeight: '600' }}>{c.title}</span>
                        {isReady && c.summary && <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '3px', lineHeight: 1.5 }}>{c.summary}</span>}
                        {isReady && rows[`${cert}:${c.id}`] && (rows[`${cert}:${c.id}`].best_score != null || rows[`${cert}:${c.id}`].last_page > 1) && (
                          <span style={{ display: 'block', color: isDone ? 'var(--success)' : 'var(--accent-blue)', fontSize: '13px', fontWeight: '600', marginTop: '4px' }}>
                            {isDone ? '✓ Complete' : `In progress · page ${rows[`${cert}:${c.id}`].last_page ?? 1}`}{rows[`${cert}:${c.id}`].best_score != null ? ` · best quiz ${rows[`${cert}:${c.id}`].best_score}%` : ''}
                          </span>
                        )}
                        <span className="m-only" style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '6px' }}>{isReady ? `${c.sections.length + 1} pages · ${c.minutes} min →` : 'Coming soon'}</span>
                      </span>
                      <span className="m-hide" style={{ color: 'var(--text-secondary)', fontSize: '13px', whiteSpace: 'nowrap' }}>{isReady ? `${c.sections.length + 1} pages · ${c.minutes} min →` : 'Coming soon'}</span>
                    </>
                  )
                  const rowStyle = { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '10px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', textDecoration: 'none' }
                  return isReady
                    ? <Link key={c.id} href={`/study-hub/guide/${cert}/${chapterSlug(c.id)}`} style={rowStyle}>{inner}</Link>
                    : <div key={c.id} style={{ ...rowStyle, opacity: 0.65 }}>{inner}</div>
                })}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
