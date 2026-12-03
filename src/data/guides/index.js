import NETWORK_PLUS_GUIDE from './network-plus'

export const GUIDES = {
  'network-plus': NETWORK_PLUS_GUIDE,
}

export const GUIDE_CERTS = [
  { key: 'network-plus', label: 'Network+', available: true },
  { key: 'ccna', label: 'CCNA', available: false },
  { key: 'security-plus', label: 'Security+', available: false },
]

export function getGuide(cert) {
  return GUIDES[cert] ?? null
}

export function chapterList(cert) {
  const g = getGuide(cert)
  return g ? g.domains.flatMap(d => d.chapters.map(c => ({ ...c, domain: d.key }))) : []
}

export function getChapter(cert, id) {
  return chapterList(cert).find(c => c.id === id) ?? null
}

export function chapterSlug(id) {
  return id.replace(/\./g, '-')
}

export function chapterFromSlug(slug) {
  return String(slug).replace(/-/g, '.')
}
