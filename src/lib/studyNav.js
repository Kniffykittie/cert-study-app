import { GUIDE_CERTS, getGuide, chapterSlug } from '@/data/guides'
import { LAB_SETS } from '@/data/labs'
import { labStatus } from '@/lib/useLabProgress'

// The Study Hub is split into four workspaces. The dashboard is where you pick one;
// the sidebar then shows only that workspace's tree. `match` = path prefixes that belong to it.
export const WORKSPACES = [
  { key: 'study', label: 'Study', icon: '📖', color: 'var(--accent-purple)', home: '/study-hub/guide', blurb: 'Read the guide, flashcards, reference sheets', match: ['/study-hub/guide', '/study-hub/flashcards', '/study-hub/study', '/study-hub/reference', '/study-hub/bookmarks'] },
  { key: 'test', label: 'Test', icon: '📝', color: 'var(--accent-blue)', home: '/study-hub/test', blurb: 'Practice tests, exam simulations, results', match: ['/study-hub/test', '/study-hub/results', '/study-hub/flagged'] },
  { key: 'labs', label: 'Labs', icon: '🔬', color: 'var(--success)', home: '/study-hub/labs', blurb: 'Packet Tracer labs and IOS commands', match: ['/study-hub/labs'] },
  { key: 'overview', label: 'Overview', icon: '📊', color: 'var(--ws-overview)', home: '/study-hub/progress', blurb: 'Progress, cert pages, cert guide', match: ['/study-hub/progress', '/study-hub/ccna', '/study-hub/network-plus', '/study-hub/security-plus', '/study-hub/cert-guide'] },
]

export const OWNER_WORKSPACE = { key: 'owner', label: 'Owner tools', icon: '🛠', color: 'var(--text-secondary)', home: '/study-hub/templates', match: ['/study-hub/templates', '/study-hub/premade-templates'] }

export const underPath = (pathname, prefix) => pathname === prefix || !!pathname?.startsWith(prefix + '/')

export function workspaceFor(pathname) {
  return [...WORKSPACES, OWNER_WORKSPACE].find(w => w.match.some(m => underPath(pathname, m))) ?? null
}

const shortLabTitle = t => t.split(':')[0].trim()
const CERT_ORDER = ['ccna', 'network-plus', 'security-plus']

function readingTree(guideDone) {
  return [...GUIDE_CERTS].sort((a, b) => CERT_ORDER.indexOf(a.key) - CERT_ORDER.indexOf(b.key)).map(c => {
    if (!c.available) return { id: `read-${c.key}`, label: c.label, status: 'soon' }
    const guide = getGuide(c.key)
    return {
      id: `read-${c.key}`,
      label: c.label,
      children: [
        ...(c.key === 'network-plus' ? [{ id: `read-${c.key}-acronyms`, label: 'Acronym list', href: `/study-hub/guide/${c.key}/acronyms` }] : []),
        ...guide.domains.map(d => ({
        id: `read-${c.key}-${d.key}`,
        label: d.key,
        openByDefault: d.chapters.some(ch => ch.ready !== false),
        children: [
          ...d.chapters.filter(ch => ch.ready !== false).map(ch => ({
            id: `read-${c.key}-${ch.id}`,
            num: ch.id,
            label: ch.title,
            href: `/study-hub/guide/${c.key}/${chapterSlug(ch.id)}`,
            status: guideDone[`${c.key}/${ch.id}`] ? 'done' : null,
          })),
          ...(d.chapters.some(ch => ch.ready === false) ? [{ id: `read-${c.key}-${d.key}-soon`, label: `+${d.chapters.filter(ch => ch.ready === false).length} chapters coming soon`, muted: true }] : []),
        ],
      })),
      ],
      openByDefault: true,
    }
  })
}

