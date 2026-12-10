// Audit every teacher mark just after it draws: is there a target, does an underline strike other text, does a ring
// cut through text, does a note sit on other text? Usage: node markaudit.js <marklist.json> <sched.json> <urlPath> <out.json>
const { chromium } = require('playwright'); const fs = require('fs'); const { SESSION } = require('./session.js')
const BASE = process.env.QA_BASE || 'http://localhost:3123'
const [LIST, SCHED, URLP, OUT] = process.argv.slice(2)
const marks = JSON.parse(fs.readFileSync(LIST, 'utf8')); const { total } = JSON.parse(fs.readFileSync(SCHED, 'utf8'))
;(async () => {
  const b = await chromium.launch(); const res = []
  for (const [tag, vp] of [['d', { viewport: { width: 1180, height: 1000 } }], ['p', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
    const ctx = await b.newContext(vp)
    await ctx.addCookies([{ name: 'hub_gate', value: '1', url: BASE }, { name: 'sb-127-auth-token', value: 'base64-' + Buffer.from(JSON.stringify(SESSION)).toString('base64url'), url: BASE }])
    const page = await ctx.newPage(); await page.goto(BASE + URLP); await page.waitForTimeout(1500)
    for (const m of marks) for (const off of [0.4, 3.2, 'end']) {
      const box = tag === 'p' ? m.p : m.d; if (!box) continue
      const absT = off === 'end' ? m.end : Math.min(m.end, m.abs - 0.75 + off + (m.kind === 'note' ? 0.6 : 0))
      await page.evaluate(([abs, total]) => { const el = document.querySelector('[role="slider"][aria-label="Seek in the lesson"]'); const r = el.getBoundingClientRect(); const x = r.left + (r.width * abs) / total
        el.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: r.top + 5, bubbles: true, pointerId: 1 })); el.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: r.top + 5, bubbles: true, pointerId: 1 })) }, [absT, total])
      await page.waitForTimeout(200)
      const r = await page.evaluate(([box, kind]) => {
        const svg = document.querySelector('svg[aria-label^="Animation"]'); if (!svg) return { err: 'no svg' }
        const zg = svg.querySelector('g[data-zoom]'); const M = (zg || svg).getScreenCTM().inverse(); const pt = svg.createSVGPoint()
        const conv = (x, y) => { pt.x = x; pt.y = y; const q = pt.matrixTransform(M); return [q.x, q.y] }
        const op = el => { let o = 1; for (let e = el; e && e !== svg; e = e.parentElement) { const a = e.getAttribute && e.getAttribute('opacity'); if (a != null) o *= Number(a) } return o }
        const texts = []
        for (const e of svg.querySelectorAll('text')) {
          if (e.closest('[data-marks]') || op(e) < 0.35 || !e.textContent.trim()) continue
          const rr = e.getBoundingClientRect(); if (!rr.width) continue
          const [x0, y0] = conv(rr.left, rr.top), [x1, y1] = conv(rr.right, rr.bottom)
          // trim the glyph box to the ink band (cap height ~ 70% of the font box, from the baseline up)
          const h = y1 - y0; texts.push({ t: e.textContent.trim().slice(0, 40), x0, x1, y0: y0 + h * 0.2, y1: y1 - h * 0.18 })
        }
        const objs = []
        for (const e of svg.querySelectorAll('[data-obj]')) { if (op(e) < 0.35) continue; const rr = e.getBoundingClientRect(); const [x0, y0] = conv(rr.left, rr.top), [x1, y1] = conv(rr.right, rr.bottom); objs.push({ x0, y0, x1, y1 }) }
        const ov = (a, x0, y0, x1, y1) => Math.max(0, Math.min(a.x1, x1) - Math.max(a.x0, x0)) * Math.max(0, Math.min(a.y1, y1) - Math.max(a.y0, y0))
        const area = a => (a.x1 - a.x0) * (a.y1 - a.y0)
        const flags = []
        const live = svg.querySelectorAll('[data-marks] > g').length
        if (live > 3) flags.push('crowd:' + live)
        if (kind === 'note') {
          const n = [...svg.querySelectorAll('[data-marks] text')].filter(e => op(e) > 0.35)
          for (const e of n) { const rr = e.getBoundingClientRect(); const [x0, y0] = conv(rr.left, rr.top), [x1, y1] = conv(rr.right, rr.bottom)
            for (const t of texts) if (ov(t, x0, y0 + 4, x1, y1 - 4) > 30) flags.push('note-on:' + t.t)
            for (const o of objs) if (ov(o, x0, y0 + 4, x1, y1 - 4) > 200) flags.push('note-on-object') }
          return { flags: [...new Set(flags)] }
        }
        const target = texts.filter(t => ov(t, box.x, box.y, box.x + box.w, box.y + box.h) > 0.4 * Math.min(area(t), box.w * box.h))
        const tobj = objs.filter(o => ov(o, box.x, box.y, box.x + box.w, box.y + box.h) > 0.4 * Math.min(area(o), box.w * box.h))
        if (!target.length && !tobj.length) flags.push('no-target')
        if (kind === 'underline') {
          const y = box.y + box.h + 6; const band = [y - 3, y + 10]
          for (const t of texts) if (!target.includes(t) && t.x1 > box.x && t.x0 < box.x + box.w && t.y1 > band[0] && t.y0 < band[1]) flags.push('strike:' + t.t)
        } else {
          const pad = kind === 'box' ? [10, 8] : [14, 10]
          const ex0 = box.x - pad[0], ex1 = box.x + box.w + pad[0], ey0 = box.y - pad[1], ey1 = box.y + box.h + pad[1]
          for (const t of texts) {
            const inside = t.x0 >= ex0 - 2 && t.x1 <= ex1 + 2 && t.y0 >= ey0 - 2 && t.y1 <= ey1 + 2
            if (!inside && ov(t, ex0, ey0, ex1, ey1) > 0) {
              // the outline passes through this text if the text crosses the box edge
              flags.push('cuts:' + t.t)
            }
          }
        }
        return { flags: [...new Set(flags)] }
      }, [box, m.kind])
      res.push({ v: tag, off, sc: m.sc, b: m.b, mi: m.mi, cue: m.cue, kind: m.kind, n: m.n, ...r })
    }
    await ctx.close()
  }
  await b.close(); fs.writeFileSync(OUT, JSON.stringify(res, null, 1))
  const bad = res.filter(r => r.flags?.length || r.err)
  for (const r of bad) console.log(r.v, r.off, `${r.sc}-${r.b}`, r.cue, r.kind, (r.flags || [r.err]).join(' | '))
  console.log(bad.length, 'flagged of', res.length)
})()
