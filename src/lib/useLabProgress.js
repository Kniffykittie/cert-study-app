'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function labKey(setId, labId) {
  return `${setId}/${labId}`
}

export function labStatus(progress, setId, lab) {
  const done = progress[labKey(setId, lab.id)]?.size ?? 0
  if (done >= lab.steps.length) return { state: 'done', done }
  if (done > 0) return { state: 'started', done }
  return { state: 'todo', done }
}

// Reloads whenever a lab page dispatches 'labprogresschange', so long-lived UI (the sidebar) stays current.
export function useLabProgressState() {
  const [state, setState] = useState({ progress: {}, loaded: false })
  useEffect(() => {
    let cancelled = false
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { if (!cancelled) setState(s => ({ ...s, loaded: true })); return }
      const { data } = await supabase.from('lab_progress').select('lab_set_id, lab_id, step_id').eq('user_id', user.id)
      if (cancelled) return
      const p = {}
      for (const row of data ?? []) {
        const k = labKey(row.lab_set_id, row.lab_id)
        if (!p[k]) p[k] = new Set()
        p[k].add(row.step_id)
      }
      setState({ progress: p, loaded: true })
    }
    load()
    window.addEventListener('labprogresschange', load)
    return () => { cancelled = true; window.removeEventListener('labprogresschange', load) }
  }, [])
  return state
}

export default function useLabProgress() {
  return useLabProgressState().progress
}
