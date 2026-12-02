// Single source of truth for exam blueprints: every cert's versions, their domains + official
// weights, and how older domains map onto newer ones. Pages, the question API and the
// templates page all read from here — never hardcode a domain list elsewhere.
//
// Domain keys ("1.0 Network Fundamentals") are what topic_performance.topic, question_answers.topic
// and question_templates.domain store. Old keys are never rewritten in the DB; instead
// `from` (old → this domain) and `legacy` (this domain → older version) translate on read,
// so history and templates written for any version count toward whichever version is selected.
//
// Sources (checked 2026-12-02): Cisco CCNA v2.0 exam topics PDF + Cisco Learning Network
// (v1.1 last day 2027-02-02, v2.0 from 2027-02-03); CompTIA Security+ V8 page (SY0-801 launched
// 2026-11-17). Network+ N10-010 is still a draft with no official weights, so only N10-009 exists here.

export const EXAM_VERSIONS = {
  ccna: {
    default: 'v2.0',
    versions: [
      {
        id: 'v1.1',
        label: 'CCNA 200-301 v1.1',
        short: 'v1.1',
        note: 'Retiring — last day to test Feb 2, 2027',
        lastDay: '2027-02-02',
        domains: [
          { id: '1.0', name: 'Network Fundamentals', weight: 20 },
          { id: '2.0', name: 'Network Access', weight: 20 },
          { id: '3.0', name: 'IP Connectivity', weight: 25 },
          { id: '4.0', name: 'IP Services', weight: 10 },
          { id: '5.0', name: 'Security Fundamentals', weight: 15 },
          { id: '6.0', name: 'Automation & Programmability', weight: 10 },
        ],
      },
      {
        id: 'v2.0',
        label: 'CCNA 200-301 v2.0',
        short: 'v2.0',
        note: 'New blueprint — testing starts Feb 3, 2027',
        startDate: '2027-02-03',
        domains: [
          { id: '1.0', name: 'Network Infrastructure and Connectivity', weight: 25, from: ['1.0 Network Fundamentals'], legacy: '1.0 Network Fundamentals' },
          { id: '2.0', name: 'Switching and Network Access', weight: 25, from: ['2.0 Network Access'], legacy: '2.0 Network Access' },
          { id: '3.0', name: 'IP Routing', weight: 20, from: ['3.0 IP Connectivity'], legacy: '3.0 IP Connectivity' },
          { id: '4.0', name: 'Network Services and Security', weight: 20, from: ['4.0 IP Services', '5.0 Security Fundamentals'], legacy: '5.0 Security Fundamentals' },
          { id: '5.0', name: 'AI, and Network Operations and Management', weight: 10, from: ['6.0 Automation & Programmability'], legacy: '6.0 Automation & Programmability' },
        ],
      },
    ],
  },
  'network-plus': {
    default: 'N10-009',
    versions: [
      {
        id: 'N10-009',
        label: 'Network+ N10-009',
        short: 'N10-009',
        note: 'Current exam — N10-010 not yet announced',
        domains: [
          { id: '1.0', name: 'Networking Concepts', weight: 23 },
          { id: '2.0', name: 'Network Implementation', weight: 20 },
          { id: '3.0', name: 'Network Operations', weight: 19 },
          { id: '4.0', name: 'Network Security', weight: 14 },
          { id: '5.0', name: 'Network Troubleshooting', weight: 24 },
        ],
      },
    ],
  },
  'security-plus': {
    default: 'SY0-801',
    versions: [
      {
        id: 'SY0-701',
        label: 'Security+ SY0-701 (V7)',
        short: 'SY0-701',
        note: 'Retiring version',
        domains: [
          { id: '1.0', name: 'General Security Concepts', weight: 12 },
          { id: '2.0', name: 'Threats, Vulnerabilities & Mitigations', weight: 22 },
          { id: '3.0', name: 'Security Architecture', weight: 18 },
          { id: '4.0', name: 'Security Operations', weight: 28 },
          { id: '5.0', name: 'Security Program Management & Oversight', weight: 20 },
        ],
      },
      {
        id: 'SY0-801',
        label: 'Security+ SY0-801 (V8)',
        short: 'SY0-801',
        note: 'Current exam — launched Nov 17, 2026',
        startDate: '2026-11-17',
        domains: [
          { id: '1.0', name: 'General Security Concepts', weight: 16 },
          { id: '2.0', name: 'Threats, Vulnerabilities, and Attacks', weight: 24, from: ['2.0 Threats, Vulnerabilities & Mitigations'], legacy: '2.0 Threats, Vulnerabilities & Mitigations' },
          { id: '3.0', name: 'Security Architecture', weight: 19 },
          { id: '4.0', name: 'Security Operations', weight: 27 },
          { id: '5.0', name: 'Security Program Management and Oversight', weight: 14, from: ['5.0 Security Program Management & Oversight'], legacy: '5.0 Security Program Management & Oversight' },
        ],
      },
    ],
  },
}

