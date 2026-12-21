// Node loader so scripts can import the app's ESM files: resolves `@/…` to src/ and adds the `.js` / `/index.js`
// that Next lets source files leave out. A src/ file that contains JSX (the animation files) is compiled with Next's
// swc, so the checks can import LessonAnims.js (static.mjs uses its subtitle chunker).
import { existsSync, statSync, readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
const REPO = fileURLToPath(new URL('../../', import.meta.url))
const SRC = REPO + 'src/'
const require = createRequire(REPO + 'package.json')
let swc = null
export async function resolve(spec, ctx, next) {
  if (spec.startsWith('@/')) spec = pathToFileURL(SRC + spec.slice(2)).href
  if (spec === 'react' || spec.startsWith('react/') || spec.startsWith('react-dom')) return next(pathToFileURL(require.resolve(spec)).href, ctx)
  if ((spec.startsWith('.') || spec.startsWith('file:')) && !/\.m?js$/.test(spec)) {
    const base = new URL(spec, ctx.parentURL)
    const p = fileURLToPath(base)
    if (existsSync(p) && statSync(p).isDirectory()) return next(base.href + '/index.js', ctx)
    return next(base.href + '.js', ctx)
  }
  return next(spec, ctx)
}
export async function load(url, ctx, next) {
  if (url.startsWith(pathToFileURL(SRC).href) && url.endsWith('.js')) {
    const file = fileURLToPath(url)
    const code = readFileSync(file, 'utf8')
    if (/<\/[A-Za-z]|\/>/.test(code)) {
      if (!swc) { swc = require('next/dist/build/swc'); await swc.loadBindings() }
      const out = swc.transformSync(code, { filename: file, jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } }, target: 'es2022' }, module: { type: 'es6' }, sourceMaps: false })
      return { format: 'module', source: out.code, shortCircuit: true }
    }
  }
  return next(url, ctx)
}
