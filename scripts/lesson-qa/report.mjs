// node scripts/lesson-qa/report.mjs <outDir> [--accept]
// Reads the browser checks' results in <outDir> and prints one PASS/FAIL report (also saved as <outDir>/report.txt).
// Layout lint findings are compared with scripts/lesson-qa/baselines/<tag>.json: findings listed there were looked at by
// eye and accepted (e.g. a tilted ticket's two lines, a label a packet passes for a moment). --accept writes every current
// finding to the baseline; only do that after checking each one on its frame.
// FAIL: a new lint finding; any mark audit flag; any still stretch >= 6.5 s; a page error during capture.
import fs from 'node:fs'
import path from 'node:path'
const [out, flag] = process.argv.slice(2)
const meta = JSON.parse(fs.readFileSync(path.join(out, 'meta.json'), 'utf8'))
const basePath = new URL(`./baselines/${meta.tag}.json`, import.meta.url)
const lines = []; let fails = 0
const say = s => lines.push(s)
const KINDS = ['over', 'out', 'cut', 'hidden', 'blank', 'objCut']
const sig = x => { const sc = x.frame.replace(/^(f\d+-|phone-)/, '').replace(/-[\d.]+$|\.png$/, ''); return KINDS.flatMap(k => x[k] === true ? [`${sc}|${k}|blank`] : (x[k] || []).map(v => `${sc}|${k}|${v}`)).map(s => (x.phone ? 'phone ' : '') + s) }
const lints = JSON.parse(fs.readFileSync(path.join(out, 'lints.json'), 'utf8'))
const now = [...new Set(lints.flatMap(sig))].sort()
if (flag === '--accept') { fs.writeFileSync(basePath, JSON.stringify(now, null, 1)); say(`baseline written: ${now.length} accepted findings`) }
const base = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')) : []
const fresh = now.filter(s => !base.includes(s))
say(`== ${meta.tag}  (${(meta.total / 60).toFixed(1)} min)`)
say(`layout lint: ${fresh.length} new finding(s), ${now.length - fresh.length} accepted`)
for (const s of fresh) { say('  NEW ' + s); fails++ }
const capLog = fs.existsSync(path.join(out, 'capture.log')) ? fs.readFileSync(path.join(out, 'capture.log'), 'utf8') : ''
const errs = capLog.match(/errors \[(.*)\]/s)?.[1]?.trim()
if (errs) { say('  page errors: ' + errs.slice(0, 400)); fails++ }
const ma = fs.existsSync(path.join(out, 'markaudit.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'markaudit.json'), 'utf8')) : null
if (ma) {
  const bad = ma.filter(r => r.flags?.length || r.err)
  say(`mark audit: ${bad.length} flag(s) of ${ma.length} samples`)
  for (const r of bad) say(`  ${r.v === 'p' ? 'phone' : 'desktop'} ${r.off} ${r.sc}-${r.b} ${r.cue} ${r.kind}: ${(r.flags || [r.err]).join(' | ')}`)
  fails += bad.length
} else say('mark audit: not run')
const cu = fs.existsSync(path.join(out, 'cuts.log')) ? fs.readFileSync(path.join(out, 'cuts.log'), 'utf8').split('\n').filter(l => /^(CUT|NAN|DUPKEY) /.test(l)) : null
say(cu ? `text cut off at a beat's end: ${cu.length}` : 'cut-off text: not run')
for (const l of cu || []) { say('  ' + l); fails++ }
const st = fs.existsSync(path.join(out, 'stillscan.log')) ? fs.readFileSync(path.join(out, 'stillscan.log'), 'utf8') : ''
// the scan samples every 250 ms of wall time at 1.75× (≈0.44 s of video), so 6.0–6.4 s is within sampling noise of the
// 6 s line: listed as borderline, and only 6.5 s or more fails
const stills = st.split('\n').filter(l => /s still /.test(l))
const secs = l => parseFloat(l)
const hard = stills.filter(l => secs(l) >= 6.5), border = stills.filter(l => secs(l) < 6.5)
const stats = st.split('\n').find(l => l.startsWith('STATS'))
say(`stillness: ${stats ? stats.replace(/^STATS \S+: /, '') : 'not run'}`)
for (const l of hard) { say('  ' + l); fails++ }
for (const l of border) say('  borderline (sampling noise, check by eye): ' + l)
say(fails ? `FAIL (${fails})` : 'PASS')
if (process.env.QA_COMMIT) say(`checked commit: ${process.env.QA_COMMIT}, ${new Date().toISOString().slice(0, 16)}Z`)
const text = lines.join('\n'); console.log(text); fs.writeFileSync(path.join(out, 'report.txt'), text + '\n')
process.exit(fails ? 1 : 0)
