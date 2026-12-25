// SCENE PREVIEW for builders: renders chosen scenes at the capture times (just after every cue word, and near every beat's
// end), desktop and phone, screenshots each frame and lints it. No server needed; safe while other checks run.
//   node --no-warnings --import ./scripts/lesson-qa/register.mjs scripts/lesson-build/preview.mjs <chapter> <part> <scene,scene|all> <outdir> [beat:time,beat:time…]
// → <outdir>/<scene>-b<beat>-t<seconds>-<desk|phone>.png, lint.txt, and one contact sheet per scene and layout (sheet-*.png)
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { openLesson } from './render.mjs'
const [chapter, part, which, out, only] = process.argv.slice(2)
if (!out) { console.error('usage: preview.mjs <chapter> <part> <scenes|all> <outdir> [beat:time,…]'); process.exit(1) }
const at = only ? only.split(',').map(x => x.split(':').map(Number)) : null
const want = which === 'all' ? null : new Set(which.split(','))
const { L, cuesOf, frame, times } = openLesson(chapter, part)
const css = fs.readFileSync('src/app/globals.css', 'utf8').match(/:root\s*{[^}]*}/)[0]
const frames = []
for (const sc of L.scenes) {
  if (want && !want.has(sc.id) && !want.has(sc.visual?.name)) continue
  const cues = cuesOf(sc)
  sc.beats.forEach((b, bi) => {
    const ts = at ? at.filter(x => x[0] === bi).map(x => x[1]) : times(sc, bi)
    for (const t of ts) for (const P of [false, true]) {
      const W = P ? 540 : 960, H = P ? 675 : 540
      frames.push(`<div class="f" data-name="${sc.id}-b${bi}-t${t.toFixed(1)}-${P ? 'phone' : 'desk'}"><div style="position:relative;width:${W}px;height:${H}px;background:var(--background);font-family:system-ui,sans-serif">${frame(sc, cues, bi, t, P, `p${frames.length}x`)}</div></div>`)
    }
  })
}
if (!frames.length) { console.error(`no such scene in chapter ${chapter} part ${part}: ${which}`); process.exit(1) }
fs.rmSync(path.join(out, 'lint.txt'), { force: true }); fs.mkdirSync(out, { recursive: true })
for (const f of fs.readdirSync(out)) if (/-(desk|phone)\.png$/.test(f)) fs.rmSync(path.join(out, f))
const html = path.resolve(out, 'frames.html')
fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>${css} body{margin:0;background:#000;color:#fff} .f{display:inline-block;margin:6px}</style></head><body>${frames.join('\n')}</body></html>`)
const env = { ...process.env, NODE_PATH: [process.env.NODE_PATH, '/opt/node-tools/node_modules'].filter(Boolean).join(':') }
const r = spawnSync('node', ['scripts/lesson-build/shoot.js', html, out], { stdio: 'inherit', env })
if (r.status) process.exit(r.status)
spawnSync('python3', ['-I', 'scripts/lesson-build/sheet.py', out], { stdio: 'inherit' })
