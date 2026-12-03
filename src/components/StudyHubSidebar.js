'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LIFE_HUB_ENABLED } from '@/lib/features'

const OWNER_EMAIL = 'sethproper40@yahoo.com'

const SECTIONS = [
  {
    label: 'Certs',
    items: [
      { label: 'CCNA', href: '/study-hub/ccna' },
      { label: 'Network+', href: '/study-hub/network-plus' },
      { label: 'Security+', href: '/study-hub/security-plus' },
      { label: 'Cert Guide', href: '/study-hub/cert-guide' },
    ]
  },
  {
    label: 'Study',
    items: [
      { label: 'Study Guide', href: '/study-hub/guide' },
      { label: 'Study Mode', href: '/study-hub/study' },
      { label: 'Flashcards', href: '/study-hub/flashcards' },
      { label: 'Reference Sheets', href: '/study-hub/reference' },
      { label: 'Bookmarks', href: '/study-hub/bookmarks' },
    ]
  },
  {
    label: 'Test',
    items: [
      { label: 'Take a Test', href: '/study-hub/test' },
      { label: 'Results', href: '/study-hub/results' },
      { label: 'Progress', href: '/study-hub/progress' },
      { label: 'Flagged Questions', href: '/study-hub/flagged' },
    ]
  },
  {
    label: 'Labs',
    items: [
      { label: 'Packet Tracer Labs', href: '/study-hub/labs' },
      { label: 'IOS Commands', href: '/study-hub/labs/commands' },
      { label: 'Tips & Tricks', href: '/study-hub/labs/tips' },
    ]
  },
  {
    label: 'Owner Tools',
    ownerOnly: true,
    items: [
      { label: 'Generate Templates', href: '/study-hub/templates' },
      { label: 'Template Library', href: '/study-hub/premade-templates' },
    ]
  },
]

const ALL_HREFS = SECTIONS.flatMap(s => s.items.map(i => i.href))

function findActiveHref(pathname) {
  return ALL_HREFS.filter(h => pathname === h || pathname?.startsWith(h + '/')).sort((a, b) => b.length - a.length)[0] ?? null
}

function navItemStyle(active) {
  return { padding: '9px 12px 9px 20px', borderRadius: '6px', fontSize: '14px', textDecoration: 'none', display: 'block', backgroundColor: active ? 'rgba(0,128,255,0.12)' : 'transparent', color: active ? 'var(--accent-blue)' : 'var(--text-secondary)', fontWeight: active ? '600' : '400', borderLeft: active ? '2px solid var(--accent-blue)' : '2px solid transparent' }
}