function labsTree(labProgress) {
  const guideSets = LAB_SETS.filter(s => s.guide)
  const practice = LAB_SETS.filter(s => !s.guide)
  const guideNodes = guideSets.flatMap(set => {
    const chapters = [...new Set(set.labs.map(l => l.chapter).filter(Boolean))]
    const guide = getGuide(set.cert)
    return chapters.map(chId => {
      const labs = set.labs.filter(l => l.chapter === chId)
      const title = guide?.domains.flatMap(d => d.chapters).find(c => c.id === chId)?.title
      return {
        id: `labs-${set.id}-${chId}`,
        label: `Ch ${chId}${title ? ` · ${title}` : ''}`,
        children: labs.map((lab, i) => {
          const st = labStatus(labProgress, set.id, lab).state
          return { id: `lab-${set.id}-${lab.id}`, num: `Lab ${i + 1}`, label: shortLabTitle(lab.title), href: `/study-hub/labs/${set.id}/${lab.id}`, status: st === 'done' ? 'done' : st === 'started' ? 'started' : null }
        }),
      }
    })
  })
  return [
    { id: 'labs-home', label: 'All labs', href: '/study-hub/labs' },
    { id: 'labs-guide', label: 'Study Guide Labs', href: guideSets.length === 1 ? `/study-hub/labs/${guideSets[0].id}` : undefined, children: guideNodes, openByDefault: true },
    { id: 'labs-practice', label: 'Practice lab sets', children: practice.map(s => ({ id: `labset-${s.id}`, label: s.title, href: `/study-hub/labs/${s.id}` })) },
    { id: 'labs-ios', label: 'IOS Commands', href: '/study-hub/labs/commands' },
    { id: 'labs-tips', label: 'Tips & Tricks', href: '/study-hub/labs/tips' },
  ]
}

export function buildTree(key, { guideDone = {}, labProgress = {} } = {}) {
  if (key === 'study') return [
    { id: 'reading', label: 'Reading', href: '/study-hub/guide', children: readingTree(guideDone), openByDefault: true },
    { id: 'flashcards', label: 'Flashcards', href: '/study-hub/flashcards', children: [...GUIDE_CERTS].sort((a, b) => CERT_ORDER.indexOf(a.key) - CERT_ORDER.indexOf(b.key)).map(c => ({ id: `cards-${c.key}`, label: `${c.label} deck`, href: `/study-hub/flashcards/${c.key}` })) },
    { id: 'study-mode', label: 'Study Mode', href: '/study-hub/study' },
    { id: 'reference', label: 'Reference Sheets', href: '/study-hub/reference' },
    { id: 'bookmarks', label: 'Bookmarks', href: '/study-hub/bookmarks' },
  ]
  if (key === 'test') return [
    { id: 'take-test', label: 'Take a Test', href: '/study-hub/test' },
    { id: 'results', label: 'Results', href: '/study-hub/results' },
    { id: 'flagged', label: 'Flagged Questions', href: '/study-hub/flagged' },
  ]
  if (key === 'labs') return labsTree(labProgress)
  if (key === 'overview') return [
    { id: 'progress', label: 'Progress', href: '/study-hub/progress' },
    { id: 'ov-ccna', label: 'CCNA', href: '/study-hub/ccna' },
    { id: 'ov-netplus', label: 'Network+', href: '/study-hub/network-plus' },
    { id: 'ov-secplus', label: 'Security+', href: '/study-hub/security-plus' },
    { id: 'cert-guide', label: 'Cert Guide', href: '/study-hub/cert-guide' },
  ]
  if (key === 'owner') return [
    { id: 'gen-templates', label: 'Generate Templates', href: '/study-hub/templates' },
    { id: 'template-library', label: 'Template Library', href: '/study-hub/premade-templates' },
  ]
  return []
}

// Longest href that the current path sits under, plus the ids of every node above it.
export function findActive(nodes, pathname) {
  let best = null
  const walk = (list, trail) => {
    for (const n of list) {
      if (n.href && underPath(pathname, n.href) && (!best || n.href.length > best.href.length)) best = { id: n.id, href: n.href, ancestors: trail }
      if (n.children) walk(n.children, [...trail, n.id])
    }
  }
  walk(nodes, [])
  return best
}

export function defaultOpenIds(nodes) {
  const ids = []
  const walk = list => list.forEach(n => { if (n.children?.length) { if (n.openByDefault) ids.push(n.id); walk(n.children) } })
  walk(nodes)
  return ids
}
