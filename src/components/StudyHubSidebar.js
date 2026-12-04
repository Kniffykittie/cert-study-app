'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LIFE_HUB_ENABLED } from '@/lib/features'
import { isOwner as checkOwner } from '@/lib/owner'
import useLabProgress from '@/lib/useLabProgress'
import useEscapeKey from '@/lib/useEscapeKey'
import { WORKSPACES, OWNER_WORKSPACE, workspaceFor, buildTree, findActive, defaultOpenIds } from '@/lib/studyNav'

const STATUS = {
  done: { text: '✓', color: 'var(--success)', label: 'done' },
  started: { text: '●', color: 'var(--warning)', label: 'in progress' },
  soon: { text: 'soon', color: 'var(--text-secondary)', label: 'coming soon' },
}

const CHEVRON = { width: '28px', flexShrink: 0, textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }

function NodeLabel({ n }) {
  const st = n.status && STATUS[n.status]
  return (
    <>
      {n.num && <span style={{ flexShrink: 0, minWidth: n.num.length > 4 ? '46px' : '30px', fontVariantNumeric: 'tabular-nums' }}>{n.num}</span>}
      <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{n.label}</span>
      {st && <><span aria-hidden="true" style={{ color: st.color, fontSize: '12px', fontWeight: '700', flexShrink: 0 }}>{st.text}</span><span className="sr-only">, {st.label}</span></>}
    </>
  )
}

function NavTree({ nodes, depth, activeId, openIds, onToggle, onNav, accent }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {nodes.map(n => {
        const hasKids = !!n.children?.length
        const open = openIds.has(n.id)
        const active = n.id === activeId
        const rowStyle = {
          display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0, textDecoration: 'none',
          padding: '6px 10px 6px 0', fontSize: n.muted ? '12px' : depth === 0 ? '14px' : '13px', lineHeight: 1.4,
          color: active ? accent : depth === 0 && (n.href || hasKids) ? 'var(--text-primary)' : 'var(--text-secondary)',
          fontWeight: active ? '700' : depth === 0 ? '600' : '500',
          background: 'none', border: 'none', fontFamily: 'inherit', textAlign: 'left',
        }
        return (
          <li key={n.id}>
            <div className="sh-nav-row" style={{ display: 'flex', alignItems: 'center', minHeight: depth === 0 ? '36px' : '32px', paddingLeft: `${4 + depth * 10}px`, borderRadius: '6px', borderLeft: active ? `2px solid ${accent}` : '2px solid transparent', backgroundColor: active ? 'var(--sh-active-bg)' : 'transparent' }}>
              {hasKids && n.href && (
                <button type="button" onClick={() => onToggle(n.id)} aria-expanded={open} aria-label={`${n.label} section`}
                  style={{ ...CHEVRON, background: 'none', border: 'none', cursor: 'pointer', height: '28px', padding: 0 }}>
                  {open ? '▾' : '▸'}
                </button>
              )}
              {!hasKids && <span aria-hidden="true" style={CHEVRON} />}
              {n.href
                ? <Link href={n.href} onClick={e => onNav(e, n.href)} aria-current={active ? 'page' : undefined} style={rowStyle}><NodeLabel n={n} /></Link>
                : hasKids
                  ? <button type="button" onClick={() => onToggle(n.id)} aria-expanded={open} style={{ ...rowStyle, cursor: 'pointer' }}>
                      <span aria-hidden="true" style={{ ...CHEVRON, marginLeft: 0 }}>{open ? '▾' : '▸'}</span><NodeLabel n={n} />
                    </button>
                  : <span style={{ ...rowStyle, fontStyle: 'normal' }}><NodeLabel n={n} /></span>}
            </div>
            {hasKids && open && <NavTree nodes={n.children} depth={depth + 1} activeId={activeId} openIds={openIds} onToggle={onToggle} onNav={onNav} accent={accent} />}
          </li>
        )
      })}
    </ul>
  )
}

