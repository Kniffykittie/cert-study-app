// Node loader so scripts can import the app's ESM data files: resolves `@/…` to src/ and adds the `.js` / `/index.js`
// that Next lets source files leave out.
import { existsSync, statSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
const SRC = fileURLToPath(new URL('../../src/', import.meta.url))
export async function resolve(spec, ctx, next) {
  if (spec.startsWith('@/')) spec = pathToFileURL(SRC + spec.slice(2)).href
  if ((spec.startsWith('.') || spec.startsWith('file:')) && !/\.m?js$/.test(spec)) {
    const base = new URL(spec, ctx.parentURL)
    const p = fileURLToPath(base)
    if (existsSync(p) && statSync(p).isDirectory()) return next(base.href + '/index.js', ctx)
    return next(base.href + '.js', ctx)
  }
  return next(spec, ctx)
}
