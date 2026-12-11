'use client'
// Teaching scenes shared by every chapter (Phase 213, the "real teacher" pass).
// - `part-map`: the chapter's map at the start of each part, so a learner always knows how big the topic is, where they
//   are in it, and what this part will (and won't) cover. visual: { chapter, parts: [{ title, minutes, items: [..] }],
//   current (0-based) }. Cues it reads (all optional): 'here' (the "You are here" tag), 'items' (this part's list starts).
//   Optional: itemCues [cue per item], previewCue (all items at 35% first), doneCues / moveCue / nextItemCues (closing
//   recap). A single-part chapter shows "Today's class", two columns of items on desktop, and a card that fits them on phones.
// - `class-plan` (Phase 217): the class-and-homework plan, drawn from the chapter's real learning path (ctx.plan, built
//   by classPlan() in src/data/guides/lessons.js, so it always matches the chapter checklist). visual: { mode: 'intro' |
//   'homework', rowCues: [cueKey, …] } — one cue key per drawn row, in order (intro = every row; homework = this part's
//   homework rows + a "Next class" row). A row whose cue is missing appears with the row before it. Intro highlights
//   today's video and dims what came before it.
import { KIT, registerAnims, backOut, easeInOut } from '@/components/guide/LessonAnims'
import { Appl } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Pill, Arrow, Check, Burst, DevShape, tint, wrapText, clamp, mix } = KIT

// ---------- title-icons (chapter titles with a row of the chapter's own icons; 1.3's `title-cloud`, shared since 1.4) ----------
// visual: { kicker, title, sub, icons: [DevShape type | Glyph kind], pill?: { text, cue } }. Cue 'almost' fades the sub
// in (else 1.5 s into beat 0). Long titles wrap into balanced lines: desktop one line at 72 units up to 22 characters,
// else up to 2 lines of ≤ 24 characters at 64; phone one line at 54 up to 16 characters, else lines of ≤ 16 at 50 (two
// lines) or 44 (three). The sub and the pill move down with the extra lines.
const DEV_TYPES = ['cloud', 'server', 'pc', 'router', 'db', 'switch', 'hub']
// the split into `lines` lines (no line longer than max) whose longest line is shortest
function balancedLines(str, max) {
  const words = String(str).split(/\s+/).filter(Boolean)
  const n = wrapText(str, max).length
  if (n <= 1) return [words.join(' ')]
  let best = null
  const rec = (i, left, acc) => {
    if (left === 1) { const l = words.slice(i).join(' '); if (l.length <= max) { const c = [...acc, l]; const m = Math.max(...c.map(x => x.length)); if (!best || m < best.m) best = { m, c } } return }
    for (let j = i + 1; j <= words.length - left + 1; j++) { const l = words.slice(i, j).join(' '); if (l.length > max) break; rec(j, left - 1, [...acc, l]) }
  }
  rec(0, n, [])
  return best ? best.c : wrapText(str, max)
}
export function titleLines(P, title) {
  const t = String(title || '')
  if (!P) return t.length <= 22 ? { lines: [t], s: 72, lh: 76 } : { lines: balancedLines(t, 24).slice(0, 2), s: 64, lh: 72 }
  if (t.length <= 16) return { lines: [t], s: 54, lh: 58 }
  const lines = balancedLines(t, 16).slice(0, 3)
  return lines.length >= 3 ? { lines, s: 44, lh: 50 } : { lines, s: 50, lh: 56 }
}
function TitleIcons({ A, P, scene }) {
  const v = scene.visual
  const W = P ? 540 : 960, H = P ? 675 : 540
  const icons = v.icons || ['cloud', 'server', 'fork', 'door', 'lock', 'vm']
  const n = icons.length
  const x0 = P ? 70 : 150, x1 = P ? 470 : 810, iy = P ? 120 : 110, sc = P ? 0.6 : 0.8
  const subLines = wrapText(v.sub || '', P ? 32 : 56)
  const subO = A.has('almost') ? A.p('almost', 0.6) : A.p('#0', 0.6, 1.5)
  const T = titleLines(P, v.title)
  const extra = (T.lines.length - 1) * T.lh
  const subY = H * 0.4 + (P ? 125 : 140) + extra
  const pillY = subY + (subLines.length - 1) * (P ? 32 : 34) + (P ? 46 : 44)
  return (
    <g>
      {icons.map((k, i) => {
        const x = mix(x0, x1, n > 1 ? i / (n - 1) : 0.5)
        const o = 0.22 * A.p('#0', 0.6, 0.2 + i * 0.35)
        if (DEV_TYPES.includes(k)) return <g key={i} opacity={o}><g transform={`translate(${x} ${iy}) scale(${sc})`}><DevShape type={k} /></g></g>
        return <g key={i} opacity={o}><Appl x={x} y={iy} kind={k} s={sc} /></g>
      })}
      <line x1={x0} y1={iy} x2={x1} y2={iy} stroke="var(--text-secondary)" strokeWidth="3" opacity={0.12 * A.p('#0', 0.8)} />
      <Txt x={W / 2} y={H * 0.4} s={P ? 20 : 22} w={800} fill="var(--purple-text)" o={A.p('#0', 0.4)}>{v.kicker}</Txt>
      <g transform={`translate(0 ${18 * (1 - A.p('#0', 0.7, 0.1))})`} opacity={A.p('#0', 0.5, 0.1)}>
        {T.lines.map((l, i) => <Txt key={i} x={W / 2} y={H * 0.4 + (P ? 70 : 84) + i * T.lh} s={T.s} w={900}>{l}</Txt>)}
      </g>
      {subLines.map((l, i) => <Txt key={l} x={W / 2} y={subY + i * (P ? 32 : 34)} s={P ? 23 : 25} w={600} o={subO}>{l}</Txt>)}
      {v.pill && A.has(v.pill.cue) && <Pill x={W / 2} y={pillY} text={v.pill.text} s={19} c="var(--purple-text)" o={A.p(v.pill.cue, 0.4)} />}
    </g>
  )
}

