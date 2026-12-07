'use client'
import { useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getGuide, chapterSlug } from '@/data/guides'
import { ACRONYMS } from '@/data/guides/network-plus/acronyms'

const KNOWN_KEY = 'np_acronyms_known'

const SPECIAL = {
  A: /\bA (?:record|records)\b/,
  IPSec: /\bIPsec\b/i,
  'TACAS+': /TACACS\+/,
}

const flatten = b => {
  if (!b) return ''
  if (typeof b === 'string') return b
  if (Array.isArray(b)) return b.map(flatten).join(' ')
  if (typeof b === 'object') return Object.values(b).map(flatten).join(' ')
  return ''
}

const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function whereTaught(guide) {
  const pages = []
  for (const d of guide.domains) for (const c of d.chapters) {
    if (c.ready === false || !c.sections) continue
    c.sections.forEach((s, i) => pages.push({ ch: c.id, title: c.title, p: i + 1, text: `${s.heading} ${flatten(s.blocks)}` }))
  }
  const map = {}
  for (const { a } of ACRONYMS) {
    const re = SPECIAL[a] || new RegExp(`(?<![A-Za-z0-9-])${escapeRe(a)}(?![A-Za-z0-9])`)
    const hits = []
    for (const pg of pages) {
      if (re.test(pg.text) && !hits.some(h => h.ch === pg.ch)) hits.push(pg)
      if (hits.length === 3) break
    }
    map[a] = hits
  }
  return map
}

const subscribe = cb => { window.addEventListener('storage', cb); window.addEventListener('acronymsknownchange', cb); return () => { window.removeEventListener('storage', cb); window.removeEventListener('acronymsknownchange', cb) } }
const readKnown = () => { try { return localStorage.getItem(KNOWN_KEY) || '[]' } catch { return '[]' } }

function saveKnown(set) {
  try { localStorage.setItem(KNOWN_KEY, JSON.stringify([...set])) } catch {}
  window.dispatchEvent(new Event('acronymsknownchange'))
}

