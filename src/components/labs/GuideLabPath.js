'use client'
import Link from 'next/link'
import { getChapter, chapterSlug } from '@/data/guides'
import { labStatus } from '@/lib/useLabProgress'

const PILL = {
  done: { label: '✓ Done', color: 'var(--success)' },
  started: { label: 'In progress', color: 'var(--warning)' },
  next: { label: 'Up next', color: 'var(--accent-blue)' },
  todo: { label: 'Not started', color: 'var(--text-secondary)' },
}

export function guideLabGroups(set, chapterIds) {
  const groups = []
  for (const lab of set.labs) {
    if (!lab.chapter || (chapterIds && !chapterIds.includes(lab.chapter))) continue
    let g = groups.find(x => x.chapter === lab.chapter)
    if (!g) { g = { chapter: lab.chapter, labs: [] }; groups.push(g) }
    g.labs.push(lab)
  }
  return groups
}

export default function GuideLabPath({ set, progress, chapterIds, showChapterLink = true }) {
  const groups = guideLabGroups(set, chapterIds)
  const ordered = groups.flatMap(g => g.labs)
  const nextId = ordered.find(l => labStatus(progress, set.id, l).state !== 'done')?.id
  const titleOf = id => set.labs.find(l => l.id === id)
  const fromLabel = (lab, chapter) => {
    const owner = groups.find(x => x.labs.includes(lab))
    const n = owner ? owner.labs.indexOf(lab) + 1 : lab.number
    return owner && owner.chapter !== chapter ? `Chapter ${owner.chapter} Lab ${n}` : `Lab ${n}`
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {groups.map(g => {
        const chapter = getChapter(set.cert, g.chapter)
        const doneCount = g.labs.filter(l => labStatus(progress, set.id, l).state === 'done').length
        return (
          <section key={g.chapter} aria-label={`Chapter ${g.chapter} labs`}>
            <div className="m-wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px 14px', marginBottom: '10px' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--accent-purple)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Chapter {g.chapter}</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '17px', fontWeight: '700' }}>{chapter?.title ?? 'Study Guide chapter'}</div>
              </div>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'baseline', flexWrap: 'wrap' }}>
                <span style={{ color: doneCount === g.labs.length ? 'var(--success)' : 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>{doneCount} of {g.labs.length} labs done</span>
                {showChapterLink && chapter && chapter.ready !== false && (
                  <Link href={`/study-hub/guide/${set.cert}/${chapterSlug(g.chapter)}`} style={{ color: 'var(--accent-blue)', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}>📖 Read the chapter first →</Link>
                )}
              </div>
            </div>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {g.labs.map((lab, i) => {
                const st = labStatus(progress, set.id, lab)
                const state = st.state === 'done' ? 'done' : lab.id === nextId ? 'next' : st.state
                const pill = PILL[state]
                const isNext = state === 'next'
                const from = lab.startFrom ? titleOf(lab.startFrom.lab) : null
                return (
                  <li key={lab.id}>
                    <Link href={`/study-hub/labs/${set.id}/${lab.id}`} className="m-pad"
                      style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', textDecoration: 'none', padding: '14px 16px', borderRadius: '10px',
                        backgroundColor: 'var(--surface)', border: `1px solid ${isNext ? 'var(--accent-blue)' : 'var(--border)'}`, borderLeft: `4px solid ${pill.color}` }}>
                      <span aria-hidden="true" style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '800',
                        backgroundColor: state === 'done' ? 'var(--success)' : 'var(--background)', color: state === 'done' ? '#0D0D0D' : isNext ? 'var(--accent-blue)' : 'var(--text-secondary)',
                        border: state === 'done' ? 'none' : `2px solid ${isNext ? 'var(--accent-blue)' : 'var(--border)'}` }}>
                        {state === 'done' ? '✓' : i + 1}
                      </span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '3px' }}>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700' }}>LAB {i + 1} OF {g.labs.length}</span>
                          <span style={{ color: pill.color, fontSize: '12px', fontWeight: '700', border: `1px solid ${pill.color}`, borderRadius: '12px', padding: '1px 8px' }}>
                            {pill.label}{st.state === 'started' ? ` · ${st.done}/${lab.steps.length} steps` : ''}
                          </span>
                        </span>
                        <span style={{ display: 'block', color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', lineHeight: 1.4 }}>{lab.title}</span>
                        <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '3px' }}>
                          {lab.duration} · {lab.difficulty} · {lab.steps.length} steps{from ? ` · starts from your ${fromLabel(from, g.chapter)} file` : ' · starts from a blank file'}
                        </span>
                      </span>
                      {isNext && <span className="m-hide" style={{ alignSelf: 'center', color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '700', whiteSpace: 'nowrap' }}>{st.state === 'started' ? 'Continue →' : 'Start →'}</span>}
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
