// Minimal fake Supabase (GoTrue + PostgREST subset) so a local production build renders signed in, with no real data.
// Started by scripts/lesson-qa/run.sh on port 54321; build the app with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321.
const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = 54321
const UID = '00000000-0000-4000-8000-000000000001'
const EMAIL = process.env.MOCK_EMAIL || 'owner@example.com'
const b64u = s => Buffer.from(s).toString('base64url')
const now = Math.floor(Date.now() / 1000)
const JWT = [b64u('{"alg":"HS256","typ":"JWT"}'), b64u(JSON.stringify({ sub: UID, email: EMAIL, role: 'authenticated', aal: 'aal1', amr: [{ method: 'password', timestamp: now }], session_id: 's1', exp: now + 86400 * 30, iat: now })), b64u('sig')].join('.')
const USER = { id: UID, aud: 'authenticated', role: 'authenticated', email: EMAIL, email_confirmed_at: '2026-06-01T00:00:00Z', app_metadata: { provider: 'email' }, user_metadata: {}, factors: [], created_at: '2026-06-01T00:00:00Z' }
const SESSION = { access_token: JWT, refresh_token: 'r1', token_type: 'bearer', expires_in: 86400 * 30, expires_at: now + 86400 * 30, user: USER }

const DOMAINS = {
  ccna: ['1.0 Network Fundamentals', '2.0 Network Access', '3.0 IP Connectivity', '4.0 IP Services', '5.0 Security Fundamentals', '6.0 Automation & Programmability'],
  'network-plus': ['1.0 Networking Concepts', '2.0 Network Implementation', '3.0 Network Operations', '4.0 Network Security', '5.0 Network Troubleshooting'],
  'security-plus': ['1.0 General Security Concepts', '2.0 Threats, Vulnerabilities & Mitigations', '3.0 Security Architecture', '4.0 Security Operations', '5.0 Security Program Management & Oversight'],
}
const day = n => new Date(Date.now() - n * 86400000).toISOString()
let id = 1000
const nid = () => `00000000-0000-4000-8000-${String(++id).padStart(12, '0')}`

// a tiny template pool: the lesson pages don't need real questions
const templates = [{ id: '00000000-0000-4000-8000-000000000900', cert: 'network-plus', domain: '1.0 Networking Concepts', difficulty: 'medium', question_template: 'Which layer of the OSI model does a switch use to forward frames?', variable_sets: [], options_templates: { A: 'Layer 1', B: 'Layer 2', C: 'Layer 3', D: 'Layer 4' }, correct_answer: 'B', explanations: { B: 'Switches forward by MAC address.' }, is_retired: false, flag_count: 0, created_at: '2026-06-01T00:00:00Z', exhibit: null, question_type: 'mc', correct_answers: null, type_payload: null, rationale: null, sub_objective: null }]
const sampleQ = templates[0]

