'use client'
import Link from 'next/link'

export const LAYER_NAMES = { 7: 'Application', 6: 'Presentation', 5: 'Session', 4: 'Transport', 3: 'Network', 2: 'Data link', 1: 'Physical' }
export const LAYER_PDU = { 7: 'Data', 6: 'Data', 5: 'Data', 4: 'Segment', 3: 'Packet', 2: 'Frame', 1: 'Bits' }
export function layerColor(n) {
  if (n >= 5) return 'var(--warning)'
  if (n === 4) return 'var(--success)'
  if (n === 3) return 'var(--accent-purple)'
  if (n === 2) return 'var(--accent-blue)'
  return 'var(--text-secondary)'
}
const tint = (c, pct = 18) => `color-mix(in srgb, ${c} ${pct}%, var(--surface))`

export function TitleVisual({ kicker, title, sub }) {
  return (
    <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '24px 8px' }}>
      {kicker && <div className="lp-anim" style={{ color: 'var(--purple-text)', fontSize: '14px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', animation: 'lp-pop 0.6s ease-out' }}>{kicker}</div>}
      <div className="lp-anim" style={{ color: 'var(--text-primary)', fontSize: 'clamp(28px, 6vw, 46px)', fontWeight: 900, lineHeight: 1.1, margin: '10px 0', animation: 'lp-rise 0.8s ease-out' }}>{title}</div>
      {sub && <div className="lp-anim" style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: 1.5, maxWidth: '520px', animation: 'lp-rise 1.1s ease-out' }}>{sub}</div>}
    </div>
  )
}

export function RoadmapVisual({ heading, items, upto, cert, slug, pageOf }) {
  const shown = items.slice(0, upto ?? items.length)
  return (
    <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '18px 4px' }}>
      <div style={{ color: 'var(--purple-text)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>Roadmap</div>
      <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 800, marginBottom: '14px' }}>{heading}</div>
      <ol className="m-stack" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
        {shown.map((it, i) => {
          const p = pageOf(it.page)
          return (
            <li key={it.page + i} className="lp-anim" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: '10px', backgroundColor: i === shown.length - 1 ? tint('var(--accent-purple)', 22) : 'var(--surface)', border: `1px solid ${i === shown.length - 1 ? 'var(--accent-purple)' : 'var(--border)'}`, animation: i === shown.length - 1 ? 'lp-slide 0.45s ease-out' : undefined }}>
              <Link href={`/study-hub/guide/${cert}/${slug}?p=${p}`} style={{ flex: '0 0 auto', fontSize: '13px', fontWeight: 800, color: 'var(--purple-text)', textDecoration: 'none', border: '1px solid var(--accent-purple)', borderRadius: '999px', padding: '2px 8px' }} aria-label={`Open page ${p} of the chapter`}>📖 p.{p}</Link>
              <span style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 600, lineHeight: 1.35 }}>{it.label}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// OSI stack with an envelope that grows (encapsulation) or shrinks (decapsulation) beside it.
