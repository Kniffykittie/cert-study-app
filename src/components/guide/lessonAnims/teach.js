'use client'
// Teaching scenes shared by every chapter (Phase 213, the "real teacher" pass).
// - `part-map`: the chapter's map at the start of each part, so a learner always knows how big the topic is, where they
//   are in it, and what this part will (and won't) cover. visual: { chapter, parts: [{ title, minutes, items: [..] }],
//   current (0-based) }. Cues it reads (all optional): 'here' (the "You are here" tag), 'items' (this part's list starts).
import { KIT, registerAnims, backOut } from '@/components/guide/LessonAnims'

const { Txt, Pill, tint, wrapText } = KIT

function PartMap({ A, P, scene }) {
  const v = scene.visual
  const parts = v.parts || []
  const cur = v.current || 0
  const n = parts.length
  const sz = P ? 19 : 20
  const here = A.p('here', 0.45, 0, backOut)
  const itemsAt = 'items'
  const W = P ? 540 : 960
  const cards = P
    ? parts.map((_, i) => (i === cur ? { x: 28, y: 104, w: 484, h: 380 } : { x: 28, y: 0, w: 484, h: 62 }))
    : parts.map((_, i) => { const gap = 24, w = (W - 80 - gap * (n - 1)) / n; return { x: 40 + i * (w + gap), y: 112, w, h: 372 } })
  if (P) { let y = 104 + 380 + 16; parts.forEach((_, i) => { if (i !== cur) { cards[i].y = y; y += 62 + 12 } }) }
  return (
    <g>
      <Txt x={P ? 28 : 40} y={P ? 66 : 74} s={P ? 22 : 26} w={900} anchor="start">{v.chapter}</Txt>
      {parts.map((pt, i) => {
        const c = cards[i]
        const isCur = i === cur
        const compact = P && !isCur
        const tl = wrapText(pt.title, compact ? 40 : P ? 34 : Math.max(18, Math.floor(c.w / 12)))
        return (
          <g key={i} opacity={isCur ? 1 : 0.62}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="16" fill={isCur ? tint('var(--accent-purple)', 14) : 'var(--surface)'} stroke={isCur ? 'var(--purple-text)' : 'var(--border)'} strokeWidth={isCur ? 2.5 : 1.5} />
            <Txt x={c.x + 20} y={c.y + (compact ? 38 : 36)} s={sz} w={900} anchor="start" fill={isCur ? 'var(--purple-text)' : 'var(--text-secondary)'}>{`Part ${i + 1}${compact ? `: ${tl[0]}` : ''}`}</Txt>
            {!compact && <Txt x={c.x + c.w - 20} y={c.y + 36} s={sz} w={700} anchor="end" fill="var(--text-secondary)">{`about ${pt.minutes} min`}</Txt>}
            {!compact && tl.slice(0, 2).map((l, j) => <Txt key={j} x={c.x + 20} y={c.y + 70 + j * 28} s={P ? 21 : 22} w={900} anchor="start">{l}</Txt>)}
            {!compact && (pt.items || []).map((it, j) => {
              const o = isCur ? A.p(itemsAt, 0.35, j * 0.45) : 1
              const y = c.y + 70 + Math.min(2, tl.length) * 28 + 18 + j * (P ? 34 : 36)
              return <Txt key={j} x={c.x + 24} y={y} s={sz} w={isCur ? 700 : 600} anchor="start" fill={isCur ? 'var(--text-primary)' : 'var(--text-secondary)'} o={o}>{`• ${it}`}</Txt>
            })}
            {isCur && here > 0 && <Pill x={c.x + c.w - 20} y={c.y - 2} text="You are here" s={P ? 19 : 19} anchor="end" o={Math.min(1, here)} c="var(--purple-text)" />}
          </g>
        )
      })}
    </g>
  )
}

registerAnims({ 'part-map': PartMap })