export const CERT_KEYS = Object.keys(EXAM_VERSIONS)

export const domainKey = d => `${d.id} ${d.name}`
export const bareDomainName = topic => String(topic ?? '').replace(/^\d+\.\d+\s+/, '')

export function listVersions(cert) {
  return EXAM_VERSIONS[cert]?.versions ?? []
}

export function defaultVersionId(cert) {
  return EXAM_VERSIONS[cert]?.default ?? null
}

// Falls back to the cert's default when the requested id is unknown/unset
export function resolveVersionId(cert, versionId) {
  const versions = listVersions(cert)
  return versions.some(v => v.id === versionId) ? versionId : defaultVersionId(cert)
}

export function getVersion(cert, versionId) {
  const id = resolveVersionId(cert, versionId)
  return listVersions(cert).find(v => v.id === id) ?? null
}

export function getDomains(cert, versionId) {
  return getVersion(cert, versionId)?.domains ?? []
}

export function domainKeys(cert, versionId) {
  return getDomains(cert, versionId).map(domainKey)
}

// Translate any stored topic (from any version) into the selected version's domain key, or null
export function mapTopic(cert, versionId, topic) {
  const version = getVersion(cert, versionId)
  if (!version || !topic) return null
  const keys = version.domains.map(domainKey)
  if (keys.includes(topic)) return topic
  const absorbed = version.domains.find(d => d.from?.includes(topic))
  if (absorbed) return domainKey(absorbed)
  for (const other of listVersions(cert)) {
    if (other.id === version.id) continue
    const newer = other.domains.find(d => domainKey(d) === topic)
    if (newer?.legacy && keys.includes(newer.legacy)) return newer.legacy
  }
  return null
}

// Every stored topic string (any version) that counts toward this version's domain
export function sourceTopics(cert, versionId, key) {
  const all = new Set()
  for (const v of listVersions(cert)) for (const d of v.domains) all.add(domainKey(d))
  return [...all].filter(t => mapTopic(cert, versionId, t) === key)
}

// Collapse topic_performance-style rows into the selected version's domains (in blueprint order)
export function aggregateTopicRows(cert, versionId, rows) {
  const byKey = {}
  for (const r of rows ?? []) {
    if (r.cert && r.cert !== cert) continue
    const key = mapTopic(cert, versionId, r.topic)
    if (!key) continue
    const acc = byKey[key] ?? (byKey[key] = { cert, topic: key, total_seen: 0, total_correct: 0, last_seen: null })
    acc.total_seen += r.total_seen ?? 0
    acc.total_correct += r.total_correct ?? 0
    if (r.last_seen && (!acc.last_seen || r.last_seen > acc.last_seen)) acc.last_seen = r.last_seen
  }
  return domainKeys(cert, versionId).filter(k => byKey[k]).map(k => byKey[k])
}

// Official weight (%) for a topic under the selected version, or undefined
export function weightOf(cert, versionId, topic) {
  const key = mapTopic(cert, versionId, topic)
  return getDomains(cert, versionId).find(d => domainKey(d) === key)?.weight
}

// { bareName: weight } for the selected version — for pages that key by name without the number
export function weightsByName(cert, versionId) {
  return Object.fromEntries(getDomains(cert, versionId).map(d => [d.name, d.weight]))
}

// Which version a domain key belongs to (newest first), e.g. for routes that receive a raw domain key
export function versionOfDomain(cert, key) {
  return [...listVersions(cert)].reverse().find(v => v.domains.some(d => domainKey(d) === key))?.id ?? null
}
