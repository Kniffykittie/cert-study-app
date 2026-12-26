'use client'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import QuestionRunner from '@/components/guide/QuestionRunner'
import { toAnswerQuestion, pageNumberOf, chapterSlug } from '@/data/guides'
import { classPlan, labShortName } from '@/data/guides/lessons'
import { TitleVisual, RoadmapVisual, StackVisual, XrayVisual, TerminalVisual, BeatCard, SeekBar, playSfx, fmtTime } from '@/components/guide/LessonVisuals'
import { AnimScreen, resolveCues, cueTime, phraseChunks, pinSeconds, keepNumbersTogether } from '@/components/guide/LessonAnims'
// each chapter's own animation scenes register themselves with LessonAnims when imported
import '@/components/guide/lessonAnims/teach'
import '@/components/guide/lessonAnims/np-1-1'
import '@/components/guide/lessonAnims/np-1-2'
import '@/components/guide/lessonAnims/np-1-2b'
import '@/components/guide/lessonAnims/np-1-3'
import '@/components/guide/lessonAnims/np-1-3a'
import '@/components/guide/lessonAnims/np-1-3b'
import '@/components/guide/lessonAnims/np-1-3c'
import '@/components/guide/lessonAnims/np-1-3d'
import '@/components/guide/lessonAnims/np-1-3e'
import '@/components/guide/lessonAnims/np-1-4'
import '@/components/guide/lessonAnims/np-1-4a'
import '@/components/guide/lessonAnims/np-1-4b'
import '@/components/guide/lessonAnims/np-1-4c'
import '@/components/guide/lessonAnims/np-1-4d'
import '@/components/guide/lessonAnims/np-1-4e'
import '@/components/guide/lessonAnims/np-1-4f'
import '@/components/guide/lessonAnims/np-1-5'
import '@/components/guide/lessonAnims/np-1-5a'
import '@/components/guide/lessonAnims/np-1-5b'
import '@/components/guide/lessonAnims/np-1-5c'
import '@/components/guide/lessonAnims/np-1-5d'
import '@/components/guide/lessonAnims/np-1-6'
import '@/components/guide/lessonAnims/np-1-6a'
import '@/components/guide/lessonAnims/np-1-6b'
import '@/components/guide/lessonAnims/np-1-6c'
import '@/components/guide/lessonAnims/np-1-6d'
import '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-7w'
import '@/components/guide/lessonAnims/np-1-7a'
import '@/components/guide/lessonAnims/np-1-7b'
import '@/components/guide/lessonAnims/np-1-7c'
import '@/components/guide/lessonAnims/np-1-7d'
import '@/components/guide/lessonAnims/np-1-7e'
import '@/components/guide/lessonAnims/np-1-7f'
import '@/components/guide/lessonAnims/np-1-7g'
import '@/components/guide/lessonAnims/np-1-8'
import '@/components/guide/lessonAnims/np-1-8a'
import '@/components/guide/lessonAnims/np-1-8b'
import '@/components/guide/lessonAnims/np-1-8c'
import '@/components/guide/lessonAnims/np-1-8d'
import '@/components/guide/lessonAnims/np-1-8e'
import '@/components/guide/lessonAnims/np-2-1'
import '@/components/guide/lessonAnims/np-2-1a'
import '@/components/guide/lessonAnims/np-2-1b'
import '@/components/guide/lessonAnims/np-2-1c'
import '@/components/guide/lessonAnims/np-2-1d'
import '@/components/guide/lessonAnims/np-2-1e'
import '@/components/guide/lessonAnims/np-2-2'
import '@/components/guide/lessonAnims/np-2-2a'
import '@/components/guide/lessonAnims/np-2-2b'
import '@/components/guide/lessonAnims/np-2-2c'
import '@/components/guide/lessonAnims/np-2-2d'
import '@/components/guide/lessonAnims/np-2-2e'
import '@/components/guide/lessonAnims/np-2-3'
import '@/components/guide/lessonAnims/np-2-3a'
import '@/components/guide/lessonAnims/np-2-3b'
import '@/components/guide/lessonAnims/np-2-3c'
import '@/components/guide/lessonAnims/np-2-3d'
import '@/components/guide/lessonAnims/np-2-3e'
import '@/components/guide/lessonAnims/np-2-3f'
import '@/components/guide/lessonAnims/np-2-4'
import '@/components/guide/lessonAnims/np-2-4a'
import '@/components/guide/lessonAnims/np-2-4b'
import '@/components/guide/lessonAnims/np-2-4c'
import '@/components/guide/lessonAnims/np-2-4d'
import '@/components/guide/lessonAnims/np-2-4e'
import '@/components/guide/lessonAnims/np-2-4f'
import '@/components/guide/lessonAnims/np-3-1'
import '@/components/guide/lessonAnims/np-3-1a'
import '@/components/guide/lessonAnims/np-3-1b'
import '@/components/guide/lessonAnims/np-3-1c'
import '@/components/guide/lessonAnims/np-3-1d'
import '@/components/guide/lessonAnims/np-3-1e'
import '@/components/guide/lessonAnims/np-3-1f'
import '@/components/guide/lessonAnims/np-3-1g'
import '@/components/guide/lessonAnims/np-3-1h'
import useEscapeKey from '@/lib/useEscapeKey'

const GuideDiagram = dynamic(() => import('@/components/guide/GuideDiagram'), { ssr: false })

const W = 600, H = 380, HOP = 0.9
const BTN = { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 12px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', minHeight: '40px' }
const PRIMARY = { ...BTN, backgroundColor: 'var(--accent-blue)', borderColor: 'var(--accent-blue)', color: 'var(--on-accent)' }
const FIELD = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', minHeight: '40px', maxWidth: '100%' }
const SCREEN_BG = 'radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--accent-purple) 26%, transparent), transparent 60%), radial-gradient(ellipse at 100% 100%, color-mix(in srgb, var(--accent-blue) 22%, transparent), transparent 55%), var(--background)'

const LESSON_CSS = `
@keyframes lp-intro { 0% { opacity: 0; transform: translateY(14px) } 15% { opacity: 1; transform: none } 75% { opacity: 1 } 100% { opacity: 0; visibility: hidden } }
@keyframes lp-blink { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
@keyframes lp-slide { from { opacity: 0; transform: translateX(-14px) } to { opacity: 1; transform: none } }
@keyframes lp-drift { from { background-position: 0 0 } to { background-position: 40px 40px } }
@keyframes lp-pop { from { opacity: 0; transform: scale(0.85) } to { opacity: 1; transform: none } }
@keyframes lp-rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }
@keyframes lp-wrap { from { opacity: 0; transform: scaleX(0.2) translateY(-30px) } to { opacity: 1; transform: none } }
@keyframes lp-zoom { from { opacity: 0; transform: scale(0.35); filter: blur(6px) } to { opacity: 1; transform: none; filter: none } }
@keyframes lp-type { from { max-width: 0 } to { max-width: 100% } }
@keyframes lp-fade { to { opacity: 1 } }
@keyframes lp-card { from { opacity: 0; transform: translateY(10px) scale(0.97) } to { opacity: 1; transform: none } }
@keyframes lp-in { from { opacity: 0 } to { opacity: 1 } }
@media (max-width: 600px) { .lp-note { display: none } }
@media (prefers-reduced-motion: reduce) { .lp-anim { animation: none !important } }
@media (max-height: 560px) and (orientation: landscape) {
  .lp-theater .lp-body { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 14px; align-items: center }
  .lp-theater .lp-cap { margin-top: 0 !important }
  .lp-theater .lp-cap p { font-size: 15px !important; line-height: 1.5 !important }
  .lp-theater .lp-screen { padding: 10px 14px !important }
  .lp-theater .lp-note { display: none }
  .lp-theater .lp-stage svg { max-height: calc(100dvh - 150px) !important }
}
`

export function lessonState(scene, beatIdx) {
  const s = { colors: {}, badges: {}, subs: {}, ports: [], blocked: [], down: [], hidden: [], table: null, bullets: [], legend: null, stack: null, xray: null, term: null, upto: null }
  if (beatIdx < 0) return s
  scene.beats.slice(0, beatIdx + 1).forEach(b => {
    const sh = b.show || {}
    if (sh.colors) s.colors = { ...s.colors, ...sh.colors }
    if (sh.badges) s.badges = { ...s.badges, ...sh.badges }
    if (sh.subs) s.subs = { ...s.subs, ...sh.subs }
    ;['ports', 'blocked', 'down', 'hidden', 'table', 'bullets', 'legend', 'stack', 'xray', 'term', 'upto'].forEach(k => { if (sh[k] !== undefined) s[k] = sh[k] })
  })
  const cur = scene.beats[beatIdx]?.show || {}
  s.packets = cur.packets || []
  s.callouts = cur.callouts || []
  s.flash = cur.flash || []
  s.newRow = !!cur.table && (scene.beats[beatIdx - 1]?.show?.table?.rows?.length ?? 0) < (cur.table.rows?.length ?? 0)
  const prev = beatIdx > 0 ? lessonState(scene, beatIdx - 1) : null
  const mark = (arr, prevArr, same) => (arr || []).map((it, i) => ({ ...it, fresh: same && i >= (prevArr?.length ?? 0) }))
  if (s.stack) s.stack = { ...s.stack, wrap: mark(s.stack.wrap, prev?.stack?.wrap, cur.stack !== undefined) }
  if (s.xray) s.xray = { ...s.xray, enter: !prev?.xray, rows: mark(s.xray.rows, prev?.xray?.rows, cur.xray !== undefined) }
  if (s.term) s.term = { ...s.term, lines: mark(s.term.lines, prev?.term?.lines, cur.term !== undefined) }
  return s
}

export function lessonTimeline(scenes, durOf) {
  const segs = []
  let t = 0
  scenes.forEach((sc, s) => sc.beats.forEach((bt, b) => { const d = durOf(s, b); segs.push({ s, b, start: t, dur: d }); t += d }))
  return { segs, total: t }
}

export function beatSeconds(text, rate = 1) {
  const words = String(text).trim().split(/\s+/).length
  return Math.max(3, words / (2.6 * rate))
}

const noopSubscribe = () => () => {}

const CUE_STOP = new Set(['the', 'and', 'how', 'what', 'step', 'with', 'your', 'its', 'for', 'from', 'into', 'one'])
const cueNorm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/s$/, '')

export function bulletCues(prevCount, bullets, say) {
  const words = say.split(/\s+/).map(cueNorm)
  const fresh = bullets.slice(prevCount)
  const keys = fresh.map(b => b.split(/\s+/).map(cueNorm).filter(w => w.length > 2 && !CUE_STOP.has(w)))
  const claimed = new Map()
  keys.forEach((k, j) => k.forEach(w => { if (!claimed.has(w)) claimed.set(w, j) }))
  let from = 0
  return fresh.map((_, j) => {
    const mine = keys[j].filter(w => claimed.get(w) === j)
    let i = words.findIndex((w, idx) => idx >= from && mine.includes(w))
    if (i < 0) i = words.findIndex((w, idx) => idx >= from && keys[j].includes(w))
    if (i < 0) i = Math.min(words.length - 1, Math.max(from, Math.round((words.length * (j + 1)) / (fresh.length + 1))))
    from = i
    return i
  })
}

export function textHash(text) {
  let h = 0x811c9dc5
  for (const b of new TextEncoder().encode(text)) h = Math.imul(h ^ b, 0x01000193) >>> 0
  return h.toString(16).padStart(8, '0')
}

