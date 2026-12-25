// STILLNESS SCAN: plays a whole lesson and reports every stretch where nothing visible on the video frame changes for
// THRESH seconds or more (video time), plus a stats line. "Change" = any element of the animation SVG whose rounded box,
// opacity or text differs from the previous sample. Tiny things (blinking LEDs, the dot grid) are ignored, and time under a
// pin card is skipped (pins are still on purpose). Usage: node stillscan.js <urlPath> [speed=1.75] [thresh=6] [sections=3]
// The video is split into equal sections played side by side (same speed, same sampling). Each section starts LEAD s early
// and runs TAIL s past its end; a still stretch belongs to the section it STARTS in, so one that crosses a boundary is
// measured whole and counted once.
const { chromium } = require('playwright')
const { SESSION } = require('./session.js')
const BASE = process.env.QA_BASE || 'http://localhost:3123'
const [URLP, SPEED = '1.75', THRESH = '6', SECTIONS = '3'] = process.argv.slice(2)
const LEAD = 15, TAIL = 20
const speed = Number(SPEED), thresh = Number(THRESH)
const slider = page => page.evaluate(() => { const e = document.querySelector('[role="slider"][aria-label="Seek in the lesson"]'); return e ? [Number(e.getAttribute('aria-valuenow')), Number(e.getAttribute('aria-valuemax'))] : null })
async function section(browser, i, n) {
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 1000 } })
  await ctx.addCookies([{ name: 'hub_gate', value: '1', url: BASE }, { name: 'sb-127-auth-token', value: 'base64-' + Buffer.from(JSON.stringify(SESSION)).toString('base64url'), url: BASE }])
  const page = await ctx.newPage()
  await page.goto(`${BASE}${URLP}`); await page.waitForTimeout(1500)
  await page.getByRole('button', { name: 'Settings' }).click()
  await page.locator('select').filter({ has: page.locator(`option[value="${SPEED}"]`) }).first().selectOption(SPEED).catch(() => console.log('speed not set'))
  await page.getByRole('button', { name: 'Settings' }).click()
  await page.getByRole('button', { name: /▶ Play/ }).click()
  const total = (await slider(page))[1], from = (total * i) / n, to = i === n - 1 ? Infinity : (total * (i + 1)) / n
  if (i > 0) {
    await page.evaluate(([abs, total]) => {
      const el = document.querySelector('[role="slider"][aria-label="Seek in the lesson"]'), r = el.getBoundingClientRect(), x = r.left + (r.width * abs) / total
      for (const t of ['pointerdown', 'pointerup']) el.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: r.top + r.height / 2, bubbles: true, pointerId: 1 }))
    }, [from - LEAD, total])
    await page.waitForTimeout(600)
    const at = (await slider(page))[0]
    if (Math.abs(at - (from - LEAD)) > 6) throw new Error(`section ${i + 1}: seek landed at ${at}s, wanted ${from - LEAD}s`)
  }
  await page.evaluate(() => {
    const bar = document.querySelector('[role="slider"][aria-label="Seek in the lesson"]')
    window.__s = []; let prev = null; const t0 = performance.now()
    const sig = () => {
      const svg = document.querySelector('svg[aria-label^="Animation"]'); if (!svg) return null
      const sr = svg.getBoundingClientRect(); const u = sr.width / (sr.width > sr.height ? 960 : 540)
      const op = el => { let o = 1; for (let e = el; e && e !== svg; e = e.parentElement) { const a = e.getAttribute && e.getAttribute('opacity'); if (a != null) o *= Number(a) } return o }
      const out = new Set()
      for (const e of svg.querySelectorAll('text, rect, circle, ellipse, path, line, polygon, polyline, image')) {
        if (e.closest('defs') || e.closest('clipPath') || e.getAttribute('fill') === 'url(#lp-dots)') continue
        const o = op(e); if (o < 0.08) continue
        const r = e.getBoundingClientRect(); const w = r.width / u, h = r.height / u
        if (e.tagName !== 'text' && w * h < 160) continue
        const q = v => Math.round(v / u / 4)
        const dash = e.closest('[data-marks]') ? Math.round(Number(e.getAttribute('stroke-dashoffset') || 0) * 10) : ''
        out.add(`${e.tagName}|${q(r.left - sr.left)}|${q(r.top - sr.top)}|${q(r.width)}|${q(r.height)}|${Math.round(o * 12)}|${e.tagName === 'text' ? e.textContent : ''}|${dash}`)
      }
      return { out, lab: svg.getAttribute('aria-label').slice(11) }
    }
    window.__iv = setInterval(() => {
      const s = sig(); const pin = !!document.querySelector('[aria-label="Skip this card"]') || !!document.querySelector('[role="group"][aria-label^="Your turn"]')
      const sub = [...document.querySelectorAll('p[aria-live]')].map(p => p.textContent).join(' / ').slice(0, 80)
      let changed = -1
      if (s && prev) { changed = 0; for (const k of s.out) if (!prev.has(k)) changed++; for (const k of prev) if (!s.out.has(k)) changed++ }
      if (s) prev = s.out
      window.__s.push([Math.round(performance.now() - t0), changed, s ? s.lab : 'NO SVG', pin ? 1 : 0, sub, bar.isConnected ? Number(bar.getAttribute('aria-valuenow')) : -1])
    }, 250)
  })
  const t0 = Date.now()
  while (Date.now() - t0 < 70 * 60 * 1000) {
    await page.waitForTimeout(1000)
    if (await page.locator('text=Lesson complete').count()) break
    const at = await slider(page); if (at && at[0] >= to + TAIL) break
    const b = page.getByRole('button', { name: /^Skip$/ }); if (await b.count()) await b.first().click().catch(() => {})
  }
  const S = await page.evaluate(() => { clearInterval(window.__iv); return window.__s })
  await ctx.close()
  let run = null; const runs = []; let lastT = 0, moving = 0, watched = 0, lastV = 0
  const mine = v => v >= from && v < to
  for (const [t, ch, lab, pin, sub, v0] of S) {
    const v = v0 < 0 ? lastV : v0; lastV = v
    const dt = (t - lastT) * speed / 1000; lastT = t
    if (pin || ch < 0) { if (run) { runs.push(run); run = null } continue }
    if (mine(v)) watched += dt
    if (ch === 0) { if (!run) run = { s: t, e: t, lab, sub, v }; else run.e = t }
    else { if (mine(v)) moving += dt; if (run) { runs.push(run); run = null } }
  }
  if (run) runs.push(run)
  return { moving, watched, runs: runs.filter(r => mine(r.v)).map(r => ({ ...r, secs: (r.e - r.s) * speed / 1000 })) }
}
;(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
  const n = Math.max(1, Number(SECTIONS))
  const parts = await Promise.all(Array.from({ length: n }, (_, i) => section(browser, i, n)))
  const runs = parts.flatMap(p => p.runs), watched = parts.reduce((a, p) => a + p.watched, 0), moving = parts.reduce((a, p) => a + p.moving, 0)
  const long = runs.filter(r => r.secs >= thresh)
  for (const r of long) console.log(`${r.secs.toFixed(1)}s still  [${r.lab}]  "${r.sub}"`)
  console.log(`STATS ${URLP}: ${(watched / 60).toFixed(1)} min watched (pins excluded), ${Math.round(100 * moving / Math.max(1, watched))}% of samples changing, longest still ${Math.max(0, ...runs.map(r => r.secs)).toFixed(1)}s, ${long.length} stretches >= ${thresh}s`)
  if (process.env.STILL_DEBUG) for (const r of runs.sort((a, b) => b.secs - a.secs).slice(0, 12)) console.error(`${r.secs.toFixed(1)}s at ${r.v}s [${r.lab}] ${r.sub}`)
  await browser.close()
})()
