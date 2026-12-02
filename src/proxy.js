import { NextResponse } from 'next/server'
import { LIFE_HUB_ENABLED } from '@/lib/features'

const PUBLIC_PATHS = [
  '/login',
  '/join',
  '/signup',
  '/update-password',
  '/api/',
  '/_next/',
  '/favicon',
  '/exercises/',
  // Chrome fetches the manifest and icons without cookies; gating them breaks PWA install
  '/manifest.json',
  '/sw.js',
  '/icons/',
  '/offline',
  '/.well-known/',
]

export function proxy(request) {
  const { pathname } = request.nextUrl

  // Study-only mode: the two-door home and every Life Hub page land on the Study Hub
  if (!LIFE_HUB_ENABLED && (pathname === '/' || pathname === '/life-hub' || pathname.startsWith('/life-hub/'))) {
    const url = request.nextUrl.clone()
    url.pathname = '/study-hub'
    url.search = ''
    const res = NextResponse.redirect(url)
    res.cookies.set('hub_gate', '1', { path: '/', sameSite: 'lax' })
    return res
  }

  // Let public paths, static assets, and the hub itself through
  if (pathname === '/' || PUBLIC_PATHS.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // Signed out (or session cookie gone) → login instead of empty pages. Presence check only;
  // RLS + getUser() in routes remain the real auth boundary.
  const hasSession = request.cookies.getAll().some(c => /^sb-.+-auth-token(\.\d+)?$/.test(c.name))
  if (!hasSession) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    return NextResponse.redirect(url)
  }

  // If the session hasn't passed through the hub yet, redirect to /
  const hubGate = request.cookies.get('hub_gate')
  if (!hubGate) {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
