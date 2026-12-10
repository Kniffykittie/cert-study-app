// STILLNESS SCAN: plays a whole lesson and reports every stretch where nothing visible on the video frame changes for
// THRESH seconds or more (video time), plus a stats line. "Change" = any element of the animation SVG whose rounded box,
// opacity or text differs from the previous sample. Tiny things (blinking LEDs, the dot grid) are ignored, and time under a
// pin card is skipped (pins are still on purpose). Usage: node stillscan.js <urlPath> [speed=1.75] [thresh=6]
const { chromium } = require('playwright')
const { SESSION } = require('./session.js')
const BASE = process.env.QA_BASE || 'http://localhost:3123'
const [URLP, SPEED = '1.75', THRESH = '6'] = process.argv.slice(2)
const speed = Number(SPEED), thresh = Number(THRESH)
;(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 1000 } })
  await ctx.addCookies([{ name: 'hub_gate', value: '1', url: BASE }, { name: 'sb-127-auth-token', value: 'base64-' + Buffer.from(JSON.stringify(SESSION)).toString('base64url'), url: BASE }])
  const page = await ctx.newPage()
  await page.goto(`${BASE}${URLP}`); await page.waitForTimeout(1500)
  await page.getByRole('button', { name: 'Settings' }).click()
  await page.locator('select').filter({ has: page.locator(`option[value="${SPEED}"]`) }).first().selectOption(SPEED).catch(() => console.log('speed not set'))
  await page.getByRole('button', { name: 'Settings' }).click()
  await page.getByRole('button', { name: /▶ Play/ }).click()
  await page.evaluate(() => {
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
      window.__s.push([Math.round(performance.now() - t0), changed, s ? s.lab : 'NO SVG', pin ? 1 : 0, sub])
    }, 250)
  })
  const t0 = Date.now()
  while (Date.now() - t0 < 70 * 60 * 1000) {
    await page.waitForTimeout(1000)
    if (await page.locator('text=Lesson complete').count()) break
    const b = page.getByRole('button', { name: /^Skip$/ }); if (await b.count()) await b.first().click().catch(() => {})
  }
  const S = await page.evaluate(() => { clearInterval(window.__iv); return window.__s })
  let run = null; const runs = []; let lastT = 0, moving = 0, total = 0
  for (const [t, ch, lab, pin, sub] of S) {
    const dt = (t - lastT) * speed / 1000; lastT = t
    if (pin || ch < 0) { if (run) { runs.push(run); run = null } continue }
    total += dt
    if (ch === 0) { if (!run) run = { s: t, e: t, lab, sub }; else run.e = t }
    else { moving += dt; if (run) { runs.push(run); run = null } }
  }
  if (run) runs.push(run)
  const long = runs.map(r => ({ ...r, secs: (r.e - r.s) * speed / 1000 })).filter(r => r.secs >= thresh)
  for (const r of long) console.log(`${r.secs.toFixed(1)}s still  [${r.lab}]  "${r.sub}"`)
  const longest = Math.max(0, ...runs.map(r => (r.e - r.s) * speed / 1000))
  console.log(`STATS ${URLP}: ${(total / 60).toFixed(1)} min watched (pins excluded), ${Math.round(100 * moving / Math.max(1, total))}% of samples changing, longest still ${longest.toFixed(1)}s, ${long.length} stretches >= ${thresh}s`)
  await browser.close()
})()
