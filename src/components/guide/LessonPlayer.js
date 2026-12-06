'use client'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import QuestionRunner from '@/components/guide/QuestionRunner'
import { toAnswerQuestion, pageNumberOf, chapterSlug } from '@/data/guides'

const W = 600, H = 380, HOP = 0.8
const BTN = { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 12px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', minHeight: '40px' }
const PRIMARY = { ...BTN, backgroundColor: 'var(--accent-blue)', borderColor: 'var(--accent-blue)', color: '#E8E8E8' }
const FIELD = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', minHeight: '40px', maxWidth: '100%' }

export function lessonState(scene, beatIdx) {
  const s = { colors: {}, badges: {}, subs: {}, ports: [], blocked: [], down: [], hidden: [], table: null, bullets: [], legend: null }
  scene.beats.slice(0, beatIdx + 1).forEach(b => {
    const sh = b.show || {}
    if (sh.colors) s.colors = { ...s.colors, ...sh.colors }
    if (sh.badges) s.badges = { ...s.badges, ...sh.badges }
    if (sh.subs) s.subs = { ...s.subs, ...sh.subs }
    ;['ports', 'blocked', 'down', 'hidden', 'table', 'bullets', 'legend'].forEach(k => { if (sh[k] !== undefined) s[k] = sh[k] })
  })
  s.packets = scene.beats[beatIdx]?.show?.packets || []
  return s
}

export function beatSeconds(text, rate = 1) {
  const words = String(text).trim().split(/\s+/).length
  return Math.max(3, words / (2.6 * rate))
}

const noopSubscribe = () => () => {}

function useReducedMotion() {
  return useSyncExternalStore(
    cb => { const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)'); mq?.addEventListener?.('change', cb); return () => mq?.removeEventListener?.('change', cb) },
    () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
}

function Node({ n, color, badge, sub }) {
  const stroke = color || 'var(--border)'
  if (n.type === 'switch') {
    return (
      <g>
        {badge && <g><rect x={n.x - 36} y={n.y - 52} width="72" height="26" rx="13" fill="var(--success)" /><text x={n.x} y={n.y - 33} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0D0D0D">{badge}</text></g>}
        <rect x={n.x - 52} y={n.y - 21} width="104" height="42" rx="8" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
        <text x={n.x} y={n.y + 7} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-primary)">{n.label}</text>
        {n.sub && (n.subSide === 'right'
          ? <text x={n.x + 62} y={n.y + 7} textAnchor="start" fontSize="20" fill="var(--text-secondary)">{n.sub}</text>
          : <text x={n.x} y={n.y + 46} textAnchor="middle" fontSize="20" fill="var(--text-secondary)">{n.sub}</text>)}
      </g>
    )
  }
  return (
    <g>
      <rect x={n.x - 26} y={n.y - 20} width="52" height="34" rx="4" fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      {color && <rect x={n.x - 20} y={n.y - 14} width="40" height="22" rx="2" fill={color} fillOpacity="0.35" />}
      <line x1={n.x} y1={n.y + 14} x2={n.x} y2={n.y + 22} stroke={stroke} strokeWidth="3" />
      <line x1={n.x - 12} y1={n.y + 22} x2={n.x + 12} y2={n.y + 22} stroke={stroke} strokeWidth="3" />
      <text x={n.x} y={n.y + 46} textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--text-primary)">{n.label}</text>
      {sub && <text x={n.x} y={n.y + 70} textAnchor="middle" fontSize="20" fontWeight="600" fill={color || 'var(--text-secondary)'}>{sub}</text>}
    </g>
  )
}

function Stage({ stage, state, animKey, reduced }) {
  const nodes = Object.fromEntries(stage.nodes.map(n => [n.id, n]))
  const visible = stage.nodes.filter(n => !state.hidden.includes(n.id))
  const visibleIds = new Set(visible.map(n => n.id))
  const links = stage.links.filter(l => visibleIds.has(l.a) && visibleIds.has(l.b))
  const usedLinks = new Set()
  state.packets.forEach(p => p.path.slice(1).forEach((id, i) => {
    const a = p.path[i]
    const l = stage.links.find(k => (k.a === a && k.b === id) || (k.b === a && k.a === id))
    if (l) usedLinks.add(l.id)
  }))
  const portPos = (link, at) => {
    const a = nodes[link.a], b = nodes[link.b]
    const from = at === link.a ? a : b, to = at === link.a ? b : a
    const t = 0.4, x = from.x + (to.x - from.x) * t, y = from.y + (to.y - from.y) * t
    const len = Math.hypot(to.x - from.x, to.y - from.y) || 1
    const side = at === link.a ? -1 : 1
    return { x: x + side * (-(to.y - from.y) / len) * 26, y: y + side * ((to.x - from.x) / len) * 26 }
  }
  const describe = () => {
    const parts = []
    if (Object.keys(state.badges).length) parts.push(Object.entries(state.badges).map(([k, v]) => `${k} is ${v}`).join(', '))
    if (state.ports.length) parts.push('Port labels: ' + state.ports.map(p => `${p.at} toward ${(stage.links.find(l => l.id === p.link) || {}).a === p.at ? stage.links.find(l => l.id === p.link)?.b : stage.links.find(l => l.id === p.link)?.a}: ${p.text}`).join('; '))
    if (state.blocked.length) parts.push(`Blocked link: ${state.blocked.map(id => { const l = stage.links.find(k => k.id === id); return l ? `${l.a}–${l.b}` : id }).join(', ')}`)
    if (state.packets.length) parts.push('Frames moving: ' + state.packets.map(p => p.path.join(' → ') + (p.label ? ` (${p.label})` : '')).join('; '))
    return `Diagram of ${visible.map(n => n.label).join(', ')}. ${parts.join('. ')}`
  }
  return (
    <svg key={animKey} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe()} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {links.map(l => {
        const a = nodes[l.a], b = nodes[l.b]
        const blocked = state.blocked.includes(l.id), down = state.down.includes(l.id), used = usedLinks.has(l.id)
        const t = l.labelAt ?? 0.5, mx = a.x + (b.x - a.x) * t, my = a.y + (b.y - a.y) * t
        return (
          <g key={l.id}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={down ? 'var(--error)' : used ? 'var(--warning)' : 'var(--border)'} strokeWidth={l.thick ? 7 : 4} strokeOpacity={blocked ? 0.5 : 1} strokeDasharray={blocked || down ? '10 8' : undefined} />
            {down && <text x={mx} y={my + 8} textAnchor="middle" fontSize="26" fontWeight="700" fill="var(--error)">✕</text>}
            {l.label && !down && <text x={mx} y={my - 10} textAnchor="middle" fontSize="20" fill="var(--text-secondary)" paintOrder="stroke" stroke="var(--background)" strokeWidth="5">{l.label}</text>}
          </g>
        )
      })}
      {state.ports.filter(p => visibleIds.has(p.at)).map((p, i) => {
        const link = stage.links.find(l => l.id === p.link)
        if (!link) return null
        const { x, y } = portPos(link, p.at)
        const w = Math.max(44, p.text.length * 11.5 + 16)
        const tone = p.tone === 'error' ? 'var(--error)' : 'var(--accent-purple)'
        return (
          <g key={`${p.link}-${p.at}-${i}`}>
            <rect x={x - w / 2} y={y - 15} width={w} height="30" rx="15" fill="var(--background)" stroke={tone} strokeWidth="2" />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill={tone}>{p.text}</text>
          </g>
        )
      })}
      {visible.map(n => <Node key={n.id} n={n} color={state.colors[n.id]} badge={state.badges[n.id]} sub={state.subs[n.id]} />)}
      {state.packets.map((p, i) => {
        const full = p.path.map(id => nodes[id]).filter(Boolean)
        if (full.length < 2) return null
        const pts = p.stop ? [...full.slice(0, -1), { x: full[full.length - 2].x + (full[full.length - 1].x - full[full.length - 2].x) * p.stop, y: full[full.length - 2].y + (full[full.length - 1].y - full[full.length - 2].y) * p.stop }] : full
        const d = pts.map((q, k) => `${k ? 'L' : 'M'} ${q.x} ${q.y}`).join(' ')
        const color = p.color || 'var(--warning)'
        const delay = p.delay || 0
        const dur = (pts.length - 1) * HOP
        const end = pts[pts.length - 1]
        const dot = (
          <>
            <circle r="11" fill={color} stroke="var(--background)" strokeWidth="3" />
            {p.label && <text y="-17" textAnchor="middle" fontSize="20" fontWeight="700" fill={color} paintOrder="stroke" stroke="var(--background)" strokeWidth="5">{p.label}</text>}
          </>
        )
        if (reduced) return <g key={i} transform={`translate(${end.x} ${end.y})`}>{dot}</g>
        return (
          <g key={i} visibility="hidden">
            {dot}
            <set attributeName="visibility" to="visible" begin={`${delay}s`} fill="freeze" />
            <animateMotion dur={`${dur}s`} begin={`${delay}s`} fill="freeze" path={d} />
          </g>
        )
      })}
    </svg>
  )
}