const NARRATOR_KEY = 'lesson_narrator'
function readNarrator() { try { return localStorage.getItem(NARRATOR_KEY) } catch { return null } }
function useNarrator(audio) {
  const saved = useSyncExternalStore(
    cb => { window.addEventListener('narratorchange', cb); window.addEventListener('storage', cb); return () => { window.removeEventListener('narratorchange', cb); window.removeEventListener('storage', cb) } },
    readNarrator,
    () => null,
  )
  const ids = audio?.voices.map(v => v.id) || []
  const narrator = ids.includes(saved) ? saved : ids[0] || null
  const setNarrator = id => { try { localStorage.setItem(NARRATOR_KEY, id) } catch {} window.dispatchEvent(new Event('narratorchange')) }
  return [narrator, setNarrator]
}

function useReducedMotion() {
  return useSyncExternalStore(
    cb => { const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)'); mq?.addEventListener?.('change', cb); return () => mq?.removeEventListener?.('change', cb) },
    () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
}

const BOXES = { router: { hw: 30, hh: 30 }, server: { hw: 26, hh: 32 }, cloud: { hw: 58, hh: 30 }, ap: { hw: 30, hh: 22 }, firewall: { hw: 32, hh: 24 } }
const box = n => n.type === 'switch' ? (n.wide ? { hw: n.wide / 2, hh: 30 } : { hw: 54, hh: 23 }) : BOXES[n.type] || { hw: 30, hh: 24 }

function DeviceShape({ n, stroke, color, reduced }) {
  const { x, y } = n
  const fill = color ? `color-mix(in srgb, ${color} 30%, var(--surface))` : 'var(--surface)'
  if (n.type === 'router') return (
    <g>
      <circle cx={x} cy={y} r="28" fill={fill} stroke={stroke} strokeWidth="2.5" />
      {[[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy], i) => (
        <g key={i} stroke={stroke} strokeWidth="3" strokeLinecap="round" fill="none">
          <line x1={x + dx * 6} y1={y + dy * 6} x2={x + dx * 18} y2={y + dy * 18} />
          <path d={`M ${x + dx * 18 + dy * 5} ${y + dy * 18 - dx * 5} L ${x + dx * 22} ${y + dy * 22} L ${x + dx * 18 - dy * 5} ${y + dy * 18 + dx * 5}`} />
        </g>
      ))}
    </g>
  )
  if (n.type === 'server') return (
    <g>
      <rect x={x - 24} y={y - 32} width="48" height="64" rx="6" fill={fill} stroke={stroke} strokeWidth="2.5" />
      {[-18, -2, 14].map((dy, i) => (
        <g key={i}>
          <rect x={x - 17} y={y + dy} width="34" height="10" rx="2" fill="var(--background)" stroke={stroke} strokeWidth="1.2" />
          <circle cx={x + 11} cy={y + dy + 5} r="2.2" fill="var(--success)">{!reduced && <animate attributeName="opacity" values="1;0.2;1" dur={`${0.9 + i * 0.4}s`} repeatCount="indefinite" />}</circle>
        </g>
      ))}
    </g>
  )
  if (n.type === 'cloud') return <path d={`M ${x - 40} ${y + 24} Q ${x - 62} ${y + 22} ${x - 56} ${y + 2} Q ${x - 60} ${y - 22} ${x - 32} ${y - 20} Q ${x - 22} ${y - 40} ${x + 2} ${y - 30} Q ${x + 24} ${y - 42} ${x + 36} ${y - 18} Q ${x + 62} ${y - 14} ${x + 56} ${y + 8} Q ${x + 58} ${y + 26} ${x + 36} ${y + 24} Z`} fill={fill} stroke={stroke} strokeWidth="2.5" />
  if (n.type === 'ap') return (
    <g>
      <rect x={x - 28} y={y - 4} width="56" height="22" rx="8" fill={fill} stroke={stroke} strokeWidth="2.5" />
      {[12, 22].map((r, i) => <path key={r} d={`M ${x - r} ${y - 10} A ${r} ${r} 0 0 1 ${x + r} ${y - 10}`} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round">{!reduced && <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />}</path>)}
    </g>
  )
  if (n.type === 'firewall') return (
    <g>
      <rect x={x - 32} y={y - 24} width="64" height="48" rx="4" fill={fill} stroke={stroke} strokeWidth="2.5" />
      {[-8, 8].map(dy => <line key={dy} x1={x - 32} y1={y + dy} x2={x + 32} y2={y + dy} stroke={stroke} strokeWidth="1.5" />)}
      {[[-24, -16], [0, -16], [-12, 0], [12, 0], [-24, 16], [0, 16]].map(([dx, dy], i) => <line key={i} x1={x + dx + 12} y1={y + dy - 8} x2={x + dx + 12} y2={y + dy + 8} stroke={stroke} strokeWidth="1.5" />)}
    </g>
  )
  return null
}

function socketPoint(n, link) {
  const dx = link.a === n.id ? link.aPort : link.b === n.id ? link.bPort : undefined
  return dx == null ? null : { x: n.x + dx, y: n.y + box(n).hh }
}

function anchor(n, other, link) {
  return (link && socketPoint(n, link)) || edgePoint(n, other)
}

function stageBounds(stage) {
  const xs = stage.nodes.map(n => n.x), ys = stage.nodes.map(n => n.y)
  const right = Math.max(...stage.nodes.map(n => n.x + (n.subSide === 'right' ? 240 : 0) + (n.wide ? n.wide / 2 - 50 : 0)))
  const left = Math.min(...stage.nodes.map(n => n.x - (n.wide ? n.wide / 2 - 50 : 0)))
  const x0 = Math.max(0, Math.min(...xs, left) - 80) - (stage.padLeft || 0), x1 = Math.min(W, right + 80)
  const y0 = Math.max(0, Math.min(...ys) - 92), y1 = Math.min(H, Math.max(...ys) + 84)
  return { x0, y0, w: x1 - x0, h: y1 - y0 }
}

function edgePoint(n, toward, margin = 8) {
  const dx = toward.x - n.x, dy = toward.y - n.y
  const { hw, hh } = box(n)
  const t = Math.min(dx ? (hw + margin) / Math.abs(dx) : Infinity, dy ? (hh + margin) / Math.abs(dy) : Infinity)
  return { x: n.x + dx * Math.min(t, 0.5), y: n.y + dy * Math.min(t, 0.5) }
}

function pill(text, size = 19) { return Math.max(40, text.length * size * 0.56 + 20) }

function Node({ n, color, badge, sub, flash, reduced, sockets = [] }) {
  const stroke = color || 'var(--text-secondary)'
  const ring = flash && !reduced && (
    <rect x={n.x - box(n).hw - 8} y={n.y - box(n).hh - 8} width={(box(n).hw + 8) * 2} height={(box(n).hh + 8) * 2} rx="12" fill="none" stroke="var(--warning)" strokeWidth="3">
      <animate attributeName="opacity" values="0;1;0.2;1;0" dur="1.6s" fill="freeze" />
    </rect>
  )
  if (n.type === 'switch') {
    return (
      <g>
        {ring}
        {badge && <g><rect x={n.x - 38} y={n.y - 56} width="76" height="28" rx="14" fill="var(--success)" /><text x={n.x} y={n.y - 36} textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--on-accent)">{badge}</text></g>}
        <rect x={n.x - box(n).hw} y={n.y - box(n).hh} width={box(n).hw * 2} height={box(n).hh * 2} rx="9" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
        <text x={n.wide ? n.x - box(n).hw + 16 : n.x} y={n.wide ? n.y - 4 : n.y + 4} textAnchor={n.wide ? 'start' : 'middle'} fontSize="21" fontWeight="800" fill="var(--text-primary)">{n.label}</text>
        {sockets.map(sk => (
          <g key={sk.dx}>
            <rect x={n.x + sk.dx - 13} y={n.y + box(n).hh - 18} width="26" height="14" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.5" />
            {sk.label && <text x={n.x + sk.dx + 18} y={n.y + box(n).hh - 5} textAnchor="start" fontSize="16" fontWeight="800" fill="var(--text-secondary)">{sk.label}</text>}
          </g>
        ))}
        {!n.wide && [-36, -24, -12, 0, 12, 24, 36].map((dx, i) => (
          <rect key={i} x={n.x + dx - 3} y={n.y + 11} width="6" height="4" rx="1" fill="var(--success)" opacity="0.8">
            {!reduced && <animate attributeName="opacity" values="0.9;0.25;0.9" dur={`${0.8 + (i % 3) * 0.35}s`} repeatCount="indefinite" />}
          </rect>
        ))}
        {n.sub && (n.subSide === 'right'
          ? <text x={n.x + 62} y={n.y + 7} textAnchor="start" fontSize="20" fill="var(--text-secondary)">{n.sub}</text>
          : n.subSide === 'below-right'
          ? <text x={n.x + 12} y={n.y + 46} textAnchor="start" fontSize="20" fill="var(--text-secondary)">{n.sub}</text>
          : <text x={n.x} y={n.y + 46} textAnchor="middle" fontSize="20" fill="var(--text-secondary)">{n.sub}</text>)}
      </g>
    )
  }
  if (BOXES[n.type]) {
    const hh = box(n).hh
    return (
      <g>
        {ring}
        {badge && <g><rect x={n.x - 38} y={n.y - hh - 36} width="76" height="28" rx="14" fill="var(--success)" /><text x={n.x} y={n.y - hh - 16} textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--on-accent)">{badge}</text></g>}
        <DeviceShape n={n} stroke={stroke} color={color} reduced={reduced} />
        <text x={n.x} y={n.y + hh + 24} textAnchor="middle" fontSize="21" fontWeight="700" fill="var(--text-primary)">{n.label}</text>
        {(sub || n.sub) && <text x={n.x} y={n.y + hh + 47} textAnchor="middle" fontSize="19" fontWeight="700" fill={color || 'var(--text-secondary)'}>{sub || n.sub}</text>}
      </g>
    )
  }
  return (
    <g>
      {ring}
      <rect x={n.x - 28} y={n.y - 22} width="56" height="38" rx="5" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
      <rect x={n.x - 22} y={n.y - 16} width="44" height="26" rx="2" fill={color || 'var(--accent-blue)'} fillOpacity={color ? 0.45 : 0.12} />
      <line x1={n.x} y1={n.y + 16} x2={n.x} y2={n.y + 24} stroke={stroke} strokeWidth="3" />
      <line x1={n.x - 13} y1={n.y + 24} x2={n.x + 13} y2={n.y + 24} stroke={stroke} strokeWidth="3" />
      <text x={n.x} y={n.y + 48} textAnchor="middle" fontSize="21" fontWeight="700" fill="var(--text-primary)">{n.label}</text>
      {sub && <text x={n.x} y={n.y + 71} textAnchor="middle" fontSize="19" fontWeight="700" fill={color || 'var(--text-secondary)'}>{sub}</text>}
    </g>
  )
}

function Callout({ c, nodes, reduced, bounds }) {
  const n = nodes[c.at]
  if (!n) return null
  const lines = String(c.text).split('\n')
  const w = Math.max(...lines.map(l => pill(l, 19))) + 6, h = lines.length * 23 + 14
  const side = c.side || (n.type === 'switch' ? 'above' : 'above')
  const gap = n.type === 'switch' ? 34 : 34
  let x = n.x - w / 2, y = n.y - box(n).hh - gap - h
  if (side === 'below') y = n.y + box(n).hh + 60
  if (side === 'right') { x = n.x + box(n).hw + 14; y = n.y - h / 2 }
  if (side === 'left') { x = n.x - box(n).hw - 14 - w; y = n.y - h / 2 }
  x = Math.max(bounds.x0 + 4, Math.min(bounds.x0 + bounds.w - w - 4, x)); y = Math.max(bounds.y0 + 4, Math.min(bounds.y0 + bounds.h - h - 4, y))
  const tipX = Math.max(x + 14, Math.min(x + w - 14, n.x))
  const delay = c.delay ?? 0.35
  return (
    <g opacity={reduced ? 1 : 0}>
      {!reduced && <animate attributeName="opacity" from="0" to="1" begin={`${delay}s`} dur="0.35s" fill="freeze" />}
      {side === 'above' && <path d={`M ${tipX - 9} ${y + h - 1} L ${tipX} ${y + h + 11} L ${tipX + 9} ${y + h - 1} Z`} fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="2" />}
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--accent-purple)" strokeWidth="2" />
      {side === 'above' && <rect x={tipX - 8} y={y + h - 3} width="16" height="4" fill="var(--surface)" />}
      {lines.map((l, i) => <text key={i} x={x + w / 2} y={y + 25 + i * 23} textAnchor="middle" fontSize="19" fontWeight="700" fill="var(--text-primary)">{l}</text>)}
    </g>
  )
}

function Packet({ p, nodes, reduced, links }) {
  const full = p.path.map(id => nodes[id]).filter(Boolean)
  if (full.length < 2) return null
  let pts = full.map(n => ({ x: n.x, y: n.y }))
  const linkOf = (a, b) => links.find(k => (k.a === a.id && k.b === b.id) || (k.b === a.id && k.a === b.id))
  pts[0] = anchor(full[0], full[1], linkOf(full[0], full[1]))
  const last = full.length - 1
  pts[last] = p.stop
    ? { x: full[last - 1].x + (full[last].x - full[last - 1].x) * p.stop, y: full[last - 1].y + (full[last].y - full[last - 1].y) * p.stop }
    : anchor(full[last], full[last - 1], linkOf(full[last], full[last - 1]))
  const d = pts.map((q, k) => `${k ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ')
  const color = p.color || 'var(--warning)'
  const delay = p.delay || 0
  const dur = (pts.length - 1) * HOP
  const end = pts[pts.length - 1]
  const lw = p.label ? pill(p.label, 18) : 0
  const body = (
    <>
      {p.label && <g><rect x={-lw / 2} y="-48" width={lw} height="28" rx="14" fill="var(--background)" stroke={color} strokeWidth="2" /><text y="-28" textAnchor="middle" fontSize="18" fontWeight="800" fill={color}>{p.label}</text></g>}
      <rect x="-16" y="-11" width="32" height="22" rx="4" fill={color} stroke="var(--background)" strokeWidth="2" />
      <path d="M -15 -10 L 0 2 L 15 -10" fill="none" stroke="var(--background)" strokeWidth="2" />
    </>
  )
  if (reduced) return <g transform={`translate(${end.x} ${end.y})`}>{body}</g>
  return (
    <g>
      <g visibility="hidden">
        {body}
        <set attributeName="visibility" to="visible" begin={`${delay}s`} fill="freeze" />
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} fill="freeze" path={d} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.4 0 0.2 1" />
        {!p.stay && <animate attributeName="opacity" from="1" to="0" begin={`${delay + dur + 1.4}s`} dur="0.5s" fill="freeze" />}
      </g>
      <circle cx={end.x} cy={end.y} r="10" fill="none" stroke={color} strokeWidth="3" opacity="0">
        <animate attributeName="r" from="10" to="38" begin={`${delay + dur}s`} dur="0.7s" fill="freeze" />
        <animate attributeName="opacity" values="0.8;0" begin={`${delay + dur}s`} dur="0.7s" fill="freeze" />
      </circle>
    </g>
  )
}

function Stage({ stage, state, animKey, reduced, maxHeight }) {
  const nodes = Object.fromEntries(stage.nodes.map(n => [n.id, n]))
  const bounds = stageBounds(stage)
  const visible = stage.nodes.filter(n => !state.hidden.includes(n.id))
  const visibleIds = new Set(visible.map(n => n.id))
  const links = stage.links.filter(l => visibleIds.has(l.a) && visibleIds.has(l.b))
  const usedLinks = new Set()
  state.packets.forEach(p => p.path.slice(1).forEach((id, i) => {
    const a = p.path[i]
    const l = stage.links.find(k => (k.a === a && k.b === id) || (k.b === a && k.a === id))
    if (l) usedLinks.add(l.id)
  }))
  const portPos = (link, at, flip) => {
    const a = nodes[link.a], b = nodes[link.b]
    const from = at === link.a ? a : b, to = at === link.a ? b : a
    const t = 0.4, x = from.x + (to.x - from.x) * t, y = from.y + (to.y - from.y) * t
    const len = Math.hypot(to.x - from.x, to.y - from.y) || 1
    const side = (at === link.a ? -1 : 1) * (flip ? -1 : 1)
    return { x: x + side * (-(to.y - from.y) / len) * 30, y: y + side * ((to.x - from.x) / len) * 30 }
  }
  const linkName = l => `${nodes[l.a]?.label}–${nodes[l.b]?.label}`
  const describe = () => {
    const parts = []
    if (Object.keys(state.badges).length) parts.push(Object.entries(state.badges).map(([k, v]) => `${nodes[k]?.label} is ${v}`).join(', '))
    if (state.ports.length) parts.push('Port labels: ' + state.ports.map(p => { const l = stage.links.find(x => x.id === p.link); return l ? `${nodes[p.at]?.label} on ${linkName(l)}: ${p.text}` : '' }).join('; '))
    if (state.blocked.length) parts.push(`Blocked link: ${state.blocked.map(id => { const l = stage.links.find(k => k.id === id); return l ? linkName(l) : id }).join(', ')}`)
    if (state.down.length) parts.push(`Failed link: ${state.down.map(id => { const l = stage.links.find(k => k.id === id); return l ? linkName(l) : id }).join(', ')}`)
    if (state.packets.length) parts.push('Frames moving: ' + state.packets.map(p => p.path.map(id => nodes[id]?.label).join(' → ') + (p.label ? ` (${p.label})` : '')).join('; '))
    if (state.callouts.length) parts.push(state.callouts.map(c => `${nodes[c.at]?.label}: ${String(c.text).replace(/\n/g, ' ')}`).join('; '))
    return `Animation of ${visible.map(n => n.label).join(', ')}. ${parts.join('. ')}`
  }
  return (
    <svg key={animKey} viewBox={`${bounds.x0} ${bounds.y0} ${bounds.w} ${bounds.h}`} role="img" aria-label={describe()} style={{ width: '100%', height: 'auto', maxHeight, display: 'block', margin: '0 auto' }}>
      {links.map(l => {
        const a = socketPoint(nodes[l.a], l) || nodes[l.a], b = socketPoint(nodes[l.b], l) || nodes[l.b]
        const blocked = state.blocked.includes(l.id), down = state.down.includes(l.id), used = usedLinks.has(l.id)
        const t = l.labelAt ?? 0.5, mx = a.x + (b.x - a.x) * t, my = a.y + (b.y - a.y) * t
        const lw = l.label ? pill(l.label, 17) : 0
        return (
          <g key={l.id}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={down ? 'var(--error)' : 'var(--text-secondary)'} strokeOpacity={blocked ? 0.35 : down ? 1 : 0.55} strokeWidth={l.thick ? 8 : 4} strokeDasharray={blocked || down ? '10 8' : undefined} />
            {used && !down && (
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--warning)" strokeWidth={l.thick ? 5 : 3} strokeDasharray="12 10" opacity="0.9">
                {!reduced && <animate attributeName="stroke-dashoffset" from="44" to="0" dur="0.8s" repeatCount="indefinite" />}
              </line>
            )}
            {down && <g><circle cx={mx} cy={my} r="15" fill="var(--background)" stroke="var(--error)" strokeWidth="2.5" /><text x={mx} y={my + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--error)">✕</text></g>}
            {l.label && !down && <g><rect x={mx - lw / 2} y={my - 14} width={lw} height="28" rx="14" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" /><text x={mx} y={my + 6} textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--text-secondary)">{l.label}</text></g>}
          </g>
        )
      })}
      {state.packets.map((p, i) => <Packet key={i} p={p} nodes={nodes} reduced={reduced} links={stage.links} />)}
      {visible.map(n => <Node key={n.id} n={n} color={state.colors[n.id]} badge={state.badges[n.id]} sub={state.subs[n.id]} flash={state.flash.includes(n.id)} reduced={reduced} sockets={links.flatMap(l => l.a === n.id && l.aPort != null ? [{ dx: l.aPort, label: l.aPortLabel }] : l.b === n.id && l.bPort != null ? [{ dx: l.bPort, label: l.bPortLabel }] : [])} />)}
      {state.ports.filter(p => visibleIds.has(p.at)).map((p, i) => {
        const link = stage.links.find(l => l.id === p.link)
        if (!link) return null
        const { x, y } = portPos(link, p.at, p.flip)
        const w = Math.max(44, p.text.length * 11.5 + 16)
        const tone = p.tone === 'error' ? 'var(--error)' : 'var(--accent-purple)'
        return (
          <g key={`${p.link}-${p.at}-${i}`}>
            <rect x={x - w / 2} y={y - 15} width={w} height="30" rx="15" fill="var(--background)" stroke={tone} strokeWidth="2" />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={tone}>{p.text}</text>
          </g>
        )
      })}
      {state.callouts.map((c, i) => <Callout key={i} c={c} nodes={nodes} reduced={reduced} bounds={bounds} />)}
    </svg>
  )
}

function CardVisual({ heading, bullets, question, icon }) {
  return (
    <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '22px 6px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
        <div aria-hidden="true" className="lp-anim" style={{ width: '56px', height: '56px', flex: '0 0 56px', borderRadius: '16px', display: 'grid', placeItems: 'center', fontSize: '28px', backgroundColor: 'color-mix(in srgb, var(--accent-purple) 22%, transparent)', border: '1px solid var(--accent-purple)', animation: question ? 'lp-blink 1.6s ease-in-out infinite' : 'lp-pop 0.5s ease-out' }}>{icon || (question ? '⏸' : '▶')}</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: question ? 'var(--warning)' : 'var(--accent-purple)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{question ? 'Pause and answer' : 'Lesson'}</div>
          <div style={{ color: 'var(--text-primary)', fontSize: '25px', fontWeight: 800, lineHeight: 1.25 }}>{heading}</div>
        </div>
      </div>
      {bullets.length > 0 && (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {bullets.map((b, i) => (
            <li key={`${i}-${b}`} className="lp-anim" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', color: 'var(--text-primary)', fontSize: '17px', lineHeight: 1.5, padding: '9px 12px', borderRadius: '10px', backgroundColor: i === bullets.length - 1 ? 'color-mix(in srgb, var(--accent-purple) 18%, var(--surface))' : 'var(--surface)', border: `1px solid ${i === bullets.length - 1 ? 'var(--accent-purple)' : 'var(--border)'}`, animation: i === bullets.length - 1 ? 'lp-slide 0.45s ease-out' : undefined }}>
              <span aria-hidden="true" style={{ color: 'var(--success)', fontWeight: 800 }}>✓</span><span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Caption({ text, wordPos, speaking }) {
  const words = text.split(/\s+/)
  return (
    <p aria-live={speaking ? 'off' : 'polite'} style={{ color: 'var(--text-primary)', fontSize: '17px', lineHeight: 1.65, margin: 0 }}>
      {words.map((w, i) => (
        <span key={i} style={{ color: wordPos < 0 || i <= wordPos ? 'var(--text-primary)' : 'var(--text-secondary)', backgroundColor: i === wordPos ? 'color-mix(in srgb, var(--accent-purple) 35%, transparent)' : 'transparent', borderRadius: '4px', transition: 'color 0.15s' }}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
  )
}

function pickVoice(list) {
  const en = list.filter(v => /^en(-|_|$)/i.test(v.lang))
  const pool = en.length ? en : list
  const prefer = [/natural/i, /google us english/i, /samantha/i, /aria/i, /jenny/i, /daniel/i, /google uk english/i]
  for (const re of prefer) { const v = pool.find(x => re.test(x.name)); if (v) return v.name }
  return pool[0]?.name || ''
}

const SFX_KEY = 'lesson_sfx'
// Drag-to-match pause (predict kind 'match'): drag a chip onto its target, or tap a chip and then a target (keyboard: the
// same with Enter). One chip per target; tapping a filled target with nothing selected sends its chip back to the tray.
function MatchTask({ pr, done, onCheck, portrait }) {
  const [assign, setAssign] = useState({})
  const [sel, setSel] = useState(null)
  const [drag, setDragState] = useState(null)
  const startRef = useRef(null)
  const draggedRef = useRef(false)
  // the drop reads the drag from a ref: a fast drag can end before React has re-rendered with the latest state
  const dragRef = useRef(null)
  const setDrag = d => { dragRef.current = d; setDragState(d) }
  const place = (i, t) => setAssign(a => {
    const n = { ...a }
    for (const k of Object.keys(n)) if (n[k] === t) delete n[k]
    n[i] = t
    return n
  })
  const itemIn = t => { const k = Object.keys(assign).find(k => assign[k] === t); return k == null ? null : Number(k) }
  const allPlaced = pr.items.every((_, i) => assign[i] != null)
  const chipStyle = (on, extra = {}) => ({ ...BTN, minHeight: '44px', minWidth: '64px', padding: '6px 14px', fontSize: '17px', fontWeight: 900, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', touchAction: 'none', backgroundColor: on ? 'color-mix(in srgb, var(--accent-blue) 22%, var(--surface))' : 'var(--background)', borderWidth: '2px', borderColor: on ? 'var(--accent-blue)' : 'var(--border)', cursor: done ? 'default' : 'grab', ...extra })
  const onDown = (e, i) => {
    if (done) return
    if (e.pointerType === 'mouse') e.preventDefault()
    startRef.current = { i, x: e.clientX, y: e.clientY }
    draggedRef.current = false
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch {}
  }
  const onMove = e => {
    const s = startRef.current
    if (!s) return
    if (dragRef.current || Math.hypot(e.clientX - s.x, e.clientY - s.y) > 6) setDrag({ i: s.i, x: e.clientX, y: e.clientY })
  }
  const onUp = e => {
    const s = startRef.current
    startRef.current = null
    if (!s || !dragRef.current) return
    draggedRef.current = true
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-match-target]')
    if (el) place(s.i, Number(el.getAttribute('data-match-target')))
    setDrag(null)
    setSel(null)
  }
  const onChipClick = i => {
    if (done) return
    if (draggedRef.current) { draggedRef.current = false; return }
    setSel(s => (s === i ? null : i))
  }
  const onTargetClick = t => {
    if (done) return
    if (sel != null) { place(sel, t); setSel(null); return }
    const k = itemIn(t)
    if (k != null) setAssign(a => { const n = { ...a }; delete n[k]; return n })
  }
  const chip = i => (
    <button key={i} type="button" aria-label={`${pr.itemLabel || 'Item'} ${pr.items[i]}`} aria-pressed={sel === i} disabled={done}
      onPointerDown={e => onDown(e, i)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { startRef.current = null; setDrag(null) }}
      onClick={() => onChipClick(i)} style={chipStyle(sel === i, drag?.i === i ? { opacity: 0.35 } : {})}>
      {pr.items[i]}
    </button>
  )
  const tray = pr.items.map((_, i) => i).filter(i => assign[i] == null)
  return (
    <div style={{ userSelect: 'none', WebkitUserSelect: 'none' }}>
      <p style={{ margin: portrait ? '0 0 6px' : '0 0 8px', fontSize: '13px', color: 'var(--text-secondary)' }}>{done ? 'Here is how you matched them:' : 'Drag each one onto its match, or tap it and then tap the match.'}</p>
      {!done && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', minHeight: '48px', marginBottom: '10px' }}>
          {tray.length ? tray.map(chip) : <span style={{ fontSize: '14px', color: 'var(--text-secondary)', alignSelf: 'center' }}>All placed. Tap a match to take its chip back.</span>}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: portrait ? '1fr' : '1fr 1fr', gap: portrait ? '5px' : '8px' }}>
        {pr.targets.map((tName, t) => {
          const k = itemIn(t)
          const correctItem = pr.answer.indexOf(t)
          const ok = done && k != null && pr.answer[k] === t
          const bad = done && !ok
          return (
            <button key={tName} type="button" data-match-target={t} onClick={() => onTargetClick(t)} disabled={done}
              aria-label={`${tName}: ${k == null ? 'empty' : `${pr.itemLabel || 'item'} ${pr.items[k]}`}`}
              style={{ ...BTN, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', minHeight: portrait ? '44px' : '52px', padding: portrait ? '3px 10px' : '6px 10px', textAlign: 'left', backgroundColor: 'var(--background)', borderWidth: '2px', borderStyle: k == null && !done ? 'dashed' : 'solid', borderColor: ok ? 'var(--success)' : bad ? 'var(--error)' : sel != null ? 'var(--accent-blue)' : 'var(--border)', cursor: done ? 'default' : 'pointer' }}>
              <span style={{ fontSize: portrait ? '15px' : '16px', fontWeight: 800, color: 'var(--text-primary)' }}>{tName}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontWeight: 900, fontSize: '16px' }}>
                {k != null && <span style={{ padding: portrait ? '2px 10px' : '4px 10px', borderRadius: '8px', border: '2px solid var(--accent-blue)', color: 'var(--text-primary)' }}>{pr.items[k]}</span>}
                {ok && <span aria-hidden="true" style={{ color: 'var(--success)' }}>✓</span>}
                {bad && <span style={{ color: 'var(--error-text)', fontSize: '14px' }}><span aria-hidden="true">✕ </span>{pr.items[correctItem]}</span>}
              </span>
            </button>
          )
        })}
      </div>
      {drag && (
        <div aria-hidden="true" style={{ position: 'fixed', left: drag.x, top: drag.y, transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 50, padding: '8px 16px', borderRadius: '10px', border: '2px solid var(--accent-blue)', background: 'var(--surface)', color: 'var(--text-primary)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontWeight: 900, fontSize: '17px', boxShadow: '0 6px 18px color-mix(in srgb, var(--background) 60%, transparent)' }}>{pr.items[drag.i]}</div>
      )}
      {!done && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => onCheck(assign)} disabled={!allPlaced} style={{ ...PRIMARY, opacity: allPlaced ? 1 : 0.5 }}>Check</button>
        </div>
      )}
    </div>
  )
}

function readSfx() { try { return localStorage.getItem(SFX_KEY) !== 'off' } catch { return true } }
function useSfx() {
  const on = useSyncExternalStore(
    cb => { window.addEventListener('sfxchange', cb); window.addEventListener('storage', cb); return () => { window.removeEventListener('sfxchange', cb); window.removeEventListener('storage', cb) } },
    readSfx,
    () => true,
  )
  const set = v => { try { localStorage.setItem(SFX_KEY, v ? 'on' : 'off') } catch {} window.dispatchEvent(new Event('sfxchange')) }
  return [on, set]
}

// In-video "Your turn" pauses are OFF by default (user, 2026-12-08: fewer interactive questions); a learner can turn them
// back on in the settings menu. The narration answers each question in the next line either way.
const PAUSES_KEY = 'lesson_pauses'
function readPauses() { try { return localStorage.getItem(PAUSES_KEY) === 'on' } catch { return false } }
function usePauses() {
  const on = useSyncExternalStore(
    cb => { window.addEventListener('pauseschange', cb); window.addEventListener('storage', cb); return () => { window.removeEventListener('pauseschange', cb); window.removeEventListener('storage', cb) } },
    readPauses,
    () => false,
  )
  const set = v => { try { localStorage.setItem(PAUSES_KEY, v ? 'on' : 'off') } catch {} window.dispatchEvent(new Event('pauseschange')) }
  return [on, set]
}

const CC_KEY = 'lesson_cc'
function readCc() { try { return localStorage.getItem(CC_KEY) !== 'off' } catch { return true } }
function useCc() {
  const on = useSyncExternalStore(
    cb => { window.addEventListener('ccchange', cb); window.addEventListener('storage', cb); return () => { window.removeEventListener('ccchange', cb); window.removeEventListener('storage', cb) } },
    readCc,
    () => true,
  )
  const set = v => { try { localStorage.setItem(CC_KEY, v ? 'on' : 'off') } catch {} window.dispatchEvent(new Event('ccchange')) }
  return [on, set]
}

function usePortrait() {
  return useSyncExternalStore(
    cb => { const mq = window.matchMedia?.('(max-width: 600px)'); mq?.addEventListener?.('change', cb); return () => mq?.removeEventListener?.('change', cb) },
    () => !!window.matchMedia?.('(max-width: 600px)').matches,
    () => false,
  )
}

function useSavedPosition(key) {
  return useSyncExternalStore(
    cb => { window.addEventListener('storage', cb); return () => window.removeEventListener('storage', cb) },
    () => { try { return Number(localStorage.getItem(key)) || 0 } catch { return 0 } },
    () => 0,
  )
}

// END-OF-PART CHECK (Phase 213): `lesson.readyCheck` = practice-format questions, each with `rewatch: sceneId`. Shown when
// the part ends, before "Next part". Nothing is saved; a miss offers a jump straight back to the scene that teaches it.
function ReadyCheck({ items, chapterTitle, scenes, onRewatch, nextLabel }) {
  const [res, setRes] = useState(null)
  const qs = useMemo(() => items.map(q => toAnswerQuestion(q, chapterTitle)), [items, chapterTitle])
  if (!res) {
    return (
      <div style={{ marginBottom: '18px' }}>
        <div style={{ color: 'var(--purple-text)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>Before you move on</div>
        <div style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>Ready for {nextLabel || 'the next step'}?</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.5, margin: '0 0 12px' }}>{items.length} quick questions on this part. Nothing is saved. If one trips you up, you&apos;ll get a link back to the exact moment that teaches it.</p>
        <QuestionRunner questions={qs} onDone={setRes} label="Check" finishLabel="See how you did" />
        <button onClick={() => setRes([])} style={{ ...BTN, marginTop: '10px', border: 'none', color: 'var(--text-secondary)' }}>Skip the check</button>
      </div>
    )
  }
  if (!res.length) return null
  const missed = items.filter((_, i) => res[i] && !res[i].correct)
  const right = items.length - missed.length
  return (
    <div role="status" style={{ marginBottom: '18px' }}>
      <div style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>{right} of {items.length}{missed.length ? '' : '. You\'ve got this part.'}</div>
      {missed.length > 0 ? (
        <>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.5, margin: '0 0 10px' }}>That&apos;s normal on a first pass. These are worth a second look before {nextLabel || 'you move on'}:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {missed.map((q, i) => {
              const si = scenes.findIndex(s => s.id === q.rewatch)
              return si < 0 ? null : <button key={i} onClick={() => onRewatch(si)} style={{ ...BTN, textAlign: 'left', backgroundColor: 'var(--surface)' }}>▶ Rewatch: {scenes[si].title}</button>
            })}
          </div>
        </>
      ) : <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.5, margin: 0 }}>Nice work. Take a short break if you need one, then keep going.</p>}
    </div>
  )
}

export default function LessonPlayer({ lesson, chapter, cert, firstLab, labs = [], nextPart = null }) {
  const scenes = lesson.scenes
  const [sceneIdx, setSceneIdx] = useState(0)
  const [beatIdx, setBeatIdx] = useState(0)
  const [phase, setPhase] = useState('beats')
  // PREDICT pauses: { pick: [option indexes], done } for the current beat, and every answer so far by predict id
  // (scenes can read ctx.answers, e.g. the case scene shows the guess made in the cold open)
  const [predict, setPredict] = useState({ pick: [], done: false })
  const [answers, setAnswers] = useState({})
  const [playing, setPlaying] = useState(false)
  const [voiceOn, setVoiceOn] = useState(true)
  const [rate, setRate] = useState(1)
  const [voices, setVoices] = useState([])
  const [voiceName, setVoiceName] = useState('')
  const [speechBroken, setSpeechBroken] = useState(false)
  const [runId, setRunId] = useState(0)
  const [wordPos, setWordPos] = useState({ k: '', i: -1 })
  const [beatT, setBeatT] = useState(0)
  const [started, setStarted] = useState(false)
  const [theater, setTheater] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const frameRef = useRef(null)
  const clockRef = useRef(null)
  const v2 = lesson.version === 2
  const portrait = usePortrait()
  const [ccOn, setCcOn] = useCc()
  useEscapeKey(menuOpen ? () => setMenuOpen(false) : null)
  const reduced = useReducedMotion()
  const tokenRef = useRef(0)
  const hasSpeech = useSyncExternalStore(noopSubscribe, () => 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function', () => false)
  const audio = lesson.audio || null
  const [narrator, setNarrator] = useNarrator(audio)
  const [sfxOn, setSfxOn] = useSfx()
  const [pausesOn, setPausesOn] = usePauses()
  const audioRef = useRef(null)
  const preloadRef = useRef(null)
  const pausedRef = useRef(null)
  const seekRef = useRef(null)
  const posKey = `lesson_pos:${cert}:${chapter.id}${lesson.part > 1 ? `:p${lesson.part}` : ''}`
  const savedPos = useSavedPosition(posKey)

  const scene = scenes[sceneIdx]
  const beat = scene.beats[beatIdx]
  const state = useMemo(() => lessonState(scene, beatIdx), [scene, beatIdx])
  const plan = useMemo(() => classPlan(cert, chapter, labs, lesson.part || 1), [cert, chapter, labs, lesson.part])
  const beatKey = `${sceneIdx}-${beatIdx}-${runId}`
  const clipFor = (sIdx, bIdx, who = narrator) => {
    const sc = scenes[sIdx], bt = sc?.beats[bIdx]
    const c = bt?.say && audio && who ? audio.beats[who]?.[`${sc.id}-${bIdx}`] : null
    return c && c.h === textHash(bt.say) ? { ...c, src: `${audio.base}/${who}/${sc.id}-${bIdx}${audio.hashed ? `-${c.h}` : ''}.mp3`, key: `${who}/${sc.id}-${bIdx}` } : null
  }
  const timingFor = (sIdx, bIdx) => {
    const bt = scenes[sIdx].beats[bIdx]
    if (!bt.say) return { words: [], dur: pinSeconds(bt) }
    const c = voiceOn ? clipFor(sIdx, bIdx) : null
    if (c) return { words: c.w, dur: c.d }
    const dur = beatSeconds(bt.say, 1)
    const n = bt.say.split(/\s+/).length
    return { words: Array.from({ length: n }, (_, i) => (i * dur) / n), dur }
  }
  const pausedPos = () => { const w = beat.say && v2 ? timingFor(sceneIdx, beatIdx).words : []; let k = -1; while (k + 1 < w.length && w[k + 1] <= beatT) k++; return k }
  const pos = wordPos.k === beatKey ? wordPos.i : (playing ? 0 : pausedPos())
  const prevBullets = useMemo(() => (beatIdx > 0 ? lessonState(scene, beatIdx - 1).bullets.length : 0), [scene, beatIdx])
  const cues = useMemo(() => bulletCues(prevBullets, state.bullets, beat.say || ''), [prevBullets, state.bullets, beat.say])
  const shownBullets = pos < 0 ? state.bullets : state.bullets.slice(0, prevBullets + cues.filter(c => c <= pos).length)
  const clip = voiceOn ? clipFor(sceneIdx, beatIdx) : null
  const speaking = voiceOn && !audio && hasSpeech && !speechBroken
  const voiced = speaking || !!clip

  const timeline = useMemo(() => lessonTimeline(scenes, (s, b) => {
    const bt = scenes[s].beats[b]
    if (!bt.say) return pinSeconds(bt)
    const c = audio && narrator ? audio.beats[narrator]?.[`${scenes[s].id}-${b}`] : null
    return c && c.h === textHash(bt.say) ? c.d : beatSeconds(bt.say, 1)
  }), [scenes, audio, narrator])
  const animCues = useMemo(() => (v2 && scene.visual.kind === 'anim' ? resolveCues(scene, b => timingFor(sceneIdx, b)) : {}), [v2, scene, sceneIdx, narrator, voiceOn]) // eslint-disable-line react-hooks/exhaustive-deps
  const prevAnim = useMemo(() => {
    const ps = v2 && sceneIdx > 0 ? scenes[sceneIdx - 1] : null
    if (!ps || ps.visual.kind !== 'anim') return null
    return { scene: ps, cues: resolveCues(ps, b => timingFor(sceneIdx - 1, b)), t: timingFor(sceneIdx - 1, ps.beats.length - 1).dur }
  }, [v2, scenes, sceneIdx, narrator, voiceOn]) // eslint-disable-line react-hooks/exhaustive-deps
  const seg = timeline.segs.find(x => x.s === sceneIdx && x.b === beatIdx)
  const elapsed = phase === 'done' ? timeline.total : (seg ? seg.start + Math.min(beatT, seg.dur) : 0)
  const markers = useMemo(() => scenes.map((sc, i) => ({ t: timeline.segs.find(x => x.s === i)?.start ?? 0, title: sc.title, question: !!sc.question })), [scenes, timeline])

  useEffect(() => {
    if (!started || phase === 'done') return
    try { localStorage.setItem(posKey, String(Math.floor(elapsed))) } catch {}
  }, [Math.floor(elapsed / 5), started]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!hasSpeech) return
    const load = () => {
      const list = window.speechSynthesis.getVoices()
      setVoices(list)
      setVoiceName(v => v || pickVoice(list))
    }
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    return () => { window.speechSynthesis.removeEventListener?.('voiceschanged', load); window.speechSynthesis.cancel() }
  }, [hasSpeech])

  useEffect(() => {
    if (!playing || phase !== 'beats' || !sfxOn) return
    const show = beat.show || {}
    const timers = []
    if (v2) {
      if (!Array.isArray(beat.sfx)) return
      const from = beatT
      beat.sfx.forEach(([kind, key, delay = 0]) => {
        const c0 = cueTime(scene, animCues, beatIdx, key)
        const ct = c0 == null ? null : c0 + delay
        if (ct == null || ct < from - 0.05) return
        timers.push(setTimeout(() => playSfx(kind), Math.max(0, ((ct - from) / rate) * 1000)))
      })
      return () => timers.forEach(clearTimeout)
    }
    ;(show.packets || []).forEach(p => timers.push(setTimeout(() => playSfx('whoosh'), (p.delay || 0) * 1000)))
    if (beat.card) timers.push(setTimeout(() => playSfx('pop'), 150))
    if ((show.down && show.down.length && !(scene.beats[beatIdx - 1]?.show?.down?.length)) || beat.sfx === 'buzz') timers.push(setTimeout(() => playSfx('buzz'), 300))
    if (beat.sfx === 'whoosh') playSfx('whoosh')
    return () => timers.forEach(clearTimeout)
  }, [beatKey, playing, phase, sfxOn]) // eslint-disable-line react-hooks/exhaustive-deps

  function nextBeat() {
    if (beatIdx + 1 < scene.beats.length) { setBeatIdx(b => b + 1); setBeatT(0); return }
    if (scene.question) { setPhase('question'); setPlaying(false); return }
    if (sceneIdx + 1 < scenes.length) { setSceneIdx(s => s + 1); setBeatIdx(0); setBeatT(0); return }
    setPhase('done'); setPlaying(false)
    try { localStorage.removeItem(posKey) } catch {}
    markPartDone()
  }
  function markPartDone() {
    try { localStorage.setItem(`lesson_done:${cert}:${chapter.id}:p${lesson.part || 1}`, '1'); window.dispatchEvent(new Event('lessonprogresschange')) } catch {}
  }
  function advance() {
    if (beat.predict && phase === 'beats' && pausesOn) { setPredict({ pick: [], done: false }); setPhase('predict'); setPlaying(false); return }
    if (beat.tryit) { setPhase('tryit'); setPlaying(false); return }
    nextBeat()
  }
  const advanceRef = useRef(advance)
  useEffect(() => { advanceRef.current = advance })

  useEffect(() => {
    if (!playing || phase !== 'beats') return
    const token = ++tokenRef.current
    const timers = []
    const done = () => { if (tokenRef.current === token) advanceRef.current() }
    const silent = !beat.say
    const estContent = silent ? pinSeconds(beat) : beatSeconds(beat.say, 1)
    const words = silent ? [] : beat.say.split(/\s+/)
    const starts = []; let cpos = 0
    words.forEach(w => { starts.push(cpos); cpos += w.length + 1 })
    const seek = seekRef.current && seekRef.current.key === `${sceneIdx}-${beatIdx}` ? seekRef.current.off : 0
    const clearAll = () => timers.forEach(t => { clearTimeout(t); clearInterval(t) })
    if (clip) {
      const el = startClip(clip)
      clockRef.current = { k: beatKey, f: () => el.currentTime }
      const onTime = () => {
        if (tokenRef.current !== token) return
        const t = el.currentTime + 0.04
        let k = 0
        while (k + 1 < clip.w.length && clip.w[k + 1] <= t) k++
        setWordPos({ k: beatKey, i: k })
        setBeatT(el.currentTime)
      }
      const onEnd = () => { clearAll(); el.removeEventListener('ended', onEnd); done() }
      const onErr = () => { if (tokenRef.current === token) timers.push(setTimeout(done, (estContent / rate) * 1000)) }
      el.addEventListener('ended', onEnd)
      el.addEventListener('error', onErr)
      timers.push(setInterval(onTime, 60))
      timers.push(setTimeout(() => { if (tokenRef.current === token) done() }, ((clip.d - seek) / rate) * 1000 + 8000))
      const next = beatIdx + 1 < scene.beats.length ? clipFor(sceneIdx, beatIdx + 1) : clipFor(sceneIdx + 1, 0)
      if (next) { const p = new Audio(); p.preload = 'auto'; p.src = next.src; preloadRef.current = p }
      const tokens = tokenRef
      return () => {
        clearAll(); tokens.current++
        el.removeEventListener('ended', onEnd); el.removeEventListener('error', onErr)
        if (!seekRef.current && !el.ended && el.currentTime > 0) pausedRef.current = { key: clip.key, t: el.currentTime }
        el.pause()
      }
    }
    if (!speaking || silent) {
      seekRef.current = null
      const t0 = Date.now()
      clockRef.current = { k: beatKey, f: () => seek + ((Date.now() - t0) / 1000) * rate }
      const tick = setInterval(() => {
        if (tokenRef.current !== token) return
        const ct = seek + ((Date.now() - t0) / 1000) * rate
        setBeatT(ct)
        setWordPos({ k: beatKey, i: Math.min(words.length - 1, Math.floor((words.length * ct) / estContent)) })
      }, 120)
      timers.push(tick)
      timers.push(setTimeout(done, Math.max(0.2, (estContent - seek) / rate) * 1000))
      return clearAll
    }
    seekRef.current = null
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new window.SpeechSynthesisUtterance(beat.say)
    u.rate = rate
    const v = voices.find(x => x.name === voiceName)
    if (v) { u.voice = v; u.lang = v.lang }
    let begun = false, boundary = false
    const t0 = Date.now()
    clockRef.current = { k: beatKey, f: () => ((Date.now() - t0) / 1000) * rate }
    timers.push(setInterval(() => {
      if (tokenRef.current !== token) return
      const ct = ((Date.now() - t0) / 1000) * rate
      setBeatT(ct)
      if (!boundary) setWordPos({ k: beatKey, i: Math.min(words.length - 1, Math.floor((words.length * ct) / estContent)) })
    }, 120))
    u.onstart = () => { begun = true }
    u.onboundary = e => {
      if (tokenRef.current !== token || e.name === 'sentence') return
      boundary = true
      let k = 0
      while (k + 1 < starts.length && starts[k + 1] <= e.charIndex) k++
      setWordPos({ k: beatKey, i: k })
    }
    u.onend = () => { clearAll(); done() }
    u.onerror = e => {
      if (tokenRef.current !== token || e.error === 'interrupted' || e.error === 'canceled') return
      setSpeechBroken(true)
    }
    synth.speak(u)
    timers.push(setTimeout(() => { if (!begun && tokenRef.current === token) { synth.cancel(); setSpeechBroken(true) } }, 2500))
    timers.push(setTimeout(() => { if (tokenRef.current === token) { synth.cancel(); done() } }, (estContent / rate) * 2500 + 4000))
    const tokens = tokenRef
    return () => { clearAll(); tokens.current++; synth.cancel() }
  }, [playing, phase, sceneIdx, beatIdx, speaking, rate, voiceName, runId, clip?.key]) // eslint-disable-line react-hooks/exhaustive-deps

  function startClip(c) {
    if (!audioRef.current) audioRef.current = new Audio()
    const el = audioRef.current
    const seek = seekRef.current
    const target = seek && c.key.endsWith(`/${scenes[seek.s]?.id}-${seek.b}`) ? seek.off : null
    seekRef.current = null
    if (!el.src.endsWith(c.src)) { el.src = c.src; el.load() }
    else if (target == null && !el.paused && !el.ended) { el.playbackRate = rate; return el }
    const resume = pausedRef.current
    pausedRef.current = null
    if (target != null) el.currentTime = target
    else if (resume?.key === c.key) el.currentTime = resume.t
    else if (el.ended || el.currentTime > 0) el.currentTime = 0
    el.playbackRate = rate
    el.play().catch(err => { if (err?.name === 'NotAllowedError') setPlaying(false) })
    return el
  }
  useEffect(() => () => { audioRef.current?.pause() }, [])

  useEffect(() => {
    if (!theater) return
    const onKey = e => { if (e.key === 'Escape') setTheater(false) }
    const onFs = () => { if (!document.fullscreenElement) setTheater(false) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFs)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFs) }
  }, [theater])

  function toggleTheater() {
    if (theater) {
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
      setTheater(false)
      return
    }
    setTheater(true)
    frameRef.current?.requestFullscreen?.().catch(() => {})
  }

  function seekTo(t) {
    const target = Math.max(0, Math.min(timeline.total - 0.05, t))
    const sg = timeline.segs.find(x => target < x.start + x.dur) || timeline.segs[timeline.segs.length - 1]
    const off = Math.max(0, target - sg.start)
    seekRef.current = { key: `${sg.s}-${sg.b}`, s: sg.s, b: sg.b, off }
    pausedRef.current = null
    setSceneIdx(sg.s); setBeatIdx(sg.b); setPhase('beats'); setBeatT(off); setStarted(true)
    setWordPos({ k: '', i: -1 })
    setRunId(r => r + 1)
    if (playing && clipFor(sg.s, sg.b) && voiceOn) {
      const el = audioRef.current
      if (el) el.pause()
    }
  }
  function goScene(i) {
    const idx = Math.max(0, Math.min(scenes.length - 1, i))
    seekTo(timeline.segs.find(x => x.s === idx)?.start ?? 0)
  }
  function togglePlay() {
    if (phase === 'done') { seekTo(0); setPlaying(true); return }
    if (phase === 'question' || phase === 'tryit' || phase === 'predict') return
    setStarted(true)
    if (!playing && clip) startClip(clip)
    setPlaying(!playing)
  }
  function continueAfterTry() { setPhase('beats'); nextBeat(); setPlaying(true) }
  function continueAfterPredict() {
    if (beat.tryit) { setPhase('tryit'); return }
    setPhase('beats'); nextBeat(); setPlaying(true)
  }
  function choosePredict(i) {
    const pr = beat.predict
    if (!pr || predict.done) return
    if (pr.multi) { setPredict(p => ({ ...p, pick: p.pick.includes(i) ? p.pick.filter(x => x !== i) : [...p.pick, i] })); return }
    checkPredict([i])
  }
  function checkPredict(pick) {
    const pr = beat.predict
    const ans = pr.answer
    const right = ans == null ? null : Array.isArray(ans) ? ans.length === pick.length && ans.every(i => pick.includes(i)) : pick[0] === ans
    setPredict({ pick, done: true })
    setAnswers(a => ({ ...a, [pr.id || beatKey]: pick.map(i => pr.options[i]) }))
    if (sfxOn) playSfx(right === false ? 'tick' : right ? 'chime' : 'pop')
  }
  function checkMatch(assign) {
    const pr = beat.predict
    const right = pr.items.every((_, i) => assign[i] === pr.answer[i])
    setPredict({ pick: [], done: true, assign })
    setAnswers(a => ({ ...a, [pr.id || beatKey]: pr.items.map((it, i) => `${it} → ${pr.targets[assign[i]]}`) }))
    if (sfxOn) playSfx(right ? 'chime' : 'tick')
  }
  function afterQuestion() {
    if (sceneIdx + 1 < scenes.length) { setSceneIdx(s => s + 1); setBeatIdx(0); setBeatT(0); setPhase('beats'); setPlaying(true) } else { setPhase('done'); try { localStorage.removeItem(posKey) } catch {} markPartDone() }
  }
  function onFrameKey(e) {
    const tag = e.target?.tagName
    if (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A'].includes(tag) || e.target?.getAttribute?.('role') === 'slider') return
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); togglePlay() }
    else if (e.key === 'ArrowLeft' || e.key === 'j') { e.preventDefault(); seekTo(elapsed - (e.key === 'j' ? 10 : 5)) }
    else if (e.key === 'ArrowRight' || e.key === 'l') { e.preventDefault(); seekTo(elapsed + (e.key === 'l' ? 10 : 5)) }
  }

  const slug = chapterSlug(chapter.id)
  const pageOf = id => pageNumberOf(chapter, id)
  const readHref = scene.page ? `/study-hub/guide/${cert}/${slug}?p=${pageOf(scene.page)}` : `/study-hub/guide/${cert}/${slug}`
  const quizHref = `/study-hub/guide/${cert}/${slug}?p=${chapter.sections.length + 1}`
  const labOf = id => labs.find(l => l.id === id)
  const cardHref = card => {
    if (card.type === 'page' && card.page) return `/study-hub/guide/${cert}/${slug}?p=${pageOf(card.page)}`
    if (card.type === 'lab' && card.lab) return labOf(card.lab)?.href || null
    return null
  }
  const cardFor = card => {
    if (card.type === 'page' && !card.label && card.page) return { ...card, label: `Chapter ${chapter.id} · Page ${pageOf(card.page)}` }
    if (card.type === 'lab' && card.lab && !card.label) { const l = labOf(card.lab); return l ? { ...card, label: `Lab ${l.number}: ${labShortName(l.title).name}` } : card }
    return card
  }
  const englishVoices = voices.filter(v => /^en(-|_|$)/i.test(v.lang))
  const showTable = state.table && phase === 'beats' && scene.visual.kind === 'stage'
  const sceneNo = String(sceneIdx + 1).padStart(2, '0')
  const vis = scene.visual
  const chunks = phraseChunks(beat.say, portrait ? 8 : 9, portrait ? 72 : 90, portrait ? 40 : 0)
  const subtitle = (chunks.find(c => pos >= c.start && pos <= c.end) || chunks[0] || { text: '' }).text
  const showResume = !started && savedPos > 10 && savedPos < timeline.total - 10 && sceneIdx === 0 && beatIdx === 0

  // A narrated exam card always shows exactly what the narrator says (minus "On the exam:" or "On the exam,").
  const pinCard = b => {
    if (!b.say) return b.pin
    const text = b.say.replace(/^On the exam[:,]\s*/i, '')
    return { ...b.pin, text: text.charAt(0).toUpperCase() + text.slice(1) }
  }
  const pinLinks = scenes.flatMap(sc => sc.beats.filter(b => b.pin && b.pin.type === 'page').map(b => cardFor(pinCard(b))))
  const homeworkHref = r => r.kind === 'pages' ? `/study-hub/guide/${cert}/${slug}?p=${r.from}` : r.kind === 'lab' ? r.href : r.kind === 'quiz' ? quizHref : null
  const doneBlock = (
                  <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '18px 8px' }}>
                    <div style={{ color: 'var(--success)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>✓ Lesson complete</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '25px', fontWeight: 800, marginBottom: '14px' }}>Where to go next</div>
                    <div className="m-col" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      {nextPart && <Link href={nextPart.href} style={{ ...PRIMARY, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>▶ Next: {nextPart.label}</Link>}
                      <Link href={`/study-hub/guide/${cert}/${slug}`} style={{ ...(nextPart ? BTN : PRIMARY), textDecoration: 'none', display: 'inline-flex', alignItems: 'center', ...(nextPart ? { backgroundColor: 'var(--surface)' } : {}) }}>Read the chapter</Link>
                      <Link href={quizHref} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--surface)' }}>Take the chapter quiz</Link>
                      {firstLab && <Link href={firstLab.href} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--surface)' }}>Start Lab {firstLab.number}</Link>}
                    </div>
                    {plan.homework.length > 0 && (
                      <div style={{ marginTop: '16px' }}>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Your homework</div>
                        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {plan.homework.map((r, i) => {
                            const href = homeworkHref(r)
                            const body = <><span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{i + 1}. {r.label}</span>{(r.opens || r.sub) && <span style={{ color: 'var(--text-secondary)' }}> · {r.opens || r.sub}</span>}</>
                            return (
                              <li key={i}>
                                {href ? <Link href={href} style={{ display: 'block', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', fontSize: '15px', textDecoration: 'none' }}>{body} <span aria-hidden="true" style={{ color: 'var(--accent-blue)' }}>→</span></Link>
                                  : <div style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', fontSize: '15px' }}>{body}</div>}
                              </li>
                            )
                          })}
                        </ol>
                      </div>
                    )}
                    {pinLinks.length > 0 && (
                      <div style={{ marginTop: '16px' }}>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>From this video</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>{pinLinks.map((c, i) => <BeatCard key={i} card={c} hrefFor={cardHref} />)}</div>
                      </div>
                    )}
                  </div>
  )
  const questionBlock = scene.question && (
                  <div style={{ padding: '6px 2px', backgroundColor: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--warning)' }} className="m-pad">
                    <div style={{ color: 'var(--warning)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', margin: '10px 12px' }}>⏸ Pause and answer</div>
                    <div style={{ padding: '0 12px 12px' }}>
                      <QuestionRunner key={scene.id} questions={[toAnswerQuestion(scene.question, chapter.title)]} onDone={afterQuestion} label="Question" finishLabel={sceneIdx + 1 < scenes.length ? 'Continue the lesson →' : 'Finish'} />
                      <button onClick={afterQuestion} style={{ ...BTN, marginTop: '10px', border: 'none', color: 'var(--text-secondary)' }}>Skip this question</button>
                    </div>
                  </div>
  )
  const tryitBlock = beat.tryit && (
                  <div style={{ padding: '12px', backgroundColor: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--success)' }} className="m-pad">
                    <div style={{ color: 'var(--success)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>✋ Your turn: try it</div>
                    {beat.tryit.prompt && <p style={{ color: 'var(--text-primary)', fontSize: '16px', lineHeight: 1.5, margin: '0 0 10px' }}>{beat.tryit.prompt}</p>}
                    <div style={{ minWidth: 0 }}><GuideDiagram name={beat.tryit.diagram} /></div>
                    <div className="m-col" style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
                      <button onClick={continueAfterTry} style={PRIMARY}>▶ Continue the video</button>
                      {beat.tryit.page && <Link href={`/study-hub/guide/${cert}/${slug}?p=${pageOf(beat.tryit.page)}`} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>📖 It&apos;s also on page {pageOf(beat.tryit.page)}</Link>}
                    </div>
                  </div>
  )
  const resumeBlock = (
                  <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
                    <div style={{ color: 'var(--text-primary)', fontSize: '22px', fontWeight: 800 }}>Pick up where you left off?</div>
                    <div className="m-col" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <button onClick={() => { seekTo(savedPos); setPlaying(true) }} style={PRIMARY}>▶ Resume at {fmtTime(savedPos)}</button>
                      <button onClick={() => { setStarted(true); setPlaying(true) }} style={BTN}>Start from the beginning</button>
                    </div>
                  </div>
  )
  return (
    <div>
      <style>{LESSON_CSS}</style>
      <div ref={frameRef} onKeyDown={onFrameKey} className={theater ? 'lp-theater' : undefined} role={theater ? 'dialog' : 'region'} aria-modal={theater ? 'true' : undefined} aria-label={`Lesson: ${lesson.title}`} style={theater ? { position: 'fixed', inset: 0, zIndex: 1000, overflowY: 'auto', backgroundColor: 'var(--background)', display: 'flex', flexDirection: 'column' } : { borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: '0 12px 40px color-mix(in srgb, var(--accent-purple) 18%, transparent)', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', minHeight: '50px', backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)', flexWrap: v2 ? 'nowrap' : 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '3px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 800, letterSpacing: '0.6px', color: playing ? 'var(--error-text)' : 'var(--text-secondary)', border: `1px solid ${playing ? 'var(--error)' : 'var(--border)'}` }}>
            <span aria-hidden="true" className="lp-anim" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: playing ? 'var(--error)' : 'var(--text-secondary)', animation: playing ? 'lp-blink 1.2s ease-in-out infinite' : undefined }} />
            {playing ? 'PLAYING' : phase === 'done' ? 'FINISHED' : phase === 'question' || phase === 'tryit' || phase === 'predict' ? 'YOUR TURN' : 'PAUSED'}
          </span>
          <span className="m-hide" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700 }}>Scene {sceneIdx + 1} of {scenes.length}</span>
          <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700, minWidth: 0, ...(v2 ? { flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } : {}) }}>{phase === 'done' ? 'Lesson complete' : portrait && scene.short ? scene.short : scene.title}</span>
          {scene.page && phase !== 'done' && <Link href={readHref} aria-label={`Open chapter ${chapter.id}, page ${pageOf(scene.page)}`} style={{ marginLeft: 'auto', flex: '0 0 auto', fontSize: '13px', fontWeight: 800, color: 'var(--purple-text)', textDecoration: 'none', border: '1px solid var(--accent-purple)', borderRadius: '999px', padding: '3px 10px', whiteSpace: 'nowrap' }}>📖 <span className="m-hide">Chapter {chapter.id} · </span>p.{pageOf(scene.page)}</Link>}
        </div>

        {v2 ? (
          phase === 'question' || phase === 'tryit' ? (
            <div style={{ background: SCREEN_BG, padding: '18px 20px', flex: theater ? '1 0 auto' : undefined }} className="m-pad">{phase === 'question' ? questionBlock : tryitBlock}</div>
          ) : (
            <div style={{ flex: theater ? '1 0 auto' : undefined, display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: 'var(--background)' }}>
              <div style={{ position: 'relative', width: theater ? `min(100%, calc((100dvh - 230px) * ${portrait ? '0.8' : '1.7778'}))` : '100%', margin: '0 auto', aspectRatio: portrait ? '4 / 5' : '16 / 9', background: SCREEN_BG, overflow: 'hidden' }}>
                {(phase === 'done' || showResume || vis.kind !== 'anim') && <div aria-hidden="true" className="lp-anim" style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(color-mix(in srgb, var(--text-secondary) 22%, transparent) 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.45, animation: 'lp-drift 12s linear infinite', pointerEvents: 'none' }} />}
                {phase === 'done' || showResume ? (
                  <div style={{ position: 'absolute', inset: 0, padding: '4% 6%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}><div style={{ margin: 'auto 0' }}>{phase === 'done' ? doneBlock : resumeBlock}</div></div>
                ) : vis.kind === 'anim' ? (
                  <AnimScreen scene={scene} sceneNo={sceneNo} b={beatIdx} cues={animCues} clockRef={clockRef} frozenT={beatT} playing={playing} beatKey={beatKey} portrait={portrait} reduced={reduced} ctx={{ pageOf, answers, plan }} prev={prevAnim} />
                ) : null}
                {phase === 'beats' && !showResume && beat.pin && (
                  // pin.at 'top' | 'bottom' puts the card in the empty band so it doesn't cover what it talks about
                  <div key={`pin-${beatKey}`} className="lp-anim" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: beat.pin.at === 'top' ? 'flex-start' : beat.pin.at === 'bottom' ? 'flex-end' : 'center', justifyContent: 'center', padding: '4% 6%', background: beat.pin.at ? `linear-gradient(to ${beat.pin.at === 'top' ? 'bottom' : 'top'}, color-mix(in srgb, var(--background) 94%, transparent) 0%, color-mix(in srgb, var(--background) 90%, transparent) 45%, color-mix(in srgb, var(--background) 55%, transparent) 100%)` : 'color-mix(in srgb, var(--background) 82%, transparent)', animation: 'lp-in 0.35s ease-out', zIndex: 4 }}>
                    <div className="lp-anim" style={{ width: 'min(600px, 100%)', animation: 'lp-card 0.55s cubic-bezier(.2,.8,.2,1)', position: 'relative' }}>
                      <BeatCard card={cardFor(pinCard(beat))} hrefFor={cardHref} big />
                      <button onClick={() => advanceRef.current()} aria-label="Skip this card" style={{ ...BTN, minHeight: '32px', padding: '4px 12px', fontSize: '13px', backgroundColor: 'var(--surface)', position: 'absolute', top: '8px', right: '8px' }}>Skip ▸</button>
                    </div>
                  </div>
                )}
                {phase === 'predict' && beat.predict && (() => {
                  const pr = beat.predict
                  const ans = pr.answer
                  const isAns = i => (Array.isArray(ans) ? ans.includes(i) : ans === i)
                  const isMatch = pr.kind === 'match', isBytes = pr.kind === 'bytes'
                  const right = !predict.done || ans == null ? null : isMatch ? pr.items.every((_, i) => predict.assign?.[i] === ans[i]) : Array.isArray(ans) ? ans.length === predict.pick.length && ans.every(i => predict.pick.includes(i)) : predict.pick[0] === ans
                  return (
                    <div role="group" aria-label="Your turn: make a prediction" className="lp-anim" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: pr.at === 'top' ? 'flex-start' : pr.at === 'bottom' ? 'flex-end' : 'center', justifyContent: 'center', padding: portrait ? '3%' : '3% 5%', background: pr.at ? `linear-gradient(to ${pr.at === 'top' ? 'bottom' : 'top'}, color-mix(in srgb, var(--background) 94%, transparent) 0%, color-mix(in srgb, var(--background) 82%, transparent) 50%, transparent 85%)` : 'color-mix(in srgb, var(--background) 70%, transparent)', zIndex: 5, overflowY: 'auto', animation: 'lp-in 0.3s ease-out' }}>
                      <div style={{ width: 'min(640px, 100%)', background: 'var(--surface)', border: '2px solid var(--accent-blue)', borderRadius: '16px', padding: portrait ? '12px' : '14px 18px', boxShadow: '0 10px 30px color-mix(in srgb, var(--background) 60%, transparent)' }}>
                        <div style={{ fontSize: '12px', fontWeight: 900, color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>{isMatch ? '⚡ Your turn: match them up' : isBytes ? '⚡ Your turn: tap the bytes' : '⚡ Your turn: predict'}</div>
                        <div style={{ fontSize: portrait ? '16px' : '19px', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0 10px', lineHeight: 1.3 }}>{pr.q}</div>
                        {isMatch ? <MatchTask key={beatKey} pr={pr} done={predict.done} onCheck={checkMatch} portrait={portrait} /> : (
                        <div style={isBytes ? { display: 'grid', gridTemplateColumns: `repeat(${portrait ? 7 : 14}, minmax(0, 1fr))`, gap: portrait ? '5px' : '6px' } : { display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {pr.options.map((o, i) => {
                            const on = predict.pick.includes(i)
                            const good = predict.done && ans != null && isAns(i)
                            const bad = predict.done && on && ans != null && !isAns(i)
                            return (
                              <button key={`${i}-${o}`} onClick={() => choosePredict(i)} aria-pressed={on} disabled={predict.done} aria-label={isBytes ? `Byte ${i + 1}: ${o}` : undefined}
                                style={{ ...BTN, ...(isBytes ? { padding: '4px 0', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: portrait ? '15px' : '17px', fontWeight: 900, minHeight: '44px', textTransform: 'uppercase', outline: predict.done && isAns(i) && !on ? '2px dashed var(--success)' : undefined, outlineOffset: '-4px' } : { flex: portrait ? '1 1 45%' : '1 1 150px', minHeight: '44px', fontSize: portrait ? '15px' : '16px', fontWeight: 800 }), cursor: predict.done ? 'default' : 'pointer', backgroundColor: on ? 'color-mix(in srgb, var(--accent-blue) 18%, var(--surface))' : 'var(--background)', borderWidth: '2px', borderColor: good ? 'var(--success)' : bad ? 'var(--error)' : on ? 'var(--accent-blue)' : 'var(--border)' }}>
                                {isBytes ? o : <>{good ? '✓ ' : bad ? '✕ ' : ''}{o}</>}
                              </button>
                            )
                          })}
                        </div>)}
                        {isBytes && !predict.done && <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>{predict.pick.length} of {pr.answer.length} picked</p>}
                        {!predict.done ? (
                          <div style={{ display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'flex-end' }}>
                            {pr.multi && <button onClick={() => checkPredict(predict.pick)} disabled={!predict.pick.length} style={{ ...PRIMARY, opacity: predict.pick.length ? 1 : 0.5 }}>Check</button>}
                            <button onClick={continueAfterPredict} style={BTN}>Skip</button>
                          </div>
                        ) : (
                          <div style={{ marginTop: '10px' }}>
                            <p aria-live="polite" style={{ margin: '0 0 10px', color: 'var(--text-primary)', fontSize: portrait ? '15px' : '16px', lineHeight: 1.4 }}>
                              {right === true && <strong style={{ color: 'var(--success)' }}>Right! </strong>}
                              {right === false && <strong style={{ color: 'var(--warning)' }}>Not quite. </strong>}
                              {pr.reveal}
                            </p>
                            <button onClick={continueAfterPredict} style={PRIMARY} autoFocus>Continue ▶</button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })()}
              </div>
              {ccOn && (
                <div style={{ height: portrait ? '66px' : '74px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px 16px', backgroundColor: 'var(--background)', borderTop: '1px solid var(--border)' }}>
                  {phase === 'beats' && !showResume && beat.say && (
                    <p aria-live={voiced ? 'off' : 'polite'} style={{ margin: 0, textAlign: 'center', color: 'var(--text-primary)', fontSize: portrait ? '16px' : '19px', lineHeight: 1.35, fontWeight: 600, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: '760px', textWrap: 'balance' }}>{keepNumbersTogether(subtitle).replace(/(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])/g, '\u2011')}</p>
                  )}
                </div>
              )}
            </div>
          )
        ) : (
        <div style={{ position: 'relative', background: SCREEN_BG, padding: '18px 20px', flex: theater ? '1 0 auto' : undefined, display: theater ? 'flex' : undefined, flexDirection: 'column', justifyContent: 'center' }} className="m-pad lp-screen">
          <div aria-hidden="true" className="lp-anim" style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(color-mix(in srgb, var(--text-secondary) 22%, transparent) 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.5, animation: 'lp-drift 12s linear infinite', pointerEvents: 'none' }} />
          {phase === 'beats' && beatIdx === 0 && playing && beatT < 1.2 && !reduced && !scene.noIntro && (
            <div key={`intro-${sceneIdx}-${runId}`} aria-hidden="true" className="lp-anim" style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px', background: 'color-mix(in srgb, var(--background) 88%, transparent)', animation: 'lp-intro 1.8s ease-out forwards', pointerEvents: 'none' }}>
              <div style={{ color: 'var(--purple-text)', fontSize: '44px', fontWeight: 900, lineHeight: 1 }}>{sceneNo}</div>
              <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 800, marginTop: '8px' }}>{scene.title}</div>
            </div>
          )}

          <div className="lp-body" style={{ position: 'relative', zIndex: 1 }}>
            <div className="m-stack lp-stage" style={{ display: 'grid', gridTemplateColumns: showTable ? 'minmax(0, 2fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
              <div style={{ minWidth: 0 }}>
                {phase === 'done' ? doneBlock : phase === 'question' ? questionBlock : phase === 'tryit' ? tryitBlock : showResume ? resumeBlock : vis.kind === 'stage' ? (
                  <>
                    <Stage stage={vis.stage} state={state} animKey={`${sceneIdx}-${beatIdx}-${runId}`} reduced={reduced} maxHeight={theater ? 'calc(100vh - 340px)' : '400px'} />
                    {state.legend && <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', margin: '6px 0 0' }}>{state.legend}</p>}
                  </>
                ) : vis.kind === 'title' ? (
                  <TitleVisual kicker={vis.kicker} title={vis.title} sub={vis.sub} />
                ) : vis.kind === 'roadmap' ? (
                  <RoadmapVisual heading={vis.heading} items={vis.items} upto={state.upto} cert={cert} slug={slug} pageOf={pageOf} />
                ) : vis.kind === 'stack' ? (
                  <StackVisual key={`${sceneIdx}-${beatIdx}-${runId}`} st={state.stack || {}} />
                ) : vis.kind === 'xray' ? (
                  <XrayVisual key={`${sceneIdx}-${beatIdx}-${runId}`} x={{ title: vis.title, ...(state.xray || {}) }} />
                ) : vis.kind === 'terminal' ? (
                  <TerminalVisual key={`${sceneIdx}-${beatIdx}-${runId}`} t={{ title: vis.title, prompt: vis.prompt, ...(state.term || {}) }} />
                ) : (
                  <CardVisual heading={vis.heading} bullets={shownBullets} question={!!scene.question} icon={vis.icon} />
                )}
              </div>
              {showTable && (
                <div style={{ minWidth: 0, backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 800, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{state.table.title}</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
                    <thead><tr>{state.table.head.map(h => <th key={h} style={{ textAlign: 'left', padding: '6px 8px', color: 'var(--text-secondary)', borderBottom: '2px solid var(--border)' }}>{h}</th>)}</tr></thead>
                    <tbody>
                      {state.table.rows.length === 0
                        ? <tr><td colSpan={state.table.head.length} style={{ padding: '8px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>(empty)</td></tr>
                        : state.table.rows.map((r, i) => {
                          const fresh = state.newRow && i === state.table.rows.length - 1
                          return <tr key={`${i}-${r.join()}-${beatIdx}`} className="lp-anim" style={{ backgroundColor: fresh ? 'color-mix(in srgb, var(--success) 22%, transparent)' : 'transparent', animation: fresh ? 'lp-slide 0.5s ease-out' : undefined }}>{r.map((c, j) => <td key={j} style={{ padding: '6px 8px', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)', fontWeight: fresh ? 700 : 400 }}>{c}</td>)}</tr>
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {phase === 'beats' && !showResume && beat.card && (
              <div key={`card-${beatKey}`} style={{ marginTop: '12px' }}><BeatCard card={cardFor(beat.card)} hrefFor={cardHref} /></div>
            )}
            {phase === 'beats' && !showResume && (
              <div className="lp-cap" style={{ marginTop: '12px', padding: '12px 14px', backgroundColor: 'color-mix(in srgb, var(--background) 82%, transparent)', borderRadius: '12px', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)' }}>
                <Caption text={beat.say} wordPos={playing ? pos : -1} speaking={voiced} />
              </div>
            )}
          </div>
        </div>
        )}
        <div className="m-pad" style={{ padding: '12px 16px 14px', backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <SeekBar elapsed={elapsed} total={timeline.total} markers={markers} onSeek={seekTo} />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => seekTo(elapsed - 10)} aria-label="Back 10 seconds" style={BTN}>↺ 10</button>
            <button onClick={togglePlay} disabled={phase === 'question' || phase === 'tryit' || phase === 'predict'} style={{ ...PRIMARY, minWidth: '100px', opacity: phase === 'question' || phase === 'tryit' || phase === 'predict' ? 0.5 : 1 }}>{phase === 'done' ? '↺ Watch again' : playing ? '⏸ Pause' : elapsed < 0.5 ? '▶ Play' : '▶ Resume'}</button>
            <button onClick={() => seekTo(elapsed + 10)} aria-label="Forward 10 seconds" style={BTN}>10 ↻</button>
            <button className="m-hide" onClick={() => goScene(sceneIdx - 1)} disabled={sceneIdx === 0} aria-label="Previous scene" style={{ ...BTN, opacity: sceneIdx === 0 ? 0.5 : 1 }}>⏮</button>
            <button className="m-hide" onClick={() => goScene(sceneIdx + 1)} disabled={sceneIdx === scenes.length - 1} aria-label="Next scene" style={{ ...BTN, opacity: sceneIdx === scenes.length - 1 ? 0.5 : 1 }}>⏭</button>
            <span style={{ flex: 1 }} />
            {v2 && <button onClick={() => setCcOn(!ccOn)} aria-pressed={ccOn} aria-label="Subtitles" title="Subtitles" style={{ ...BTN, fontWeight: 800, color: ccOn ? 'var(--text-primary)' : 'var(--text-secondary)', borderColor: ccOn ? 'var(--text-primary)' : 'var(--border)' }}>CC</button>}
            <button onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-controls="lp-settings" aria-label="Settings" title="Settings" style={BTN}>⚙</button>
            <button onClick={toggleTheater} aria-pressed={theater} aria-label={theater ? 'Exit full screen' : 'Full screen'} title={theater ? 'Exit full screen' : 'Full screen'} style={BTN}>{theater ? '✕' : '⛶'}</button>
          </div>
          {menuOpen && (
            <div id="lp-settings" className="m-col" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginTop: '10px', padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--background)' }}>
              {(audio || (hasSpeech && !speechBroken)) && <button onClick={() => setVoiceOn(v => !v)} aria-pressed={voiceOn} style={BTN}>{voiceOn ? '🔊 Voice on' : '🔇 Captions only'}</button>}
              {audio && audio.voices.length > 1 && (
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px' }}>Narrator
                  <select value={narrator || ''} onChange={e => { pausedRef.current = null; setNarrator(e.target.value); setBeatT(0); setRunId(r => r + 1) }} style={FIELD}>
                    {audio.voices.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
                  </select>
                </label>
              )}
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px' }}>Speed
                <select value={rate} onChange={e => setRate(Number(e.target.value))} style={FIELD}>
                  {[0.85, 1, 1.15, 1.3, 1.5, 1.75].map(r => <option key={r} value={r}>{r}×</option>)}
                </select>
              </label>
              <button onClick={() => setSfxOn(!sfxOn)} aria-pressed={sfxOn} style={BTN}>{sfxOn ? '✨ Sound effects on' : '✨ Sound effects off'}</button>
              <button onClick={() => setPausesOn(!pausesOn)} aria-pressed={pausesOn} style={BTN}>{pausesOn ? '⚡ Pause for questions: on' : '⚡ Pause for questions: off'}</button>
              {speaking && englishVoices.length > 1 && (
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px', minWidth: 0 }}>Voice
                  <select value={voiceName} onChange={e => setVoiceName(e.target.value)} style={{ ...FIELD, width: '200px' }}>
                    {englishVoices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                  </select>
                </label>
              )}
            </div>
          )}
          <p className="lp-note" style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '10px 0 0' }}>Tip: click the bar to jump. Keys: space = play/pause, ←/→ = 5 seconds, J/L = 10 seconds.{!audio && (!hasSpeech || speechBroken) ? ' Your browser isn’t speaking aloud here, so the lesson plays as captions.' : ''}</p>
        </div>
      </div>

      {phase === 'done' && lesson.readyCheck?.length > 0 && (
        <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)', borderRadius: '12px', padding: '16px 20px', marginBottom: '14px' }}>
          <ReadyCheck items={lesson.readyCheck} chapterTitle={chapter.title} scenes={scenes} nextLabel={nextPart ? `Part ${lesson.part + 1}` : 'the chapter quiz'} onRewatch={i => { goScene(i); setPlaying(true); document.querySelector('[aria-label^="Lesson:"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }} />
        </div>
      )}

      <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 18px', marginBottom: '14px' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Chapters in this video</div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {scenes.map((s, i) => {
            const current = i === sceneIdx && phase !== 'done'
            return (
              <li key={s.id}>
                <button onClick={() => goScene(i)} aria-current={current ? 'step' : undefined}
                  style={{ ...BTN, width: '100%', textAlign: 'left', border: 'none', backgroundColor: current ? 'var(--background)' : 'transparent', color: current ? 'var(--purple-text)' : 'var(--text-primary)', fontWeight: current ? 700 : 500, display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--text-secondary)', minWidth: '44px', fontVariantNumeric: 'tabular-nums' }}>{fmtTime(markers[i].t)}</span>
                  <span style={{ flex: 1 }}>{s.question ? '⏸ ' : ''}{s.title}</span>
                  {s.page && <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>p.{pageOf(s.page)}</span>}
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <details className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 18px' }}>
        <summary style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Read the transcript (tap a line to jump there)</summary>
        {scenes.map((s, si) => (
          <div key={s.id} style={{ marginTop: '14px' }}>
            <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{s.title}</div>
            {s.beats.map((b, bi) => {
              const sg = timeline.segs.find(x => x.s === si && x.b === bi)
              const cur = si === sceneIdx && bi === beatIdx && phase === 'beats'
              return (
                <button key={bi} onClick={() => seekTo(sg.start)} style={{ display: 'flex', gap: '10px', width: '100%', textAlign: 'left', background: cur ? 'var(--background)' : 'transparent', border: 'none', borderRadius: '6px', padding: '4px 6px', cursor: 'pointer', color: cur ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6 }}>
                  <span style={{ minWidth: '44px', fontVariantNumeric: 'tabular-nums', color: 'var(--purple-text)' }}>{fmtTime(sg.start)}</span>
                  <span style={b.say ? undefined : { fontStyle: 'italic' }}>{b.say || `📌 ${b.pin?.text || ''}`}</span>
                </button>
              )
            })}
            {s.question && <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 6px 60px', fontStyle: 'italic' }}>Question: {s.question.q}</p>}
          </div>
        ))}
      </details>
    </div>
  )
}
