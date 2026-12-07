'use client'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import QuestionRunner from '@/components/guide/QuestionRunner'
import { toAnswerQuestion, pageNumberOf, chapterSlug } from '@/data/guides'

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
  const s = { colors: {}, badges: {}, subs: {}, ports: [], blocked: [], down: [], hidden: [], table: null, bullets: [], legend: null }
  scene.beats.slice(0, beatIdx + 1).forEach(b => {
    const sh = b.show || {}
    if (sh.colors) s.colors = { ...s.colors, ...sh.colors }
    if (sh.badges) s.badges = { ...s.badges, ...sh.badges }
    if (sh.subs) s.subs = { ...s.subs, ...sh.subs }
    ;['ports', 'blocked', 'down', 'hidden', 'table', 'bullets', 'legend'].forEach(k => { if (sh[k] !== undefined) s[k] = sh[k] })
  })
  const cur = scene.beats[beatIdx]?.show || {}
  s.packets = cur.packets || []
  s.callouts = cur.callouts || []
  s.flash = cur.flash || []
  s.newRow = !!cur.table && (scene.beats[beatIdx - 1]?.show?.table?.rows?.length ?? 0) < (cur.table.rows?.length ?? 0)
  return s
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

const box = n => n.type === 'switch' ? (n.wide ? { hw: n.wide / 2, hh: 30 } : { hw: 54, hh: 23 }) : { hw: 30, hh: 24 }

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
        {badge && <g><rect x={n.x - 38} y={n.y - 56} width="76" height="28" rx="14" fill="var(--success)" /><text x={n.x} y={n.y - 36} textAnchor="middle" fontSize="18" fontWeight="800" fill="#0D0D0D">{badge}</text></g>}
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