export default function StudyHubSidebar() {
  const [displayName, setDisplayName] = useState('')
  const [isOwner, setIsOwner] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [leaveTarget, setLeaveTarget] = useState(null)
  const [guideDone, setGuideDone] = useState({})
  const [openIds, setOpenIds] = useState(null)
  const pathname = usePathname()
  const router = useRouter()
  const labProgress = useLabProgress()
  const closeRef = useRef(null)
  const restoreRef = useRef(null)

  const workspace = workspaceFor(pathname)
  const onDashboard = pathname === '/study-hub'
  const tree = useMemo(() => (workspace ? buildTree(workspace.key, { guideDone, labProgress }) : []), [workspace, guideDone, labProgress])
  const active = useMemo(() => (workspace ? findActive(tree, pathname) : null), [workspace, tree, pathname])

  const syncKey = workspace ? `${workspace.key}|${active?.id ?? ''}` : null
  const [lastSync, setLastSync] = useState(null)
  if (workspace && syncKey !== lastSync) {
    const sameWorkspace = lastSync?.split('|')[0] === workspace.key
    const next = new Set(sameWorkspace && openIds ? openIds : defaultOpenIds(tree))
    active?.ancestors.forEach(a => next.add(a))
    setLastSync(syncKey)
    setOpenIds(next)
  }

  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  function toggle(id) {
    setOpenIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function handleNavClick(e, href) {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('testInProgress')) {
      e.preventDefault()
      setMobileOpen(false)
      setLeaveTarget(href)
    }
  }

  const closeLeave = useCallback(() => setLeaveTarget(null), [])
  useEscapeKey(leaveTarget ? closeLeave : null)

  const loadGuideDone = useCallback(async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase.from('guide_progress').select('cert, chapter_id').eq('user_id', user.id).not('completed_at', 'is', null)
    setGuideDone(Object.fromEntries((data ?? []).map(g => [`${g.cert}/${g.chapter_id}`, true])))
  }, [])

  useEffect(() => {
    async function fetchProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      if (checkOwner(user)) setIsOwner(true)
      const { data } = await supabase.from('profiles').select('display_name').eq('id', user.id).single()
      if (data?.display_name) setDisplayName(data.display_name)
    }
    fetchProfile().then(loadGuideDone)
    window.addEventListener('guideprogresschange', loadGuideDone)
    return () => window.removeEventListener('guideprogresschange', loadGuideDone)
  }, [loadGuideDone])

  useEffect(() => {
    const openMenu = () => setMobileOpen(true)
    window.addEventListener('open-study-menu', openMenu)
    return () => window.removeEventListener('open-study-menu', openMenu)
  }, [])

  // Phone menu behaves as a modal: focus moves in, the page behind is inert, focus returns on close.
  useEffect(() => {
    if (!mobileOpen) return
    restoreRef.current = document.activeElement
    const behind = [...document.querySelectorAll('.study-hub-main, .sh-bottom-nav, .sidebar-hamburger, .sidebar-topbar')]
    behind.forEach(el => el.setAttribute('inert', ''))
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') setMobileOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      behind.forEach(el => el.removeAttribute('inert'))
      if (restoreRef.current?.isConnected) restoreRef.current.focus()
    }
  }, [mobileOpen])

  const initial = displayName ? displayName[0].toUpperCase() : '?'
  const accent = workspace?.color ?? 'var(--accent-blue)'

  const leaveModal = leaveTarget && (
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
  )

  const sidebarContent = (
    <aside className="sh-aside" style={{ width: '272px', height: '100dvh', backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '16px 12px', flexShrink: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
      <div className="sh-logo" style={{ backgroundColor: 'var(--background)', borderRadius: '8px', padding: '8px 12px', marginBottom: '8px', textAlign: 'center', fontWeight: '700', fontSize: '20px', color: 'var(--accent-blue)' }}>
        CSA
      </div>

      {LIFE_HUB_ENABLED && (
        <Link href="/" onClick={e => handleNavClick(e, '/')} className="sh-nav-row" style={{ display: 'block', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '4px' }}>
          ← Home
        </Link>
      )}

      <Link href="/study-hub" onClick={e => handleNavClick(e, '/study-hub')} aria-current={onDashboard ? 'page' : undefined} className="sh-nav-row"
        style={{ display: 'flex', alignItems: 'center', minHeight: '40px', padding: '0 12px', borderRadius: '6px', fontSize: '15px', textDecoration: 'none', fontWeight: '700', color: onDashboard ? 'var(--accent-blue)' : 'var(--text-primary)', backgroundColor: onDashboard ? 'var(--sh-active-bg)' : 'transparent' }}>
        <span aria-hidden="true" style={{ marginRight: '8px' }}>🏠</span>Dashboard
      </Link>

      <nav aria-label="Switch workspace" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', margin: '6px 0 12px' }}>
        {WORKSPACES.map(w => {
          const on = workspace?.key === w.key
          return (
            <Link key={w.key} href={w.home} onClick={e => handleNavClick(e, w.home)} aria-current={on ? 'true' : undefined}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', minHeight: '40px', padding: '0 10px', borderRadius: '8px', textDecoration: 'none', fontSize: '13px', fontWeight: on ? '700' : '600',
                color: on ? w.color : 'var(--text-primary)', backgroundColor: on ? 'var(--background)' : 'transparent', border: `1px solid ${on ? w.color : 'var(--border)'}` }}>
              <span aria-hidden="true" style={{ fontSize: '15px' }}>{w.icon}</span>{w.label}
            </Link>
          )
        })}
      </nav>

      {workspace ? (
        <nav aria-label={`${workspace.label} pages`}>
          {openIds && <NavTree nodes={tree} depth={0} activeId={active?.id} openIds={openIds} onToggle={toggle} onNav={handleNavClick} accent={accent} />}
        </nav>
      ) : (
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.55, padding: '0 10px', margin: '4px 0 0' }}>
          Choose a workspace to see its pages.
        </p>
      )}

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {isOwner && (
          <Link href={OWNER_WORKSPACE.home} onClick={e => handleNavClick(e, OWNER_WORKSPACE.home)} className="sh-nav-row" aria-current={workspace?.key === 'owner' ? 'true' : undefined}
            style={{ display: 'flex', alignItems: 'center', minHeight: '36px', padding: '0 12px', borderRadius: '6px', fontSize: '13px', textDecoration: 'none', color: workspace?.key === 'owner' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: workspace?.key === 'owner' ? '700' : '500' }}>
            <span aria-hidden="true" style={{ marginRight: '6px' }}>{OWNER_WORKSPACE.icon}</span>{OWNER_WORKSPACE.label}
          </Link>
        )}
        <Link href="/settings" onClick={e => handleNavClick(e, '/settings')} className="sh-nav-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '6px', textDecoration: 'none' }}>
          <div aria-hidden="true" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', flexShrink: 0 }}>{initial}</div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{displayName || 'Account'} · Settings</span>
        </Link>
      </div>
    </aside>
  )

  const topTitle = workspace ? `${workspace.icon} ${workspace.label}` : onDashboard ? 'Dashboard' : 'Study Hub'

  return (
    <>
      {leaveModal}
      <style>{`
        .sh-aside { --sh-hover-bg: color-mix(in srgb, var(--text-secondary) 12%, transparent); --sh-active-bg: color-mix(in srgb, var(--text-secondary) 16%, transparent); }
        .sh-aside .sh-nav-row:hover { background-color: var(--sh-hover-bg) !important; }
        .sidebar-hamburger, .sidebar-topbar, .sidebar-close-btn { display: none; }
        .sidebar-backdrop { display: none; }
        @media (max-width: 768px) {
          .sidebar-topbar {
            display: flex; position: fixed; top: 0; left: 0; right: 0; height: 56px; z-index: 199;
            align-items: center; padding-left: 64px; background: var(--background);
            border-bottom: 1px solid var(--border);
          }
          .sidebar-hamburger {
            display: flex; position: fixed; top: 8px; left: 12px; z-index: 200; background: var(--surface);
            border: 1px solid var(--border); border-radius: 8px; width: 40px; height: 40px;
            align-items: center; justify-content: center; font-size: 18px; cursor: pointer; color: var(--text-primary);
          }
          .sidebar-desktop { display: none !important; }
          .sidebar-close-btn { display: flex; }
          .sidebar-mobile-overlay { position: fixed; top: 0; left: 0; height: 100dvh; z-index: 300; transform: translateX(-100%); transition: transform 0.25s ease; max-width: 88vw; }
          .sidebar-mobile-overlay aside { width: min(300px, 88vw) !important; }
          .sidebar-mobile-overlay .sh-logo { margin-right: 52px; }
          .sidebar-mobile-overlay .sh-nav-row { min-height: 40px !important; }
          .sidebar-mobile-overlay .sh-nav-row button[aria-label] { height: 40px !important; width: 36px !important; }
          .sidebar-mobile-overlay.is-open { transform: translateX(0); }
          .sidebar-backdrop {
            display: block; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); z-index: 299;
            opacity: 0; pointer-events: none; transition: opacity 0.25s ease;
          }
          .sidebar-backdrop.is-open { opacity: 1; pointer-events: auto; }
        }
        @media (min-width: 769px) {
          .sidebar-mobile-overlay, .sidebar-backdrop, .sidebar-hamburger, .sidebar-topbar { display: none !important; }
        }
      `}</style>

      <div className="sidebar-topbar">
        <button type="button" onClick={() => setMobileOpen(true)} tabIndex={-1} aria-hidden="true"
          style={{ background: 'none', border: 'none', color: workspace?.color ?? 'var(--text-primary)', fontSize: '17px', fontWeight: '700', fontFamily: 'inherit', cursor: 'pointer', padding: '8px 4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          {topTitle}<span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>▾</span>
        </button>
      </div>
      <button className="sidebar-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="sh-mobile-menu">☰</button>

      <div className={`sidebar-backdrop${mobileOpen ? ' is-open' : ''}`} onClick={() => setMobileOpen(false)} />

      <div className="sidebar-desktop" style={{ position: 'sticky', top: 0, alignSelf: 'flex-start', height: '100dvh' }}>
        {sidebarContent}
      </div>

      <div id="sh-mobile-menu" className={`sidebar-mobile-overlay${mobileOpen ? ' is-open' : ''}`} style={{ position: 'fixed' }}
        role={mobileOpen ? 'dialog' : undefined} aria-modal={mobileOpen ? 'true' : undefined} aria-label={mobileOpen ? 'Study Hub menu' : undefined} inert={!mobileOpen ? true : undefined}>
        <div style={{ position: 'relative' }}>
          <button ref={closeRef} className="sidebar-close-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu"
            style={{ position: 'absolute', top: '10px', right: '8px', width: '44px', height: '44px', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '22px', cursor: 'pointer', zIndex: 1 }}>
            ✕
          </button>
          {sidebarContent}
        </div>
      </div>
    </>
  )
}