const T = {
  profiles: [{ id: UID, display_name: 'Seth', exam_dates: { ccna: day(-40).slice(0, 10), 'network-plus': day(-90).slice(0, 10), 'security-plus': null }, daily_goal: 30, default_cert: 'ccna', is_disabled: false, settings_pin_hash: null, authenticator_name: null, notification_preferences: { morning_brief: true, study_streak: true }, notification_times: {}, timezone: 'America/New_York', exam_versions: {} }],
  topic_performance: Object.entries(DOMAINS).flatMap(([cert, ds]) => ds.map((topic, i) => { const seen = 8 + i * 7; return { id: nid(), user_id: UID, cert, topic, total_seen: seen, total_correct: Math.round(seen * [0.92, 0.55, 0.71, 0.38, 0.84, 0.63][i % 6]), last_seen: day(i) } })),
  test_sessions: Array.from({ length: 14 }, (_, i) => { const cert = ['ccna', 'network-plus', 'security-plus', 'mixed'][i % 4]; const tq = [20, 30, 90, 10][i % 4]; const c = Math.round(tq * (0.55 + (i % 5) * 0.08)); return { id: nid(), user_id: UID, cert, mode: ['practice', 'simulation', 'real_exam'][i % 3], total_questions: tq, correct: c, score_pct: Math.round(c / tq * 100), duration_seconds: 600 + i * 120, completed_at: day(i * 1.5) } }),
  question_answers: Array.from({ length: 120 }, (_, i) => ({ id: nid(), user_id: UID, session_id: null, cert: ['ccna', 'network-plus', 'security-plus'][i % 3], topic: DOMAINS.ccna[i % 6], question_text: sampleQ.question_template, correct_answer: 'A', user_answer: 'B', is_correct: i % 3 !== 0, answered_at: day(Math.floor(i / 6)), learned_at: null, question_snapshot: i % 3 === 0 ? { question: 'Which protocol resolves an IPv4 address to a MAC address on the local segment?', options: { A: 'ARP', B: 'DNS', C: 'DHCP', D: 'ICMP' }, correct: 'A', question_type: 'mc', topic: DOMAINS.ccna[0], explanations: { A: 'ARP maps IP to MAC.', B: 'DNS maps names to IPs.' } } : null })),
  paused_tests: [{ id: nid(), user_id: UID, cert: 'ccna', mode: 'practice', total_questions: 30, answered_count: 12, paused_at: day(1), state: {} }],
  bookmarked_questions: [
    { id: nid(), user_id: UID, cert: 'ccna', topic: DOMAINS.ccna[2], question_text: 'Router R1 has two routes to 10.10.10.0/24: one learned via OSPF with a cost of 20 and one static route with an administrative distance of 115. Which route is installed in the routing table and why?', options: { A: 'The OSPF route, because its AD of 110 is lower than 115', B: 'The static route, because static routes always win', C: 'Both, load-balanced', D: 'Neither; the router drops traffic' }, correct_answer: 'A', question_type: 'mc', explanations: { A: 'Lower AD wins.' }, difficulty: 'hard', reason: 'super_hard', notes: 'Remember: AD first, then metric.', created_at: day(2), exhibit: null },
    { id: nid(), user_id: UID, cert: 'security-plus', topic: DOMAINS['security-plus'][1], question_text: 'An attacker sends a crafted email that appears to come from the CFO asking accounts payable to wire funds. What type of attack is this?', options: { A: 'Whaling', B: 'Business email compromise', C: 'Vishing', D: 'Smishing' }, correct_answer: 'B', question_type: 'mc', explanations: {}, difficulty: 'medium', reason: 'confusing', notes: '', created_at: day(4), exhibit: null },
  ],
  flagged_questions: [{ id: nid(), user_id: UID, cert: 'ccna', topic: DOMAINS.ccna[1], question_text: 'Which command shows the trunk status and allowed VLANs on a Catalyst switch interface GigabitEthernet0/1?', reason: 'wrong_answer', details: 'I think C is also correct because show interfaces switchport displays this too.', created_at: day(3), template_id: null, status: 'open' }],
  lab_progress: ['vlans', 'dhcp'].flatMap((lab, li) => [1, 2, 3].map(s => ({ id: nid(), user_id: UID, lab_set_id: 'ccna-fundamentals', lab_id: lab, step_id: `step-${s}`, completed_at: day(li) }))),
  lab_notes: [], lab_timers: [], guide_feedback: [], guide_progress: [{ user_id: UID, cert: 'network-plus', chapter_id: '1.1', completed_at: null, best_score: 65, last_page: 6, updated_at: day(0) }],
  question_templates: templates,
  flashcards: [
    ['ccna', 'OSI Model', 'A 7-layer conceptual framework that standardizes how different network systems communicate. Layers are: Physical, Data Link, Network, Transport, Session, Presentation, Application.', 'When a browser requests a page, HTTP passes data to TCP, then IP, then Ethernet, then electrical signals.'],
    ['ccna', 'Subnet Mask /26', 'A /26 prefix equals 255.255.255.192, providing 64 addresses per subnet (62 usable hosts).', 'Network 192.168.1.0/26 has usable hosts .1–.62, broadcast .63.'],
    ['ccna', 'ARP (Address Resolution Protocol)', 'ARP maps a known IPv4 address to an unknown MAC address on the same local network.', 'PC1 broadcasts "Who has 192.168.1.20?"; PC2 replies with its MAC AA:BB:CC:DD:EE:FF.'],
    ['network-plus', 'Loopback Address', 'The loopback address (127.0.0.1 / ::1) is a virtual interface used to test the TCP/IP stack on the local device.', 'A developer browses to http://127.0.0.1:8080 to test a local server.'],
    ['network-plus', 'Wireshark', 'A free, open-source packet analyzer that captures and displays network traffic in detail.', 'Filter by "rtp" to analyze VoIP packet loss.'],
    ['security-plus', 'Role-Based Access Control (RBAC)', 'Assigns permissions to roles rather than individual users; users inherit permissions from their roles.', "A hospital 'Nurse' role can edit vitals but not billing records."],
    ['security-plus', 'Attribute-Based Access Control (ABAC)', 'Evaluates attributes of the user, resource, and environment to make access decisions.', 'Contractors may reach the file server only 9–5 from managed devices.'],
  ].map(([cert, front, back, example]) => ({ id: nid(), user_id: UID, cert, front, back, example, source: 'ai', created_at: day(30) })),
  flashcard_progress: [],
  invite_codes: [{ id: 'inv-1', code: 'ABCD-1234', used_by: null, used_at: null }], join_attempts: [], recovery_codes: [], push_subscriptions: [], api_rate_limits: [],
}
T.lab_progress.push(...[1, 2, 3, 4, 5, 6].map(n => ({ id: nid(), user_id: UID, lab_set_id: 'network-plus-guide', lab_id: 'ch1-1-day-one', step_id: `step-${n}`, completed_at: day(1) })), ...[1, 2].map(n => ({ id: nid(), user_id: UID, lab_set_id: 'network-plus-guide', lab_id: 'ch1-1-watch-the-conversation', step_id: `step-${n}`, completed_at: day(0) })))
T.flashcard_progress = T.flashcards.slice(0, 3).map((f, i) => ({ id: nid(), user_id: UID, flashcard_id: f.id, mastered: i === 0, consecutive_correct: i === 0 ? 3 : 1 }))

