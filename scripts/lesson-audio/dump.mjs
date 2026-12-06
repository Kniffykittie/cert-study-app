import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const mod = await import(pathToFileURL(resolve(process.argv[2])).href)
process.stdout.write(JSON.stringify(mod.default))
