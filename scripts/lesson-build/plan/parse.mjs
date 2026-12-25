// Parse a video plan (docs/video-plans/*.md, the 2.3 plans' format) into scenes → beats
// { n, say, pin, cues [[key, spec, explicit]], sfx [[kind, key]], predict, g }.
// Cue rule (both plans' Conventions): «word» → key = normWord(word) + beat number (+ 'k<n>' for
// «word#n», n > 1); «word→key» = explicit key; spec = normWord(word) + ('#n' when given). Cue cells = the first column of
// `| «` table rows, plus "Also on the words:" lines (Part 2). Pins: "bN (exam pin) SAY" + "- pin `{ type: 'exam' }`"
// (Part 1) or a "- PIN (exam" line (Part 2). Predicts: "bN (predict) SAY" + a "- predict `{ … }`" block, possibly over
// several lines (Part 1), or the "## Predicts" section's `predict: { … }` objects (Part 2).
import fs from 'node:fs'
export const normWord = w => String(w).toLowerCase().replace(/[^a-z0-9]/g, '')

export const COLLISIONS = []
export function parsePlan(file) {
  const text = fs.readFileSync(file, 'utf8')
  const lines = text.split('\n')
  const scenes = []
  let sc = null, beat = null, inAlso = false, inScenes = false
  for (let li = 0; li < lines.length; li++) {
    const ln = lines[li]
    if (/^## Scenes/.test(ln)) { inScenes = true; continue }
    const h = ln.match(/^### (\d+) · ([\w-]+) — (.+?) \(`([\w-]+)`/)
    if (h && inScenes) { sc = { n: +h[1], id: h[2], title: h[3], anim: h[4], beats: [], line: li + 1, head: ln }; scenes.push(sc); beat = null; inAlso = false; continue }
    if (/^## /.test(ln)) { sc = null; beat = null; if (inScenes && scenes.length) inScenes = false; continue }
    if (!sc) continue
    const b = ln.match(/^b(\d+)( \((exam pin|predict)\))? SAY: "(.*)"\s*$/)
    if (b) {
      beat = { n: +b[1], say: b[4], kind: b[3] || '', pin: b[3] === 'exam pin' ? { type: 'exam' } : null, cues: [], sfx: [], line: li + 1 }
      if (beat.n !== sc.beats.length) throw new Error(`${sc.id}: beat b${beat.n} out of order`)
      sc.beats.push(beat); inAlso = false; continue
    }
    if (!beat) continue
    const pm = ln.match(/^- PIN \((exam|page)/)
    if (pm) {
      beat.pin = { type: pm[1] }
      if (pm[1] === 'page') { const sec = (ln + ' ' + (lines[li + 1] || '')).match(/to section `([\w-]+)`/); beat.pin.page = sec[1] }
      continue
    }
    const pp = ln.match(/^- pin `(\{.*?\})`/)
    if (pp) { beat.pin = Function(`return (${pp[1]})`)(); continue }
    if (/^- predict `\{/.test(ln)) {
      // the object may run over several lines; it ends at the first "}`"
      let buf = ln.replace(/^- predict `/, ''), k = li
      while (!buf.includes('}`')) buf += ' ' + lines[++k].trim()
      beat.predict = buf.slice(0, buf.indexOf('}`') + 1).replace(/\s+/g, ' ')
      Function(`return (${beat.predict})`)() // must parse
      li = k; continue
    }
    if (/^Also on the words:/.test(ln)) inAlso = true
    else if (/^(\||Motion:|Phone:|Cue note|- |b\d+ SAY|$)/.test(ln)) inAlso = false
    let cell = null, rest = ''
    if (ln.startsWith('| «')) { const parts = ln.split('|'); cell = parts[1]; rest = parts.slice(2).join('|') }
    else if (inAlso) { cell = ln.match(/^Also on the words:\s*(«[^»]+»)/)?.[1] ?? null }
    if (cell == null) continue
    const found = []
    for (const m of cell.matchAll(/«([^»]+)»/g)) {
      const [lhs, k0] = m[1].split('→')
      const [w, nth] = lhs.split('#')
      const nw = normWord(w), n = nth ? +nth : 1
      const key = k0 ? k0.trim() : nw + beat.n + (n > 1 ? 'k' + n : '')
      const spec = nw + (nth ? '#' + nth : '')
      const clash = beat.cues.find(c => c[0] === key)
      if (clash && clash[1] === spec) continue // a reference to a cue already listed
      if (clash) {
        if (!clash[2] && k0) { clash[0] = key + 'k1'; COLLISIONS.push(`${sc.id} b${beat.n}: «${clash[1]}» → ${clash[0]} (plan key ${key} also on «${m[1]}»)`); found.forEach((f, i) => { if (f === key) found[i] = clash[0] }) }
        else throw new Error(`${sc.id} b${beat.n}: key ${key} twice`)
      }
      beat.cues.push([key, spec, !!k0]); found.push(key)
    }
    // sound effects named in a table row: "(sfx pop)", "(sfx tick)", "sfx pop: …" (Part 1); "sfx chime on `key`" (Part 2)
    if (ln.startsWith('| «') && found.length) {
      const sm = rest.match(/sfx (whoosh|buzz|chime|pop|tick|click|thud)(?: on `([\w]+)`)?/)
      if (sm) beat.sfx.push([sm[1], sm[2] || found[0]])
    }
  }
  return { scenes, text }
}

// Part 2's predicts live in its "## Predicts" section: **G1** <scene> bN → … `predict: { … }`
export function predictsFromSection(text) {
  const sec = text.split('\n## Predicts')[1].split('\n## ')[0]
  const out = []
  for (const m of sec.matchAll(/\*\*G(\d)\*\* ([\w-]+) b(\d+) →[\s\S]*?`predict: (\{[\s\S]*?\})`/g))
    out.push({ g: +m[1], scene: m[2], beat: +m[3], obj: m[4].replace(/\s*\n\s*/g, ' ') })
  return out
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { scenes, text } = parsePlan(process.argv[2])
  let nb = 0
  for (const s of scenes) { nb += s.beats.length; console.log(s.n, s.id, '|', s.title, '|', s.anim, '| beats', s.beats.length, s.beats.filter(b => b.pin).map(b => `b${b.n}:${JSON.stringify(b.pin)}`).join(' '), s.beats.filter(b => b.sfx.length).map(b => `b${b.n}:${JSON.stringify(b.sfx)}`).join(' '), s.beats.filter(b => b.predict || b.kind === 'predict').map(b => `b${b.n}:predict${b.predict ? '' : '(NO OBJECT)'}`).join(' ')) }
  console.log('scenes', scenes.length, 'beats', nb, COLLISIONS)
  if (process.argv[3] === 'p2') console.log(predictsFromSection(text))
}