function filterRows(rows, params) {
  let out = rows
  for (const [k, v] of params) {
    if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(k)) continue
    if (v.startsWith('eq.')) out = out.filter(r => String(r[k]) === v.slice(3))
    else if (v.startsWith('neq.')) out = out.filter(r => String(r[k]) !== v.slice(4))
    else if (v.startsWith('in.(')) { const set = (v.slice(4, -1).match(/"(?:[^"\\]|\\.)*"|[^,]+/g) || []).map(s => s.replace(/^"|"$/g, '')); out = out.filter(r => set.includes(String(r[k]))) }
    else if (v === 'is.null') out = out.filter(r => r[k] == null)
    else if (v === 'not.is.null') out = out.filter(r => r[k] != null)
    else if (v.startsWith('gte.')) out = out.filter(r => r[k] == null || String(r[k]) >= v.slice(4))
    else if (v.startsWith('lte.')) out = out.filter(r => r[k] == null || String(r[k]) <= v.slice(4))
  }
  const order = params.get('order')
  if (order) { const [col, dir] = order.split(',')[0].split('.'); out = [...out].sort((a, b) => (String(a[col]) > String(b[col]) ? 1 : -1) * (dir === 'desc' ? -1 : 1)) }
  const limit = params.get('limit'); if (limit) out = out.slice(0, +limit)
  return out
}

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*', 'Access-Control-Expose-Headers': 'Content-Range' }
const log = []

http.createServer((req, res) => {
  let body = ''
  req.on('data', c => body += c)
  req.on('end', () => {
    const url = new URL(req.url, 'http://x')
    const send = (status, obj, extra = {}) => { res.writeHead(status, { 'Content-Type': 'application/json', ...cors, ...extra }); res.end(obj === undefined ? '' : JSON.stringify(obj)) }
    if (req.method === 'OPTIONS') return send(204)
    log.push(`${req.method} ${url.pathname}${url.search}`)
    if (url.pathname === '/__log') return send(200, log.splice(0))
    if (url.pathname === '/auth/v1/admin/users' && req.method === 'POST') {
      const b = JSON.parse(body || '{}')
      if (T.__emails?.includes(b.email)) return send(422, { code: 'email_exists', msg: 'A user with this email address has already been registered', message: 'A user with this email address has already been registered' })
      T.__emails = [...(T.__emails || []), b.email]
      return send(200, { ...USER, id: nid(), email: b.email })
    }
    if (url.pathname.startsWith('/auth/v1/user')) return send(200, USER)
    if (url.pathname.startsWith('/auth/v1/token')) return send(200, SESSION)
    if (url.pathname.startsWith('/auth/v1/factors')) return send(200, { all: [], totp: [], phone: [] })
    if (url.pathname.startsWith('/auth/v1/')) return send(200, {})
    if (url.pathname === '/rest/v1/rpc/check_join_rate_limit') return send(200, true)
    if (url.pathname.startsWith('/rest/v1/rpc/')) return send(200, 1)
    const m = url.pathname.match(/^\/rest\/v1\/([a-z_]+)/)
    if (!m) return send(404, { message: 'not found' })
    const rows = T[m[1]] || []
    const wantsObject = (req.headers.accept || '').includes('vnd.pgrst.object')
    if (req.method === 'GET' || req.method === 'HEAD') {
      const out = filterRows(rows, url.searchParams)
      const headers = { 'Content-Range': `0-${Math.max(out.length - 1, 0)}/${out.length}` }
      if (req.method === 'HEAD') return send(200, undefined, headers)
      if (wantsObject) return out.length ? send(200, out[0], headers) : send(406, { code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned', details: 'The result contains 0 rows' })
      return send(200, out, headers)
    }
    let parsed = {}; try { parsed = JSON.parse(body || '{}') } catch {}
    const arr = Array.isArray(parsed) ? parsed : [parsed]
    const saved = arr.map(r => ({ id: nid(), created_at: new Date().toISOString(), ...r }))
    if (req.method === 'PATCH') {
      const hits = filterRows(rows, url.searchParams)
      hits.forEach(r => Object.assign(r, parsed))
      return wantsObject ? send(200, hits[0]) : send(200, hits)
    }
    if (req.method === 'POST') { if (T[m[1]]) T[m[1]].push(...saved) }
    return wantsObject ? send(201, saved[0]) : send(201, saved)
  })
}).listen(PORT, () => console.log('mock on', PORT))


