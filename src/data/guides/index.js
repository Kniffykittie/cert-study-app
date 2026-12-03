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

export function pageNumberOf(chapter, sectionId) {
  const i = (chapter?.sections ?? []).findIndex(s => s.id === sectionId)
  return i >= 0 ? i + 1 : null
}

export function toAnswerQuestion(item, topic) {
  const type = item.type || 'mc'
  const base = { question: item.q, question_type: type, topic, page: item.page ?? null, explanations: item.explain ?? {}, options: ['A', 'B', 'C', 'D'].filter(k => item.options?.[k] != null).map(k => item.options[k]), rationale: item.why ?? null }
  if (type === 'multi') return { ...base, correct: null, correct_answers: item.answers }
  if (type === 'matching') return { ...base, correct: null, correct_answers: null, type_payload: { terms: item.terms, defs: item.defs } }
  if (type === 'ordering') return { ...base, correct: null, correct_answers: null, type_payload: { items: item.items } }
  return { ...base, correct: item.answer, correct_answers: null }
}
