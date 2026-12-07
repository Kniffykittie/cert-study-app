'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useState } from 'react'
import { WORKSPACES, workspaceFor } from '@/lib/studyNav'
import useEscapeKey from '@/lib/useEscapeKey'

const TABS = [
  { key: 'home', label: 'Dashboard', icon: '🏠', href: '/study-hub', color: 'var(--accent-blue)' },
  ...WORKSPACES.map(w => ({ key: w.key, label: w.label, icon: w.icon, href: w.home, color: w.color })),
]

export default function StudyHubBottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [leaveTarget, setLeaveTarget] = useState(null)
  const closeLeave = useCallback(() => setLeaveTarget(null), [])
  useEscapeKey(leaveTarget ? closeLeave : null)
  if (pathname?.endsWith('/lesson')) return null

  function handleClick(e, href) {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('testInProgress')) {
      e.preventDefault()
      setLeaveTarget(href)
    }
  }

  return (
    <>
      <style>{`
        .sh-bottom-nav { display: none; }
        @media (max-width: 768px) {
          .sh-bottom-nav {
            display: flex; position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;
            background: var(--surface); border-top: 1px solid var(--border);
            padding-bottom: env(safe-area-inset-bottom, 0px);
          }
        }
      `}</style>
      <nav className="sh-bottom-nav" aria-label="Quick tabs">
        {TABS.map(tab => {
          const inTab = tab.key === 'home' ? pathname === '/study-hub' : workspaceFor(pathname)?.key === tab.key
          return (
            <Link
              key={tab.key}
              href={tab.href}
              onClick={e => handleClick(e, tab.href)}
              aria-current={pathname === tab.href ? 'page' : inTab ? 'true' : undefined}
              style={{
                flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                minHeight: '56px', padding: '6px 2px', textDecoration: 'none',
                color: inTab ? tab.color : 'var(--text-secondary)',
                borderTop: inTab ? `2px solid ${tab.color}` : '2px solid transparent',
                transition: 'color 0.15s',
              }}
            >
              <span aria-hidden="true" style={{ fontSize: '19px', lineHeight: 1, marginBottom: '4px' }}>{tab.icon}</span>
              <span style={{ fontSize: '12px', fontWeight: inTab ? '700' : '500', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tab.label}</span>
            </Link>
          )
        })}
      </nav>

      {leaveTarget && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 400, padding: '20px' }}
          onClick={closeLeave}>
          <div role="dialog" aria-modal="true" aria-label="Test in progress" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', maxWidth: '380px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ color: 'var(--warning)', fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>⏸ Test in progress</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: '0 0 18px' }}>
              Your test will be saved automatically so you can resume it later. Leave anyway?
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button autoFocus onClick={closeLeave}
                style={{ flex: 1, backgroundColor: 'var(--background)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                Stay
              </button>
              <button onClick={() => { const href = leaveTarget; setLeaveTarget(null); router.push(href) }}
                style={{ flex: 1, backgroundColor: 'var(--warning)', color: '#0D0D0D', border: 'none', borderRadius: '8px', padding: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer' }}>
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