function PartMap({ A, P, scene }) {
  const v = scene.visual
  const parts = v.parts || []
  const cur = v.current || 0
  const n = parts.length
  const sz = P ? 19 : 20
  const here = A.p('here', 0.45, 0, backOut)
  const itemsAt = 'items'
  // closing recap (visual.doneCues / moveCue / nextItemCues): the current part's topics tick off as they're named, then
  // "You are here" moves to the next part and its topics light up
  const mv = v.moveCue ? A.p(v.moveCue, 0.6, 0, easeInOut) : 0
  const act = i => (i === cur ? 1 - mv : i === cur + 1 ? mv : 0)
  const W = P ? 540 : 960
  // phone: the focused part's card on top, expanded, and one-line cards for the rest below it. When "You are here"
  // moves (moveCue), the layouts blend: the next part slides up and opens with its topics, the current one folds below.
  // a single-part chapter's card grows to fit all its topics (title lines + 34 units per topic)
  const soloH = n === 1 ? 70 + 28 * Math.min(2, wrapText(parts[0].title, 34).length) + 18 + 34 * (parts[0].items || []).length + 24 : 380
  const phoneLayout = f => { let y = 104 + soloH + 16; return parts.map((_, i) => { if (i === f) return { x: 28, y: 104, w: 484, h: soloH }; const c = { x: 28, y, w: 484, h: 62 }; y += 62 + 12; return c }) }
  const lerp = (a, b, k) => a + (b - a) * k
  const cards = P
    ? (() => { const a = phoneLayout(cur), b = v.moveCue && cur + 1 < n ? phoneLayout(cur + 1) : a; return a.map((c, i) => ({ x: c.x, w: c.w, y: lerp(c.y, b[i].y, mv), h: lerp(c.h, b[i].h, mv) })) })()
    : parts.map((_, i) => { const gap = 24, w = (W - 80 - gap * (n - 1)) / n; return { x: 40 + i * (w + gap), y: 112, w, h: 372 } })
  // how open each card is on the phone (1 = full card with topics, 0 = one line)
  const open = i => (!P ? 1 : i === cur ? (v.moveCue && cur + 1 < n ? 1 - mv : 1) : i === cur + 1 && v.moveCue ? mv : 0)
  return (
    <g>
      <Txt x={P ? 28 : 40} y={P ? 66 : 74} s={P ? 22 : 26} w={900} anchor="start">{v.chapter}</Txt>
      {parts.map((pt, i) => {
        const c = cards[i]
        const isCur = i === cur
        const e = open(i)
        const compact = e < 0.5
        const tl = wrapText(pt.title, P ? 34 : Math.max(18, Math.floor(c.w / 12)))
        const tlC = wrapText(pt.title, 40)
        // the card's text only shows once it has (nearly) finished resizing, so nothing spills over its edge mid-move
        const fo = clamp((e - 0.8) * 5, 0, 1), co = clamp((0.2 - e) * 5, 0, 1)
        return (
          <g key={i} opacity={isCur ? 1 - 0.3 * mv : 0.62 + 0.38 * act(i)}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="16" fill={isCur && !mv ? tint('var(--accent-purple)', 14) : 'var(--surface)'} stroke={act(i) > 0.5 ? 'var(--purple-text)' : 'var(--border)'} strokeWidth={act(i) > 0.5 ? 2.5 : 1.5} />
            {compact
              ? <Txt x={c.x + 20} y={c.y + 38} s={sz} w={900} anchor="start" fill={isCur ? 'var(--purple-text)' : 'var(--text-secondary)'} o={co}>{`Part ${i + 1}: ${tlC[0]}`}</Txt>
              : <Txt x={c.x + 20} y={c.y + 36} s={sz} w={900} anchor="start" fill={isCur || act(i) > 0.5 ? 'var(--purple-text)' : 'var(--text-secondary)'} o={fo}>{n === 1 ? "Today's class" : `Part ${i + 1}`}</Txt>}
            {!compact && <Txt x={c.x + c.w - 20} y={c.y + 36} s={sz} w={700} anchor="end" fill="var(--text-secondary)" o={fo * (v.minutesCue && A.has(v.minutesCue) ? A.p(v.minutesCue, 0.4) : 1)}>{`about ${pt.minutes} min`}</Txt>}
            {!compact && tl.slice(0, 2).map((l, j) => <Txt key={j} x={c.x + 20} y={c.y + 70 + j * 28} s={P ? 21 : 22} w={900} anchor="start" o={fo}>{l}</Txt>)}
            {!compact && (pt.items || []).map((it, j) => {
              // previewCue: every topic fades in at 35% first (how much is coming), then each lights fully on its itemCue
              const pre = v.previewCue ? 0.35 * A.p(v.previewCue, 0.3, j * 0.5) : 0
              const o = isCur ? (v.itemCues?.[j] ? Math.max(pre, A.p(v.itemCues[j], 0.35)) : v.doneCues ? 1 : A.p(itemsAt, 0.35, j * 0.45)) : 1
              // a single-part chapter (one long video) on desktop: items flow in two columns so ten topics fit the card
              const two = !P && n === 1 && (pt.items || []).length > 6, half = Math.ceil((pt.items || []).length / 2)
              const col = two && j >= half ? 1 : 0, row = col ? j - half : j, ix = c.x + col * (c.w / 2), iw = two ? c.w / 2 : c.w
              const y = c.y + 70 + Math.min(2, tl.length) * 28 + 18 + row * (P ? 34 : 36)
              const done = isCur && v.doneCues?.[j] ? A.p(v.doneCues[j], 0.3, 0.12 * j) : 0
              const lit = !isCur && i === cur + 1 && v.nextItemCues?.[j] ? A.p(v.nextItemCues[j], 0.35, 0.15 * j) : 0
              return (
                <g key={j}>
                  {lit > 0 && <rect x={ix + 12} y={y - (P ? 24 : 25)} width={iw - 24} height={P ? 32 : 34} rx="8" fill={tint('var(--accent-purple)', 20)} opacity={lit * fo} />}
                  {lit > 0 && lit < 1 && <circle cx={ix + 29} cy={y - 6} r={6 + 10 * lit} fill="none" stroke="var(--purple-text)" strokeWidth="2" opacity={(1 - lit) * fo} />}
                  <Txt x={ix + 24} y={y} s={sz} w={isCur || lit > 0.5 ? 700 : 600} anchor="start" fill={isCur || lit > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={o * fo}>{`${done > 0.5 ? '✓' : '•'} ${it}`}</Txt>
                  {done > 0 && done < 1 && <circle cx={ix + 29} cy={y - 6} r={6 + 10 * done} fill="none" stroke="var(--purple-text)" strokeWidth="2" opacity={1 - done} />}
                </g>
              )
            })}
            {(isCur ? 1 - mv : act(i)) > 0.01 && here > 0 && <Pill x={c.x + c.w - 20} y={c.y - 2} text="You are here" s={P ? 19 : 19} anchor="end" o={Math.min(1, here) * (isCur ? 1 - mv : act(i))} c="var(--purple-text)" />}
          </g>
        )
      })}
    </g>
  )
}

function PlanIcon({ kind, x, y, c }) {
  const st = { fill: 'none', stroke: c, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' }
  if (kind === 'video') return <g><circle cx={x} cy={y} r="13" {...st} /><path d={`M ${x - 4} ${y - 6} L ${x + 7} ${y} L ${x - 4} ${y + 6} Z`} fill={c} /></g>
  if (kind === 'pages') return <g><path d={`M ${x} ${y - 9} C ${x - 4} ${y - 12} ${x - 10} ${y - 12} ${x - 13} ${y - 10} L ${x - 13} ${y + 10} C ${x - 10} ${y + 8} ${x - 4} ${y + 8} ${x} ${y + 11} C ${x + 4} ${y + 8} ${x + 10} ${y + 8} ${x + 13} ${y + 10} L ${x + 13} ${y - 10} C ${x + 10} ${y - 12} ${x + 4} ${y - 12} ${x} ${y - 9} Z M ${x} ${y - 9} L ${x} ${y + 11}`} {...st} /></g>
  if (kind === 'lab') return <g><rect x={x - 13} y={y - 11} width="26" height="17" rx="3" {...st} /><path d={`M ${x - 6} ${y + 12} L ${x + 6} ${y + 12} M ${x} ${y + 6} L ${x} ${y + 12}`} {...st} /></g>
  if (kind === 'quiz') return <g><circle cx={x} cy={y} r="13" {...st} /><path d={`M ${x - 6} ${y} L ${x - 1} ${y + 5} L ${x + 7} ${y - 5}`} {...st} /></g>
  return <path d={`M ${x - 11} ${y} L ${x + 10} ${y} M ${x + 3} ${y - 7} L ${x + 10} ${y} L ${x + 3} ${y + 7}`} {...st} />
}

function ClassPlan({ A, P, scene, ctx }) {
  const v = scene.visual
  const plan = ctx?.plan
  if (!plan) return null
  const homework = v.mode === 'homework'
  const rows = homework ? [...plan.homework, ...(plan.next ? [plan.next] : [])] : plan.rows
  const cues = v.rowCues || []
  const W = P ? 540 : 960
  const x0 = P ? 24 : 40, w = W - 2 * x0
  const top = P ? 118 : 116, bottom = P ? 640 : 512
  // phone lab rows carry two lines (purpose, then start file) in both modes, so their rows need the taller height
  const phoneLabs = P && rows.some(r => r.kind === 'lab' && r.file !== undefined)
  const rh = Math.min(P ? (homework || phoneLabs ? 80 : 64) : (homework ? 72 : 54), (bottom - top) / Math.max(1, rows.length))
  const two = P && rh >= 54
  const sz = P ? 19 : 20
  // a row without its own cue appears with the row before it
  const os = []
  rows.forEach((r, i) => { os.push(cues[i] ? A.p(cues[i], 0.4) : i === 0 ? 1 : os[i - 1]) })
  // visual.previewRows: every row shows faintly (35%) from the first frame and lights fully on its cue, so a long first
  // row isn't alone on an empty frame
  const pre = v.previewRows ? 0.35 : 0
  // the row being talked about: the last one whose cue has been spoken. A thin bar runs along it until the teacher
  // moves on (to the next row's cue in the same beat, else over 9 s), so the frame keeps moving while a row is explained
  let active = -1
  rows.forEach((r, i) => { if (cues[i] && A.on(cues[i])) active = i })
  let bar = 0
  if (active >= 0) {
    const s0 = A.since(cues[active])
    const nxt = cues.slice(active + 1).find(Boolean)
    const sN = nxt ? A.since(nxt) : -Infinity
    const span = Number.isFinite(sN) && sN < 0 ? s0 - sN : 9
    bar = !Number.isFinite(s0) ? 1 : clamp(s0 / Math.max(1, span))
  }
  // visual.labSlots { cue, numCue?, chainCue? } (intro): the lab rows' places show as dashed outlines first, get numbers,
  // and are linked by small chain arrows (each lab opens the file the last one saved), before each row fills on its cue
  const ls = v.labSlots
  const labIdx = rows.map((r, i) => (r.kind === 'lab' ? i : -1)).filter(i => i >= 0)
  const slotO = ls && A.has(ls.cue) ? A.p(ls.cue, 0.4) : 0
  const title = v.title || (homework ? 'Your homework' : 'How this chapter works')
  const sub = v.sub || (homework ? (plan.next?.label?.startsWith('Next class: video') ? 'Before the next class' : 'Before the next chapter') : 'Class first, then homework, then a check')
  return (
    <g>
      <Txt x={x0} y={P ? 64 : 62} s={P ? 24 : 27} w={900} anchor="start">{title}</Txt>
      <Txt x={x0} y={P ? 94 : 92} s={P ? 19 : 19} w={700} anchor="start" fill="var(--text-secondary)">{sub}</Txt>
      {slotO > 0 && labIdx.map((i, n) => {
        const y = top + i * rh, h = rh - 8, fill = os[i]
        if (fill >= 0.999) return null
        return (
          <g key={`slot${i}`} opacity={slotO * (1 - fill)}>
            <rect x={x0} y={y} width={w} height={h} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />
            {ls.numCue && A.has(ls.numCue) && <Txt x={x0 + 30} y={y + h / 2 + 7} s={sz} w={900} fill="var(--text-secondary)" o={A.p(ls.numCue, 0.3, n * 0.2)}>{n + 1}</Txt>}
            {ls.chainCue && A.has(ls.chainCue) && n < labIdx.length - 1 && <Arrow x1={x0 + 30} y1={y + h - 2} x2={x0 + 30} y2={y + rh + 4} p={A.p(ls.chainCue, 0.5, n * 0.25)} c="var(--text-secondary)" w={2.5} />}
          </g>
        )
      })}
      {rows.map((r, i) => {
        const o = Math.max(os[i], pre)
        if (o <= 0.001) return null
        const isToday = !homework && i === plan.current
        const earlier = !homework && i < plan.current
        const isNext = r.kind === 'next'
        const y = top + i * rh
        const h = rh - (P ? 8 : 8)
        const col = isToday || isNext ? 'var(--purple-text)' : earlier ? 'var(--text-secondary)' : 'var(--text-primary)'
        const cy = y + h / 2
        // phone lab rows (both modes): line 1 "~time · what the lab is for" (the narration says it first), line 2 the start file
        const phoneLab = P && r.kind === 'lab' && r.file !== undefined
        // visual.labDesc { labId: text }: what the lab is for, as the teacher says it (replaces the lab's subtitle);
        // a phone quiz row also carries its pass mark, which desktop shows on the right
        const rDesc = (r.kind === 'lab' && v.labDesc?.[r.id]) || (P && r.kind === 'quiz' && r.sub && r.desc ? `${r.sub} · ${r.desc.charAt(0).toLowerCase()}${r.desc.slice(1)}` : r.desc)
        const purpose = phoneLab ? wrapText(`${r.time ? `~${r.time} · ` : ''}${rDesc}`, 40) : []
        const labLines = phoneLab ? [purpose.length > 1 ? `${purpose[0].replace(/[\s:,;·]+$/, '')}…` : purpose[0], r.file ? `opens ${r.file}` : 'new empty file'] : []
        // visual.pagesDesc [[text, cue], …]: the pages row's description types part by part, each on its own cue
        const pagesParts = r.kind === 'pages' && v.pagesDesc ? v.pagesDesc : null
        const allDesc = pagesParts ? wrapText(pagesParts.map(x => x[0]).join(' · '), P ? 40 : 86) : phoneLab && rDesc ? labLines : homework && rDesc ? wrapText(rDesc, P ? 40 : 86) : []
        const descLines = allDesc.slice(0, P && h >= 64 ? 2 : 1).map((l, j, arr) => (j === arr.length - 1 && allDesc.length > arr.length ? `${l.replace(/[\s:,;]+$/, '')}…` : l))
        // visual.lineCues { rowCue: { desc, opens } }: a lab row's purpose line and its "opens" text each type on their own cue
        const lc = cues[i] && v.lineCues ? v.lineCues[cues[i]] : null
        const typeOn = k => (k && A.has(k) ? clamp(A.since(k) / 1.4) : null)
        const typedP = descLines.length ? (cues[i] ? clamp((A.since(cues[i]) - 0.5) / 2.4) : 1) : 0
        let shown
        if (pagesParts) {
          let n = 0
          pagesParts.forEach(([txt, k], j) => { const q = A.on(k) ? clamp(A.since(k) / 1.0) : 0; if (q > 0) n = pagesParts.slice(0, j).reduce((a, x) => a + x[0].length + 3, 0) + Math.round(txt.length * q) })
          let left = n
          shown = descLines.map(l => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s })
        } else if (lc && phoneLab) {
          const ps = [typeOn(lc.desc), typeOn(lc.opens)]
          shown = descLines.map((l, j) => l.slice(0, Math.round(l.length * (ps[j] ?? clamp(typedP)))))
        } else if (lc && !P) {
          const pd = typeOn(lc.desc)
          shown = descLines.map(l => l.slice(0, Math.round(l.length * (pd ?? clamp(typedP)))))
        } else {
          const descChars = Math.round(descLines.join(' ').length * (Number.isFinite(typedP) ? typedP : 1))
          let left = descChars
          shown = descLines.map(l => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s })
        }
        // desktop right-hand text on lab rows: "~time · opens <file>" (the row's icon already says Packet Tracer, and a long
        // lab title would run into the full "Packet Tracer · …" text)
        const rightText = r.kind === 'lab' && r.opens ? r.opens.replace(/^Packet Tracer · /, '') : r.sub
        const rightP = lc && !P ? typeOn(lc.opens) : null
        // short phone rows (many rows in the plan) centre the label and one description line
        const tight = P && h < 64
        const labelY = descLines.length ? (tight ? y + h / 2 - 3 : y + (P ? 22 : 26)) : two ? y + h / 2 - 4 : cy + 7
        return (
          <g key={i} opacity={clamp(o) * (earlier ? 0.55 : 1)} transform={`translate(${(1 - clamp(o)) * 24} 0)`}>
            <rect x={x0} y={y} width={w} height={h} rx="12" fill={isToday ? tint('var(--accent-purple)', 16) : 'var(--surface)'} stroke={isToday || isNext ? 'var(--purple-text)' : 'var(--border)'} strokeWidth={isToday ? 2.5 : 1.5} strokeDasharray={isNext ? '6 5' : undefined} />
            <PlanIcon kind={r.kind} x={x0 + 30} y={cy} c={col} />
            <Txt x={x0 + 58} y={labelY} s={sz} w={800} anchor="start" fill={col}>{r.label}</Txt>
            {descLines.length > 0 ? shown.map((t, j) => t && <Txt key={j} x={x0 + 58} y={labelY + (tight ? 19 : P ? 21 : 25) * (j + 1)} s={P ? 19 : 18} w={600} anchor="start" fill="var(--text-secondary)">{t}</Txt>)
              : r.sub && two && <Txt x={x0 + 58} y={y + h / 2 + 19} s={19} w={600} anchor="start" fill="var(--text-secondary)">{r.sub}</Txt>}
            {r.sub && !P && !isToday && !(isNext && descLines.length) && <Txt x={x0 + w - 18} y={descLines.length ? labelY : cy + 6} s={18} w={600} anchor="end" fill="var(--text-secondary)">{rightP == null ? rightText : rightText.slice(0, Math.round(rightText.length * rightP))}</Txt>}
            {i === active && bar > 0 && bar < 1 && <rect x={x0 + 12} y={y + h - 3.5} width={(w - 24) * bar} height="3" rx="1.5" fill="var(--purple-text)" opacity="0.8" />}
            {isToday && <Pill x={x0 + w - 16} y={P ? labelY - 6 : cy + 6} text={P ? 'Today' : `Today${r.sub ? ` · ${r.sub}` : ''}`} s={P ? 19 : 18} anchor="end" c="var(--purple-text)" />}
          </g>
        )
      })}
    </g>
  )
}

registerAnims({ 'part-map': PartMap, 'class-plan': ClassPlan, 'title-icons': TitleIcons, 'title-cloud': TitleIcons })
