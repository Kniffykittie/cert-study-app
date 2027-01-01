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
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Pill, Arrow, Check, Burst, DevShape, tint, wrapText, clamp, mix, bump } = KIT

// chapter 1.8: a text's width in SVG units, from per-character widths of the app's sans-serif at weight 800 (weight 600
// is ~3% narrower). Errs wide, so a pill or a line sized from it holds its text.
const CHAR_W = [[0.22, ' '], [0.29, 'ijlI'], [0.36, ".,:;!'·"], [0.39, '()[]`/\\|ft'], [0.42, 'r1'], [0.48, '-^_{}ʰ'],
  [0.59, '"*?Jakxz7sLF'], [0.62, 'cevyo'], [0.64, 'bdghnpqu'], [0.69, '+<=>~−Z&'], [0.76, 'ACDGHKNOQUVXY'], [0.86, 'w✓'],
  [0.94, 'mM→'], [1.05, 'W%@']].reduce((m, [k, cs]) => { for (const c of cs) m[c] = k; return m }, {})
export function textW(text, s, w = 800) {
  let e = 0
  for (const c of String(text ?? '')) e += CHAR_W[c] ?? 0.67
  return e * s * (w >= 800 ? 1 : 0.97)
}
// lay text parts out in lines no wider than maxW, never breaking inside a part; every line but the last ends with " ·"
// (so the lines joined with single spaces are the parts joined with " · ")
function partLines(parts, maxW, s, w = 600) {
  const lines = []
  let cur = ''
  for (const pt of parts) {
    const t = cur ? `${cur} · ${pt}` : pt
    if (cur && textW(`${t} ·`, s, w) > maxW) { lines.push(`${cur} ·`); cur = pt } else cur = t
  }
  if (cur) lines.push(cur)
  return lines
}

// ---------- title-icons (chapter titles with a row of the chapter's own icons; 1.3's `title-cloud`, shared since 1.4) ----------
// visual: { kicker, title, sub, icons: [DevShape type | Glyph kind], pill?: { text, cue } (or pill: text + pillCue), pLines? }. Cue 'almost' fades the sub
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
  // chapter 1.7 Part 2: pLines = explicit phone title lines (2–3; three lines draw at 44 units, two at 50)
  const T = P && Array.isArray(v.pLines) && v.pLines.length ? { lines: v.pLines.slice(0, 3), s: v.pLines.length >= 3 ? 44 : 50, lh: v.pLines.length >= 3 ? 50 : 56 } : titleLines(P, v.title)
  const extra = (T.lines.length - 1) * T.lh
  const subY = H * 0.4 + (P ? 125 : 140) + extra
  // pill: { text, cue }, or pill: 'text' with pillCue
  const pill = typeof v.pill === 'string' ? { text: v.pill, cue: v.pillCue } : v.pill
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
      {pill && A.has(pill.cue) && <Pill x={W / 2} y={pillY} text={pill.text} s={19} c="var(--purple-text)" o={A.p(pill.cue, 0.4)} />}
    </g>
  )
}

