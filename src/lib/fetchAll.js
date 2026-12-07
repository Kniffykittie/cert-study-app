// Supabase/PostgREST returns at most 1,000 rows per request. `build` must return a fresh query with a stable
// .order(...) so pages don't overlap; this keeps requesting pages until a short one comes back.
export async function fetchAll(build, pageSize = 1000) {
  const rows = []
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await build().range(from, from + pageSize - 1)
    if (error) return { data: rows, error }
    rows.push(...(data || []))
    if (!data || data.length < pageSize) return { data: rows, error: null }
  }
}
