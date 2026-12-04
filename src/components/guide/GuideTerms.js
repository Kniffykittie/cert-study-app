'use client'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import useEscapeKey from '@/lib/useEscapeKey'

const TermContext = createContext({ glossary: {}, openTerm: () => {}, isOpen: false })

const TOKEN = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|`[^`]+`)/g

const TERM_STYLE = {
  color: 'var(--accent-purple)', fontWeight: '600', cursor: 'pointer',
  borderBottom: '1.5px dotted var(--accent-purple)', borderRadius: '2px',
}

export function useGuideTerms() {
  return useContext(TermContext)
}

export function RichText({ text }) {
  const { glossary, openTerm } = useContext(TermContext)
  return String(text).split(TOKEN).map((part, i) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      const [id, label] = part.slice(2, -2).split('|')
      const entry = glossary[id]
      const shown = label ?? entry?.term ?? id
      if (!entry) return <span key={i}>{shown}</span>
      return (
        <span key={i} role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`${shown}: show definition`} style={TERM_STYLE}
          onClick={() => openTerm(id)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTerm(id) } }}>
          {shown}
        </span>
      )
    }
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: 'var(--text-primary)', fontWeight: '700' }}><RichText text={part.slice(2, -2)} /></strong>
    }
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} style={{ fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '0.92em', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '4px', padding: '1px 5px' }}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

function TermCard({ entry, onClose }) {
  const closeRef = useRef(null)
  useEscapeKey(onClose)
  useEffect(() => { closeRef.current?.focus() }, [])

  const label = { color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700', letterSpacing: '0.6px', textTransform: 'uppercase', margin: '0 0 4px' }
  const body = { color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 14px' }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 600, padding: '16px' }}>
      <div role="dialog" aria-modal="true" aria-label={`Definition: ${entry.term}`} onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '460px', maxHeight: '90vh', overflowY: 'auto', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderTop: '4px solid var(--accent-purple)', borderRadius: '14px', padding: '20px 22px', boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
          <h2 style={{ color: 'var(--accent-purple)', fontSize: '19px', fontWeight: '700', margin: 0, lineHeight: 1.3 }}>{entry.term}</h2>
          <button ref={closeRef} onClick={onClose} aria-label="Close definition"
            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', borderRadius: '8px', width: '36px', height: '36px', flexShrink: 0, fontSize: '18px', cursor: 'pointer' }}>×</button>
        </div>
        <p style={label}>What it is</p>
        <p style={body}>{entry.def}</p>
        {entry.does && (<><p style={label}>What it does</p><p style={body}>{entry.does}</p></>)}
        {entry.example && (
          <div style={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '10px', padding: '12px 14px' }}>
            <p style={label}>Example</p>
            <p style={{ ...body, margin: 0 }}>{entry.example}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function TermProvider({ glossary, children }) {
  const [openId, setOpenId] = useState(null)
  const returnFocus = useRef(null)

  const openTerm = useCallback(id => {
    returnFocus.current = document.activeElement
    setOpenId(id)
  }, [])
  const close = useCallback(() => {
    setOpenId(null)
    returnFocus.current?.focus?.()
  }, [])

  const entry = openId ? glossary?.[openId] : null
  return (
    <TermContext.Provider value={{ glossary: glossary ?? {}, openTerm, isOpen: !!entry }}>
      {children}
      {entry && <TermCard entry={entry} onClose={close} />}
    </TermContext.Provider>
  )
}
