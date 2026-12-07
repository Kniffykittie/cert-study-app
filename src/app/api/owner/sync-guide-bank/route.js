import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabaseAdmin'
import { isOwner } from '@/lib/owner'
import { checkRateLimit } from '@/lib/rateLimit'
import { buildGuideBank, templateTokens, jaccard, DUP_THRESHOLD } from '@/lib/guideBank'

export const maxDuration = 60

// Owner-only: copy every Network+ study-guide question into question_templates (Take a Test).
// Idempotent — rows are matched by source_ref; guide rows that no longer exist (or are now
// duplicates of a generated template) are retired, never deleted, so answer history keeps its link.
export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || !isOwner(user)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const rl = await checkRateLimit(supabase, user.id, 'owner/sync-guide-bank')
  if (!rl.allowed) return NextResponse.json({ error: `Too many syncs. Try again in ${rl.waitMinutes ?? 60} minutes.` }, { status: 429 })

  const admin = createAdminClient()
  const existing = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await admin
      .from('question_templates')
      .select('id, source_ref, question_template, options_templates, is_retired')
      .eq('cert', 'network-plus')
      .order('id')
      .range(from, from + 999)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    existing.push(...data)
    if (data.length < 1000) break
  }

  const generatedTokens = existing
    .filter(t => !t.source_ref && !t.is_retired)
    .map(t => templateTokens(t.question_template, t.options_templates))
  const byRef = new Map(existing.filter(t => t.source_ref).map(t => [t.source_ref, t]))

  const { rows, total, internalDuplicates } = buildGuideBank()
  const inserts = []
  const updates = []
  const keepRefs = new Set()
  let poolDuplicates = 0
  for (const r of rows) {
    const isChoice = r.question_type === 'mc' || r.question_type === 'multi'
    if (isChoice && generatedTokens.some(t => jaccard(t, templateTokens(r.question_template, r.options_templates)) >= DUP_THRESHOLD)) {
      poolDuplicates++
      continue
    }
    keepRefs.add(r.source_ref)
    const found = byRef.get(r.source_ref)
    if (found) updates.push({ ...r, id: found.id })
    else inserts.push(r)
  }

  for (let i = 0; i < inserts.length; i += 200) {
    const { error } = await admin.from('question_templates').insert(inserts.slice(i, i + 200))
    if (error) return NextResponse.json({ error: error.message, inserted: i }, { status: 500 })
  }
  for (let i = 0; i < updates.length; i += 200) {
    const { error } = await admin.from('question_templates').upsert(updates.slice(i, i + 200), { onConflict: 'id' })
    if (error) return NextResponse.json({ error: error.message, updated: i }, { status: 500 })
  }

  const stale = existing.filter(t => t.source_ref?.startsWith('np-guide:') && !keepRefs.has(t.source_ref) && !t.is_retired).map(t => t.id)
  for (let i = 0; i < stale.length; i += 200) {
    const { error } = await admin.from('question_templates').update({ is_retired: true }).in('id', stale.slice(i, i + 200))
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const byDifficulty = { easy: 0, medium: 0, hard: 0 }
  for (const r of rows) if (keepRefs.has(r.source_ref)) byDifficulty[r.difficulty]++
  return NextResponse.json({
    guideQuestions: total,
    inserted: inserts.length,
    updated: updates.length,
    retired: stale.length,
    skippedDuplicates: internalDuplicates + poolDuplicates,
    byDifficulty,
  })
}
