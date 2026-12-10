const UID = '00000000-0000-4000-8000-000000000001'
const EMAIL = process.env.MOCK_EMAIL || 'owner@example.com'
const b64u = s => Buffer.from(s).toString('base64url')
const now = Math.floor(Date.now() / 1000)
const JWT = [b64u('{"alg":"HS256","typ":"JWT"}'), b64u(JSON.stringify({ sub: UID, email: EMAIL, role: 'authenticated', aal: 'aal1', amr: [{ method: 'password', timestamp: now }], session_id: 's1', exp: now + 86400 * 30, iat: now })), b64u('sig')].join('.')
const USER = { id: UID, aud: 'authenticated', role: 'authenticated', email: EMAIL, email_confirmed_at: '2026-06-01T00:00:00Z', app_metadata: { provider: 'email' }, user_metadata: {}, factors: [], created_at: '2026-06-01T00:00:00Z' }
const SESSION = { access_token: JWT, refresh_token: 'r1', token_type: 'bearer', expires_in: 86400 * 30, expires_at: now + 86400 * 30, user: USER }
module.exports={SESSION}