export function StackVisual({ st }) {
  const active = new Set(st.active || [])
  const labels = st.labels || {}
  const wrap = st.wrap || []
  return (
    <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: wrap.length ? 'minmax(0, 1fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '18px', alignItems: 'center', minHeight: '300px', padding: '8px 0' }}>
      <div role="img" aria-label={`OSI model. Highlighted: ${[...active].map(n => `layer ${n} ${LAYER_NAMES[n]}`).join(', ') || 'none'}.`} style={{ display: 'flex', flexDirection: 'column', gap: '5px', maxWidth: '460px', width: '100%', margin: '0 auto' }}>
        {[7, 6, 5, 4, 3, 2, 1].map(n => {
          const on = active.has(n)
          const dim = active.size > 0 && !on
          const c = layerColor(n)
          return (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '7px 12px', borderRadius: '10px', border: `2px solid ${on ? c : 'var(--border)'}`, backgroundColor: on ? tint(c, 26) : 'var(--surface)', opacity: dim ? 0.45 : 1, transform: on ? 'translateX(6px)' : 'none', transition: 'all 0.45s cubic-bezier(.2,.8,.2,1)' }}>
              <span style={{ width: '28px', height: '28px', flex: '0 0 28px', borderRadius: '8px', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '15px', color: 'var(--text-primary)', border: `2px solid ${c}` }}>{n}</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: '16px', flex: 1 }}>{LAYER_NAMES[n]}</span>
              {labels[n] && <span className="lp-anim" style={{ color: 'var(--text-primary)', fontSize: '13px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', border: `1px solid ${c}`, animation: 'lp-pop 0.4s ease-out' }}>{labels[n]}</span>}
            </div>
          )
        })}
      </div>
      {wrap.length > 0 && (
        <div style={{ minWidth: 0 }}>
          {st.pdu && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px', textAlign: 'center' }}>Now called a <span style={{ color: 'var(--text-primary)' }}>{st.pdu}</span></div>}
          <div role="img" aria-label={`The data now carries: ${wrap.map(w => w.t).join(', ')}.`} style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', flexWrap: 'wrap', gap: '3px' }}>
            {wrap.map((w, i) => (
              <div key={`${w.t}-${i}`} className="lp-anim" style={{ padding: '14px 10px', minWidth: w.data ? '90px' : '54px', borderRadius: '8px', textAlign: 'center', fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', border: `2px solid ${w.layer ? layerColor(w.layer) : 'var(--text-primary)'}`, backgroundColor: w.layer ? tint(layerColor(w.layer), 28) : 'var(--background)', animation: w.fresh ? 'lp-wrap 0.6s cubic-bezier(.2,.8,.2,1)' : undefined }}>{w.t}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Wireshark-style decode of a frame: grouped by layer, newest row slides in, the highlighted row glows.
export function XrayVisual({ x }) {
  const groups = []
  for (const r of x.rows || []) {
    const g = groups.find(gr => gr.layer === r.layer)
    if (g) g.rows.push(r); else groups.push({ layer: r.layer, title: r.group, rows: [r] })
  }
  const bytes = x.bytes || []
  const totalB = bytes.reduce((n, b) => n + b.n, 0) || 1
  return (
    <div className="lp-anim" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px', padding: '8px 0', animation: x.enter ? 'lp-zoom 0.7s cubic-bezier(.2,.8,.2,1)' : undefined }}>
      <div style={{ color: 'var(--purple-text)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px' }}>🔍 {x.title || 'X-ray: inside the frame'}</div>
      {bytes.length > 0 && (
        <div role="img" aria-label={`Frame layout: ${bytes.map(b => `${b.t} ${b.n} bytes`).join(', ')}`} style={{ display: 'flex', gap: '2px', borderRadius: '8px', overflow: 'hidden' }}>
          {bytes.map((b, i) => (
            <div key={i} title={`${b.t}: ${b.n} bytes`} style={{ flex: `${Math.max(b.n, totalB * 0.08)} 1 0`, padding: '8px 4px', fontSize: '12px', fontWeight: 800, textAlign: 'center', color: 'var(--text-primary)', backgroundColor: tint(layerColor(b.layer), b.layer === x.hiLayer ? 55 : 25), border: `2px solid ${b.layer === x.hiLayer ? layerColor(b.layer) : 'transparent'}`, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{b.t}</div>
          ))}
        </div>
      )}
      <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '14px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '10px', padding: '10px 12px', overflowX: 'auto' }}>
        {groups.map(g => (
          <div key={g.layer} style={{ marginBottom: '6px' }}>
            <div style={{ color: layerColor(g.layer), fontWeight: 800 }}>▾ {g.title || `Layer ${g.layer}`}</div>
            {g.rows.map((r, i) => {
              const hi = r.field === x.hi
              return (
                <div key={r.field} className="lp-anim" style={{ display: 'flex', gap: '10px', padding: '3px 8px 3px 18px', borderRadius: '6px', backgroundColor: hi ? tint(layerColor(g.layer), 35) : 'transparent', outline: hi ? `2px solid ${layerColor(g.layer)}` : 'none', animation: r.fresh ? 'lp-slide 0.45s ease-out' : undefined, flexWrap: 'wrap', rowGap: '0' }}>
                  <span style={{ color: 'var(--text-secondary)', minWidth: '150px' }}>{r.field}:</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{r.value}</span>
                  {r.note && hi && <span style={{ color: 'var(--purple-text)', fontFamily: 'inherit' }}>← {r.note}</span>}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

// A terminal that types each new command; output lines fade in after it.
export function TerminalVisual({ t }) {
  const lines = t.lines || []
  return (
    <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '8px 0' }}>
      <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)', backgroundColor: 'var(--background)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
          {['var(--error)', 'var(--warning)', 'var(--success)'].map(c => <span key={c} aria-hidden="true" style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: c, opacity: 0.8 }} />)}
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 700, marginLeft: '8px' }}>{t.title || 'Terminal'}</span>
        </div>
        <pre style={{ margin: 0, padding: '12px 14px', fontSize: '15px', lineHeight: 1.55, color: 'var(--text-primary)', overflowX: 'auto', whiteSpace: 'pre' }}>
          {lines.map((l, i) => l.c != null
            ? <div key={i}><span style={{ color: 'var(--success)' }}>{t.prompt || 'C:\\>'}</span> <span className="lp-anim" style={{ display: 'inline-block', verticalAlign: 'bottom', overflow: 'hidden', whiteSpace: 'pre', animation: l.fresh ? `lp-type ${Math.max(0.6, l.c.length * 0.05)}s steps(${Math.max(1, l.c.length)}, end)` : undefined }}>{l.c}</span></div>
            : <div key={i} className="lp-anim" style={{ color: l.tone === 'error' ? 'var(--error-text)' : l.tone === 'good' ? 'var(--success)' : 'var(--text-secondary)', opacity: l.fresh ? 0 : 1, animation: l.fresh ? `lp-fade 0.4s ease-out ${l.delay ?? 0.8}s forwards` : undefined }}>{l.o}</div>)}
        </pre>
      </div>
    </div>
  )
}

const CARD_STYLE = {
  page: { icon: '📖', label: 'In the chapter', c: 'var(--accent-purple)' },
  lab: { icon: '🧪', label: 'Try it in Packet Tracer', c: 'var(--success)' },
  exam: { icon: '🎯', label: 'On the exam', c: 'var(--warning)' },
  ask: { icon: '❓', label: 'Here\'s the question', c: 'var(--accent-blue)' },
  term: { icon: '🔤', label: 'New term', c: 'var(--accent-purple)' },
  story: { icon: '📜', label: 'A bit of history', c: 'var(--warning)' },
}

// Overlay cards that point back to the chapter and labs, flag exam traps, and set up questions.
export function BeatCard({ card, hrefFor, big }) {
  const s = CARD_STYLE[card.type] || CARD_STYLE.page
  const href = hrefFor(card)
  const body = (
    <>
      <span aria-hidden="true" style={{ fontSize: '22px', flex: '0 0 auto' }}>{s.icon}</span>
      <span style={{ minWidth: 0 }}>
        <span style={{ display: 'block', color: s.c === 'var(--accent-purple)' ? 'var(--purple-text)' : s.c, fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.7px', paddingRight: big ? '64px' : 0 }}>{card.label || s.label}</span>
        {card.type === 'term'
          ? <span style={{ display: 'block' }}><span style={{ color: 'var(--text-primary)', fontSize: '22px', fontWeight: 900 }}>{card.term}</span>{card.text && <span style={{ color: 'var(--text-secondary)', fontSize: '16px' }}> — {card.text}</span>}</span>
          : <span style={{ display: 'block', color: 'var(--text-primary)', fontSize: card.type === 'ask' || big ? '19px' : '16px', fontWeight: card.type === 'ask' ? 800 : 600, lineHeight: 1.4 }}>{card.text}</span>}
        {/* a visible action, not just an arrow: reviewers missed that the card is a link */}
        {href && <span style={{ display: 'inline-block', marginTop: '8px', padding: '4px 12px', borderRadius: '999px', border: `1px solid ${s.c}`, color: 'var(--text-primary)', fontSize: '14px', fontWeight: 800 }}>{card.type === 'lab' ? `Open ${String(card.label || 'the lab').split(':')[0]} ▸` : card.type === 'page' ? 'Read this page ▸' : 'Open ▸'}</span>}
      </span>
    </>
  )
  const style = { display: 'flex', alignItems: 'center', gap: '12px', padding: big ? '16px 18px' : '10px 14px', borderRadius: '12px', border: `1px solid ${s.c}`, borderLeft: `5px solid ${s.c}`, backgroundColor: tint(s.c, 16), textDecoration: 'none', animation: 'lp-card 0.5s cubic-bezier(.2,.8,.2,1)' }
  return href
    ? <Link href={href} className="lp-anim" style={style}>{body}</Link>
    : <div className="lp-anim" style={style}>{body}</div>
}

let ctx = null
function audioCtx() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

// Small synthesized effects (no audio files): whoosh = data moving, pop = something appears, click = a header locks on,
// thud = something heavy lands, tick = a small step, freeze = the picture stops, buzz = a failure.
export function playSfx(kind, volume = 0.18) {
  const ac = audioCtx()
  if (!ac) return
  const t = ac.currentTime
  const out = ac.createGain()
  out.connect(ac.destination)
  if (kind === 'whoosh') {
    const len = 0.45
    const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * len), ac.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / d.length)
    const src = ac.createBufferSource(); src.buffer = buf
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.4
    f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2600, t + len)
    out.gain.setValueAtTime(volume * 0.7, t)
    src.connect(f); f.connect(out); src.start(t)
  } else if (kind === 'pop') {
    const o = ac.createOscillator(); o.type = 'sine'
    o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + 0.08)
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(volume * 0.6, t + 0.01); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
    o.connect(out); o.start(t); o.stop(t + 0.18)
  } else if (kind === 'click' || kind === 'tick') {
    const o = ac.createOscillator(); o.type = kind === 'click' ? 'square' : 'sine'
    o.frequency.setValueAtTime(kind === 'click' ? 1500 : 2400, t)
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200
    const v = kind === 'click' ? volume * 0.45 : volume * 0.3
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(v, t + 0.004); out.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'click' ? 0.05 : 0.035))
    o.connect(f); f.connect(out); o.start(t); o.stop(t + 0.07)
  } else if (kind === 'thud') {
    const o = ac.createOscillator(); o.type = 'sine'
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.25)
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(volume * 1.3, t + 0.01); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.32)
    o.connect(out); o.start(t); o.stop(t + 0.34)
  } else if (kind === 'chime') {
    // payoff: two quick rising notes
    ;[[880, 0], [1320, 0.09]].forEach(([f, d]) => {
      const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f
      const g = ac.createGain(); g.connect(out)
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(volume * 0.5, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.28)
      o.connect(g); o.start(t + d); o.stop(t + d + 0.3)
    })
    out.gain.value = 1
  } else if (kind === 'freeze') {
    const o = ac.createOscillator(); o.type = 'sawtooth'
    o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.42)
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200
    out.gain.setValueAtTime(volume * 0.35, t); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
    o.connect(f); f.connect(out); o.start(t); o.stop(t + 0.46)
  } else if (kind === 'buzz') {
    const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = 110
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(volume * 0.5, t + 0.02); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.32)
    o.connect(f); f.connect(out); o.start(t); o.stop(t + 0.34)
  }
}

export function fmtTime(s) {
  s = Math.max(0, Math.floor(s))
  const m = Math.floor(s / 60), r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

// Seek bar across the whole lesson: click or drag to jump, scene markers, arrow keys.
export function SeekBar({ elapsed, total, markers, onSeek }) {
  const pct = total ? Math.min(100, (elapsed / total) * 100) : 0
  const fromEvent = (e, el) => {
    const r = el.getBoundingClientRect()
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * total
  }
  const onPointerDown = e => {
    const el = e.currentTarget
    try { el.setPointerCapture?.(e.pointerId) } catch {}
    onSeek(fromEvent(e, el))
    const move = ev => onSeek(fromEvent(ev, el))
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
  }
  const onKeyDown = e => {
    const step = { ArrowLeft: -5, ArrowRight: 5, PageDown: -30, PageUp: 30 }[e.key]
    if (step != null) { e.preventDefault(); e.stopPropagation(); onSeek(elapsed + step) }
    else if (e.key === 'Home') { e.preventDefault(); onSeek(0) }
    else if (e.key === 'End') { e.preventDefault(); onSeek(total - 0.5) }
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
      <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontVariantNumeric: 'tabular-nums', minWidth: '40px' }}>{fmtTime(elapsed)}</span>
      <div role="slider" tabIndex={0} aria-label="Seek in the lesson" aria-valuemin={0} aria-valuemax={Math.round(total)} aria-valuenow={Math.round(elapsed)} aria-valuetext={`${fmtTime(elapsed)} of ${fmtTime(total)}`}
        onPointerDown={onPointerDown} onKeyDown={onKeyDown}
        style={{ position: 'relative', flex: 1, height: '22px', cursor: 'pointer', touchAction: 'none', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, height: '6px', borderRadius: '3px', backgroundColor: 'var(--border)' }} />
        <div style={{ position: 'absolute', left: 0, width: `${pct}%`, height: '6px', borderRadius: '3px', backgroundColor: 'var(--accent-purple)' }} />
        {markers.map(m => (
          <div key={m.t} title={m.title} aria-hidden="true" style={{ position: 'absolute', left: `${(m.t / (total || 1)) * 100}%`, width: '3px', height: '12px', marginLeft: '-1px', borderRadius: '1px', backgroundColor: m.question ? 'var(--warning)' : 'var(--text-secondary)', opacity: 0.8 }} />
        ))}
        <div aria-hidden="true" style={{ position: 'absolute', left: `${pct}%`, width: '16px', height: '16px', marginLeft: '-8px', borderRadius: '50%', backgroundColor: 'var(--accent-purple)', border: '2px solid var(--background)', boxShadow: '0 0 0 2px var(--accent-purple)' }} />
      </div>
      <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontVariantNumeric: 'tabular-nums', minWidth: '40px', textAlign: 'right' }}>{fmtTime(total)}</span>
    </div>
  )
}