function CardVisual({ heading, bullets, question }) {
  return (
    <div style={{ minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '18px 8px' }}>
      <div style={{ color: question ? 'var(--warning)' : 'var(--accent-purple)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>{question ? '⏸ Pause and answer' : 'Lesson'}</div>
      <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700, lineHeight: 1.3, marginBottom: '14px' }}>{heading}</div>
      {bullets.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: '22px' }}>
          {bullets.map((b, i) => <li key={i} style={{ color: 'var(--text-primary)', fontSize: '17px', lineHeight: 1.55, marginBottom: '8px' }}>{b}</li>)}
        </ul>
      )}
    </div>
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
  const reduced = useReducedMotion()
  const tokenRef = useRef(0)
  const hasSpeech = useSyncExternalStore(noopSubscribe, () => 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function', () => false)

  const scene = scenes[sceneIdx]
  const beat = scene.beats[beatIdx]
  const state = useMemo(() => lessonState(scene, beatIdx), [scene, beatIdx])
  const speaking = voiceOn && hasSpeech && !speechBroken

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
    const fallback = () => timers.push(setTimeout(done, est * 1000))
    if (!speaking) { fallback(); return () => timers.forEach(clearTimeout) }
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new window.SpeechSynthesisUtterance(beat.say)
    u.rate = rate
    const v = voices.find(x => x.name === voiceName)
    if (v) { u.voice = v; u.lang = v.lang }
    let started = false
    u.onstart = () => { started = true }
    u.onend = () => { timers.forEach(clearTimeout); done() }
    u.onerror = e => {
      if (tokenRef.current !== token || e.error === 'interrupted' || e.error === 'canceled') return
      setSpeechBroken(true)
    }
    synth.speak(u)
    timers.push(setTimeout(() => { if (!started && tokenRef.current === token) { synth.cancel(); setSpeechBroken(true) } }, 2500))
    timers.push(setTimeout(() => { if (tokenRef.current === token) { synth.cancel(); done() } }, est * 2500 + 4000))
    const tokens = tokenRef
    return () => { timers.forEach(clearTimeout); tokens.current++; synth.cancel() }
  }, [playing, phase, sceneIdx, beatIdx, speaking, rate, voiceName, runId]) // eslint-disable-line react-hooks/exhaustive-deps

  function goScene(i) {
    setSceneIdx(Math.max(0, Math.min(scenes.length - 1, i)))
    setBeatIdx(0)
    setPhase('beats')
  }
  function togglePlay() {
    if (phase === 'done') { goScene(0); setPlaying(true); return }
    if (phase === 'question') return
    setPlaying(p => !p)
  }
  function replayBeat() { setPhase('beats'); setRunId(r => r + 1); setPlaying(true) }
  function afterQuestion() {
    if (sceneIdx + 1 < scenes.length) { setSceneIdx(s => s + 1); setBeatIdx(0); setPhase('beats'); setPlaying(true) } else { setPhase('done') }
  }

  const slug = chapterSlug(chapter.id)
  const readHref = scene.page ? `/study-hub/guide/${cert}/${slug}?p=${pageNumberOf(chapter, scene.page)}` : `/study-hub/guide/${cert}/${slug}`
  const quizHref = `/study-hub/guide/${cert}/${slug}?p=${chapter.sections.length + 1}`
  const totalBeats = scenes.reduce((n, s) => n + s.beats.length, 0)
  const doneBeats = scenes.slice(0, sceneIdx).reduce((n, s) => n + s.beats.length, 0) + (phase === 'done' ? 0 : beatIdx + (phase === 'question' ? 1 : 0))
  const englishVoices = voices.filter(v => /^en(-|_|$)/i.test(v.lang))

  return (
    <div>
      <div className="m-pad" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '18px 20px', marginBottom: '14px' }}>
        <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: state.table && phase === 'beats' && scene.visual.kind === 'stage' ? 'minmax(0, 2fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
          <div style={{ minWidth: 0 }}>
            {phase === 'done' ? (
              <div style={{ minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '18px 8px' }}>
                <div style={{ color: 'var(--success)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>✓ Lesson complete</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700, marginBottom: '14px' }}>Where to go next</div>
                <div className="m-col" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link href={`/study-hub/guide/${cert}/${slug}`} style={{ ...PRIMARY, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Read the chapter</Link>
                  <Link href={quizHref} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Take the chapter quiz</Link>
                  {firstLab && <Link href={firstLab.href} style={{ ...BTN, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Start Lab {firstLab.number}</Link>}
                </div>
              </div>
            ) : phase === 'question' ? (
              <div style={{ padding: '6px 2px' }}>
                <div style={{ color: 'var(--warning)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>⏸ Pause and answer</div>
                <QuestionRunner key={scene.id} questions={[toAnswerQuestion(scene.question, chapter.title)]} onDone={afterQuestion} label="Question" finishLabel={sceneIdx + 1 < scenes.length ? 'Continue the lesson →' : 'Finish'} />
                <button onClick={afterQuestion} style={{ ...BTN, marginTop: '10px', border: 'none', color: 'var(--text-secondary)' }}>Skip this question</button>
              </div>
            ) : scene.visual.kind === 'stage' ? (
              <>
                <Stage stage={scene.visual.stage} state={state} animKey={`${sceneIdx}-${beatIdx}-${runId}`} reduced={reduced} />
                {state.legend && <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', margin: '6px 0 0' }}>{state.legend}</p>}
              </>
            ) : (
              <CardVisual heading={scene.visual.heading} bullets={state.bullets} question={!!scene.question} />
            )}
          </div>
          {state.table && phase === 'beats' && scene.visual.kind === 'stage' && (
            <div style={{ minWidth: 0 }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>{state.table.title}</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
                <thead><tr>{state.table.head.map(h => <th key={h} style={{ textAlign: 'left', padding: '6px 8px', color: 'var(--text-secondary)', borderBottom: '2px solid var(--border)' }}>{h}</th>)}</tr></thead>
                <tbody>
                  {state.table.rows.length === 0
                    ? <tr><td colSpan={state.table.head.length} style={{ padding: '8px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>(empty)</td></tr>
                    : state.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ padding: '6px 8px', color: 'var(--text-primary)', borderBottom: '1px solid var(--border)' }}>{c}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {phase === 'beats' && (
          <p aria-live={speaking ? 'off' : 'polite'} style={{ color: 'var(--text-primary)', fontSize: '17px', lineHeight: 1.6, margin: '14px 0 0', padding: '12px 14px', backgroundColor: 'var(--background)', borderRadius: '10px', borderLeft: '4px solid var(--accent-purple)' }}>
            {beat.say}
          </p>
        )}

        <div role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={totalBeats} aria-valuenow={phase === 'done' ? totalBeats : doneBeats} style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', margin: '14px 0 12px', overflow: 'hidden' }}>
          <div style={{ width: `${((phase === 'done' ? totalBeats : doneBeats) / totalBeats) * 100}%`, height: '100%', backgroundColor: 'var(--accent-purple)', transition: 'width 0.3s' }} />
        </div>

        <div className="m-wrap" style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => goScene(sceneIdx - 1)} disabled={sceneIdx === 0} aria-label="Previous scene" style={{ ...BTN, opacity: sceneIdx === 0 ? 0.5 : 1 }}>⏮</button>
          <button onClick={togglePlay} disabled={phase === 'question'} style={{ ...PRIMARY, minWidth: '110px', opacity: phase === 'question' ? 0.5 : 1 }}>{phase === 'done' ? '↺ Watch again' : playing ? '⏸ Pause' : sceneIdx === 0 && beatIdx === 0 ? '▶ Play' : '▶ Resume'}</button>
          <button onClick={() => goScene(sceneIdx + 1)} disabled={sceneIdx === scenes.length - 1} aria-label="Next scene" style={{ ...BTN, opacity: sceneIdx === scenes.length - 1 ? 0.5 : 1 }}>⏭</button>
          <button onClick={replayBeat} disabled={phase !== 'beats'} aria-label="Replay this part" style={{ ...BTN, opacity: phase !== 'beats' ? 0.5 : 1 }}>↺</button>
          {hasSpeech && !speechBroken && <button onClick={() => setVoiceOn(v => !v)} aria-pressed={voiceOn} style={BTN}>{voiceOn ? '🔊 Voice on' : '🔇 Captions only'}</button>}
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
        {(!hasSpeech || speechBroken) && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '10px 0 0' }}>Your browser isn&apos;t speaking aloud here, so the lesson plays as captions. Each part moves on automatically; use Speed to slow it down.</p>
        )}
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