// part-map options added for chapter 1.4 (Phase 223; all optional, and with none set the map draws exactly as before):
// - parts[i].short: the compact phone card's title ("Part 2: <short>") instead of the first 40 characters of the title
// - peekItemCues { partIndex: [cueKey per topic] }: with peekCues, each previewed topic brightens on its own spoken word
//   instead of the even 3 s spread (Phase 223).
// - peekCues { cueKey: partIndex }: a later part's card rings for ~3.6 s; on desktop its topics start at 35% and brighten
//   to 70% one by one over 3 s; on the phone (where that card is one line) the card only glows
// - doneParts: true (parts before `current` show a ✓ and their topics ticked); donePop: cueKey (the ✓ pops on that word)
// - recap { part, chips: [[text, cue], …] }: short recall chips inside a done part's card (desktop: under its ticked topics,
//   which then sit at a 27-unit pitch; phone: each chip replaces the compact card's line in turn)
// - tags [{ text, cue, out?, dur?, at: [x, y], pAt?: [x, y], anchor?, s?, badge?: [text, cue], link? }]: small pills placed
//   by the scene (e.g. the "Lab 11" pill between the cards, `link` draws arrows from part 1's card to it and on to part 2's
//   on desktop; a badge sits beside the pill). Aliases: peekEndCue (the peek ring settles on that word), brightenCues
//   { cueKey: partIndex } (a card brightens for a moment), doneCue (= donePop), recapChips (= recap.chips of part 1),
//   aside { text, cue } (a tag that fades in and out), gapPill { text, cue, badge, badgeCue }, chapterPill { text, cue }
// part-map options added for chapter 1.7 (all optional; with none set the map draws exactly as before):
// - wrapItems: true (desktop, several cards): a topic wider than its card's line wraps once, the second line indented to
//   x + 42; later topics move down one item pitch (36, or 27 in a card with recap chips). The recap chips sit under the
//   wrapped lines.
// - recaps [{ part, chips: [[text, cue], …] }, …]: recall chips inside more than one done part's card (`recap` stays the
//   one-part form). Desktop: when topics + chips don't fit the card (70 + title lines × 28 + 18 + (lines + chips) × 27
//   > 372) the ticked topics fold into one line "✓ N topics" with the chips under it. Phone: each card's compact line is
//   replaced by its latest spoken chip.
// - recapGlow [[cue, chips (index array, or null = every chip of every recap card), word?]]: the chips glow for 1.4 s on
//   the cue (desktop; with `word`, only that word of the chip glows)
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
  const phoneLayout = (f, gap = 16) => { let y = 104 + soloH + gap; return parts.map((_, i) => { if (i === f) return { x: 28, y: 104, w: 484, h: soloH }; const c = { x: 28, y, w: 484, h: 62 }; y += 62 + 12; return c }) }
  const lerp = (a, b, k) => a + (b - a) * k
  // phone + peekItemCues: on the peek cue the next part's card opens on top (as moveCue does) so its topics can light as
  // they are named, while "You are here" stays on the current part (Phase 223, 1.4 map b2)
  const pkSwap0 = P && v.peekItemCues && cur + 1 < n ? Object.entries(v.peekCues || {}).filter(([k, pi]) => pi === cur + 1 && A.has(k)).reduce((m, [k]) => Math.max(m, A.p(k, 0.6, 0, easeInOut)), 0) : 0
  // chapter 2.1: the peek ends on peekEndCue, so the phone's next-part card folds back and this part's card reopens
  // (not when peekEndCue is itself the last peeked item's cue, as in chapter 1.4: that card stays open on its last item)
  const endIsItem = v.peekEndCue && Object.values(v.peekItemCues || {}).some(cs => (cs || []).includes(v.peekEndCue))
  const pkSwap = pkSwap0 * (v.peekEndCue && !endIsItem && A.has(v.peekEndCue) ? 1 - A.p(v.peekEndCue, 0.6, 0, easeInOut) : 1)
  const blend = Math.max(mv, pkSwap)
  const cards = P
    ? (() => { const a = phoneLayout(cur), b = (v.moveCue || pkSwap > 0) && cur + 1 < n ? phoneLayout(cur + 1, pkSwap > 0 && !v.moveCue ? 34 : 16) : a; return a.map((c, i) => ({ x: c.x, w: c.w, y: lerp(c.y, b[i].y, blend), h: lerp(c.h, b[i].h, blend) })) })()
    : parts.map((_, i) => { const gap = 24, w = (W - 80 - gap * (n - 1)) / n; return { x: 40 + i * (w + gap), y: 112, w, h: 372 } })
  // how open each card is on the phone (1 = full card with topics, 0 = one line)
  const open = i => (!P ? 1 : i === cur ? ((v.moveCue || pkSwap > 0) && cur + 1 < n ? 1 - blend : 1) : i === cur + 1 && (v.moveCue || pkSwap > 0) ? blend : 0)
  // peekCues: how strongly part i is being previewed right now (rings in, holds, settles), and how far its topics have brightened
  const peeks = Object.entries(v.peekCues || {}).filter(([k]) => A.has(k))
  const settle = k => (v.peekEndCue && A.has(v.peekEndCue) ? 1 - A.p(v.peekEndCue, 0.6) : 1 - A.p(k, 0.6, 3.6))
  // brightenCues { cueKey: partIndex }: the card only brightens for a moment (no ring, topics untouched)
  const brightOf = i => Object.entries(v.brightenCues || {}).filter(([k, pi]) => pi === i && A.has(k) && !A.reduced).reduce((m, [k]) => Math.max(m, bump(A.since(k), 1.6)), 0)
  const peekOf = i => peeks.filter(([, pi]) => pi === i).reduce((m, [k]) => Math.max(m, A.p(k, 0.4) * settle(k)), 0)
  const peekItems = (i, j, cnt) => peeks.filter(([, pi]) => pi === i).reduce((m, [k]) => Math.max(m, A.p(k, 0.4, (j * 3) / Math.max(1, cnt))), 0)
  const peeked = i => Object.values(v.peekCues || {}).includes(i)
  // a closing map (doneCues + moveCue): once "You are here" has moved on, the part just finished counts as done too
  const done = i => !!v.doneParts && (i < cur || (i === cur && !!v.doneCues && mv > 0.5))
  const donePop = v.donePop || v.doneCue
  const popK = donePop ? A.p(donePop, 0.4, 0, backOut) : 1
  const rc = v.recap || (v.recapChips ? { part: 0, chips: v.recapChips } : null)
  // chapter 1.7: recaps for several done parts; rcFor(i) = that card's recap (or the one-part `recap`)
  const rcFor = i => (v.recaps || []).find(r => r.part === i) || (rc && rc.part === i ? rc : null)
  // aliases used by the 1.4 lesson data: aside (a neutral tag that fades in and out), gapPill (the pill between the two
  // cards, with a badge), chapterPill (the closing "Chapter N ✓" pill)
  const tags = [...(v.tags || [])]
  if (v.aside) tags.push({ text: v.aside.text, cue: v.aside.cue, out: v.aside.out, dur: v.aside.out ? undefined : (v.aside.dur ?? 2.4), at: v.aside.at || [920, 72], pAt: v.aside.pAt || [270, 612], anchor: v.aside.at ? v.aside.anchor : 'end', pAnchor: 'middle', c: 'var(--text-primary)' })
  if (v.gapPill) tags.push({ text: v.gapPill.text, cue: v.gapPill.cue, at: v.gapPill.at || [480, 506], pAt: v.gapPill.pAt || [492, 462], pAnchor: 'end', link: true, badge: v.gapPill.badge ? [v.gapPill.badge, v.gapPill.badgeCue] : undefined })
  if (v.chapterPill) tags.push({ text: v.chapterPill.text, cue: v.chapterPill.cue, at: v.chapterPill.at || [480, 508], pAt: v.chapterPill.pAt || [270, 610] })
  return (
    <g>
      <Txt x={P ? 28 : 40} y={P ? 66 : 74} s={P ? 22 : 26} w={900} anchor="start">{v.chapter}</Txt>
      {parts.map((pt, i) => {
        const c = cards[i]
        const isCur = i === cur
        const e = open(i)
        const compact = e < 0.5
        // wrapItems (chapter 1.7's three-card maps): titles at 21 units, wrapped to the card's text width (≈ 0.53 em per character)
        const wrapCard = !!v.wrapItems && !P && n > 1
        const tl = wrapText(pt.title, P ? 34 : wrapCard ? Math.floor((c.w - 40) / (21 * 0.53)) : Math.max(18, Math.floor(c.w / 12)))
        const tlC = wrapText(pt.title, 40)
        // the card's text only shows once it has (nearly) finished resizing, so nothing spills over its edge mid-move
        const fo = clamp((e - 0.8) * 5, 0, 1), co = clamp((0.2 - e) * 5, 0, 1)
        const pk = peekOf(i)
        const br = brightOf(i)
        const dn = done(i)
        const rcI = rcFor(i)
        const hasRecap = !!rcI && !P
        // phone: an OPEN card with a recap (chapter 1.7 Part 1's closing map) lists its chips under its topics
        const recapOpenP = !!rcI && P && !compact
        // recap chips on the phone: the latest one whose cue has started replaces the compact card's line
        // (not for the part this map is closing: once "You are here" moves on, its folded row shows its title again)
        // (chapter 1.8 round 2: the last chip steps back to the part's title 3.5 s after its word, so the folded row
        // doesn't end up naming only the last tool, as if that were the whole part)
        const chipLast = rcI && P && i !== cur ? rcI.chips.reduce((acc, [t, k], j) => (A.on(k) ? [t, k, j] : acc), null) : null
        const chipNow = chipLast && (chipLast[2] < rcI.chips.length - 1 || A.reduced || A.since(chipLast[1]) < 3.5) ? chipLast : null
        const chipBack = chipLast && !chipNow ? A.p(chipLast[1], 0.35, 3.5) : 1
        // wrapItems (desktop): each topic's lines, and the line each topic starts on
        const itemFs = hasRecap ? 19 : sz
        const wrapOn = !!v.wrapItems && !P && n > 1
        const itemLines = (pt.items || []).map(it => {
          if (!wrapOn) return [it]
          const first = Math.max(8, Math.floor((c.w - 36) / (itemFs * 0.56)) - 2), rest = Math.max(8, Math.floor((c.w - 54) / (itemFs * 0.56)))
          const ws = wrapText(it, first)
          return ws.length <= 1 ? [it] : [ws[0], ...wrapText(ws.slice(1).join(' '), rest)].slice(0, 2)
        })
        const lineStart = itemLines.reduce((acc, ls, j) => { acc.push(j ? acc[j - 1] + itemLines[j - 1].length : 0); return acc }, [])
        const nLines = itemLines.reduce((a, ls) => a + ls.length, 0)
        // recaps that don't fit: the ticked topics fold into one line
        const fold = !!(v.recaps && rcI && hasRecap && 70 + Math.min(2, tl.length) * 28 + 18 + (nLines + rcI.chips.length) * 27 > 372)
        const compactText = `Part ${i + 1}: ${pt.short || tlC[0]}`
        const cardO = isCur ? 1 - 0.3 * mv : Math.min(1, 0.62 + 0.38 * act(i) + 0.38 * Math.max(pk, br))
        return (
          <g key={i}>
          <g opacity={cardO}>
            {pk > 0.001 && <rect x={c.x - 6} y={c.y - 6} width={c.w + 12} height={c.h + 12} rx="20" fill="none" stroke="var(--purple-text)" strokeWidth="3" opacity={pk} />}
            {pk > 0.001 && P && compact && <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="16" fill={tint('var(--accent-purple)', 22)} opacity={pk} />}
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="16" fill={isCur && !mv ? tint('var(--accent-purple)', 14) : 'var(--surface)'} stroke={act(i) > 0.5 ? 'var(--purple-text)' : 'var(--border)'} strokeWidth={act(i) > 0.5 ? 2.5 : 1.5} />
            {compact
              ? (chipNow
                ? <Txt x={c.x + 20} y={c.y + 38} s={sz} w={900} anchor="start" fill="var(--text-primary)" o={co * A.p(chipNow[1], 0.35)}>{`Part ${i + 1}: ${chipNow[0]}`}</Txt>
                : <Txt x={c.x + 20} y={c.y + 38} s={sz} w={900} anchor="start" fill={isCur ? 'var(--purple-text)' : 'var(--text-secondary)'} o={co * chipBack}>{compactText}</Txt>)
              : <Txt x={c.x + 20} y={c.y + 36} s={sz} w={900} anchor="start" fill={isCur || act(i) > 0.5 ? 'var(--purple-text)' : 'var(--text-secondary)'} o={fo}>{n === 1 ? "Today's class" : `Part ${i + 1}`}</Txt>}
            {dn && <Check x={compact ? c.x + c.w - 30 : c.x + 104} y={c.y + (compact ? 31 : 29)} s={(compact ? 0.9 : 0.85) * popK} o={compact ? Math.max(co, 0.001) : fo} />}
            {dn && donePop && <Burst x={compact ? c.x + c.w - 30 : c.x + 104} y={c.y + (compact ? 31 : 29)} r={16} s={A.since(donePop)} reduced={A.reduced} color="var(--purple-text)" />}
            {!compact && <Txt x={c.x + c.w - 20} y={c.y + 36} s={sz} w={700} anchor="end" fill="var(--text-secondary)" o={fo * (v.minutesCue && A.has(v.minutesCue) ? A.p(v.minutesCue, 0.4) : 1)}>{`about ${pt.minutes} min`}</Txt>}
            {!compact && tl.slice(0, 2).map((l, j) => <Txt key={j} x={c.x + 20} y={c.y + 70 + j * 28} s={P ? 21 : wrapCard ? 21 : 22} w={900} anchor="start" o={fo}>{l}</Txt>)}
            {!compact && fold && <Txt x={c.x + 24} y={c.y + 70 + Math.min(2, tl.length) * 28 + 18} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={fo}>{`✓ ${(pt.items || []).length} topics`}</Txt>}
            {!compact && !fold && (pt.items || []).map((it, j) => {
              // previewCue: every topic fades in at 35% first (how much is coming), then each lights fully on its itemCue
              const pre = v.previewCue ? 0.35 * A.p(v.previewCue, 0.3, j * 0.5) : 0
              const cnt = (pt.items || []).length
              const o = isCur ? (v.itemCues?.[j] ? Math.max(pre, A.p(v.itemCues[j], 0.35)) : v.doneCues ? 1 : A.p(itemsAt, 0.35, j * 0.45)) : (!P || v.peekItemCues) && peeked(i) ? (v.peekItemCues?.[i]?.[j] ? 0.35 + 0.65 * A.p(v.peekItemCues[i][j], 0.35) : 0.35 + 0.35 * peekItems(i, j, cnt)) : 1
              // a single-part chapter (one long video) on desktop: items flow in two columns so ten topics fit the card
              const two = !P && n === 1 && cnt > 6, half = Math.ceil(cnt / 2)
              const col = two && j >= half ? 1 : 0, row = col ? j - half : j, ix = c.x + col * (c.w / 2), iw = two ? c.w / 2 : c.w
              const pitch = P ? 34 : hasRecap ? 27 : 36
              const lns = itemLines[j]
              const y = c.y + 70 + Math.min(2, tl.length) * 28 + 18 + (wrapOn ? lineStart[j] : row) * pitch
              const doneT = isCur && v.doneCues?.[j] ? A.p(v.doneCues[j], 0.3, 0.12 * j) : dn ? 1 : 0
              const lit = !isCur && i === cur + 1 && v.nextItemCues?.[j] ? A.p(v.nextItemCues[j], 0.35, 0.15 * j) : 0
              return (
                <g key={j}>
                  {lit > 0 && <rect x={ix + 12} y={y - (P ? 24 : 25)} width={iw - 24} height={(P ? 32 : 34) + (lns.length - 1) * pitch} rx="8" fill={tint('var(--accent-purple)', 20)} opacity={lit * fo} />}
                  {lit > 0 && lit < 1 && <circle cx={ix + 23} cy={y - 6} r={6 + 10 * lit} fill="none" stroke="var(--purple-text)" strokeWidth="2" opacity={(1 - lit) * fo} />}
                  <Txt x={ix + 24} y={y} s={hasRecap ? 19 : sz} w={isCur || lit > 0.5 ? 700 : 600} anchor="start" fill={isCur || lit > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={o * fo}>{`${doneT > 0.5 ? '✓' : '•'} ${lns[0]}`}</Txt>
                  {lns.slice(1).map((l2, k2) => <Txt key={k2} x={c.x + 42} y={y + (k2 + 1) * pitch} s={hasRecap ? 19 : sz} w={isCur || lit > 0.5 ? 700 : 600} anchor="start" fill={isCur || lit > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={o * fo}>{l2}</Txt>)}
                  {doneT > 0 && doneT < 1 && <circle cx={ix + 23} cy={y - 6} r={6 + 10 * doneT} fill="none" stroke="var(--purple-text)" strokeWidth="2" opacity={1 - doneT} />}
                </g>
              )
            })}
          </g>
            {/* recap chips stay at full strength on a dimmed (done) card: they're the tools the narration says to keep */}
            {(hasRecap || recapOpenP) && rcI.chips.map(([t, k], j) => {
              const o = A.has(k) ? A.p(k, 0.35) : 0
              if (o <= 0.001) return null
              const y = P
                ? c.y + 70 + Math.min(2, tl.length) * 28 + 18 + ((pt.items || []).length - 1) * 34 + 46 + j * 34
                : c.y + 70 + Math.min(2, tl.length) * 28 + 18 + ((fold ? 1 : wrapOn ? nLines : (pt.items || []).length) - 1) * 27 + 30 + j * 30
              // chapter 1.8: never narrower than the measured text + 14 units each side ("SASE: SD-WAN + SSE" overran its pill)
              const w = Math.max(Math.round(t.length * 19 * 0.56 + 40), Math.ceil(textW(`→ ${t}`, 19) + 28))
              // recapGlow: the chip (or one word of it) glows on a cue
              const gl = (v.recapGlow || []).filter(([gk, idx]) => A.has(gk) && !A.reduced && (idx == null || idx.includes(j))).reduce((m, [gk, , word]) => { const b = bump(A.since(gk), 1.4); return b > m.k ? { k: b, word } : m }, { k: 0 })
              const wi = gl.word ? `→ ${t}`.indexOf(gl.word) : -1
              return (
                <g key={`rc${j}`} opacity={o * fo} transform={`translate(${-14 * (1 - o)} 0)`}>
                  {gl.k > 0.001 && wi < 0 && <rect x={c.x + 13} y={y - 23} width={w + 10} height="34" rx="16" fill="var(--warning)" opacity={0.35 * gl.k} />}
                  <rect x={c.x + 18} y={y - 18} width={w} height="24" rx="12" fill={tint('var(--accent-purple)', 18)} stroke="var(--purple-text)" strokeWidth="1.5" />
                  {gl.k > 0.001 && wi >= 0 && <rect x={c.x + 32 + wi * 19 * 0.52 - 3} y={y - 17} width={gl.word.length * 19 * 0.58 + 6} height="22" rx="6" fill="var(--warning)" opacity={0.45 * gl.k} />}
                  <Txt x={c.x + 32} y={y} s={19} w={800} anchor="start">{`→ ${t}`}</Txt>
                </g>
              )
            })}
            <g opacity={cardO}>
            {(isCur ? 1 - mv : act(i)) > 0.01 && here > 0 && <Pill x={c.x + c.w - 20} y={c.y - 2} text="You are here" s={P ? 19 : 19} anchor="end" o={Math.min(1, here) * (isCur ? 1 - mv : act(i))} c="var(--purple-text)" />}
            </g>
          </g>
        )
      })}
      {tags.map((tg, k) => {
        if (!A.has(tg.cue)) return null
        const o = A.p(tg.cue, 0.4) * (tg.out ? 1 - A.p(tg.out, 0.4) : 1) * (tg.dur ? 1 - A.p(tg.cue, 0.4, tg.dur) : 1)
        if (o <= 0.001) return null
        const [x, y0] = P ? tg.pAt || tg.at : tg.at
        // the gap pill follows the folded card down while a later part is previewed on the phone (pkSwap)
        const y = P && tg.link && pkSwap > 0 ? y0 + 152 * pkSwap : y0
        const ts = tg.s || 19
        const w = Math.round(String(tg.text).length * ts * 0.56 + 28)
        const anchor = (P ? tg.pAnchor || tg.anchor : tg.anchor) || 'middle'
        const xl = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
        const bo = tg.badge && A.has(tg.badge[1]) ? A.p(tg.badge[1], 0.35, 0, backOut) : 0
        const lk = tg.link && !P && n > 1 ? A.p(tg.cue, 0.5, 0.15, easeInOut) : 0
        return (
          <g key={`tag${k}`} opacity={o}>
            {lk > 0 && <Arrow x1={xl - 34} y1={cards[0].y + cards[0].h + 3} x2={xl - 5} y2={y - 6} p={lk} c="var(--text-secondary)" w={2.5} />}
            {lk > 0 && <Arrow x1={xl + w + 5} y1={y - 6} x2={xl + w + 34} y2={cards[1].y + cards[1].h + 3} p={lk} c="var(--text-secondary)" w={2.5} />}
            <Pill x={x} y={y} text={tg.text} s={ts} anchor={anchor} c={tg.c || 'var(--purple-text)'} />
            {bo > 0 && <Pill x={anchor === 'end' ? xl - 6 : xl + w + (lk > 0 ? 40 : 6)} y={y} text={tg.badge[0]} s={19} anchor={anchor === 'end' ? 'end' : 'start'} c="var(--text-primary)" o={Math.min(1, bo)} />}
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

// class-plan options added for chapter 1.4 (Phase 223; all optional — with none set the plan draws exactly as before):
// - compactOther: true (intro): rows outside this part's block (today's video up to the next video) draw as label-only
//   compact rows at 45% until their cue lights them (desktop 40 / phone 52 tall); this part's rows are desktop 54 /
//   phone 64, its phone lab rows 80 (so their "opens" line draws)
// - doneSummary { label, ticks: [cue, cue, cue] } (intro): the rows before today's video collapse into ONE summary row
//   (label parts split on " · ", each ticks on its cue); heights as for compactOther
// - heights (alias rowHeights) { d: [..], p: [..] }: explicit per-row heights (row pitch, including the 8-unit gap)
// - lineCues in intro too: desktop lab rows then show "~time · purpose" over "opens <file>" on the right, each typing on
//   its cue (desc / opens); phone lab rows already did
// - videoShort { [part]: text }: a video row's sub on phones (else it's cut with "…" at the row edge)
// - labPanel { lab, title, titleCue?, outlineCue, items: [[text, cue]], notes: [[text, cue, slotCue?, glowCue?]],
//   noteSlotCue?, glowCue? (= the last note's slotCue / glowCue), previewItems? }
//   chapter 2.2: previewItems: true (default off) draws every item at 35 % once the outline starts drawing, so the panel
//   never sits empty; each item still brightens and types on its own cue
//   (homework): a numbered checklist under the rows. Desktop: title at y 362, two columns × 4 slots at a 36 pitch (last
//   baseline 496); phone: no title, items at 34 and notes at 30 from y 398 (panel y 370–644)
// - rowPulse { cueKey: rowCueKey }: that row glows briefly on the word; descAppend { rowCueKey: [text, cue] }: text typed
//   onto the end of the row's first description line (alias append { row, cue, text }); pagesPulse (alias pulse)
//   { cue, part }: one part of the pages description glows (part = index, or a text inside the description)
// class-plan options added for chapter 1.5 (all optional; with none set nothing changes):
// - rowDesc { rowCueKey: text | { d: desktopText, p: phoneText | [line1, line2] } }: replaces a row's description, any
//   row kind (a lab row's text replaces its purpose; a phone array is drawn as given, which also replaces the phone quiz
//   row's built-in "sub · desc" text). In intro mode it gives the row a description line too.
// - sub may be { d, p } (desktop / phone header sub); subCue pulses the header sub on its cue
// - descAppend entries may carry a line index, [text, cue, lineIndex] (default 0), and may be { d: [...], p: [...] }; a
//   text that starts with a letter or "(" gets a space before it. On a row with fewer description lines than lineIndex
//   (desktop lab rows have one), the text types right-aligned under the row's right-hand text instead
// - rowGlyphs { rowCueKey: [[glyphKind, cue], …] }: small Glyphs (26 units) at the row's right end, each popping in on
//   its cue (desktop centred on the row; phone 6 units above the label baseline, 50 apart, the last at x0 + w − 36)
// - subCues { rowCueKey: cue }: the row's sub (desktop right-hand text, phone second line) types in on its cue
// - lineCues now also type a non-lab row's description on phones (desc cue)
// class-plan options added for chapter 1.7 (all optional; with none set nothing changes):
// - doneSummary parts now wrap onto further lines when they don't fit the row (greedy, a part never breaks inside;
//   desktop 40 tall + 26 per extra line, phone 52 + 24; parts ≈ characters × 10.1 units, 50 between parts)
// - laterSummary { label, ticks: [cue per part], glyphs?: [[partIndex, glyphKind, cue], …] } (intro): every row after this
//   part's block (from the next video on) folds into ONE row: a dashed outline, an arrow icon, the label's parts (split
//   on " · ") at 45% until each lights on its tick cue (no ✓), and 26-unit np-1-2 Glyphs inline after a part (30 apart),
//   each popping on its cue. It wraps like doneSummary. Its row cue is its rowCues entry (the first tick).
// - with doneSummary or laterSummary (and no compactOther / heights), rows that total under 70% of the band (desktop 396,
//   phone 522) are centred vertically in it
// - footNotes [footNote, …] (chapter 2.4, instead of footNote): one line at a time, each leaving on its outCue or when the next arrives
//   chapter 3.1: footNotes also draw under a labPanel that has no `notes`, in the notes' place: desktop the panel's footer line, phone
//   y 602 / 629 (footNotesY { d, p } moves them); with notes, or without footNotes, nothing changes
// - footNote { d: text, p: [line1, line2], cue, glowCue } (homework, not with a labPanel): a notes line under the rows,
//   19 / 600, typed on `cue` (1.0 s), glowing on glowCue; desktop start-anchored at (64, 500), phone (40, 552 / 578).
//   Chapter 1.8 (CC6): with six rows it moves under the last row (phone 616 / 640) and the desktop rows shrink to keep
//   it inside the frame (rh 62, baseline 510)
//   Chapter 2.2: footNote.pCues [cue per phone line] types each phone line on its own cue (consecutive lines that share a
//   cue type together as one run over 1.0 s, as without it); without pCues every line keeps `cue`
// class-plan option added for chapter 2.2: labLabel { labId: text } replaces a lab row's label (both layouts, intro and
//   homework); with none set nothing changes
// class-plan option added for chapter 2.2: phoneOpens { rowCue: text } replaces a phone lab row's "opens <file>" line
// class-plan option added for chapter 3.1 (with phoneLabExtra, phones; default 0): phoneBarRoom n makes lab and quiz rows n units
// taller, so the moving bar along the bottom edge doesn't touch the row's last text line
// class-plan option added for chapter 2.2 (round 1): phoneLabExtra { rowCue: [text, cue] } (homework, phones) adds a third
//   line under a phone lab row, typed on its cue; that row grows by 21 units; with none set nothing changes
// - labPanel without `lab` (a practice checklist, CC3): item and note texts may be { d, p }; its top moves down to stay
//   14 units (phone 22) under the last row's box when the rows reach that far
function ClassPlan({ A, P, scene, ctx }) {
  const v = scene.visual
  const plan = ctx?.plan
  if (!plan) return null
  const homework = v.mode === 'homework'
  // doneSummary: every row before today's video folds into one summary row
  const ds = !homework && v.doneSummary && plan.current > 0
  // laterSummary: every row after this part's block folds into one row
  const nvPlan = plan.rows.findIndex((r, i) => i > plan.current && r.kind === 'video')
  const ls0 = !homework && v.laterSummary && nvPlan > 0
  const rows0 = homework ? [...plan.homework, ...(plan.next ? [plan.next] : [])]
    : ls0 ? [...(ds ? [{ kind: 'summary', label: v.doneSummary.label }] : plan.rows.slice(0, plan.current)), ...plan.rows.slice(plan.current, nvPlan), { kind: 'later', label: v.laterSummary.label }]
      : ds ? [{ kind: 'summary', label: v.doneSummary.label }, ...plan.rows.slice(plan.current)] : plan.rows
  // chapter 2.2: visual.labLabel { labId: text } replaces a lab row's label (both layouts, intro and homework), for a lab
  // whose title has no colon (so the short name would be the whole long title); without it nothing changes
  const rows = v.labLabel ? rows0.map(r => (r.kind === 'lab' && v.labLabel[r.id] ? { ...r, label: v.labLabel[r.id] } : r)) : rows0
  const curIdx = ds ? 1 : plan.current
  const cues = v.rowCues || []
  const W = P ? 540 : 960
  const x0 = P ? 24 : 40, w = W - 2 * x0
  const top = P ? 118 : 116, bottom = P ? 640 : 512
  // phone lab rows carry two lines (purpose, then start file) in both modes, so their rows need the taller height
  const phoneLabs = P && rows.some(r => r.kind === 'lab' && r.file !== undefined)
  // chapter 1.8 (CC6): a desktop homework footNote needs its baseline ≥ 24 units inside the frame, so with many rows the
  // row pitch shrinks to keep the rows' bottom 24 above it (six rows: 66 → 62); five rows or fewer are unchanged
  const fnRoom = homework && !v.labPanel && (v.footNote || v.footNotes) && !P ? 24 : 0
  const rh = Math.min(P ? (homework || phoneLabs ? 80 : 64) : (homework ? 72 : 54), (bottom - fnRoom - top) / Math.max(1, rows.length))
  // chapter 1.8 (homework): a pages description (pagesDesc) that the old wrap would cut with "…" is laid out by measured
  // width with no part broken across lines (pagesFit = its lines), and the row grows to hold them (desktop label y + 24,
  // lines 22 apart; phone label y + 22, lines 21 apart). The "Next class" row gives the space back (down to 64 with a
  // description line, 52 without), so the rows' total height stays the same where it can.
  const pgI = homework && v.pagesDesc ? rows.findIndex(r => r.kind === 'pages') : -1
  const pagesFit = (() => {
    if (pgI < 0) return null
    const parts = v.pagesDesc.map(x => x[0])
    const old = wrapText(parts.join(' · '), P ? 40 : 86)
    if (old.length <= (P && rh - 8 >= 64 ? 2 : 1)) return null
    return partLines(parts, P ? w - 72 : w - 76, P ? 19 : 18)
  })()
  // chapter 1.8 (homework) afterRows { rows: [{ label, sub, cue, raiseCue?, desc?, descCue? }], chain?: { from, to, cue } }
  // (or a bare rows array): labs that come later, drawn under the "Next class" row as dashed rows at 35% (full on raiseCue).
  // Desktop: one strip of tiles side by side (72 tall: "Lab N" + sub, the lab's name, the desc); phone: stacked rows 38 tall
  // (58 with a desc), 6 apart (14 around a chain arrow). With it the "Next class" row is compact too, and labPanel / footNote sit under the strip.
  const arV = homework && v.afterRows ? (Array.isArray(v.afterRows) ? { rows: v.afterRows } : v.afterRows) : null
  const arRows = arV?.rows || []
  const nxI = rows.findIndex(r => r.kind === 'next')
  const hwHs = homework && (pagesFit || arRows.length)
    ? (() => {
      const hs = rows.map(() => rh)
      let extra = 0
      if (pagesFit && pagesFit.length > (P ? 2 : 1)) {
        const nh = P ? 22 + 21 * pagesFit.length + 16 : 24 + 22 * pagesFit.length + 16
        extra = Math.max(0, nh - hs[pgI])
        hs[pgI] = Math.max(hs[pgI], nh)
      }
      if (nxI >= 0) {
        const r = rows[nxI]
        const min = r.desc || (v.rowDesc && v.rowDesc[cues[nxI]]) ? 64 : 52
        if (arRows.length) hs[nxI] = min
        else if (extra > 0) hs[nxI] = Math.max(min, hs[nxI] - extra)
      }
      return hs
    })()
    : null
  // this part's block (intro): today's video up to the next video
  const nextVid = rows.findIndex((r, i) => i > curIdx && r.kind === 'video')
  const blockEnd = nextVid < 0 ? rows.length : nextVid
  const compactRow = i => !homework && !!v.compactOther && (i < curIdx || i >= blockEnd) && rows[i].kind !== 'summary'
  const heights = v.heights || v.rowHeights
  const custom = !homework && (v.compactOther || ds || ls0 || heights)
  // summary rows (done / later): their parts laid out in lines of the row's text width
  const sumLayout = r => summaryLines(r.kind === 'later' ? v.laterSummary : v.doneSummary, w - 74)
  // chapter 1.7 (summary-row plans): a phone row whose description wraps to two lines gets the lab rows' 80 units
  const twoLineDesc = (r, i) => {
    if (!P || !(ls0 || ds) || v.compactOther || heights) return false
    const rd = cues[i] && v.rowDesc ? v.rowDesc[cues[i]] : null
    const rdp = rd == null ? null : typeof rd === 'object' && !Array.isArray(rd) ? rd.p ?? null : rd
    const txt = r.kind === 'pages' && v.pagesDesc ? v.pagesDesc.map(x => x[0]).join(' · ') : rdp
    if (Array.isArray(txt)) return txt.length > 1
    return typeof txt === 'string' && wrapText(txt, 40).length > 1
  }
  const rowHs = custom
    ? rows.map((r, i) => (heights ? (P ? heights.p : heights.d)?.[i] : null) ?? (r.kind === 'summary' || r.kind === 'later' ? (P ? 52 : 40) + (sumLayout(r).length - 1) * (P ? 24 : 26) : compactRow(i) ? (P ? 52 : 40) : P ? (r.kind === 'lab' || twoLineDesc(r, i) ? 80 : 64) : 54))
    : null
  // chapter 1.7: short summary-row plans are centred in the band
  const total = custom ? rowHs.reduce((a, b) => a + b, 0) : 0
  const centre = custom && (ds || ls0) && !v.compactOther && !heights && total < 0.7 * (bottom - top) ? (bottom - top - total) / 2 : 0
  const rowY0 = i => (custom ? top + centre + rowHs.slice(0, i).reduce((a, b) => a + b, 0) : hwHs ? top + hwHs.slice(0, i).reduce((a, b) => a + b, 0) : top + i * rh)
  const rowH0 = i => (custom ? rowHs[i] : hwHs ? hwHs[i] : rh)
  // chapter 2.2: phoneLabExtra { rowCue: [text, cue] } (homework, phones; default off): a third line under a phone lab
  // row (e.g. the file the lab saves), typed on its cue; that row grows by 21 and the rows under it move down
  const pxRow = P && homework && v.phoneLabExtra ? rows.map((r, i) => (r.kind === 'lab' && cues[i] && v.phoneLabExtra[cues[i]] ? 21 : 0) + (r.kind === 'lab' || r.kind === 'quiz' ? v.phoneBarRoom || 0 : 0)) : null
  const rowsGrown = pxRow ? pxRow.reduce((a, b) => a + b, 0) : 0
  const rowY = i => rowY0(i) + (pxRow ? pxRow.slice(0, i).reduce((a, b) => a + b, 0) : 0)
  const rowH = i => rowH0(i) + (pxRow ? pxRow[i] : 0)
  // afterRows geometry: desktop tiles in one strip, phone stacked rows
  const arTop = rows.length ? rowY(rows.length - 1) + rowH(rows.length - 1) : top
  const arGeo = arRows.map((R, k) => {
    if (!P) { const gap = 28, tw = (w - gap * (arRows.length - 1)) / arRows.length; return { x: x0 + k * (tw + gap), y: arTop, w: tw, h: 72 } }
    // a chained pair sits 14 apart so the chain arrow between them shows
    const gapAfter = j => (arV.chain && arV.chain.from === j && arV.chain.to === j + 1 ? 14 : 6)
    const y = arTop + arRows.slice(0, k).reduce((a, x, j) => a + (x.desc ? 58 : 38) + gapAfter(j), 0)
    return { x: x0, y, w, h: R.desc ? 58 : 38 }
  })
  const rowsBottom = arGeo.length ? arGeo[arGeo.length - 1].y + arGeo[arGeo.length - 1].h : rows.length ? rowY(rows.length - 1) + rowH(rows.length - 1) - 8 : 0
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
  const subV = v.sub && typeof v.sub === 'object' ? (P ? v.sub.p : v.sub.d) : v.sub
  const sub = subV || (homework ? (plan.next?.label?.startsWith('Next class: video') ? 'Before the next class' : 'Before the next chapter') : 'Class first, then homework, then a check')
  const typeOn = k => (k && A.has(k) ? clamp(A.since(k) / 1.4) : null)
  return (
    <g>
      <Txt x={x0} y={P ? 64 : 62} s={P ? 24 : 27} w={900} anchor="start">{title}</Txt>
      {v.subCue && A.has(v.subCue) && !A.reduced && bump(A.since(v.subCue), 1.4) > 0.001 && <rect x={x0 - 6} y={(P ? 94 : 92) - 19} width={String(sub).length * 19 * 0.55 + 12} height="26" rx="7" fill="var(--warning)" opacity={0.35 * bump(A.since(v.subCue), 1.4)} />}
      <Txt x={x0} y={P ? 94 : 92} s={P ? 19 : 19} w={700} anchor="start" fill="var(--text-secondary)">{sub}</Txt>
      {slotO > 0 && labIdx.map((i, n) => {
        const y = rowY(i), h = rowH(i) - 8, fill = os[i]
        if (fill >= 0.999) return null
        return (
          <g key={`slot${i}`} opacity={slotO * (1 - fill)}>
            <rect x={x0} y={y} width={w} height={h} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />
            {ls.numCue && A.has(ls.numCue) && <Txt x={x0 + 30} y={y + h / 2 + 7} s={sz} w={900} fill="var(--text-secondary)" o={A.p(ls.numCue, 0.3, n * 0.2)}>{n + 1}</Txt>}
            {ls.chainCue && A.has(ls.chainCue) && n < labIdx.length - 1 && <Arrow x1={x0 + 30} y1={y + h - 2} x2={x0 + 30} y2={rowY(labIdx[n + 1]) + 4} p={A.p(ls.chainCue, 0.5, n * 0.25)} c="var(--text-secondary)" w={2.5} />}
          </g>
        )
      })}
      {rows.map((r, i) => {
        const compact = compactRow(i)
        const o = compact ? 0.45 + 0.55 * os[i] : Math.max(os[i], pre)
        if (o <= 0.001) return null
        const isToday = !homework && i === curIdx
        const earlier = !homework && i < curIdx && r.kind !== 'summary'
        const isNext = r.kind === 'next'
        const y = rowY(i)
        const rH = rowH(i)
        const h = rH - (P ? 8 : 8)
        const two = P && rH >= 54
        const col = isToday || isNext ? 'var(--purple-text)' : earlier ? 'var(--text-secondary)' : 'var(--text-primary)'
        const cy = y + h / 2
        // rowPulseMore = more { cueKey: rowCueKey } pulses (same as rowPulse); rowPulseAll = a cue key on which every row pulses
        // in turn, 0.35 s apart (chapter 1.6 homework)
        const pulseMap = { ...(v.rowPulse || {}), ...(v.rowPulseMore || {}) }
        const allK = v.rowPulseAll && A.has(v.rowPulseAll) && !A.reduced ? bump(A.since(v.rowPulseAll) - i * 0.35, 1.4) : 0
        const pulse = Math.max(allK, Object.entries(pulseMap).filter(([, rk]) => rk === cues[i]).reduce((m, [k]) => Math.max(m, A.has(k) && !A.reduced ? bump(A.since(k), 1.4) : 0), 0))
        const shell = (children, dashedLater) => (
          <g key={i} opacity={clamp(o) * (earlier ? (v.doneO ?? 0.55) : 1)} transform={compact || r.kind === 'summary' || r.kind === 'later' ? undefined : `translate(${(1 - clamp(pre > 0 ? o / pre : o)) * 24} 0)`}>
            {pulse > 0.001 && <rect x={x0 - 5} y={y - 5} width={w + 10} height={h + 10} rx="15" fill="var(--warning)" opacity={0.3 * pulse} />}
            <rect x={x0} y={y} width={w} height={h} rx="12" fill={isToday ? tint('var(--accent-purple)', 16) : 'var(--surface)'} stroke={isToday || isNext ? 'var(--purple-text)' : dashedLater ? 'var(--text-secondary)' : 'var(--border)'} strokeWidth={isToday ? 2.5 : 1.5} strokeDasharray={isNext || dashedLater ? '6 5' : undefined} />
            {children}
          </g>
        )
        // compact rows: icon + label only, centred in the row
        if (compact) return shell(<><g transform={`translate(${x0 + 30} ${cy}) scale(0.85) translate(${-(x0 + 30)} ${-cy})`}><PlanIcon kind={r.kind} x={x0 + 30} y={cy} c={col} /></g><Txt x={x0 + 58} y={cy + 7} s={19} w={800} anchor="start" fill={col}>{r.label}</Txt></>)
        // a summary row that wraps (chapter 1.7), or a later-summary row: parts laid out by summaryLines
        if ((r.kind === 'summary' && (sumLayout(r).length > 1 || centre > 0 || ls0)) || r.kind === 'later') {
          const later = r.kind === 'later'
          const S = later ? v.laterSummary : v.doneSummary
          const L = sumLayout(r)
          const ticks = S.ticks || []
          const lg = P ? 24 : 26
          const y1 = cy + 7 - ((L.length - 1) * lg) / 2
          return shell(<>
            {later ? <PlanIcon kind="later" x={x0 + 30} y={cy} c="var(--text-secondary)" /> : <PlanIcon kind="quiz" x={x0 + 30} y={cy} c="var(--text-primary)" />}
            {L.map((line, li) => line.map((it, j) => {
              const k = it.k
              const tk = ticks[k] && A.has(ticks[k]) ? A.p(ticks[k], 0.35) : ticks[k] ? 0 : 1
              const px = x0 + 58 + it.x, py = y1 + li * lg
              return (
                <g key={`${li}-${j}`}>
                  <Txt x={px} y={py} s={19} w={800} anchor="start" fill="var(--text-primary)" o={0.45 + 0.55 * tk}>{it.text}</Txt>
                  {!later && <Txt x={px + it.tw + 8} y={py} s={19} w={900} anchor="start" fill="var(--purple-text)" o={tk}>✓</Txt>}
                  {it.glyphs.map(([kind, gc], gi) => {
                    const go = gc && A.has(gc) ? A.p(gc, 0.4) : gc ? 0 : 1
                    if (go <= 0.001) return null
                    return <g key={`g${gi}`} opacity={go} transform={`translate(${px + it.tw + 26 + gi * 30} ${py - 7}) scale(${0.65 * (A.reduced ? 1 : mix(0.6, 1, backOut(clamp(go))))})`}><Glyph kind={kind} c="var(--purple-text)" /></g>
                  })}
                  {j < line.length - 1 && <Txt x={px + it.w + (later ? 25 : 38)} y={py} s={19} w={800} anchor="middle" fill="var(--text-secondary)">·</Txt>}
                  {!later && ticks[k] && <Burst x={px + it.tw + 15} y={py - 7} r={12} s={A.since(ticks[k])} reduced={A.reduced} color="var(--purple-text)" />}
                </g>
              )
            }))}
          </>, later)
        }
        // the done-summary row: its parts tick in turn
        if (r.kind === 'summary') {
          const parts = String(r.label).replace(/^✓\s*/, '').split(' · ')
          const ticks = v.doneSummary.ticks || []
          let x = x0 + 58
          return shell(<>
            <PlanIcon kind="quiz" x={x0 + 30} y={cy} c="var(--text-primary)" />
            {parts.map((pt, k) => {
              const tk = ticks[k] && A.has(ticks[k]) ? A.p(ticks[k], 0.35) : ticks[k] ? 0 : 1
              const x1 = x, tw = pt.length * 19 * 0.53
              x += tw + 50
              return (
                <g key={k}>
                  <Txt x={x1} y={cy + 7} s={19} w={800} anchor="start" fill="var(--text-primary)" o={0.45 + 0.55 * tk}>{pt}</Txt>
                  <Txt x={x1 + tw + 6} y={cy + 7} s={19} w={900} anchor="start" fill="var(--purple-text)" o={tk}>✓</Txt>
                  {k < parts.length - 1 && <Txt x={x1 + tw + 36} y={cy + 7} s={19} w={800} anchor="middle" fill="var(--text-secondary)">·</Txt>}
                  {ticks[k] && <Burst x={x1 + tw + 13} y={cy} r={12} s={A.since(ticks[k])} reduced={A.reduced} color="var(--purple-text)" />}
                </g>
              )
            })}
          </>)
        }
        // phone lab rows (both modes): line 1 "~time · what the lab is for" (the narration says it first), line 2 the start file
        const phoneLab = P && r.kind === 'lab' && r.file !== undefined
        // visual.labDesc { labId: text }: what the lab is for, as the teacher says it (replaces the lab's subtitle);
        // a phone quiz row also carries its pass mark, which desktop shows on the right
        // visual.rowDesc { rowCue: text | { d, p: text | [line1, line2] } } (chapter 1.5)
        const rdRaw = cues[i] && v.rowDesc ? v.rowDesc[cues[i]] : null
        const rdV = rdRaw == null ? null : typeof rdRaw === 'object' && !Array.isArray(rdRaw) ? (P ? rdRaw.p : rdRaw.d) ?? null : rdRaw
        const rdArr = Array.isArray(rdV) ? rdV : null
        const rDesc = (typeof rdV === 'string' && rdV) || (r.kind === 'lab' && v.labDesc?.[r.id]) || (P && r.kind === 'quiz' && r.sub && r.desc ? `${r.sub} · ${r.desc.charAt(0).toLowerCase()}${r.desc.slice(1)}` : r.desc)
        const purpose = phoneLab ? wrapText(`${r.time ? `~${r.time} · ` : ''}${rDesc}`, 40) : []
        // chapter 2.2: visual.phoneOpens { rowCue: text } replaces a phone lab row's "opens <file>" line (e.g. a shortened
        // file name, so a descAppend on line 1 still fits); with none set nothing changes
        const pOpens = phoneLab && cues[i] && v.phoneOpens ? v.phoneOpens[cues[i]] : null
        const labLines = phoneLab ? [purpose.length > 1 ? `${purpose[0].replace(/[\s:,;·]+$/, '')}…` : purpose[0], pOpens || (r.file ? `opens ${r.file}` : 'new empty file')] : []
        // visual.pagesDesc [[text, cue], …]: the pages row's description types part by part, each on its own cue
        const pagesParts = r.kind === 'pages' && v.pagesDesc ? v.pagesDesc : null
        // visual.videoShort also shortens a phone "Next class: video part N" row's description
        const nextShort = P && isNext && v.videoShort ? v.videoShort[Number((String(r.label).match(/video part (\d+)/) || [])[1])] : null
        const pgFit = pagesParts && pagesFit && i === pgI
        const allDesc = pgFit ? pagesFit : pagesParts ? wrapText(pagesParts.map(x => x[0]).join(' · '), P ? 40 : 86) : rdArr && !phoneLab ? rdArr : phoneLab && rDesc ? labLines : (homework || rdV) && (nextShort || rDesc) ? wrapText(nextShort || rDesc, P ? 40 : 86) : []
        // (chapter 1.8: a 54–63-unit phone lab row that only drops its "opens" line shows its purpose without a "…")
        const keepWhole = phoneLab && !hwHs && h >= 54 && h < 64
        const descLines = allDesc.slice(0, pgFit ? allDesc.length : P && h >= 64 ? 2 : 1).map((l, j, arr) => (j === arr.length - 1 && allDesc.length > arr.length && !keepWhole ? `${l.replace(/[\s:,;]+$/, '')}…` : l))
        // visual.lineCues { rowCue: { desc, opens } }: a lab row's purpose line and its "opens" text each type on their own cue
        const lc = cues[i] && v.lineCues ? v.lineCues[cues[i]] : null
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
        } else if (lc && (!P || lc.desc)) {
          const pd = typeOn(lc.desc)
          shown = descLines.map(l => l.slice(0, Math.round(l.length * (pd ?? clamp(typedP)))))
        } else {
          const descChars = Math.round(descLines.join(' ').length * (Number.isFinite(typedP) ? typedP : 1))
          let left = descChars
          shown = descLines.map(l => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s })
        }
        // chapter 2.2: phoneLabExtra's third line (typed over 1.0 s on its cue)
        const pxE = pxRow && pxRow[i] && phoneLab && descLines.length ? v.phoneLabExtra[cues[i]] : null
        if (pxE) shown = [...shown, A.has(pxE[1]) ? String(pxE[0]).slice(0, Math.round(String(pxE[0]).length * clamp(A.since(pxE[1]) / 1.0))) : '']
        // descAppend { rowCue: [text, cue] }: extra words typed onto the end of the first description line
        // chapter 1.6: an entry may also be a LIST of entries for one row ([[text, cue, lineIndex], …]), each typing on its own
        // cue, in order; a single [text, cue, line] entry works as before. A text starting with "·" also gets a space.
        let app = cues[i] && v.descAppend ? v.descAppend[cues[i]] : v.append && cues[i] === v.append.row ? [v.append.text, v.append.cue] : null
        if (app && !Array.isArray(app)) app = (P ? app.p : app.d) || null
        const apps = !app ? [] : Array.isArray(app[0]) ? app : [app]
        const appRights = []
        apps.forEach(en => {
          const appLine = en[2] || 0
          const appText = /^[A-Za-z0-9(·]/.test(en[0]) ? ` ${en[0]}` : en[0]
          const appTyped = A.has(en[1]) ? appText.slice(0, Math.round(appText.length * clamp(A.since(en[1]) / 1.0))) : ''
          if (appTyped && appLine < shown.length) shown = shown.map((t, j) => (j === appLine ? t + appTyped : t))
          else if (appTyped && appLine > 0) appRights.push([appLine, appTyped.trim()])
        })
        // visual.subCues { rowCue: cue }: the row's sub types in on its own cue
        const subCue = cues[i] && v.subCues ? v.subCues[cues[i]] : null
        const subP = subCue ? (A.has(subCue) ? clamp(A.since(subCue) / 1.0) : 0) : null
        // visual.rowGlyphs { rowCue: [[glyph, cue], …] }
        const glyphs = cues[i] && v.rowGlyphs ? v.rowGlyphs[cues[i]] : null
        // desktop right-hand text on lab rows: "~time · opens <file>" (the row's icon already says Packet Tracer, and a long
        // lab title would run into the full "Packet Tracer · …" text)
        const rightText = r.kind === 'lab' && r.opens ? r.opens.replace(/^Packet Tracer · /, '') : r.sub
        const rightP = lc && !P ? typeOn(lc.opens) : subP
        // desktop intro lab rows with lineCues: "~time · purpose" over "opens <file>" on the right, each on its own cue
        const introLab = !P && !homework && lc && r.kind === 'lab'
        const introDesc = introLab ? `${r.time ? `~${r.time} · ` : ''}${rDesc || ''}` : ''
        const introOpens = introLab ? (r.file ? `opens ${r.file}` : 'new empty file') : ''
        // chapter 1.8: in a row too short for the right-hand "opens" line to clear the progress bar (its descenders reach
        // the row's bottom edge), the bar stops 12 units left of that line once it has typed in
        const opensShown = introLab ? introOpens.slice(0, Math.round(introOpens.length * (typeOn(lc.opens) ?? 0))) : ''
        const barMax = opensShown && h / 2 + 22 > h - 3.5 ? Math.max(40, w - 18 - textW(opensShown, 18, 600) - 24) : Infinity
        // short phone rows (many rows in the plan) centre the label and one description line
        // (not a row the homework layout shrank (hwHs): it keeps the usual label y + 22 and 21-unit line pitch)
        const tight = P && h < 64 && !hwHs
        // chapter 1.8: a short phone row still 54+ tall (eight rows) spaces its two lines 21 apart, like a full row
        const roomy = tight && h >= 54
        // chapter 1.7: a desktop intro row (46 tall) with a description keeps both lines inside it (summary-row plans only;
        // chapter 1.8: also with a doneSummary that fills the band, so it isn't centred)
        const introTight = !P && !homework && descLines.length > 0 && h <= 46 && (ls0 || centre > 0 || ds)
        // chapter 1.8 (CC6): six desktop homework rows shrunk for a footNote (54 tall) keep both lines inside the box
        // chapter 1.8: rows the homework layout (hwHs) shrank below 58 on desktop do the same; a grown pages row (pagesFit,
        // more than one line on desktop) starts its label at y + 24 with lines 22 apart
        const fnTight = (fnRoom > 0 || !!hwHs) && !P && h < 58
        const grownD = pgFit && !P && allDesc.length > 1
        const labelY = descLines.length ? (roomy ? y + h / 2 - 6 : tight ? y + h / 2 - 3 : introTight ? y + 20 : fnTight ? y + 21 : grownD ? y + 24 : y + (P ? 22 : 26)) : two ? y + h / 2 - 4 : cy + 7
        // a video row's sub on phones: the part's short title, else cut to the row's width
        const subMax = Math.floor((w - 74) / (19 * 0.55))
        const vShort = P && r.kind === 'video' && v.videoShort?.[r.part]
        const phoneSub = vShort || (r.sub && r.sub.length > subMax ? `${r.sub.slice(0, subMax - 1).replace(/[\s,;:]+$/, '')}…` : r.sub)
        // pagesPulse: a soft glow behind one part of the pages description
        // pagesPulse (alias pulse) { cue, part }: part = index into pagesDesc, or a text inside it (only that text glows)
        const pq = v.pagesPulse || v.pulse
        const pp = pagesParts && pq && A.has(pq.cue) && !A.reduced ? bump(A.since(pq.cue), 1.4) : 0
        let ppRect = null
        if (pp > 0.001) {
          const joined = pagesParts.map(x => x[0]).join(' · ')
          const start = typeof pq.part === 'string' ? joined.indexOf(pq.part) : pagesParts.slice(0, pq.part).reduce((a, x) => a + x[0].length + 3, 0)
          const len = typeof pq.part === 'string' ? pq.part.length : (pagesParts[pq.part] || [''])[0].length
          let off = 0
          descLines.forEach((l, j) => { if (!ppRect && start >= 0 && start < off + l.length + 1) ppRect = { j, c: start - off }; off += l.length + 1 })
          if (ppRect) { const cw = (P ? 19 : 18) * 0.49; ppRect = { x: x0 + 58 + ppRect.c * cw - 4, y: labelY + (tight && !roomy ? 19 : P ? 21 : grownD ? 22 : 25) * (ppRect.j + 1) - 17, w: len * cw + 8 } }
        }
        return shell(<>
            <PlanIcon kind={r.kind} x={x0 + 30} y={cy} c={col} />
            <Txt x={x0 + 58} y={labelY} s={sz} w={800} anchor="start" fill={col}>{r.label}</Txt>
            {ppRect && <rect x={ppRect.x} y={ppRect.y} width={ppRect.w} height="23" rx="6" fill="var(--warning)" opacity={0.35 * pp} />}
            {descLines.length > 0 ? shown.map((t, j) => t && <Txt key={j} x={x0 + 58} y={labelY + (tight && !roomy ? 19 : introTight || fnTight ? 21 : P ? 21 : grownD ? 22 : 25) * (j + 1)} s={P ? 19 : 18} w={600} anchor="start" fill="var(--text-secondary)">{t}</Txt>)
              : r.sub && two && <Txt x={x0 + 58} y={y + h / 2 + 19} s={19} w={600} anchor="start" fill="var(--text-secondary)">{subP == null ? phoneSub : phoneSub.slice(0, Math.round(phoneSub.length * subP))}</Txt>}
            {appRights.map(([ln, txt], k) => <Txt key={`ar${k}`} x={x0 + w - 18} y={labelY + (fnTight ? 21 : 25) * ln} s={18} w={600} anchor="end" fill="var(--text-secondary)">{txt}</Txt>)}
            {glyphs && glyphs.map(([kind, gc], k) => {
              const go = gc && A.has(gc) ? A.p(gc, 0.4) : gc ? 0 : 1
              if (go <= 0.001) return null
              // desktop rows that also show right-hand text (a lab row's "~time · opens …", chapter 1.6) keep their glyphs left of it
              const rtW = !P && introLab ? Math.max(textW(introDesc, 18, 600), textW(introOpens, 18, 600)) + 30
                : !P && r.sub && !isToday && !(isNext && descLines.length) && rightText ? String(rightText).length * 18 * 0.55 + 30 : 0
              let gx = x0 + w - 36 - rtW - (glyphs.length - 1 - k) * 50
              const gy = P ? labelY - 6 : rtW ? labelY - 7 : cy
              // chapter 2.1: a long desktop lab title reaches the glyph's slot: put the glyph just after the title when it
              // still clears the right-hand text, else leave it out (it is decoration; the row already names the lab)
              if (!P && rtW) {
                const labelEnd = x0 + 58 + textW(r.label, sz, 800)
                if (gx - 15 < labelEnd + 10) {
                  const after = labelEnd + 26 + k * 50
                  if (after + 15 <= x0 + w - 18 - rtW + 30 - 12) gx = after
                  else return null
                }
              }
              return <g key={`g${k}`} opacity={go} transform={`translate(${gx} ${gy}) scale(${0.65 * (A.reduced ? 1 : mix(0.6, 1, backOut(clamp(go))))})`}><Glyph kind={kind} c="var(--purple-text)" /></g>
            })}
            {introLab
              ? <>
                <Txt x={x0 + w - 18} y={y + h / 2 - 3} s={18} w={600} anchor="end" fill="var(--text-secondary)">{(() => { const q = typeOn(lc.desc) ?? clamp(cues[i] ? (A.since(cues[i]) - 0.5) / 2.4 : 1); return introDesc.slice(0, Math.round(introDesc.length * (Number.isFinite(q) ? q : 1))) })()}</Txt>
                <Txt x={x0 + w - 18} y={y + h / 2 + 17} s={18} w={600} anchor="end" fill="var(--text-secondary)">{opensShown}</Txt>
              </>
              : r.sub && !P && !isToday && !(isNext && descLines.length) && <Txt x={x0 + w - 18} y={descLines.length ? labelY : cy + 6} s={18} w={600} anchor="end" fill="var(--text-secondary)">{rightP == null ? rightText : rightText.slice(0, Math.round(rightText.length * rightP))}</Txt>}
            {i === active && bar > 0 && bar < 1 && <rect x={x0 + 12} y={y + h - 3.5} width={Math.min((w - 24) * bar, barMax)} height="3" rx="1.5" fill="var(--purple-text)" opacity="0.8" />}
            {isToday && <Pill x={x0 + w - 16} y={P ? labelY - 6 : cy + 6} text={P ? 'Today' : `Today${r.sub ? ` · ${r.sub}` : ''}`} s={P ? 19 : 18} anchor="end" c="var(--purple-text)" />}
          </>)
      })}
      {arRows.map((R, k) => <AfterRow key={`ar${k}`} A={A} P={P} R={R} k={k} g={arGeo[k]} x0={x0} preview={!!v.previewRows} />)}
      {arV?.chain && A.has(arV.chain.cue) && arGeo[arV.chain.from] && arGeo[arV.chain.to] && (() => {
        const a = arGeo[arV.chain.from], b = arGeo[arV.chain.to], p = A.p(arV.chain.cue, 0.5, 0, easeInOut)
        return P
          ? <Arrow x1={x0 + 30} y1={a.y + 19 + 14} x2={x0 + 30} y2={b.y + 19 - 14} p={p} c="var(--purple-text)" w={2.5} />
          : <Arrow x1={a.x + a.w + 3} y1={a.y + a.h / 2} x2={b.x - 3} y2={b.y + b.h / 2} p={p} c="var(--purple-text)" w={2.5} />
      })()}
      {homework && v.labPanel && <LabPanel A={A} P={P} L={v.labPanel} x0={x0} w={w} rowsBottom={rowsBottom} grown={rowsGrown} />}
      {/* chapter 3.1: footNotes in a panel that has no notes of its own, in the notes' place */}
      {homework && v.labPanel && v.footNotes && !(v.labPanel.notes || []).length && v.footNotes.map((F, i, all) => {
        const nx = F.outCue || all[i + 1]?.cue
        const out = nx && A.has(nx) ? clamp((A.since(nx) + 0.3) / 0.25) : 0
        const half = Math.ceil((v.labPanel.items || []).length / 2)
        const place = P ? [x0 + 26, v.footNotesY?.p ?? 602 + rowsGrown, 27] : [x0 + 24, v.footNotesY?.d ?? 388 + Math.max(half, 3) * 36, 26]
        return A.has(F.cue) && A.since(F.cue) >= 0 && out < 1 ? <g key={i} opacity={1 - out}><FootNote A={A} P={P} F={F} place={place} /></g> : null
      })}
      {homework && !v.labPanel && v.footNote && <FootNote A={A} P={P} F={v.footNote} rowsBottom={rowsBottom} />}
      {homework && !v.labPanel && !v.footNote && (v.footNotes || []).map((F, i, all) => {
        const nx = F.outCue || all[i + 1]?.cue
        const out = nx && A.has(nx) ? clamp((A.since(nx) + 0.3) / 0.25) : 0
        return A.has(F.cue) && A.since(F.cue) >= 0 && out < 1 ? <g key={i} opacity={1 - out}><FootNote A={A} P={P} F={F} rowsBottom={rowsBottom} /></g> : null
      })}
    </g>
  )
}

// afterRows (chapter 1.8 homework): one later lab, dashed. 35% (from the first frame with previewRows, else from its cue),
// its sub types in and the row glows once on its cue (0.25 s after the row before it), full strength on raiseCue, the
// desc types on descCue. Desktop tile: "Lab N" + the sub on the right, the lab's name beside the icon, the desc under
// both; phone row: the full label + the sub on the right, the desc as a second line.
function AfterRow({ A, P, R, k, g, x0, preview }) {
  const lag = k * 0.25
  const on = R.cue && A.has(R.cue) ? clamp((A.since(R.cue) - lag) / 0.4) : R.cue ? 0 : 1
  const raise = R.raiseCue && A.has(R.raiseCue) ? A.p(R.raiseCue, 0.4) : 0
  const o = mix(preview ? 0.35 : 0.35 * on, 1, raise)
  if (o <= 0.001) return null
  const glow = R.cue && A.has(R.cue) && !A.reduced ? bump(A.since(R.cue) - lag, 1.4) : 0
  const type = (t, key, d = 1.0, lagK = 0) => { const s = String(t || ''); if (!key) return s; if (!A.has(key)) return ''; return s.slice(0, Math.round(s.length * clamp((A.since(key) - lagK) / d))) }
  const sub = type(R.sub, R.cue, 1.0, lag)
  const desc = R.desc ? type(R.desc, R.descCue || R.raiseCue || R.cue, 1.4) : ''
  const col = raise > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'
  const m = String(R.label).match(/^([^:]+):\s*(.*)$/)
  const head = m ? m[1] : R.label, name = m ? m[2] : ''
  const icon = (x, y) => <g transform={`translate(${x} ${y}) scale(0.85) translate(${-x} ${-y})`}><PlanIcon kind="lab" x={x} y={y} c={col} /></g>
  return (
    <g opacity={clamp(o)}>
      {glow > 0.001 && <rect x={g.x - 5} y={g.y - 5} width={g.w + 10} height={g.h + 10} rx="15" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="12" fill="var(--surface)" stroke={raise > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="1.5" strokeDasharray="6 5" />
      {P
        ? <>
          {icon(x0 + 30, g.y + 19)}
          <Txt x={x0 + 58} y={g.y + 26} s={19} w={800} anchor="start" fill={col}>{R.label}</Txt>
          {sub && <Txt x={g.x + g.w - 14} y={g.y + 26} s={19} w={600} anchor="end" fill="var(--text-secondary)">{sub}</Txt>}
          {desc && <Txt x={x0 + 58} y={g.y + 47} s={19} w={600} anchor="start" fill="var(--text-secondary)">{desc}</Txt>}
        </>
        : <>
          {icon(g.x + 26, g.y + 30)}
          <Txt x={g.x + 50} y={g.y + 23} s={19} w={800} anchor="start" fill={col}>{head}</Txt>
          {sub && <Txt x={g.x + g.w - 14} y={g.y + 23} s={18} w={600} anchor="end" fill="var(--text-secondary)">{sub}</Txt>}
          {name && <Txt x={g.x + 50} y={g.y + 44} s={19} w={800} anchor="start" fill={col}>{name}</Txt>}
          {desc && <Txt x={g.x + 16} y={g.y + 64} s={18} w={600} anchor="start" fill="var(--text-secondary)">{desc}</Txt>}
        </>}
    </g>
  )
}

// laterSummary / wrapping doneSummary: lay the label's parts out in lines (greedy). Returns [[{ k, text, x, tw, w,
// glyphs: [[kind, cue]] }]]: x from the text start, tw = the text's width, w = text + its glyphs.
function summaryLines(S, maxW) {
  if (!S) return [[]]
  const parts = String(S.label).replace(/^✓\s*/, '').split(' · ')
  const lines = [[]]
  let x = 0
  parts.forEach((t, k) => {
    const tw = t.length * 19 * 0.55
    const glyphs = (S.glyphs || []).filter(g => g[0] === k).map(g => [g[1], g[2]])
    const w = tw + (glyphs.length ? 11 + 30 * glyphs.length : 0)
    if (lines[lines.length - 1].length && x + 50 + w > maxW) { lines.push([]); x = 0 }
    const line = lines[lines.length - 1]
    const px = line.length ? x + 50 : 0
    line.push({ k, text: t, x: px, tw, w, glyphs })
    x = px + w
  })
  return lines
}

// footNote (homework, chapter 1.7): a notes line under the rows. Chapter 1.8 (CC6): its first baseline moves down to
// stay under the last row's box (phone: box bottom + 26, lines 24 apart; desktop: box bottom + 30) when the rows reach
// that far (six phone rows end at 590 → baselines 616 / 640); with five rows or fewer it stays at its default
function FootNote({ A, P, F, rowsBottom = 0, place }) {
  const lines = P ? (Array.isArray(F.p) ? F.p : [F.p || F.d]) : [F.d]
  const k = F.cue && A.has(F.cue) ? clamp(A.since(F.cue) / 1.0) : F.cue ? 0 : 1
  const gl = F.glowCue && A.has(F.glowCue) && !A.reduced ? bump(A.since(F.glowCue), 1.4) : 0
  const total = lines.join(' ').length
  // chapter 2.2 (pCues): each phone line's cue; a run of lines with the same cue types together
  const pc = P && Array.isArray(F.pCues) ? lines.map((_, j) => F.pCues[j] ?? F.cue) : null
  const runOf = j => { let a = j, b = j; while (a > 0 && pc[a - 1] === pc[j]) a--; while (b < lines.length - 1 && pc[b + 1] === pc[j]) b++; return [a, b] }
  return (
    <g>
      {lines.map((l, j) => {
        let shown
        if (pc) {
          const [a, b] = runOf(j)
          const run = lines.slice(a, b + 1)
          const cue = pc[j]
          const kk = cue && A.has(cue) ? clamp(A.since(cue) / 1.0) : cue ? 0 : 1
          const before = lines.slice(a, j).join(' ').length
          shown = String(l).slice(0, Math.max(0, Math.round(kk * run.join(' ').length - before)))
        } else {
          const before = lines.slice(0, j).join(' ').length
          shown = String(l).slice(0, Math.max(0, Math.round(k * total - before)))
        }
        const pY0 = Math.max(552, rowsBottom + 26), dY0 = Math.max(500, rowsBottom + 30)
        const x = place ? place[0] : P ? 40 : 64, y = place ? place[1] + j * place[2] : P ? pY0 + j * (pY0 > 552 ? 24 : 26) : dY0
        return (
          <g key={j}>
            {gl > 0.001 && <rect x={x - 8} y={y - 20} width={String(l).length * 19 * 0.53 + 16} height="27" rx="7" fill="var(--warning)" opacity={0.3 * gl} />}
            {shown && <Txt x={x} y={y} s={19} w={600} anchor="start" fill="var(--text-primary)">{shown}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// The homework's lab checklist (labPanel): an outline that draws itself, then items and notes typing on their words.
function LabPanel({ A, P, L, x0, w, rowsBottom = 0, grown = 0 }) {
  // phone: the title sits inside the panel too (panel round 1 of 1.4: without it the checklist had no heading)
  const g0 = P ? { top: 356, bot: 646, title: 384, first: 416 } : { top: 338, bot: 512, title: 362, first: 388 }
  // chapter 1.7 (CC3): a panel without a lab moves down to stay clear of the rows (its bottom stays put)
  // chapter 3.1: under rows that phoneLabExtra made taller, a lab's panel moves down by the same amount
  const dTop = L.lab ? grown : Math.max(0, rowsBottom + (P ? 22 : 14) - g0.top)
  const g = { top: g0.top + dTop, bot: g0.bot, title: g0.title + dTop, first: g0.first + dTop }
  // item / note texts may be { d, p } (desktop / phone)
  const txt = t => (t && typeof t === 'object' && !Array.isArray(t) ? (P ? t.p ?? t.d : t.d ?? t.p) : t)
  const outline = L.outlineCue && A.has(L.outlineCue) ? A.p(L.outlineCue, 0.9, 0, easeInOut) : L.outlineCue ? 0 : 1
  const h = g.bot - g.top
  const per = 2 * (w + h)
  // noteSlotCue / glowCue (aliases): the last note's dashed slot and its glow
  const notes = (L.notes || []).map(it => [txt(it[0]), ...it.slice(1)]).map((it, k, arr) => (k === arr.length - 1 && (L.noteSlotCue || L.glowCue) ? [it[0], it[1], it[2] || L.noteSlotCue, it[3] || L.glowCue] : it))
  const items = (L.items || []).map(it => [txt(it[0]), ...it.slice(1)])
  // desktop: the numbered items fill two even columns; the note with a slot (the one the teacher points at) sits in the
  // right column under them, and the other notes join into one footer line, so the steps never mix with the notes
  const nI = items.length, half = Math.ceil(nI / 2)
  const slotNote = notes.findIndex(it => it[2])
  const footer = notes.filter((_, j) => j !== slotNote)
  const slots = P
    ? [...items.map(it => ({ it, note: false })), ...notes.map(it => ({ it, note: true }))]
    : [...items.map(it => ({ it, note: false })), ...(slotNote >= 0 ? [{ it: notes[slotNote], note: true, slot: true }] : []), ...(footer.length ? [{ it: [footer.map(f => f[0]).join(' '), footer[0][1]], note: true, footer: true }] : [])]
  const pos = k => {
    if (P) { const ni = slots.slice(0, k).filter(s => !s.note).length, nn = slots.slice(0, k).filter(s => s.note).length; return { x: x0 + 26, y: g.first + ni * 31 + nn * 27 } }
    const sl = slots[k]
    if (sl.footer) return { x: x0 + 24, y: g.first + Math.max(half, 3) * 36 }
    if (sl.slot) return { x: x0 + w / 2 + 8, y: g.first + (nI - half) * 36 }
    return { x: k < half ? x0 + 24 : x0 + w / 2 + 8, y: g.first + (k < half ? k : k - half) * 36 }
  }
  const typeT = (text, k, d = 1.0) => (k && A.has(k) ? text.slice(0, Math.round(text.length * clamp(A.since(k) / d))) : k ? '' : text)
  return (
    <g>
      {outline > 0.001 && <rect x={x0} y={g.top} width={w} height={h} rx="14" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray={outline >= 1 ? undefined : `${per * outline} ${per}`} />}
      {L.title && <Txt x={x0 + (P ? 18 : 24)} y={g.title} s={20} w={900} anchor="start" fill="var(--purple-text)">{typeT(L.title, L.titleCue, 1.2)}</Txt>}
      {slots.map(({ it, note }, k) => {
        const [text, cue, slotCue, glowCue] = it
        const { x, y } = pos(k)
        const typed = typeT(text, cue)
        // previewItems (chapter 2.2): items not yet named show whole at 35 %
        const preview = L.previewItems && !note && cue && A.has(cue) && !(A.since(cue) >= 0)
        const shown = preview ? text : typed
        const slotO = slotCue && A.has(slotCue) ? A.p(slotCue, 0.35) * (cue && A.has(cue) ? 1 - A.p(cue, 0.4, 1.0) : 1) : 0
        const gl = glowCue && A.has(glowCue) && !A.reduced ? bump(A.since(glowCue), 1.4) : 0
        const tw = text.length * 19 * 0.56
        return (
          <g key={k}>
            {slotO > 0.001 && <rect x={x - 8} y={y - 20} width={tw + 16} height="27" rx="7" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="6 5" opacity={slotO} />}
            {gl > 0.001 && <rect x={x - 8} y={y - 20} width={tw + 16} height="27" rx="7" fill="var(--warning)" opacity={0.3 * gl} />}
            {shown && <Txt x={x} y={y} s={19} w={note ? 600 : 700} anchor="start" fill="var(--text-primary)" o={preview ? 0.35 * outline : 1}>{shown}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

registerAnims({ 'part-map': PartMap, 'class-plan': ClassPlan, 'title-icons': TitleIcons, 'title-cloud': TitleIcons })
