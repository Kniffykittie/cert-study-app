'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LIFE_HUB_ENABLED } from '@/lib/features'
import { isOwner as checkOwner } from '@/lib/owner'
import useLabProgress from '@/lib/useLabProgress'
import { WORKSPACES, OWNER_WORKSPACE, workspaceFor, buildTree, findActive, defaultOpenIds } from '@/lib/studyNav'

const STATUS = {
  done: { text: '✓', color: 'var(--success)', label: 'done' },
  started: { text: '●', color: 'var(--warning)', label: 'in progress' },
  soon: { text: 'soon', color: 'var(--text-secondary)', label: 'coming soon' },
}

function NavTree({ nodes, depth, activeId, openIds, onToggle, onNav, accent }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {nodes.map(n => {
        const hasKids = !!n.children?.length
        const open = openIds.has(n.id)
        const active = n.id === activeId
        const st = n.status && STATUS[n.status]
        const pad = 10 + depth * 12
        const rowStyle = {
          display: 'flex', alignItems: 'flex-start', gap: '6px', flex: 1, minWidth: 0, textDecoration: 'none',
          padding: `${depth === 0 ? 8 : 6}px 10px 6px 0`, fontSize: depth === 0 ? '14px' : '13px', lineHeight: 1.4,
          color: active ? accent : n.href ? (depth === 0 ? 'var(--text-primary)' : 'var(--text-secondary)') : 'var(--text-secondary)',
          fontWeight: active ? '700' : depth === 0 ? '600' : '500',
          opacity: n.status === 'soon' || n.muted ? 0.65 : 1, fontStyle: n.muted ? 'italic' : 'normal',
        }
        const label = (
          <>
            <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{n.label}</span>
            {st && <span aria-label={st.label} title={st.label} style={{ color: st.color, fontSize: '12px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>{st.text}</span>}
          </>
        )
        return (
          <li key={n.id}>
            <div style={{ display: 'flex', alignItems: 'flex-start', paddingLeft: `${pad}px`, borderRadius: '6px', borderLeft: active ? `2px solid ${accent}` : '2px solid transparent', backgroundColor: active ? 'var(--sh-active-bg)' : 'transparent' }}
              className="sh-nav-row">
              {hasKids
                ? <button type="button" onClick={() => onToggle(n.id)} aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${n.label}`}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', width: '20px', height: '26px', padding: 0, flexShrink: 0, fontSize: '12px', lineHeight: '26px' }}>
                    {open ? '▾' : '▸'}
                  </button>
                : <span aria-hidden="true" style={{ width: '20px', flexShrink: 0 }} />}
              {n.href
                ? <Link href={n.href} onClick={e => onNav(e, n.href)} aria-current={active ? 'page' : undefined} style={rowStyle}>{label}</Link>
                : hasKids
                  ? <button type="button" onClick={() => onToggle(n.id)} aria-expanded={open} style={{ ...rowStyle, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>{label}</button>
                  : <span style={rowStyle}>{label}</span>}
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

  const workspace = workspaceFor(pathname)
  const onDashboard = pathname === '/study-hub'
  const tree = useMemo(() => (workspace ? buildTree(workspace.key, { guideDone, labProgress }) : []), [workspace, guideDone, labProgress])
  const active = workspace ? findActive(tree, pathname) : null

  const syncKey = workspace ? `${workspace.key}|${active?.id ?? ''}` : null
  const [lastSync, setLastSync] = useState(null)
  if (workspace && syncKey !== lastSync) {
    const sameWorkspace = lastSync?.split('|')[0] === workspace.key
    const next = new Set(sameWorkspace && openIds ? openIds : defaultOpenIds(tree))
    active?.ancestors.forEach(a => next.add(a))
    setLastSync(syncKey)
    setOpenIds(next)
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
      setLeaveTarget(href)
    }
  }

  useEffect(() => {
    async function fetchProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      if (checkOwner(user)) setIsOwner(true)
      const [{ data }, { data: guide }] = await Promise.all([
        supabase.from('profiles').select('display_name').eq('id', user.id).single(),
        supabase.from('guide_progress').select('cert, chapter_id, completed_at').eq('user_id', user.id).not('completed_at', 'is', null),
      ])
      if (data?.display_name) setDisplayName(data.display_name)
      setGuideDone(Object.fromEntries((guide ?? []).map(g => [`${g.cert}/${g.chapter_id}`, true])))
    }
    fetchProfile()
  }, [])

  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    const openMenu = () => setMobileOpen(true)
    window.addEventListener('open-study-menu', openMenu)
    return () => window.removeEventListener('open-study-menu', openMenu)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = e => { if (e.key === 'Escape') setMobileOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const initial = displayName ? displayName[0].toUpperCase() : '?'
  const accent = workspace?.color ?? 'var(--accent-blue)'

  const leaveModal = leaveTarget && (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300, padding: '20px' }}
      onClick={() => setLeaveTarget(null)}>
      <div role="dialog" aria-modal="true" aria-label="Test in progress" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', maxWidth: '380px', width: '100%' }}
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

  const switcher = (
    <nav aria-label="Workspaces" className="sh-switcher" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', margin: '4px 0 12px' }}>
      {WORKSPACES.map(w => {
        const on = workspace?.key === w.key
        return (
          <Link key={w.key} href={w.home} onClick={e => handleNavClick(e, w.home)} aria-current={on ? 'true' : undefined}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 10px', borderRadius: '8px', textDecoration: 'none', fontSize: '13px', fontWeight: on ? '700' : '600',
              color: on ? w.color : 'var(--text-primary)', backgroundColor: on ? 'var(--background)' : 'transparent', border: `1px solid ${on ? w.color : 'var(--border)'}` }}>
            <span aria-hidden="true" style={{ fontSize: '15px' }}>{w.icon}</span>{w.label}
          </Link>
        )
      })}
    </nav>
  )

  const sidebarContent = (
    <aside aria-label="Study Hub navigation" style={{ width: '256px', height: '100dvh', backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '16px 12px', flexShrink: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
      <style>{`.sh-nav-row:hover { background-color: var(--sh-hover-bg) !important; } aside { --sh-hover-bg: rgba(128,128,128,0.10); --sh-active-bg: rgba(128,128,128,0.14); }`}</style>
      <button className="sidebar-close-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu"
        style={{ display: 'none', position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '20px', cursor: 'pointer', lineHeight: 1, padding: '4px' }}>
        ✕
      </button>

      <div style={{ backgroundColor: '#0A0A0A', borderRadius: '8px', padding: '8px 12px', marginBottom: '8px', textAlign: 'center', fontWeight: '700', fontSize: '20px', color: 'var(--accent-blue)' }}>
        CSA
      </div>

      {LIFE_HUB_ENABLED && (
        <Link href="/" onClick={e => handleNavClick(e, '/')} className="sh-nav-row" style={{ display: 'block', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '4px' }}>
          ← Home
        </Link>
      )}

      <Link href="/study-hub" onClick={e => handleNavClick(e, '/study-hub')} aria-current={onDashboard ? 'page' : undefined} className="sh-nav-row"
        style={{ display: 'block', padding: '10px 12px', borderRadius: '6px', fontSize: '15px', textDecoration: 'none', fontWeight: '700', color: onDashboard ? 'var(--accent-blue)' : 'var(--text-primary)', backgroundColor: onDashboard ? 'var(--sh-active-bg)' : 'transparent' }}>
        🏠 Dashboard
      </Link>

      {switcher}

      {workspace ? (
        <nav aria-label={workspace.label}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '2px 10px 8px', borderBottom: '1px solid var(--border)', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase', color: accent }}>{workspace.icon} {workspace.label}</span>
          </div>
          {openIds && <NavTree nodes={tree} depth={0} activeId={active?.id} openIds={openIds} onToggle={toggle} onNav={handleNavClick} accent={accent} />}
        </nav>
      ) : (
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.55, padding: '0 10px', margin: '4px 0 0' }}>
          Pick a workspace above, or from the cards on the dashboard. Its pages, chapters, and labs will show up here.
        </p>
      )}

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {isOwner && (
          <Link href={OWNER_WORKSPACE.home} onClick={e => handleNavClick(e, OWNER_WORKSPACE.home)} className="sh-nav-row"
            style={{ display: 'block', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', textDecoration: 'none', color: workspace?.key === 'owner' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: workspace?.key === 'owner' ? '700' : '500' }}>
            {OWNER_WORKSPACE.icon} {OWNER_WORKSPACE.label}
          </Link>
        )}
        <Link href="/settings" onClick={e => handleNavClick(e, '/settings')} className="sh-nav-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '6px', textDecoration: 'none' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', flexShrink: 0 }}>{initial}</div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{displayName || 'Account'} · Settings</span>
        </Link>
      </div>
    </aside>
  )

  return (
    <>
      {leaveModal}
      <style>{`
        .sidebar-hamburger, .sidebar-topbar { display: none; }
        .sidebar-close-btn { display: none !important; }
        .sidebar-backdrop { display: none; }
        @media (max-width: 768px) {
          .sidebar-topbar {
            display: flex; position: fixed; top: 0; left: 0; right: 0; height: 56px; z-index: 199;
            align-items: center; padding-left: 64px; background: var(--background);
            border-bottom: 1px solid var(--border); color: var(--text-primary); font-size: 17px; font-weight: 700;
          }
          .sidebar-hamburger {
            display: flex; position: fixed; top: 8px; left: 12px; z-index: 200; background: var(--surface);
            border: 1px solid var(--border); border-radius: 8px; width: 40px; height: 40px;
            align-items: center; justify-content: center; font-size: 18px; cursor: pointer; color: var(--text-primary);
          }
          .sidebar-desktop { display: none !important; }
          .sidebar-close-btn { display: block !important; }
          .sidebar-mobile-overlay { position: fixed; top: 0; left: 0; height: 100dvh; z-index: 300; transform: translateX(-100%); transition: transform 0.25s ease; max-width: 88vw; }
          .sidebar-mobile-overlay aside { width: min(300px, 88vw) !important; }
          .sidebar-mobile-overlay.is-open { transform: translateX(0); }
          .sidebar-mobile-overlay .sh-nav-row a, .sidebar-mobile-overlay .sh-nav-row button { min-height: 32px; }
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

      <div className="sidebar-topbar" aria-hidden="true">
        {workspace ? <span style={{ color: workspace.color }}>{workspace.icon} {workspace.label}</span> : onDashboard ? 'Dashboard' : 'Study Hub'}
      </div>
      <button className="sidebar-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">☰</button>

      <div className={`sidebar-backdrop${mobileOpen ? ' is-open' : ''}`} onClick={() => setMobileOpen(false)} />

      <div className="sidebar-desktop" style={{ position: 'sticky', top: 0, alignSelf: 'flex-start', height: '100dvh' }}>
        {sidebarContent}
      </div>

      <div className={`sidebar-mobile-overlay${mobileOpen ? ' is-open' : ''}`} style={{ position: 'fixed' }} inert={!mobileOpen ? true : undefined}>
        <div style={{ position: 'relative' }}>
          {sidebarContent}
        </div>
      </div>
    </>
  )
}
