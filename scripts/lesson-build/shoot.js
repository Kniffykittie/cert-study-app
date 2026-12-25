// Screenshots every fixture frame and lints it: text overlap, text out of frame, text in the 24-unit margin, phone text
// under 19 units, words hidden behind a filled shape. Run by preview.mjs. Usage: node shoot.js <html> <outdir> [tabs=3]
const { chromium } = require('playwright')
const fs = require('fs'), path = require('path')
const [HTML, OUT, TABS = '3'] = process.argv.slice(2)
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch()
  const pages = await Promise.all(Array.from({ length: Number(TABS) }, async () => { const p = await b.newPage({ viewport: { width: 1000, height: 800 } }); await p.goto('file://' + path.resolve(HTML)); return p }))
  const names = await pages[0].$$eval('.f', els => els.map(e => e.dataset.name))
  const lines = {}
  let at = 0
  await Promise.all(pages.map(async page => { while (at < names.length) {
    const n = names[at++]
    const el = await page.$(`.f[data-name="${n}"] svg`)
    await el.screenshot({ path: path.join(OUT, n + '.png') })
    const r = await el.evaluate(svg => {
      const sr = svg.getBoundingClientRect()
      const phone = sr.width < sr.height
      const op = el => { let o = 1; for (let e = el; e && e !== svg; e = e.parentElement) { const a = e.getAttribute && e.getAttribute('opacity'); if (a != null) o *= Number(a) } return o }
      const T = [...svg.querySelectorAll('text')].filter(t => op(t) > 0.35 && t.textContent.trim())
      const texts = T.map(t => { const r = t.getBoundingClientRect(); return { s: t.textContent.trim(), x0: r.left - sr.left, y0: r.top - sr.top, x1: r.right - sr.left, y1: r.bottom - sr.top, fs: Number(t.getAttribute('font-size')) } })
      const W = sr.width, H = sr.height
      const out = texts.filter(r => r.x0 < -1 || r.x1 > W + 1 || r.y0 < -1 || r.y1 > H + 1).map(r => r.s)
      const margin = texts.filter(r => r.x0 < 24 || r.x1 > W - 24 || r.y0 < 24 || r.y1 > H - 24).map(r => `${r.s}@${Math.round(r.x0)},${Math.round(r.y0)}-${Math.round(r.x1)},${Math.round(r.y1)}`)
      const over = []
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], c = texts[j]
        const w = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), h = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0)
        if (w > 2 && h > 2) { const area = w * h, m = Math.min((a.x1 - a.x0) * (a.y1 - a.y0), (c.x1 - c.x0) * (c.y1 - c.y0)); if (area > 0.15 * m) over.push(`${a.s} ✕ ${c.s}`) }
      }
      const small = phone ? texts.filter(t => t.fs < 19).map(t => `${t.s}(${t.fs})`) : texts.filter(t => t.fs < 18).map(t => `${t.s}(${t.fs})`)
      const svgEls = new Set(svg.querySelectorAll('*'))
      const hidden = []
      for (const t of T) {
        const r = t.getBoundingClientRect(); if (!r.width) continue
        for (const [fx] of [[0.5], [0.15], [0.85]]) {
          const stack = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * 0.5).filter(e => svgEls.has(e))
          const i = stack.indexOf(t); if (i <= 0) continue
          const ov = stack.slice(0, i).find(e => ['rect', 'circle', 'ellipse', 'path', 'polygon'].includes(e.tagName) && op(e) > 0.5 && (e.getAttribute('fill') || 'black') !== 'none')
          if (ov) { hidden.push(t.textContent.trim()); break }
        }
      }
      return { out, margin, over, small, hidden }
    })
    const flags = Object.entries(r).filter(([, v]) => v.length)
    lines[n] = `${n}: ${flags.length ? flags.map(([k, v]) => `${k.toUpperCase()} ${JSON.stringify(v)}`).join(' | ') : 'clean'}`
  } }))
  const report = names.map(n => lines[n])
  fs.writeFileSync(path.join(OUT, 'lint.txt'), report.join('\n') + '\n')
  const bad = report.filter(l => !l.endsWith(': clean'))
  console.log(bad.join('\n'))
  console.log(`${names.length} frames, ${bad.length} flagged (${path.join(OUT, 'lint.txt')})`)
  await b.close()
})()
