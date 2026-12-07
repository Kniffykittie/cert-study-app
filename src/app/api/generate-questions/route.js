import { createClient } from '@/lib/supabase/server'
import { fillTemplate } from '@/lib/fillTemplate'
import { EXAM_VERSIONS, getDomains, resolveVersionId, mapTopic, sourceTopics, aggregateTopicRows, domainKey } from '@/data/examVersions'
import { fetchAll } from '@/lib/fetchAll'

// Build weighted domain list: given selected domains and total count,
// return array of { domain, count } respecting official weight ratios
function weightedDistribution(domains, totalCount) {
  const totalWeight = domains.reduce((s, d) => s + d.weight, 0)
  let assigned = 0
  const dist = domains.map((d, i) => {
    const isLast = i === domains.length - 1
    const n = isLast ? totalCount - assigned : Math.round((d.weight / totalWeight) * totalCount)
    assigned += n
    return { domain: `${d.id} ${d.name}`, count: Math.max(n, 1) }
  })
  return dist
}

const CERT_LABELS = { ccna: 'CCNA', 'network-plus': 'CompTIA Network+', 'security-plus': 'CompTIA Security+' }


export async function POST(request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase.from('profiles').select('is_disabled').eq('id', user.id).single()
  if (profile?.is_disabled) return Response.json({ error: 'Account disabled' }, { status: 403 })

  const { cert, count, topics, difficulty = 'hard', difficulties = null, personalize = true, version } = await request.json()

  if (!EXAM_VERSIONS[cert]) return Response.json({ error: 'Invalid cert' }, { status: 400 })
  const versionId = resolveVersionId(cert, version)
  if (!count || typeof count !== 'number' || count < 1 || count > 150) {
    return Response.json({ error: 'count must be between 1 and 150' }, { status: 400 })
  }

  const allDomains = getDomains(cert, versionId)
  // Accept topic keys from any version (e.g. Mixed mode or an older saved selection) — map onto this one
  const wanted = new Set((Array.isArray(topics) ? topics : []).slice(0, 20).map(t => mapTopic(cert, versionId, String(t))).filter(Boolean))
  const activeDomains = wanted.size
    ? allDomains.filter(d => wanted.has(domainKey(d)))
    : allDomains

  // Spaced repetition: boost weak domains in selection
  const { data: topicPerf } = await supabase
    .from('topic_performance')
    .select('topic, total_seen, total_correct')
    .eq('cert', cert)
    .eq('user_id', user.id)

  // History recorded under older blueprint names still counts toward the mapped domain
  const perfMap = {}
  for (const row of aggregateTopicRows(cert, versionId, topicPerf)) {
    perfMap[row.topic] = row.total_seen > 0 ? row.total_correct / row.total_seen : null
  }

  // Real Exam mode passes personalize=false → pure official domain weights (no spaced-rep skew)
  const spacedDomains = activeDomains.map(d => {
    if (!personalize) return { ...d }
    const key = `${d.id} ${d.name}`
    const acc = perfMap[key]
    let multiplier = 1
    if (acc !== null && acc !== undefined) {
      if (acc < 0.4) multiplier = 2.5
      else if (acc < 0.6) multiplier = 1.8
      else if (acc < 0.75) multiplier = 1.3
      else if (acc >= 0.9) multiplier = 0.6
    }
    return { ...d, weight: Math.round(d.weight * multiplier) }
  })

  const distribution = weightedDistribution(spacedDomains, count)
  // Templates are stored under whichever blueprint they were written for; pull every alias
  const domainNames = [...new Set(activeDomains.flatMap(d => sourceTopics(cert, versionId, domainKey(d))))]

  const buildPool = () => {
    const q = supabase
      .from('question_templates')
      .select('*')
      .eq('cert', cert)
      .eq('is_retired', false)
      .in('domain', domainNames)
      .order('id')
    // Real Exam passes a difficulty blend (medium+hard); everything else a single difficulty
    return Array.isArray(difficulties) && difficulties.length
      ? q.in('difficulty', difficulties)
      : q.eq('difficulty', difficulty)
  }
  const { data: poolTemplates } = await fetchAll(buildPool)

  // Normalise each template's domain to the selected version so distribution + recorded topics line up
  const pool = (poolTemplates ?? [])
    .map(t => ({ ...t, domain: mapTopic(cert, versionId, t.domain) ?? t.domain }))
    .sort(() => Math.random() - 0.5)
  if (!pool.length) return Response.json({ questions: [], version: versionId })

  const usedDomainCounts = {}
  const questions = []

  // First pass: respect domain distribution
  for (const tmpl of pool) {
    if (questions.length >= count) break
    const domainAlloc = distribution.find(d => d.domain === tmpl.domain)
    if (!domainAlloc) continue
    const used = usedDomainCounts[tmpl.domain] ?? 0
    if (used >= domainAlloc.count) continue
    questions.push(fillTemplate(tmpl))
    usedDomainCounts[tmpl.domain] = used + 1
  }

  // Fill remaining by cycling pool — variables re-rolled each time so questions differ
  if (questions.length < count) {
    let i = 0
    while (questions.length < count) {
      questions.push(fillTemplate(pool[i % pool.length]))
      i++
    }
  }

  return Response.json({ questions, version: versionId })
}
