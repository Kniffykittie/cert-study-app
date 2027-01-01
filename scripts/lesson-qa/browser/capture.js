// CAPTURE LINT: seeks to every point in sched.json (desktop) and every Nth point (phone), screenshots the video frame and
// lints it: text overlap, out of frame, small text, edges, words cut by a zoom, blank frames, objects sliced by the frame,
// words hidden behind shapes, text in the 24-unit safe margin. Usage: node capture.js <outDir> <sched.json> <urlPath> [phoneEvery=5]
// Writes <outDir>/frames/*.png, manifest.json (frame → scene/beat/narration) and lints.json.
const { chromium } = require('playwright')
const fs = require('fs')
const { SESSION } = require('./session.js')
const BASE = process.env.QA_BASE || 'http://localhost:3123'
const [OUT, SCHED, URLP, PHEVERY = "5"] = process.argv.slice(2)
const { total, shots } = JSON.parse(fs.readFileSync(SCHED, 'utf8'))
async function open(ctx) {
  await ctx.addCookies([{ name: 'hub_gate', value: '1', url: BASE }, { name: 'sb-127-auth-token', value: 'base64-' + Buffer.from(JSON.stringify(SESSION)).toString('base64url'), url: BASE }])
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push('pageerror ' + e.message))
  // newer Chromium warns about the site's old `interest-cohort` header entry: harmless and not about the lesson
  page.on('console', m => { if (m.text().includes("Unrecognized feature: 'interest-cohort'")) return; if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ' ' + m.text()) })
  await page.goto(`${BASE}${URLP}`); await page.waitForTimeout(1500)
  return { page, errors }
}
async function lint(page) {
  return page.evaluate(() => {
    const svg = document.querySelector('svg[aria-label^="Animation"]')
    if (!svg) return null
    const sr = svg.getBoundingClientRect()
    const op = el => { let o = 1; for (let e = el; e && e !== svg; e = e.parentElement) { const a = e.getAttribute && e.getAttribute('opacity'); if (a != null) o *= Number(a) } return o }
    const texts = [...svg.querySelectorAll('text')].filter(t => op(t) > 0.35 && t.textContent.trim()).map(t => { const r = t.getBoundingClientRect(); return { s: t.textContent.trim(), x0: r.left, y0: r.top, x1: r.right, y1: r.bottom } })
    const out = texts.filter(r => r.x0 < sr.left - 1 || r.x1 > sr.right + 1 || r.y0 < sr.top - 1 || r.y1 > sr.bottom + 1).map(r => r.s)
    const over = []
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j]
      const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0)
      if (w > 2 && h > 2) { const area = w * h, m = Math.min((a.x1 - a.x0) * (a.y1 - a.y0), (b.x1 - b.x0) * (b.y1 - b.y0)); if (area > 0.15 * m) over.push(`${a.s} ✕ ${b.s}`) }
    }
    const small = [...svg.querySelectorAll('text')].filter(t => op(t) > 0.35 && t.textContent.trim() && t.getBoundingClientRect().height < 12.5).map(t => t.textContent.trim())
    const shapes = [...svg.querySelectorAll('rect, circle, ellipse')].filter(e => op(e) > 0.35 && !e.closest('clipPath')).map(e => ({ tag: e.tagName, r: e.getBoundingClientRect(), sw: Number(e.getAttribute('stroke-width') || 0) })).filter(({ r }) => r.width < sr.width * 0.9 && r.width > 0)
    const edge = shapes.filter(({ r, sw }) => r.left - sw / 2 < sr.left + 2 || r.right + sw / 2 > sr.right - 2 || r.top - sw / 2 < sr.top + 2 || r.bottom + sw / 2 > sr.bottom - 2).map(({ tag, r }) => `${tag}@${Math.round(r.left - sr.left)},${Math.round(r.top - sr.top)}`)
    const zoomed = !!svg.querySelector('g[data-zoom]'), xfade = svg.getAttribute('data-xfade') === '1'
    const W = sr.width > sr.height ? 960 : 540, u = sr.width / W
    const svgEls = new Set(svg.querySelectorAll('*'))
    // BLANK: a frame needs at least 3 visible things (the parallax dot grid doesn't count)
    const visible = [...svg.querySelectorAll('text, rect, circle, ellipse, path, line, polygon')].filter(e => !e.closest('defs') && !e.closest('clipPath') && e.getAttribute('fill') !== 'url(#lp-dots)' && e.getBoundingClientRect().width > 0 && op(e) > 0.15)
    const blank = visible.length < 2
    // OBJECTS: a named object (device, island) partly outside the frame
    const objCut = [...svg.querySelectorAll('[data-obj]')].filter(e => op(e) > 0.35).filter(e => { const r = e.getBoundingClientRect(); return r.right > sr.left && r.left < sr.right && r.bottom > sr.top && r.top < sr.bottom && (r.left < sr.left - 1 || r.right > sr.right + 1 || r.top < sr.top - 1 || r.bottom > sr.bottom + 1) }).map(e => e.getAttribute('data-obj'))
    // OCCLUSION: a word partly hidden by a filled shape drawn above it
    const hidden = []
    for (const t of svg.querySelectorAll('text')) {
      if (op(t) <= 0.35 || !t.textContent.trim()) continue
      const r = t.getBoundingClientRect(); if (!r.width) continue
      const pts = [[0.5, 0.5], [0.15, 0.5], [0.85, 0.5]]
      for (const [fx, fy] of pts) {
        const stack = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy).filter(e => svgEls.has(e))
        const i = stack.indexOf(t); if (i <= 0) continue
        const over = stack.slice(0, i).find(e => ['rect', 'circle', 'ellipse', 'path', 'polygon'].includes(e.tagName) && op(e) > 0.5 && (e.getAttribute('fill') || 'black') !== 'none' && !e.closest('defs') && e.getAttribute('fill') !== 'url(#lp-dots)')
        if (over) { hidden.push(t.textContent.trim()); break }
      }
    }
    // MARGIN: text closer than 24 units to the frame edge (not on zoomed frames)
    const margin = texts.filter(r => !/^[01]$/.test(r.s)).filter(r => r.x0 < sr.left + 24 * u || r.x1 > sr.right - 24 * u || r.y0 < sr.top + 24 * u || r.y1 > sr.bottom - 24 * u).map(r => r.s)
    // A camera crop must never land inside a word: on zoomed frames flag text that is partly in and partly out.
    const cut = zoomed ? texts.filter(r => r.x1 > sr.left && r.x0 < sr.right && r.y1 > sr.top && r.y0 < sr.bottom && (r.x0 < sr.left - 1 || r.x1 > sr.right + 1 || r.y0 < sr.top - 1 || r.y1 > sr.bottom + 1)).map(r => r.s) : []
    return { cut, blank, objCut, hidden, margin: zoomed ? [] : margin, out: zoomed ? [] : out, over: xfade ? [] : over, small, edge: zoomed ? [] : edge, zoom: zoomed, xfade, words: texts.map(t => t.s).join(' ') }
  })
}
async function seek(page, abs) {
  await page.evaluate(([abs, total]) => {
    const el = document.querySelector('[role="slider"][aria-label="Seek in the lesson"]')
    const r = el.getBoundingClientRect()
    const x = r.left + (r.width * abs) / total
    el.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: r.top + r.height / 2, bubbles: true, pointerId: 1 }))
    el.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: r.top + r.height / 2, bubbles: true, pointerId: 1 }))
  }, [abs, total])
  await page.waitForTimeout(220)
}
;(async () => {
  const browser = await chromium.launch()
  // start from an empty folder: frames left over from an earlier, longer run would otherwise be mixed into the review
  fs.rmSync(`${OUT}/frames`, { recursive: true, force: true })
  fs.mkdirSync(`${OUT}/frames`, { recursive: true })
  const { page, errors } = await open(await browser.newContext({ viewport: { width: 1180, height: 1000 } }))
  const frame = page.locator('[aria-label^="Lesson:"]')
  const manifest = []
  const lints = []
  let i = 0
  for (const s of shots) {
    await seek(page, s.abs + 0.01)
    if (s.say.startsWith('[') || s.pin) await page.waitForTimeout(700)
    const f = `f${String(++i).padStart(3, '0')}-${s.scene}-b${s.beat}.png`
    await frame.screenshot({ path: `${OUT}/frames/${f}` })
    manifest.push({ frame: f, scene: s.scene, beat: s.beat, secondsIntoBeat: s.at, videoTime: s.abs, narration: s.say })
    const l = await lint(page)
    if (l) lints.push({ frame: f, phone: false, ...l })
  }
  fs.writeFileSync(`${OUT}/manifest.json`, JSON.stringify(manifest, null, 1))
  const ph = await open(await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }))
  const pframe = ph.page.locator('[aria-label^="Lesson:"]')
  const picks = shots.filter((_, k) => k % Number(PHEVERY) === Math.min(2, Number(PHEVERY) - 1))
  for (const s of picks) {
    await seek(ph.page, s.abs + 0.01)
    if (s.say.startsWith('[') || s.pin) await ph.page.waitForTimeout(700)
    await pframe.screenshot({ path: `${OUT}/frames/phone-${s.scene}-b${s.beat}-${s.at}.png` })
    const l = await lint(ph.page)
    if (l) lints.push({ frame: `phone-${s.scene}-b${s.beat}-${s.at}`, phone: true, ...l })
  }
  const ov = await ph.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  fs.writeFileSync(`${OUT}/lints.json`, JSON.stringify(lints, null, 1))
  console.log('frames', manifest.length, 'phone', picks.length, 'overflow', ov)
  console.log('errors', [...new Set([...errors, ...ph.errors])].slice(0, 20))
  await browser.close()
})()
