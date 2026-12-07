import crypto from 'crypto'
import { getGuide } from '@/data/guides'
import { BANK } from '@/data/guides/network-plus/bank'

const DIFFICULTY = { E: 'easy', M: 'medium', H: 'hard' }
const DUP_THRESHOLD = 0.55

export function guideRef(chapterId, q) {
  const h = crypto.createHash('sha1').update(q.q + JSON.stringify(q.options || q.items || q.terms || '')).digest('hex').slice(0, 12)
  return `np-guide:${chapterId}:${h}`
}

function tokenize(s) {
  return new Set((s || '').toLowerCase().replace(/\{\{\w+\}\}/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3))
}

export function jaccard(a, b) {
  if (!a.size || !b.size) return 0
  const inter = [...a].filter(x => b.has(x)).length
  return inter / new Set([...a, ...b]).size
}

export function templateTokens(stem, options) {
  return tokenize(`${stem} ${(options || []).join(' ')}`)
}

function toRow(domainKey, chapterId, kind, q) {
  const ref = guideRef(chapterId, q)
  const setting = BANK[ref] || {}
  if (setting.drop) return null
  const type = q.type || 'mc'
  const grade = kind === 'quiz' ? setting.d : null
  const row = {
    cert: 'network-plus',
    domain: domainKey,
    sub_objective: chapterId,
    difficulty: DIFFICULTY[grade] || 'easy',
    question_template: setting.stem || q.q,
    variable_sets: [],
    options_templates: [],
    correct_answer: null,
    correct_answers: null,
    explanations: {},
    question_type: type,
    type_payload: null,
    rationale: null,
    exhibit: null,
    source_ref: ref,
  }
  if (type === 'mc' || type === 'multi') {
    row.options_templates = Object.entries(q.options).map(([k, v]) => `${k}. ${v}`)
    row.explanations = q.explain || {}
    if (type === 'mc') row.correct_answer = q.answer
    else row.correct_answers = q.answers
  } else if (type === 'ordering') {
    row.type_payload = { items: q.items }
    row.rationale = q.why || null
  } else if (type === 'matching') {
    row.type_payload = { terms: q.terms, defs: q.defs }
    row.rationale = q.why || null
  } else {
    return null
  }
  return row
}

// Every Network+ guide question as a question_templates row (pretest and page checks are easy;
// chapter-quiz items take their graded difficulty from bank.js). Near-duplicates inside the guide
// keep the harder copy.
export function buildGuideBank() {
  const guide = getGuide('network-plus')
  const rows = []
  for (const domain of guide.domains) {
    for (const ch of domain.chapters) {
      if (!ch.sections) continue
      const add = (kind, q) => { const r = toRow(domain.key, ch.id, kind, q); if (r) rows.push(r) }
      ;(ch.pretest || []).forEach(q => add('pretest', q))
      ch.sections.forEach(s => (s.check || []).forEach(q => add('check', q)))
      ;(ch.quiz || []).forEach(q => add('quiz', q))
    }
  }
  const rank = { hard: 2, medium: 1, easy: 0 }
  const order = rows.map((r, i) => i).sort((a, b) => rank[rows[b].difficulty] - rank[rows[a].difficulty] || a - b)
  const kept = []
  const keptTokens = []
  let internalDuplicates = 0
  for (const i of order) {
    const r = rows[i]
    if (r.question_type !== 'mc' && r.question_type !== 'multi') { kept.push(r); continue }
    const tok = templateTokens(r.question_template, r.options_templates)
    if (keptTokens.some(t => jaccard(t, tok) >= DUP_THRESHOLD)) { internalDuplicates++; continue }
    keptTokens.push(tok)
    kept.push(r)
  }
  return { rows: kept, total: rows.length, internalDuplicates }
}

export { DUP_THRESHOLD }