export default function LessonPlayer({ lesson, chapter, cert, firstLab }) {
  const scenes = lesson.scenes
  const [sceneIdx, setSceneIdx] = useState(0)
  const [beatIdx, setBeatIdx] = useState(0)
  const [phase, setPhase] = useState('beats')
  const [playing, setPlaying] = useState(false)
  const [voiceOn, setVoiceOn] = useState(true)
  const [rate, setRate] = useState(1)
  const [voices, setVoices] = useState([])
  const [voiceName, setVoiceName] = useState('')
  const [speechBroken, setSpeechBroken] = useState(false)
  const [runId, setRunId] = useState(0)
  const [wordPos, setWordPos] = useState({ k: '', i: -1 })
  const [theater, setTheater] = useState(false)
  const frameRef = useRef(null)
  const reduced = useReducedMotion()
  const tokenRef = useRef(0)
  const hasSpeech = useSyncExternalStore(noopSubscribe, () => 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function', () => false)
  const audio = lesson.audio || null
  const [narrator, setNarrator] = useNarrator(audio)
  const audioRef = useRef(null)
  const preloadRef = useRef(null)
  const pausedRef = useRef(null)

  const scene = scenes[sceneIdx]
  const beat = scene.beats[beatIdx]
  const state = useMemo(() => lessonState(scene, beatIdx), [scene, beatIdx])
  const beatKey = `${sceneIdx}-${beatIdx}-${runId}`
  const pos = wordPos.k === beatKey ? wordPos.i : (playing ? 0 : -1)
  const prevBullets = useMemo(() => (beatIdx > 0 ? lessonState(scene, beatIdx - 1).bullets.length : 0), [scene, beatIdx])
  const cues = useMemo(() => bulletCues(prevBullets, state.bullets, beat.say), [prevBullets, state.bullets, beat.say])
  const shownBullets = pos < 0 ? state.bullets : state.bullets.slice(0, prevBullets + cues.filter(c => c <= pos).length)
  const clipFor = (sIdx, bIdx) => {
    const sc = scenes[sIdx], bt = sc?.beats[bIdx]
    const c = bt && audio && narrator ? audio.beats[narrator]?.[`${sc.id}-${bIdx}`] : null
    return c && c.h === textHash(bt.say) ? { ...c, src: `${audio.base}/${narrator}/${sc.id}-${bIdx}.mp3`, key: `${narrator}/${sc.id}-${bIdx}` } : null
  }
  const clip = voiceOn ? clipFor(sceneIdx, beatIdx) : null
  const speaking = voiceOn && !audio && hasSpeech && !speechBroken
  const voiced = speaking || !!clip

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

  function advance() {
    if (beatIdx + 1 < scene.beats.length) { setBeatIdx(b => b + 1); return }
    if (scene.question) { setPhase('question'); setPlaying(false); return }
    if (sceneIdx + 1 < scenes.length) { setSceneIdx(s => s + 1); setBeatIdx(0); return }
    setPhase('done'); setPlaying(false)
  }
  const advanceRef = useRef(advance)
  useEffect(() => { advanceRef.current = advance })

  useEffect(() => {
    if (!playing || phase !== 'beats') return
    const token = ++tokenRef.current
    const timers = []
    const done = () => { if (tokenRef.current === token) advanceRef.current() }
    const est = beatSeconds(beat.say, rate)
    const words = beat.say.split(/\s+/)
    const starts = []; let pos = 0
    words.forEach(w => { starts.push(pos); pos += w.length + 1 })
    const t0 = Date.now()
    let boundary = false
    const tick = setInterval(() => {
      if (tokenRef.current !== token || boundary) return
      setWordPos({ k: beatKey, i: Math.min(words.length - 1, Math.floor(words.length * ((Date.now() - t0) / 1000) / est)) })
    }, 120)
    timers.push(tick)
    const clearAll = () => timers.forEach(t => { clearTimeout(t); clearInterval(t) })
    if (clip) {
      boundary = true
      const el = startClip(clip)
      const onTime = () => {
        if (tokenRef.current !== token) return
        const t = el.currentTime + 0.04
        let k = 0
        while (k + 1 < clip.w.length && clip.w[k + 1] <= t) k++
        setWordPos({ k: beatKey, i: k })
      }
      const onEnd = () => { clearAll(); el.removeEventListener('ended', onEnd); done() }
      const onErr = () => { if (tokenRef.current === token) timers.push(setTimeout(done, est * 1000)) }
      el.addEventListener('ended', onEnd)
      el.addEventListener('error', onErr)
      timers.push(setInterval(onTime, 60))
      timers.push(setTimeout(() => { if (tokenRef.current === token) done() }, (clip.d / rate) * 1000 + 8000))
      const next = beatIdx + 1 < scene.beats.length ? clipFor(sceneIdx, beatIdx + 1) : clipFor(sceneIdx + 1, 0)
      if (next) { const p = new Audio(); p.preload = 'auto'; p.src = next.src; preloadRef.current = p }
      const tokens = tokenRef
      return () => {
        clearAll(); tokens.current++
        el.removeEventListener('ended', onEnd); el.removeEventListener('error', onErr)
        if (!el.ended && el.currentTime > 0) pausedRef.current = { key: clip.key, t: el.currentTime }
        el.pause()
      }
    }
    if (!speaking) { timers.push(setTimeout(done, est * 1000)); return clearAll }
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new window.SpeechSynthesisUtterance(beat.say)
    u.rate = rate
    const v = voices.find(x => x.name === voiceName)
    if (v) { u.voice = v; u.lang = v.lang }
    let started = false
    u.onstart = () => { started = true }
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
    timers.push(setTimeout(() => { if (!started && tokenRef.current === token) { synth.cancel(); setSpeechBroken(true) } }, 2500))
    timers.push(setTimeout(() => { if (tokenRef.current === token) { synth.cancel(); done() } }, est * 2500 + 4000))
    const tokens = tokenRef
    return () => { clearAll(); tokens.current++; synth.cancel() }
  }, [playing, phase, sceneIdx, beatIdx, speaking, rate, voiceName, runId, clip?.key]) // eslint-disable-line react-hooks/exhaustive-deps

  function startClip(c) {
    if (!audioRef.current) audioRef.current = new Audio()
    const el = audioRef.current
    if (el.src.endsWith(c.src) && !el.paused && !el.ended) { el.playbackRate = rate; return el }
    if (!el.src.endsWith(c.src)) { el.src = c.src; el.load() }
    const resume = pausedRef.current
    pausedRef.current = null
    if (resume?.key === c.key) el.currentTime = resume.t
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

  function goScene(i) {
    setSceneIdx(Math.max(0, Math.min(scenes.length - 1, i)))
    setBeatIdx(0)
    setPhase('beats')
    setWordPos({ k: '', i: -1 })
  }
  function togglePlay() {
    if (phase === 'done') { goScene(0); setPlaying(true); return }
    if (phase === 'question') return
    if (!playing && clip) startClip(clip)
    setPlaying(!playing)
  }
  function replayBeat() { pausedRef.current = null; if (clip) { audioRef.current && (audioRef.current.currentTime = 0); startClip(clip) } setPhase('beats'); setRunId(r => r + 1); setPlaying(true) }
  function afterQuestion() {
    if (sceneIdx + 1 < scenes.length) { setSceneIdx(s => s + 1); setBeatIdx(0); setPhase('beats'); setPlaying(true) } else { setPhase('done') }
  }

  const slug = chapterSlug(chapter.id)
  const readHref = scene.page ? `/study-hub/guide/${cert}/${slug}?p=${pageNumberOf(chapter, scene.page)}` : `/study-hub/guide/${cert}/${slug}`
  const quizHref = `/study-hub/guide/${cert}/${slug}?p=${chapter.sections.length + 1}`
  const totalBeats = scenes.reduce((n, s) => n + s.beats.length, 0)
  const doneBeats = scenes.slice(0, sceneIdx).reduce((n, s) => n + s.beats.length, 0) + (phase === 'done' ? 0 : beatIdx + (phase === 'question' ? 1 : 0))
  const englishVoices = voices.filter(v => /^en(-|_|$)/i.test(v.lang))
  const showTable = state.table && phase === 'beats' && scene.visual.kind === 'stage'
  const sceneNo = String(sceneIdx + 1).padStart(2, '0')

  return (
    <div>
      <style>{LESSON_CSS}</style>
      <div ref={frameRef} className={theater ? 'lp-theater' : undefined} role={theater ? 'dialog' : undefined} aria-modal={theater ? 'true' : undefined} aria-label={theater ? `Lesson: ${lesson.title}` : undefined} style={theater ? { position: 'fixed', inset: 0, zIndex: 1000, overflowY: 'auto', backgroundColor: 'var(--background)', display: 'flex', flexDirection: 'column' } : { borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: '0 12px 40px color-mix(in srgb, var(--accent-purple) 18%, transparent)', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '3px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 800, letterSpacing: '0.6px', color: playing ? 'var(--error)' : 'var(--text-secondary)', border: `1px solid ${playing ? 'var(--error)' : 'var(--border)'}` }}>
            <span aria-hidden="true" className="lp-anim" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: playing ? 'var(--error)' : 'var(--text-secondary)', animation: playing ? 'lp-blink 1.2s ease-in-out infinite' : undefined }} />
            {playing ? 'PLAYING' : phase === 'done' ? 'FINISHED' : phase === 'question' ? 'YOUR TURN' : 'PAUSED'}
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700 }}>Scene {sceneIdx + 1} of {scenes.length}</span>
          <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700, minWidth: 0 }}>{phase === 'done' ? 'Lesson complete' : scene.title}</span>
        </div>

        <div style={{ position: 'relative', background: SCREEN_BG, padding: '18px 20px', flex: theater ? '1 0 auto' : undefined, display: theater ? 'flex' : undefined, flexDirection: 'column', justifyContent: 'center' }} className="m-pad lp-screen">
          <div aria-hidden="true" className="lp-anim" style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(color-mix(in srgb, var(--text-secondary) 22%, transparent) 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.5, animation: 'lp-drift 12s linear infinite', pointerEvents: 'none' }} />
          {phase === 'beats' && !reduced && (
            <div key={`intro-${sceneIdx}`} aria-hidden="true" className="lp-anim" style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px', background: 'color-mix(in srgb, var(--background) 88%, transparent)', animation: 'lp-intro 1.8s ease-out forwards', pointerEvents: 'none' }}>
              <div style={{ color: 'var(--accent-purple)', fontSize: '44px', fontWeight: 900, lineHeight: 1 }}>{sceneNo}</div>
              <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 800, marginTop: '8px' }}>{scene.title}</div>
            </div>
          )}

          <div className="lp-body" style={{ position: 'relative', zIndex: 1 }}>
            <div className="m-stack lp-stage" style={{ display: 'grid', gridTemplateColumns: showTable ? 'minmax(0, 2fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
              <div style={{ minWidth: 0 }}>
                {phase === 'done' ? (
                  <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '18px 8px' }}>
                    <div style={{ color: 'var(--success)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>✓ Lesson complete</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '25px', fontWeight: 800, marginBottom: '14px' }}>Where to go next</div>
                    <div className="m-col" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <Link href={`/study-hub/guide/${cert}/${slug}`} style={{ ...PRIMARY, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Read the chapter</Link>
                      <Link href={quizHref} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--surface)' }}>Take the chapter quiz</Link>
                      {firstLab && <Link href={firstLab.href} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', backgroundColor: 'var(--surface)' }}>Start Lab {firstLab.number}</Link>}
                    </div>
                  </div>
                ) : phase === 'question' ? (
                  <div style={{ padding: '6px 2px', backgroundColor: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--warning)' }} className="m-pad">
                    <div style={{ color: 'var(--warning)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', margin: '10px 12px' }}>⏸ Pause and answer</div>
                    <div style={{ padding: '0 12px 12px' }}>
                      <QuestionRunner key={scene.id} questions={[toAnswerQuestion(scene.question, chapter.title)]} onDone={afterQuestion} label="Question" finishLabel={sceneIdx + 1 < scenes.length ? 'Continue the lesson →' : 'Finish'} />
                      <button onClick={afterQuestion} style={{ ...BTN, marginTop: '10px', border: 'none', color: 'var(--text-secondary)' }}>Skip this question</button>
                    </div>
                  </div>
                ) : scene.visual.kind === 'stage' ? (
                  <>
                    <Stage stage={scene.visual.stage} state={state} animKey={`${sceneIdx}-${beatIdx}-${runId}`} reduced={reduced} maxHeight={theater ? 'calc(100vh - 300px)' : undefined} />
                    {state.legend && <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', margin: '6px 0 0' }}>{state.legend}</p>}
                  </>
                ) : (
                  <CardVisual heading={scene.visual.heading} bullets={shownBullets} question={!!scene.question} icon={scene.visual.icon} />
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

            {phase === 'beats' && (
              <div className="lp-cap" style={{ marginTop: '14px', padding: '12px 14px', backgroundColor: 'color-mix(in srgb, var(--background) 82%, transparent)', borderRadius: '12px', border: '1px solid var(--border)', borderLeft: '4px solid var(--accent-purple)' }}>
                <Caption text={beat.say} wordPos={playing ? pos : -1} speaking={voiced} />
              </div>
            )}
          </div>
        </div>

        <div className="m-pad" style={{ padding: '12px 16px 14px', backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <div role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={totalBeats} aria-valuenow={phase === 'done' ? totalBeats : doneBeats} style={{ display: 'flex', gap: '3px', height: '6px', marginBottom: '12px' }}>
            {scenes.map((s, i) => {
              const fill = i < sceneIdx || phase === 'done' ? 1 : i > sceneIdx ? 0 : (phase === 'question' ? 1 : (beatIdx + 1) / s.beats.length)
              return <div key={s.id} style={{ flex: s.beats.length, backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ width: `${fill * 100}%`, height: '100%', backgroundColor: s.question ? 'var(--warning)' : 'var(--accent-purple)', transition: 'width 0.3s' }} /></div>
            })}
          </div>
          <div className="m-wrap" style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => goScene(sceneIdx - 1)} disabled={sceneIdx === 0} aria-label="Previous scene" style={{ ...BTN, opacity: sceneIdx === 0 ? 0.5 : 1 }}>⏮</button>
            <button onClick={togglePlay} disabled={phase === 'question'} style={{ ...PRIMARY, minWidth: '110px', opacity: phase === 'question' ? 0.5 : 1 }}>{phase === 'done' ? '↺ Watch again' : playing ? '⏸ Pause' : sceneIdx === 0 && beatIdx === 0 ? '▶ Play' : '▶ Resume'}</button>
            <button onClick={() => goScene(sceneIdx + 1)} disabled={sceneIdx === scenes.length - 1} aria-label="Next scene" style={{ ...BTN, opacity: sceneIdx === scenes.length - 1 ? 0.5 : 1 }}>⏭</button>
            <button onClick={replayBeat} disabled={phase !== 'beats'} aria-label="Replay this part" style={{ ...BTN, opacity: phase !== 'beats' ? 0.5 : 1 }}>↺</button>
            {(audio || (hasSpeech && !speechBroken)) && <button onClick={() => setVoiceOn(v => !v)} aria-pressed={voiceOn} style={BTN}>{voiceOn ? '🔊 Voice on' : '🔇 Captions only'}</button>}
            {audio && audio.voices.length > 1 && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px' }}>Voice
                <select value={narrator || ''} onChange={e => { pausedRef.current = null; setNarrator(e.target.value) }} style={FIELD}>
                  {audio.voices.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
                </select>
              </label>
            )}
            <button onClick={toggleTheater} aria-pressed={theater} style={BTN}>{theater ? '✕ Exit full screen' : '⛶ Full screen'}</button>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px' }}>Speed
              <select value={rate} onChange={e => setRate(Number(e.target.value))} style={FIELD}>
                {[0.85, 1, 1.15, 1.3, 1.5].map(r => <option key={r} value={r}>{r}×</option>)}
              </select>
            </label>
            {speaking && englishVoices.length > 1 && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px', minWidth: 0 }}>Voice
                <select value={voiceName} onChange={e => setVoiceName(e.target.value)} style={{ ...FIELD, width: '200px' }}>
                  {englishVoices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                </select>
              </label>
            )}
          </div>
          {!audio && (!hasSpeech || speechBroken) && (
            <p className="lp-note" style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '10px 0 0' }}>Your browser isn&apos;t speaking aloud here, so the lesson plays as captions. Each part moves on automatically; use Speed to slow it down.</p>
          )}
        </div>
      </div>

      <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 18px', marginBottom: '14px' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Scenes</div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {scenes.map((s, i) => {
            const current = i === sceneIdx && phase !== 'done'
            return (
              <li key={s.id}>
                <button onClick={() => { goScene(i); setPlaying(false) }} aria-current={current ? 'step' : undefined}
                  style={{ ...BTN, width: '100%', textAlign: 'left', border: 'none', backgroundColor: current ? 'var(--background)' : 'transparent', color: current ? 'var(--accent-purple)' : 'var(--text-primary)', fontWeight: current ? 700 : 500, display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--text-secondary)', minWidth: '22px' }}>{i + 1}.</span>
                  <span>{s.question ? '⏸ ' : ''}{s.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
        {phase === 'beats' && <Link href={readHref} style={{ display: 'inline-block', marginTop: '10px', color: 'var(--accent-blue)', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Read this part in the chapter →</Link>}
      </div>

      <details className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 18px' }}>
        <summary style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Read the full transcript</summary>
        {scenes.map(s => (
          <div key={s.id} style={{ marginTop: '14px' }}>
            <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{s.title}</div>
            {s.beats.map((b, i) => <p key={i} style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 6px' }}>{b.say}</p>)}
            {s.question && <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 6px', fontStyle: 'italic' }}>Question: {s.question.q}</p>}
          </div>
        ))}
      </details>
    </div>
  )
}
