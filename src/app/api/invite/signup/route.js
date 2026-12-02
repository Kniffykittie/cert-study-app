import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabaseAdmin'

// Invite-only signup, enforced server-side. Public signups are disabled in Supabase Auth,
// so the only way to create an account is this route: valid unused code → admin createUser.
// The code is claimed before the user is created so two people can't race the same code.

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getIP(req) {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || req.headers.get('x-real-ip')
    || 'unknown'
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}))
  const code = String(body.code ?? '').trim().toUpperCase().slice(0, 32)
  const email = String(body.email ?? '').trim().toLowerCase().slice(0, 254)
  const password = String(body.password ?? '')

  if (!code) return NextResponse.json({ error: 'Enter your invite code' }, { status: 400 })
  if (!EMAIL_RX.test(email)) return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  if (password.length < 6 || password.length > 72) return NextResponse.json({ error: 'Password must be 6–72 characters' }, { status: 400 })

  const admin = createAdminClient()
  const ip = getIP(req)

  const { data: allowed } = await admin.rpc('check_join_rate_limit', { p_ip: ip })
  if (!allowed) return NextResponse.json({ error: 'Too many failed attempts — try again in an hour.' }, { status: 429 })

  const claimedAt = new Date().toISOString()
  const { data: claimed } = await admin
    .from('invite_codes')
    .update({ used_at: claimedAt })
    .eq('code', code)
    .is('used_by', null)
    .is('used_at', null)
    .select('id')
  const invite = claimed?.[0]

  if (!invite) {
    await admin.from('join_attempts').insert({ ip, success: false })
    return NextResponse.json({ error: 'Invalid or already used invite code' }, { status: 400 })
  }

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    // The invite code stands in for email verification; admin-created users get no confirmation email
    email_confirm: true,
  })

  if (createError || !created?.user) {
    await admin.from('invite_codes').update({ used_at: null }).eq('id', invite.id).eq('used_at', claimedAt)
    const taken = /already|registered|exists/i.test(createError?.message ?? '')
    return NextResponse.json({ error: taken ? 'An account with that email already exists — sign in instead.' : "Couldn't create the account. Try again." }, { status: taken ? 409 : 500 })
  }

  await admin.from('invite_codes').update({ used_by: created.user.id }).eq('id', invite.id)
  await admin.from('join_attempts').insert({ ip, success: true })

  return NextResponse.json({ ok: true })
}
