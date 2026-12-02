// Renders question stems: plain text keeps its line breaks, and ```fenced``` blocks
// (CLI output, scripts) become scrollable monospace panels instead of one run-on paragraph.
const FENCE = /```[a-zA-Z0-9_-]*\n?([\s\S]*?)```/g

export default function QuestionText({ text, style }) {
  const value = String(text ?? '')
  const parts = []
  let last = 0
  for (const m of value.matchAll(FENCE)) {
    if (m.index > last) parts.push({ type: 'text', value: value.slice(last, m.index) })
    parts.push({ type: 'code', value: m[1].replace(/\n$/, '') })
    last = m.index + m[0].length
  }
  if (last < value.length) parts.push({ type: 'text', value: value.slice(last) })

  const base = { color: 'var(--text-primary)', fontSize: '16px', lineHeight: '1.6', marginBottom: '24px', ...style }
  if (!parts.some(p => p.type === 'code')) {
    return <p style={{ ...base, whiteSpace: 'pre-wrap' }}>{value}</p>
  }
  return (
    <div style={{ ...base, minWidth: 0 }}>
      {parts.map((p, i) => p.type === 'code' ? (
        <pre key={i} style={{ margin: '10px 0', padding: '12px 14px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px', overflowX: 'auto', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '13px', lineHeight: '1.5', color: 'var(--success)', whiteSpace: 'pre' }}>{p.value}</pre>
      ) : (
        <span key={i} style={{ whiteSpace: 'pre-wrap' }}>{p.value.replace(/^\n+|\n+$/g, '')}</span>
      ))}
    </div>
  )
}