export default function StudyHubSidebar() {
  const [displayName, setDisplayName] = useState('')
  const [isOwner, setIsOwner] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [leaveTarget, setLeaveTarget] = useState(null)
  const pathname = usePathname()
  const activeHref = findActiveHref(pathname)
  const router = useRouter()

  function handleNavClick(e, href) {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('testInProgress')) {
      e.preventDefault()
      setLeaveTarget(href)
    }
  }

  const leaveModal = leaveTarget && (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300, padding: '20px' }}
      onClick={() => setLeaveTarget(null)}>
      <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', maxWidth: '380px', width: '100%' }}
        onClick={e => e.stopPropagation()}>
        <div style={{ color: 'var(--warning)', fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>⏸ Test in progress</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: '0 0 18px' }}>
          Your test will be saved automatically so you can resume it later. Leave anyway?
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setLeaveTarget(null)}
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
  )

  // Auto-expand the section containing the active route; all open by default
  const defaultOpen = SECTIONS.reduce((acc, s) => {
    acc[s.label] = true
    return acc
  }, {})
  const [open, setOpen] = useState(defaultOpen)

  useEffect(() => {
    async function fetchProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      if (user.email?.toLowerCase() === OWNER_EMAIL) setIsOwner(true)
      const { data } = await supabase.from('profiles').select('display_name').eq('id', user.id).single()
      if (data?.display_name) setDisplayName(data.display_name)
    }
    fetchProfile()
  }, [])

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // The bottom nav's Menu tab opens the full menu
  useEffect(() => {
    const openMenu = () => setMobileOpen(true)
    window.addEventListener('open-study-menu', openMenu)
    return () => window.removeEventListener('open-study-menu', openMenu)
  }, [])

  const initial = displayName ? displayName[0].toUpperCase() : '?'

  function toggle(label) {
    setOpen(prev => ({ ...prev, [label]: !prev[label] }))
  }

  const sidebarContent = (
    <aside style={{ width: '220px', height: '100dvh', backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '16px 12px', gap: '4px', flexShrink: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
      {/* Mobile close button */}
      <button
        className="sidebar-close-btn"
        onClick={() => setMobileOpen(false)}
        style={{ display: 'none', position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '20px', cursor: 'pointer', lineHeight: 1, padding: '4px' }}
        aria-label="Close sidebar"
      >
        ✕
      </button>

      <div style={{ backgroundColor: '#0A0A0A', borderRadius: '8px', padding: '8px 12px', marginBottom: '8px', textAlign: 'center', fontWeight: '700', fontSize: '20px', color: 'var(--accent-blue)' }}>
        CSA
      </div>

      {LIFE_HUB_ENABLED && (
        <Link href="/" onClick={e => handleNavClick(e, '/')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '4px' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(0,128,255,0.08)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
          ← Home
        </Link>
      )}

      <Link href="/study-hub" onClick={e => handleNavClick(e, '/study-hub')}
        style={{ ...navItemStyle(pathname === '/study-hub'), padding: '10px 12px', fontSize: '15px', fontWeight: pathname === '/study-hub' ? '700' : '600', color: pathname === '/study-hub' ? 'var(--accent-blue)' : 'var(--text-primary)', marginBottom: '6px' }}>
        🏠 Dashboard
      </Link>

      {SECTIONS.filter(s => !s.ownerOnly || isOwner).map(section => {
        const isOpen = open[section.label]
        const hasActive = section.items.some(i => i.href === activeHref)
        return (
          <div key={section.label}>
            {/* Section header — clickable to toggle */}
            <div onClick={() => toggle(section.label)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', marginTop: '4px', backgroundColor: hasActive && !isOpen ? 'rgba(0,128,255,0.06)' : 'transparent' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(0,128,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = hasActive && !isOpen ? 'rgba(0,128,255,0.06)' : 'transparent'}>
              <span style={{ fontSize: '12px', color: hasActive ? 'var(--accent-blue)' : 'var(--text-secondary)', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {section.label}
              </span>
              <span style={{ color: 'var(--text-primary)', fontSize: '13px' }}>{isOpen ? '▾' : '▸'}</span>
            </div>

            {/* Items */}
            {isOpen && section.items.map(item => {
              const active = item.href === activeHref
              return (
                <Link key={item.href} href={item.href} onClick={e => handleNavClick(e, item.href)}
                  style={navItemStyle(active)}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(0,128,255,0.08)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent' }}>
                  {item.label}
                </Link>
              )
            })}
          </div>
        )
      })}

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
        <Link href="/settings" onClick={e => handleNavClick(e, '/settings')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '6px', textDecoration: 'none' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(0,128,255,0.08)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', flexShrink: 0 }}>{initial}</div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{displayName || 'Account'}</span>
        </Link>
      </div>
    </aside>
  )

  return (
    <>
      {leaveModal}
      <style>{`
        /* Hamburger button — hidden on desktop, visible on mobile */
        .sidebar-hamburger, .sidebar-topbar {
          display: none;
        }

        /* Close button inside sidebar — hidden on desktop */
        .sidebar-close-btn {
          display: none !important;
        }

        /* Backdrop — hidden by default */
        .sidebar-backdrop {
          display: none;
        }

        @media (max-width: 768px) {
          /* Show hamburger on mobile */
          .sidebar-topbar {
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 56px;
            z-index: 199;
            align-items: center;
            padding-left: 64px;
            background: var(--background);
            border-bottom: 1px solid var(--border);
            color: var(--text-primary);
            font-size: 17px;
            font-weight: 700;
          }

          .sidebar-hamburger {
            display: flex;
            position: fixed;
            top: 8px;
            left: 12px;
            z-index: 200;
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 8px;
            width: 40px;
            height: 40px;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            cursor: pointer;
            color: var(--text-primary);
          }

          /* Hide sidebar by default on mobile */
          .sidebar-desktop {
            display: none !important;
          }

          /* Show close button inside sidebar on mobile */
          .sidebar-close-btn {
            display: block !important;
          }

          /* Mobile overlay sidebar */
          .sidebar-mobile-overlay {
            position: fixed;
            top: 0;
            left: 0;
            height: 100dvh;
            z-index: 300;
            transform: translateX(-100%);
            transition: transform 0.25s ease;
          }

          .sidebar-mobile-overlay.is-open {
            transform: translateX(0);
          }

          /* Backdrop */
          .sidebar-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 299;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease;
          }

          .sidebar-backdrop.is-open {
            opacity: 1;
            pointer-events: auto;
          }
        }

        /* On desktop, show the desktop sidebar and hide mobile elements */
        @media (min-width: 769px) {
          .sidebar-mobile-overlay {
            display: none !important;
          }
          .sidebar-backdrop {
            display: none !important;
          }
          .sidebar-hamburger, .sidebar-topbar {
            display: none !important;
          }
        }
      `}</style>

      <div className="sidebar-topbar" aria-hidden="true">Study Hub</div>
      <button
        className="sidebar-hamburger"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
      >
        ☰
      </button>

      {/* Backdrop */}
      <div
        className={`sidebar-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Desktop sidebar (static in flow) */}
      <div className="sidebar-desktop" style={{ position: 'sticky', top: 0, alignSelf: 'flex-start', height: '100dvh' }}>
        {sidebarContent}
      </div>

      {/* Mobile sidebar (overlay) */}
      <div className={`sidebar-mobile-overlay${mobileOpen ? ' is-open' : ''}`} style={{ position: 'fixed' }}>
        <div style={{ position: 'relative' }}>
          {sidebarContent}
        </div>
      </div>
    </>
  )
}