const shuffle = arr => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export default function AcronymsPage() {
  const { cert } = useParams()
  const guide = getGuide(cert)
  const taught = useMemo(() => (guide && cert === 'network-plus' ? whereTaught(guide) : {}), [guide, cert])
  const [mode, setMode] = useState('list')
  const [query, setQuery] = useState('')
  const knownRaw = useSyncExternalStore(subscribe, readKnown, () => '[]')
  const known = useMemo(() => { try { return new Set(JSON.parse(knownRaw)) } catch { return new Set() } }, [knownRaw])
  const [deck, setDeck] = useState([])
  const [idx, setIdx] = useState(0)
  const [shown, setShown] = useState(false)
  const [onlyNew, setOnlyNew] = useState(true)

  if (cert !== 'network-plus' || !guide) {
    return <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>The acronym list is available for Network+ only.</p>
  }

  const q = query.trim().toLowerCase()
  const list = q ? ACRONYMS.filter(x => x.a.toLowerCase().includes(q) || x.full.toLowerCase().includes(q) || x.plain.toLowerCase().includes(q)) : ACRONYMS

  const startQuiz = () => {
    const pool = onlyNew ? ACRONYMS.filter(x => !known.has(x.a)) : ACRONYMS
    setDeck(shuffle(pool.length ? pool : ACRONYMS))
    setIdx(0); setShown(false); setMode('quiz')
  }

  const mark = knewIt => {
    const card = deck[idx]
    const next = new Set(known)
    if (knewIt) next.add(card.a); else next.delete(card.a)
    saveKnown(next)
    setShown(false); setIdx(i => i + 1)
  }

  const btn = on => ({ padding: '9px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, backgroundColor: on ? 'var(--accent-blue)' : 'var(--surface)', color: on ? 'var(--on-accent)' : 'var(--text-primary)' })
  const action = { padding: '10px 18px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)' }
  const card = deck[idx]

  return (
    <div>
      <Link href="/study-hub/guide" style={{ color: 'var(--accent-blue)', fontSize: '14px', textDecoration: 'none' }}>← Study Guide</Link>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '26px', fontWeight: '700', margin: '10px 0 6px' }}>Network+ acronym list</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: '0 0 18px', lineHeight: 1.6, maxWidth: '720px' }}>
        All {ACRONYMS.length} acronyms on CompTIA&apos;s official N10-009 list, which CompTIA says candidates should know. Each shows CompTIA&apos;s expansion, what it means in plain words, and the chapters that teach it.
        You know {known.size} of {ACRONYMS.length}.
      </p>

      <div role="group" aria-label="View" className="m-wrap" style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button onClick={() => setMode('list')} aria-pressed={mode === 'list'} style={btn(mode === 'list')}>List</button>
        <button onClick={startQuiz} aria-pressed={mode === 'quiz'} style={btn(mode === 'quiz')}>Quiz me</button>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px', cursor: 'pointer' }}>
          <input type="checkbox" checked={onlyNew} onChange={e => setOnlyNew(e.target.checked)} />
          Quiz only the ones I don&apos;t know yet
        </label>
      </div>

      {mode === 'quiz' ? (
        card ? (
          <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', maxWidth: '640px' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '8px' }}>Card {idx + 1} of {deck.length}</div>
            <div style={{ color: 'var(--text-primary)', fontSize: '34px', fontWeight: '800', marginBottom: '14px', overflowWrap: 'anywhere' }}>{card.a}</div>
            <div aria-live="polite">
              {shown ? (
                <>
                  <div style={{ color: 'var(--text-primary)', fontSize: '17px', fontWeight: '600', marginBottom: '6px' }}>{card.full}</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6 }}>{card.plain}</div>
                  {card.note && <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px', lineHeight: 1.5 }}>Note: {card.note}</div>}
                </>
              ) : <div style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Say what it stands for and what it does, then check.</div>}
            </div>
            <div className="m-col" style={{ display: 'flex', gap: '8px', marginTop: '18px', flexWrap: 'wrap' }}>
              {!shown
                ? <button onClick={() => setShown(true)} style={{ ...action, backgroundColor: 'var(--accent-blue)', borderColor: 'var(--accent-blue)', color: 'var(--on-accent)' }}>Show answer</button>
                : <>
                    <button onClick={() => mark(true)} style={action}>✓ I knew it</button>
                    <button onClick={() => mark(false)} style={action}>↺ Not yet</button>
                  </>}
            </div>
          </div>
        ) : (
          <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', maxWidth: '640px' }}>
            <p style={{ color: 'var(--text-primary)', fontSize: '16px', margin: '0 0 12px' }}>Round finished. You know {known.size} of {ACRONYMS.length}.</p>
            <button onClick={startQuiz} style={{ ...action, backgroundColor: 'var(--accent-blue)', borderColor: 'var(--accent-blue)', color: 'var(--on-accent)' }}>Another round</button>
          </div>
        )
      ) : (
        <>
          <label htmlFor="acronym-search" style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '6px' }}>Search acronyms</label>
          <input id="acronym-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. DHCP, encryption, fiber"
            style={{ width: '100%', maxWidth: '420px', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)', fontSize: '15px', marginBottom: '16px', boxSizing: 'border-box' }} />
          <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
            {list.map(x => (
              <div key={x.a} style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px 14px', minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <strong style={{ color: 'var(--text-primary)', fontSize: '17px' }}>{x.a}</strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{x.full}</span>
                  {known.has(x.a) && <span style={{ color: 'var(--success)', fontSize: '13px' }}>✓ known</span>}
                </div>
                <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.55, marginTop: '4px' }}>{x.plain}</div>
                {x.note && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, marginTop: '4px' }}>Note: {x.note}</div>}
                {taught[x.a]?.length > 0 && (
                  <div style={{ fontSize: '13px', marginTop: '6px', color: 'var(--text-secondary)' }}>
                    Taught in:{' '}
                    {taught[x.a].map((h, i) => (
                      <span key={h.ch}>{i > 0 && ', '}<Link href={`/study-hub/guide/${cert}/${chapterSlug(h.ch)}?p=${h.p}`} style={{ color: 'var(--accent-blue)' }}>{h.ch} {h.title}</Link></span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          {list.length === 0 && <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>No acronyms match “{query}”.</p>}
        </>
      )}
    </div>
  )
}
