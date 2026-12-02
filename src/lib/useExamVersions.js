'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { resolveVersionId, CERT_KEYS } from '@/data/examVersions'

// Which exam blueprint the user studies for, per cert (profiles.exam_versions JSONB).
// One fetch per page load, shared by every component; Settings broadcasts changes.
let cache = null
let inflight = null
const EVENT = 'examversionschange'

async function load() {
  if (cache) return cache
  if (!inflight) {
    inflight = (async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return {}
      const { data } = await supabase.from('profiles').select('exam_versions').eq('id', user.id).maybeSingle()
      cache = data?.exam_versions ?? {}
      return cache
    })().finally(() => { inflight = null })
  }
  return inflight
}

export function resolveAll(stored) {
  return Object.fromEntries(CERT_KEYS.map(c => [c, resolveVersionId(c, stored?.[c])]))
}

export function useExamVersions() {
  const [stored, setStored] = useState(cache ?? {})
  const [loaded, setLoaded] = useState(!!cache)
  useEffect(() => {
    let alive = true
    load().then(v => { if (alive) { setStored(v); setLoaded(true) } })
    const onChange = e => setStored(e.detail ?? {})
    window.addEventListener(EVENT, onChange)
    return () => { alive = false; window.removeEventListener(EVENT, onChange) }
  }, [])
  const versions = resolveAll(stored)
  return { versions, versionFor: cert => versions[cert] ?? resolveVersionId(cert), loaded }
}

export async function saveExamVersion(cert, versionId) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not signed in' }
  const next = { ...(await load()), [cert]: versionId }
  const { error } = await supabase.from('profiles').update({ exam_versions: next }).eq('id', user.id)
  if (error) return { error: error.message }
  cache = next
  window.dispatchEvent(new CustomEvent(EVENT, { detail: next }))
  return {}
}
