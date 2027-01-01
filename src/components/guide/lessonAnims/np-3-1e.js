'use client'
// Chapter 3.1 Part 2 scenes, file e: the change ticket and the three routes.
// Source of truth: docs/video-plans/network-plus-3-1b.md, scenes 11 and 14 (their Boxes tables and said → shown rows), plus Part 1's
// shared sections. Cue keys come from ch-3-1b-lesson.js.
// - `change-ticket` (ticket): Ticket CR-1042 with its stamp column, and StagePics = one small picture at a time in the pane
// - `change-types` (types): RouteLanes (three lanes, three gates), then one service request followed through lane 1
// Colours: amber = a what-if, a trap, "this is the one we talk about"; purple = the paperwork (stamps, tickets, the window's
// frame). No red here: nothing in these two scenes is a real fault. A changed step is paper: square stamps, never round stones
// (the eight stones of b1 are the software steps, and they leave).
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { WallJack } from '@/components/guide/lessonAnims/np-2-2'
import { OkDot, PersonGlyph } from '@/components/guide/lessonAnims/np-2-3e'
import { BinderTracker, ConfigCard, DocIcon, DocSheet, SmallNet, StampBox, TICKET_STAGES, Ticket, stampGeo, ticketGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', PURPLE = 'var(--purple-text)'
const SURF = 'var(--surface)', BG = 'var(--background)'
const NOTE = 'color-mix(in srgb, var(--warning) 34%, var(--surface))', NOTE2 = 'color-mix(in srgb, var(--warning) 50%, var(--surface))'
const SLOTS = ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?']
const lin = x => x
const smooth = x => x * x * (3 - 2 * x)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const bw = (text, s = 19) => textW(text, s) * 1.03
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const fsOf = P => (P ? 19 : 20)

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers that tolerate a cue the scene doesn't define (A.since is ±Infinity for a cue in another beat)
const has = (A, k) => !!k && (k[0] === '#' || A.has(k))
const pp = (A, k, dur = 0.4, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const fin = (A, k) => { const s = since(A, k); return Number.isFinite(s) ? s : null }
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const tpc = (A, k, text, delay = 0, rate = 24) => pp(A, k, Math.max(0.3, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.35, dOut = 0.3, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
const clock = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)
const pop = k => mix(0.82, 1, clamp(k))
const around = (x, y, k) => `translate(${x} ${y}) scale(${pop(k).toFixed(3)}) translate(${-x} ${-y})`

// ---------------------------------------------------------------------------------------------------------------------
// small drawings
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 6 }) {
  if (!(k > 0.001)) return null
  const q = clamp(k), e = pad + 3 * q
  return (
    <g opacity={q}>
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill={c} opacity="0.2" />
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// the folded sticky note of the open: w = its side. Never a word on it (rule C2).
export function FoldedNote({ x, y, w = 60, o = 1, rot = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const h = w / 2, f = w * 0.14
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`} data-obj="folded note">
      <Glow x={-h} y={-h} w={w} h={w} k={hi} rx={4} />
      <path d={`M ${-h} ${-h} L ${h} ${-h} L ${h} ${h - f} L ${h - f} ${h} L ${-h} ${h} Z`} fill={NOTE} stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M ${-h} ${h * 0.16} L ${h} ${-h * 0.02} L ${h} ${h - f} L ${h - f} ${h} L ${-h} ${h} Z`} fill={NOTE2} stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M ${h} ${h - f} L ${h - f} ${h - f} L ${h - f} ${h}`} fill={NOTE} stroke={WARN} strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}
// the pad the note came from: blank sheets
function NotePad({ x, y, w = 60, o = 1 }) {
  if (!(o > 0.001)) return null
  const h = w / 2
  return (
    <g opacity={o} data-obj="note pad">
      {[8, 4, 0].map(d => <rect key={d} x={x - h + d * 0.6} y={y - h + d} width={w} height={w} rx="2" fill={NOTE} stroke={WARN} strokeWidth="1.8" />)}
      <rect x={x - h} y={y - h} width={w} height={w * 0.2} rx="2" fill={NOTE2} stroke={WARN} strokeWidth="1.8" />
    </g>
  )
}
// a rounded chip / tag with a word (and an optional ✓ in front)
function WordChip({ x, y, text, w, h = 36, o = 1, ok = 0, s = 20, p = 1, hi = 0, tone, dash }) {
  if (!(o > 0.001)) return null
  const W = w || bw(text, s) + 28 + (ok ? 28 : 0)
  return (
    <g opacity={o} data-obj="tag">
      <Glow x={x - W / 2} y={y - h / 2} w={W} h={h} k={hi} rx={9} pad={4} />
      <rect x={x - W / 2} y={y - h / 2} width={W} height={h} rx="9" fill={tone === 'warn' ? tint(WARN, 16) : SURF} stroke={tone === 'warn' ? WARN : tone === 'purple' ? PURPLE : PRI} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
      {ok > 0 && <OkDot x={x - W / 2 + 24} y={y} r={11} o={ok} />}
      <Txt x={x + (ok ? 14 : 0)} y={y + s * 0.35} s={s} w={800}>{typ(text, p)}</Txt>
    </g>
  )
}
// a small clock; turn in turns (negative = backward), back 0..1 = an arrow round it that points backward
function ClockFace({ x, y, r = 30, o = 1, turn = 0, back = 0 }) {
  if (!(o > 0.001)) return null
  const a = turn * Math.PI * 2 - Math.PI / 2, b = (turn / 12) * Math.PI * 2 - Math.PI * 0.86, R = r + 9
  const q = ang => [x + R * Math.cos(ang), y + R * Math.sin(ang)]
  const [ax, ay] = q(-0.35), [bx, by] = q(-Math.PI + 0.35)
  return (
    <g opacity={o} data-obj="clock">
      <circle cx={x} cy={y} r={r} fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {[0, 1, 2, 3].map(i => <line key={i} x1={x + Math.cos((i * Math.PI) / 2) * (r - 3)} y1={y + Math.sin((i * Math.PI) / 2) * (r - 3)} x2={x + Math.cos((i * Math.PI) / 2) * (r - 8)} y2={y + Math.sin((i * Math.PI) / 2) * (r - 8)} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" />)}
      <path d={`M ${x} ${y} L ${x + Math.cos(b) * r * 0.45} ${y + Math.sin(b) * r * 0.45}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.cos(a) * r * 0.7} ${y + Math.sin(a) * r * 0.7}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={x} cy={y} r="3" fill={PRI} />
      {back > 0.001 && <g opacity={back} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={`M ${ax} ${ay} A ${R} ${R} 0 0 0 ${bx} ${by}`} /><path d={`M ${bx - 7} ${by - 7} L ${bx} ${by + 1} L ${bx + 8} ${by - 5}`} /></g>}
    </g>
  )
}
// a cable broken in two
function BrokenCable({ x, y, w = 100, o = 1 }) {
  if (!(o > 0.001)) return null
  const h = w / 2
  return (
    <g opacity={o} data-obj="broken cable" fill="none" stroke={PRI} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${x - h + 16} ${y + 6} Q ${x - h * 0.5} ${y + 8} ${x - 12} ${y - 2}`} strokeWidth="6" />
      <path d={`M ${x + 14} ${y + 8} Q ${x + h * 0.5} ${y + 2} ${x + h - 16} ${y - 6}`} strokeWidth="6" />
      <path d={`M ${x - 12} ${y - 2} l 7 -6 M ${x - 12} ${y - 2} l 8 1 M ${x + 14} ${y + 8} l -7 -5 M ${x + 14} ${y + 8} l -7 4`} strokeWidth="2.4" />
      <rect x={x - h + 2} y={y - 2} width="15" height="16" rx="3" fill={SURF} strokeWidth="2.4" />
      <rect x={x + h - 17} y={y - 14} width="15" height="16" rx="3" fill={SURF} strokeWidth="2.4" />
      <path d={`M ${x} ${y - 24} l 0 -10 M ${x - 12} ${y - 20} l -6 -8 M ${x + 12} ${y - 20} l 6 -8`} stroke={SEC} strokeWidth="2.6" />
    </g>
  )
}
// the stamp tool: its base's bottom middle stands at (x, y)
function StampTool({ x, y, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="stamp tool">
      <rect x="-14" y="-9" width="28" height="9" rx="2.5" fill={PURPLE} stroke={BG} strokeWidth="1.5" />
      <path d="M -10 -9 L -5 -19 L 5 -19 L 10 -9 Z" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="0" cy="-26" r="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
    </g>
  )
}
// people round a table: the change advisory board. (x, y) = the middle of its box, k = its size (1 = 236 × 140); ticket 0..1 lies on the table
function BoardTable({ x, y, k = 1, o = 1, ticket = 0, nod = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${k})`} data-obj="CAB">
      {[[-82, 0], [0, -26], [82, 0]].map(([dx, dy], i) => <PersonGlyph key={i} x={dx} y={dy + 3 * Math.sin(nod * 3 + i * 1.7)} s={2.5} />)}
      <ellipse cx="0" cy="42" rx="116" ry="27" fill={SURF} stroke={PRI} strokeWidth="2.8" />
      {ticket > 0.001 && <g opacity={ticket} transform={`translate(0 ${mix(26, 41, clamp(ticket))}) scale(1.25 1)`}><path d="M -19 -12 L 19 -12 L 19 -4 A 4 4 0 0 0 19 4 L 19 12 L -19 12 L -19 4 A 4 4 0 0 0 -19 -4 Z" fill={tint(PURPLE, 16)} stroke={PURPLE} strokeWidth="2.6" /><path d="M -9 -4 L 9 -4 M -9 4 L 4 4" stroke={PURPLE} strokeWidth="2.4" strokeLinecap="round" /></g>}
    </g>
  )
}
// what somebody sees: a cone from (x, y) to the right edge x1, y0..y1
function Cone({ x, y, x1, y0, y1, p = 1, o = 1, c = PRI }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const q = clamp(p), ex = mix(x, x1, q)
  return <path d={`M ${x} ${y - 7} L ${ex} ${mix(y - 7, y0, q)} L ${ex} ${mix(y + 7, y1, q)} L ${x} ${y + 7} Z`} fill={c} fillOpacity="0.16" stroke={c} strokeOpacity="0.6" strokeWidth="1.8" strokeLinejoin="round" opacity={o} data-obj="view cone" />
}
function Hourglass({ x, y, s = 1, o = 1, flow = 0 }) {
  if (!(o > 0.001)) return null
  const f = clamp(flow)
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="hourglass">
      <path d="M -13 -22 L 13 -22 Q 13 -7 3 0 Q 13 7 13 22 L -13 22 Q -13 7 -3 0 Q -13 -7 -13 -22 Z" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <path d={`M ${-9 + 5 * f} ${-14 + 7 * f} L ${9 - 5 * f} ${-14 + 7 * f} L 0 -3 Z`} fill={SEC} />
      <path d={`M -9 20 L 9 20 L 0 ${18 - 11 * f} Z`} fill={SEC} />
      <path d="M -17 -23 L 17 -23 M -17 23 L 17 23" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
    </g>
  )
}
// a week: seven days with the people in the building on each; frame = where the window's frame stands (0..6), frameO
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], CROWD = [4, 4, 4, 4, 4, 2, 0]
function WeekStrip({ P, box, o = 1, crowd = 0, frame = 0, frameO = 0, landed = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cw = (x1 - x0) / 7
  return (
    <g opacity={o} data-obj="week">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${x0} ${y0 + 30} L ${x1} ${y0 + 30}`} stroke={SEC} strokeWidth="1.8" />
      {landed > 0.001 && <rect x={x0 + 6 * cw} y={y0} width={cw} height={y1 - y0} fill={PURPLE} opacity={0.2 * landed} />}
      {DAYS.map((d, i) => (
        <g key={d}>
          {i > 0 && <path d={`M ${x0 + i * cw} ${y0} L ${x0 + i * cw} ${y1}`} stroke={SEC} strokeWidth="1.6" />}
          <Txt x={x0 + (i + 0.5) * cw} y={y0 + 22} s={fsOf(P)} w={i === 6 && landed > 0.5 ? 900 : 700}>{d}</Txt>
          {Array.from({ length: CROWD[i] }, (_, j) => {
            const k = clamp(crowd * 7 - i * 0.7 - j * 0.3)
            return <PersonGlyph key={j} x={x0 + (i + 0.5) * cw + (P ? (j % 2 ? 13 : -13) : 0)} y={P ? y0 + 48 + Math.floor(j / 2) * 32 : y1 - 18 - j * 33} s={P ? 0.95 : 1.1} o={k} />
          })}
        </g>
      ))}
      {frameO > 0.001 && <rect x={x0 + frame * cw} y={y0 - 5} width={cw} height={y1 - y0 + 10} rx="7" fill="none" stroke={PURPLE} strokeWidth="3.6" opacity={frameO} />}
    </g>
  )
}
function Keyboard({ box, o = 1 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, W = x1 - x0, H = y1 - y0, m = 12, r = 4, kw = (W - 2 * m) / 11, kh = (H - 2 * m) / r
  return (
    <g opacity={o} data-obj="keyboard">
      <rect x={x0} y={y0} width={W} height={H} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <g opacity="0.55">{Array.from({ length: 33 }, (_, i) => <rect key={i} x={x0 + m + (i % 11) * kw + 2} y={y0 + m + Math.floor(i / 11) * kh + 2} width={kw - 4} height={kh - 4} rx="3" fill="none" stroke={SEC} strokeWidth="1.8" />)}<rect x={x0 + m + 3 * kw} y={y0 + m + 3 * kh + 2} width={5 * kw} height={kh - 4} rx="3" fill="none" stroke={SEC} strokeWidth="1.8" /></g>
    </g>
  )
}
const Tracker = ({ P, fill = 0, pill = 0, lane = 1, pulse = 0 }) => <BinderTracker P={P} slots={SLOTS} noun="topics" fill={[1, 1, fill, 0, 0]} teaching={2} current={2} pPillO={pill} laneO={lane} pulse={[0, 0, pulse]} />

// ====================================================================================================================
// change-ticket
// ====================================================================================================================
// every stage is stamped when it is finished: its last word, a little later
const STAMP_CUES = [['two2', 1.3], ['write3', 0.9], ['restore5', 1.7], ['second6', 0.9], ['warn7', 1.3]]
// what the eight stages are for (b1) and the first picture of b0: two changes that look nothing alike
function TwoChanges({ P, up = 0, vlan = 0, line = 0, text, at }) {
  const [ux, vx, y, a, b, by] = at
  return (
    <g data-obj="two changes">
      {up > 0.001 && <g opacity={up} transform={around(ux, y, up)}><g transform={`translate(${ux} ${y - 9}) scale(1.9)`}><Glyph kind="update31" c={PRI} /></g><Txt x={ux} y={y + 48} s={fsOf(P)} w={700}>update</Txt></g>}
      {vlan > 0.001 && <g opacity={vlan} transform={around(vx, y, vlan)}><WordChip x={vx} y={y} w={90} h={46} text="VLAN" /></g>}
      {line > 0.001 && (() => { const q = clamp(line), m = (a + b) / 2; return <g opacity={q} data-obj="bracket"><path d={`M ${mix(m, a, q)} ${by} L ${mix(m, a, q)} ${by + 10} L ${mix(m, b, q)} ${by + 10} L ${mix(m, b, q)} ${by}`} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" /><Txt x={m} y={by + 36} s={fsOf(P)} w={800}>{text}</Txt></g> })()}
    </g>
  )
}
const T_ROWS = { what: 'add VLAN 70, printers', why: 'a network of their own', who: 'practice manager', where: 'CoreSW, IDF2SW', risk: 'floor 2’s only way out', steps: '4, in order', test1: 'Floor2PC pings 10.61.10.1', test2: 'Printer2 gets 10.61.70.x', back: 'allowed list 10, 20, 50', back2: 'or restore the backups' }

const STAGE_ON = ['stamp1', 'assess3', 'plan4', 'approval6', 'schedule7', 'six8', '', '']
function ChangeTicket({ A, P }) {
  const T = clock(A), fs = fsOf(P), L = P ? 1 : 0
  const at2 = (d, p) => (P ? p : d)
  const N = (k, dur) => bmp(A, k, dur), G0 = ticketGeo(P, 'full')
  // ---- the ticket's own state
  const at = pp(A, 'six8', 0.01) ? 5 : pp(A, 'schedule7', 0.01) ? 4 : pp(A, 'approval6', 0.01) ? 3 : pp(A, 'plan4', 0.01) ? 2 : pp(A, 'assess3', 0.01) ? 1 : pp(A, 'stamp1', 0.01) ? 0 : undefined
  // until the printer gets its ticket (b1) the request is a small blank form and the story has the middle of the frame
  const grow = smooth(pp(A, 'ticket1', 0.6, -0.45, lin)), blankO = 1 - pp(A, 'ticket1', 0.25, -0.45)
  const aside = smooth(pp(A, 'update0', 0.6, -0.5, lin)) // alone in the middle, then aside for the first change
  const blank = at2([mix(350, 110, aside), 190, mix(610, 370, aside), 400], [110, mix(240, 96, aside), 430, mix(380, 236, aside)]), ghostBox = [G0.x0, G0.y0, G0.x1, G0.y1].map((v, i) => mix(blank[i], v, grow))
  const clear = pp(A, 'tuesday8', 0.4) // that Tuesday there was no ticket, and no stamps
  const stamps = STAMP_CUES.map(([k, d]) => pp(A, k, 0.32, d) * (1 - clear))
  const stageHi = Array.from({ length: 8 }, (_, i) => Math.max(bmp(A, 'stages1', 0.7, 0.15 + i * 0.13), i < 5 ? bmp(A, 'stamps8', 0.6, i * 0.28) : 0, i === 5 ? pp(A, 'six8', 0.3, -0.1) : 0))
  const lab = i => pp(A, 'what2', 0.25, i * 0.42, lin)
  const listOn = since(A, 'list5') >= 0.2
  const second = Math.max(0.14 * pp(A, 'enough5', 0.3), pp(A, 'restore5', 0.01) ? mix(0.14, 1, tpc(A, 'restore5', T_ROWS.back2)) : 0)
  const rows = [
    { k: 'what', v: T_ROWS.what, kP: lab(0), p: tpc(A, 'seventy2', T_ROWS.what) },
    { k: 'why', v: T_ROWS.why, kP: lab(1), p: tpc(A, 'own2', T_ROWS.why) },
    { k: 'who', v: T_ROWS.who, kP: lab(2), p: tpc(A, 'manager2', T_ROWS.who) },
    { k: 'where', v: T_ROWS.where, kP: lab(3), p: tpc(A, 'two2', T_ROWS.where, 0, 30) },
    { k: 'risk', v: T_ROWS.risk, p: tpc(A, 'write3', T_ROWS.risk, 0, 30), hi: bmp(A, 'ticket3', 1.6) },
    { k: 'steps', v: T_ROWS.steps, kP: pp(A, 'three4b', 0.3, 0, lin), p: tpc(A, 'steps4', T_ROWS.steps) },
    { k: 'test' + typ(' 1', pp(A, 'pings4', 0.2)), v: T_ROWS.test1, kP: pp(A, 'three4b', 0.3, 0.3, lin), p: tpc(A, 'pings4', T_ROWS.test1, 0, 30) },
    { k: 'test 2', v: T_ROWS.test2, kP: pp(A, 'printer24', 0.2), p: tpc(A, 'printer24', T_ROWS.test2, 0, 30) },
    { k: 'backout', v: listOn ? T_ROWS.back : '= rollback', kP: pp(A, 'three4b', 0.35, 0.6, lin), p: listOn ? tpc(A, 'list5', T_ROWS.back, 0.2) : pp(A, 'rollback5', 0.45, 0, lin) * (1 - pp(A, 'list5', 0.18)), vc: listOn ? undefined : PURPLE, hi: Math.max(bmp(A, 'backout4', 1.4), bmp(A, 'rollback5', 1.4)) },
    { k: '', v: T_ROWS.back2, p: second },
    { k: 'window', v: 'Sunday', p: tpc(A, 'sunday7', 'Sunday'), hi: bmp(A, 'sunday7', 1.4) },
  ]
  const fold = P
    ? [{ at: 0, rows: 5, text: 'request ✓ · risk ✓', p: pp(A, 'plan4', 0.6) }, { at: 0, rows: 6, text: 'request ✓ · risk ✓ · steps ✓', p: pp(A, 'list5', 0.6) }, { at: 0, rows: 8, text: 'request, risk, steps, tests: written ✓', p: pp(A, 'schedule7', 0.6) }]
    : [{ at: 0, rows: 4, text: 'VLAN 70 · CoreSW, IDF2SW', p: pp(A, 'plan4', 0.6) }]
  const G = ticketGeo(P, 'full')
  const undoO = io(A, 'undo4', 'rollback5', 0.3, 0.2), undoY = G.y(P ? 4 : 5) - 7
  const netLate = 1 - pp(A, 'plan4', 0.3)
  // ---- b0: what a change is
  const kinds = 1 - pp(A, 'parts0', 0.25)
  const pairOut = 1 - pp(A, 'deliberate0', 0.25)
  const cabO = pp(A, 'parts0', 0.35, 0.22) * pairOut * (1 - 0.55 * pp(A, 'come0b', 0.4)), bigO = pp(A, 'come0b', 0.4) * pairOut
  const tagsOut = 1 - pp(A, 'rewind1', 0.25)
  // ---- b1
  const b1Out = 1 - pp(A, 'request2', 0.3), clkO = pp(A, 'rewind1', 0.35, 0.2) * (1 - pp(A, 'first1', 0.35))
  const thread = smooth(pp(A, 'first1', 1.7, 0, lin)), threadO = pp(A, 'first1', 0.2) * (1 - pp(A, 'stamp1', 0.35))
  const rw = since(A, 'rewind1'), turn = A.reduced ? -2 : rw === Infinity ? -4 : rw > 0 ? -4 * (1 - (1 - clamp(rw / 6)) ** 2) : 0
  const slide = smooth(pp(A, 'typed1', 0.8, 0, lin))
  // ---- b2 … b5: the small net
  const netO = io(A, 'upstairs2', 'steps4', 0.4, 0.25) + pp(A, 'pings4', 0.35, -0.1) * (1 - pp(A, 'before5', 0.3))
  const closed = 1 - pp(A, 'plan4', 0.4)
  const gap = pp(A, 'mistake3', 0.35) * closed
  const travel = []
  const so = fin(A, 'only3'), sm = fin(A, 'mistake3'), sp = fin(A, 'pings4')
  const path = ['Floor2PC', 'IDF2SW', 'CoreSW']
  if (so != null && so >= 0.4 && !(sm > 0) && !A.reduced) travel.push({ ids: path, q: smooth(clamp(((so - 0.4) % 1.8) / 1.5)), o: ((so - 0.4) % 1.8) < 1.6 ? 1 : 0 })
  if (sm != null && sm > 0) { const q = A.reduced ? 1 : clamp((sm % 2.2) / 0.9); travel.push({ ids: path, q: 0.62 * smooth(q), tone: 'warn', o: A.reduced || sm % 2.2 < 2 ? 1 : 0 }) }
  if (sp != null && sp > 0.3 && sp < 2 && !A.reduced) travel.push({ ids: path, q: sp < 1.1 ? smooth(clamp((sp - 0.3) / 0.75)) : 1 - smooth(clamp((sp - 1.15) / 0.75)) })
  // the list stays until the first test types, then folds into the ticket's own "steps" row; its sticky note stays visible there
  const stepsO = pp(A, 'steps4', 0.3, 0.22) * (pp(A, 'pings4', 0.01) ? 0 : 1)
  const tuck = smooth(pp(A, 'pings4', 0.7, -0.75, lin)), noteRow = P ? 1 - pp(A, 'list5', 0.5) : 1
  const noteAt = k => { const a = at2([690, 296, 40], [91, 567, 38]), z = [G.vx + (P ? 150 : 138), G.y(P ? 1 : 2) - 7, 30]; return a.map((v, i) => mix(v, z[i], k)) }
  const stepList = ['1 back up both', '2 VLAN 70 on CoreSW', '3', '4 IDF2SW + Fa0/10']
  // ---- b5
  const planO = pp(A, 'before5', 0.35, 0.25) * (1 - pp(A, 'approval6', 0.3))
  // ---- b6
  const boardOut = 1 - pp(A, 'blind6', 0.25), conesOut = 1 - pp(A, 'schedule7', 0.25)
  const mgrO = pp(A, 'manager6', 0.35) * boardOut, tblO = pp(A, 'board6', 0.4) * boardOut, slowO = pp(A, 'slow6', 0.35) * boardOut
  const autO = pp(A, 'blind6', 0.35, 0.22) * conesOut, secO = pp(A, 'second6', 0.3) * conesOut
  // ---- b7
  const wkOut = 1 - pp(A, 'typed8', 0.25), wkO = pp(A, 'schedule7', 0.35, 0.22) * wkOut
  const sw = since(A, 'window7'), land = smooth(pp(A, 'sunday7', 0.45, 0, lin))
  // the frame tries the days one by one: it stands on a day, then hops to the next (Mo … Sa and back)
  const day = n => { const m = ((n % 10) + 10) % 10; return m <= 5 ? m : 10 - m }
  const hop = u => (A.reduced || !(u > 0) || !Number.isFinite(u) ? 0 : mix(day(Math.floor(u / 0.8)), day(Math.floor(u / 0.8) + 1), smooth(clamp(((u / 0.8) % 1 - 0.72) / 0.28))))
  const sinceSun = fin(A, 'sunday7')
  const frameAt = sinceSun != null && sinceSun >= 0 && Number.isFinite(sw) ? mix(hop(sw - sinceSun), 6, land) : A.b > 7 ? 6 : hop(sw)
  const fly = smooth(pp(A, 'warn7', 0.9, 0.1, lin)), envO = pp(A, 'warn7', 0.25) * wkOut
  // ---- b8
  const tueO = pp(A, 'tuesday8', 0.25, 0.1), drop = smooth(pp(A, 'six8', 0.45, -0.75, lin)), s6 = stampGeo(P, 5).box
  const tue = P ? { x: mix(88, s6[0] + 15, drop), y: 67, w: 112, h: 32 } : { x: 268, y: mix(118, s6[1] + 15, drop), w: 108, h: 36 }
  const five = pp(A, 'five8', 0.35) * (1 - clear)
  const px = P ? 270 : 768 // the pane's middle
  const tool = STAMP_CUES.map(([k, d], i) => {
    const sk = fin(A, k), s = sk == null ? null : sk - d + 0.12, [bx, by] = stampGeo(P, i).box, X = bx + 15, Y = by + 22
    if (i === 0 && since(A, 'stamp1') >= 0 && !(s != null && s >= 0)) return A.b > 2 ? null : <StampTool key="hover" x={X} y={by - 8 + (A.reduced ? 0 : 2.5 * Math.sin(T * 4))} o={pp(A, 'stamp1', 0.3)} />
    if (s == null || s < 0 || s > 0.75 || A.reduced) return null
    const lift = s < 0.12 ? 1 - s / 0.12 : clamp((s - 0.2) / 0.3)
    return <StampTool key={k} x={X} y={Y - 30 * lift} o={i || s > 0.12 ? 1 - clamp((s - 0.4) / 0.3) : 1} />
  })
  return (
    <g>
      <Tracker P={P} lane={1 - tueO} />
      {/* dashed = not written yet (b0), or never written (that Tuesday) */}
      <Ticket P={P} form="full" no="" box={ghostBox} stages={0} ghost={1} o={Math.max(1 - pp(A, 'ticket1', 0.35), 0.6 * clear)} hi={Math.max(bmp(A, 'request0', 1.4), bmp(A, 'record0', 1.6))}>
        {blankO > 0.001 && (() => { const [x0, y0, x1] = ghostBox, lines = at2([88, 120], [68, 94]); return (
          <g opacity={blankO} data-obj="blank request">
            <Txt x={(x0 + x1) / 2} y={y0 + at2(33, 28)} s={at2(22, 20)} w={800}>{typ('change request', tpc(A, 'request0', 'change request', 0, 28))}</Txt>
            {lines.map((d, i) => <path key={i} d={`M ${x0 + 24} ${y0 + d} L ${x1 - 24 - 60 * i} ${y0 + d}`} stroke={SEC} strokeWidth="2.4" strokeDasharray="3 7" strokeLinecap="round" opacity="0.7" />)}
            <Txt x={(x0 + x1) / 2} y={y0 + at2(174, 126)} s={at2(22, 20)} w={800} fill={PURPLE}>{typ('the record', tpc(A, 'record0', 'the record', 0, 30))}</Txt>
          </g>
        ) })()}
      </Ticket>
      <Ticket P={P} form="full" o={pp(A, 'ticket1', 0.35) * (1 - clear)} no={P ? 'CR-1042' : ''} noP={tpc(A, 'ten1', 'CR-1042', 0, 14)} title={P ? 'Printer VLAN, floor 2' : undefined} titleP={tpc(A, 'ticket1', 'Printer VLAN, floor 2')} stages={0} rows={rows} fold={fold} hi={bmp(A, 'ticket1', 1.2)}>
        {!P && <g><Txt x={G.x0 + 18} y={G.y0 + 33} s={22} w={800} anchor="start" mono>{typ('CR-1042', tpc(A, 'ten1', 'CR-1042', 0, 14))}</Txt><Txt x={G.x0 + 126} y={G.y0 + 33} s={fs} w={600} anchor="start" fill={SEC}>{typ('Printer VLAN, floor 2', tpc(A, 'ticket1', 'Printer VLAN, floor 2'))}</Txt></g>}
        {undoO > 0.001 && <g opacity={undoO} data-obj="back arrow" transform={`translate(${G.vx + 16} ${undoY}) scale(0.9)`} fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M 14 9 A 12 10 0 0 0 4 -7 L -12 -7" /><path d="M -5 -14 L -13 -7 L -5 0" /></g>}
        {since(A, 'pings4') >= 0 && noteRow > 0.001 && <FoldedNote x={noteAt(1)[0]} y={noteAt(1)[1]} w={noteAt(1)[2]} rot={-5} o={noteRow} />}
      </Ticket>
      {/* the eight stages: squares only, each one named when its turn comes */}
      {threadO > 0.001 && (() => { const a = stampGeo(P, 0).box, z = stampGeo(P, 7).box, p = P ? [[a[0] + 15, 110], [z[0] + 15, 110]] : [[a[0] + 15, a[1] + 15], [a[0] + 15, z[1] + 15]], e = [mix(p[0][0], p[1][0], thread), mix(p[0][1], p[1][1], thread)]; return <g opacity={threadO} data-obj="thread"><path d={`M ${p[0][0]} ${p[0][1]} L ${e[0]} ${e[1]}`} stroke={PURPLE} strokeWidth="6" strokeLinecap="round" /></g> })()}
      {TICKET_STAGES.map((n, i) => {
        const S = stampGeo(P, i), cur = at === i && !(i === 4 && clear > 0), k = pp(A, STAGE_ON[i], 0.3) * (P ? (cur ? 1 - five : 0) : 1), half = bw(n, fs) / 2
        return (
          <g key={n}>
            <StampBox x={S.box[0]} y={S.box[1]} p={stamps[i] || 0} on={cur ? 1 : 0} hi={stageHi[i]} o={pp(A, 'ticket1', 0.3, i * 0.05)} />
            {k > 0.001 && <Txt x={P ? Math.max(28 + half, S.box[0] + 15) : S.name[0]} y={S.name[1]} s={fs} w={cur ? 800 : 700} anchor={P ? 'middle' : 'start'} o={k * (!P && i < 5 ? 1 - 0.55 * clear : 1)}>{n}</Txt>}
          </g>
        )
      })}
      {tool}

      {/* b0, large beside the small form */}
      <g transform={at2('translate(670 295) scale(1.4) translate(-768 -250)', 'translate(270 446) scale(1.35) translate(-270 -548)')}>
      <TwoChanges P={P} at={at2([700, 835, 235, 650, 890, 304], [160, 375, 525, 100, 440, 582])} up={pp(A, 'update0', 0.35) * kinds} vlan={pp(A, 'vlan0', 0.35) * kinds} line={pp(A, 'vlan0', 0.4, 0.45) * kinds} text="changes" />
      <BrokenCable x={at2(700, 158)} y={at2(214, 544)} w={at2(108, 128)} o={cabO} />
      {bigO > 0.001 && <FoldedNote x={at2(825, 355)} y={mix(at2(262, 520), at2(285, 545), bigO)} w={at2(120, 138)} o={bigO} rot={-4 * bigO} hi={bmp(A, 'come0b', 1.6, 0.2)} />}
      {['deliberate', 'reviewed', 'reversible'].map((w, i) => { const k = pp(A, `${w}0`, 0.3, i ? 0 : 0.2) * tagsOut; return k > 0.001 ? <g key={w} opacity={k} transform={around(px, at2(183 + 70 * i, 490 + 58 * i), k)}><WordChip x={px + (P ? 0 : 2)} y={at2(183 + 70 * i, 490 + 58 * i)} w={at2(220, 240)} h={at2(46, 46)} text={w} ok={1} /></g> : null })}
      </g>

      {/* b1: clock and pad stand large until the ticket needs the room */}
      <ClockFace x={mix(at2(560, 145), at2(700, 85), grow)} y={mix(at2(295, 420), at2(176, 507), grow)} r={mix(at2(64, 60), at2(31, 29), grow)} o={clkO} turn={turn} back={1} />
      {clkO > 0.001 && (() => { const [nx, ny, w] = at2([[780, 310, 108], [830, 196, 54]], [[408, 436, 96], [446, 516, 50]]).reduce((a, z) => a.map((v, i) => mix(v, z[i], grow))), q = w / at2(54, 50); return (
        <g opacity={clkO}>
          <NotePad x={nx} y={ny} w={w} />
          <FoldedNote x={mix(nx - (P ? 62 : 16) * q, nx, slide)} y={mix(ny - (P ? 14 : 52) * q, ny + 4, slide)} w={w - 8} rot={mix(-12, 0, slide)} o={1 - clamp((slide - 0.75) * 4)} />
        </g>
      ) })()}
      {b1Out > 0.001 && since(A, 'tracking1') >= 0 && (() => { const [x, y, dy] = at2([768, 150, 30], [270, 482, 28]); const k = tpc(A, 'tracking1', 'exam: requestprocess tracking', -0.9, 30); return <g opacity={b1Out}><Txt x={x} y={y} s={fs} w={600} fill={SEC}>{typ('exam: request', k * 2.1)}</Txt><Txt x={x} y={y + dy} s={at2(22, 20)} w={800} fill={PURPLE}>{typ('process tracking', k * 2.1 - 1.05)}</Txt></g> })()}
      <TwoChanges P={P} at={at2([700, 835, 285, 650, 890, 352], [122, 375, 556, 76, 440, 610])} up={pp(A, 'steps1', 0.35) * b1Out} vlan={pp(A, 'steps1', 0.35, -0.75) * b1Out} line={pp(A, 'steps1', 0.4, 0.45) * b1Out} text="any change" />

      {/* b2 … b4: PaneNet */}
      {netO > 0.001 && (
        <SmallNet P={P} t={T} reduced={A.reduced} geo="pane" o={clamp(netO)} gap={gap} travel={travel} swap={P ? pp(A, 'printer24', 0.35) : 0}
          nodes={{
            CoreSW: { hi: bmp(A, 'two2', 1.6), q: io(A, 'break3', 'drawing3') }, IDF2SW: { hi: bmp(A, 'two2', 1.6, 0.15), q: io(A, 'break3', 'drawing3', 0.4, 0.3, 0.25) },
            Floor2PC: { o: pp(A, 'only3', 0.35, -0.5), hi: bmp(A, 'pings4', 1), dark: pp(A, 'undoes3', 0.3) * closed, warn: pp(A, 'undoes3', 0.3) * closed, ok: pp(A, 'pings4', 0.3, 1.6) },
            Printer2: { o: pp(A, 'printer24', 0.35), dash: 1, hi: bmp(A, 'printer24', 1.4) },
          }}
          links={{ up: { hi: Math.max(bmp(A, 'drawing3', 2.2), bmp(A, 'only3', 1.4)) } }}
          trunk={{ allowed: ['10', '20', '50'], os: [['tentwenty3', 0], ['tentwenty3', 0.5], ['fifty3', 0]].map(([k, d]) => pp(A, k, 0.3, d)), his: [['tentwenty3', 0], ['tentwenty3', 0.5], ['fifty3', 0]].map(([k, d]) => bmp(A, k, 1, d)), core: pp(A, 'upstairs2', 0.35, 0.35) * (1 - pp(A, 'assess3', 0.3)), coreHi: bmp(A, 'upstairs2', 1.6, 0.4) }} />
      )}
      {netO > 0.001 && (() => { const [x, y] = at2([760, 318], [190, 492]), q = tpc(A, 'allowed3', 'allowed list') * (netLate > 0 ? 1 : 0); return <g opacity={netLate}><Txt x={x} y={y} s={fs} w={800}>{typ('allowed list', q)}</Txt></g> })()}
      {stepsO > 0.001 && (() => { const [x0, y0] = at2([642, 250], [48, 540]); return (
        <g opacity={1 - clamp(tuck * 1.3)} transform={`translate(${mix(x0, G.vx, tuck)} ${mix(y0, G.y(P ? 1 : 2) - 7, tuck)}) scale(${mix(1, 0.3, tuck).toFixed(3)}) translate(${-x0} ${-y0})`} data-obj="step list">
          {stepList.map((tx, i) => { const y = at2(190 + 56 * i, 490 + 42 * i), k = pp(A, 'steps4', 0.35, 0.25 + i * 0.42, lin); return <Txt key={i} x={at2(642, 48)} y={y} s={fs} w={700} anchor="start">{typ(tx, k)}</Txt> })}
        </g>
      ) })()}
      {stepsO > 0.001 && (() => { const [x, y, w] = noteAt(tuck); return <FoldedNote x={x} y={y} w={w} o={pp(A, 'steps4', 0.3, 1.0)} rot={-5} hi={bmp(A, 'steps4', 1.6, 1.3)} /> })()}

      {/* b5 */}
      {planO > 0.001 && (() => {
        const [ax, bx, ly, ty, fx, fy] = at2([690, 840, 206, 180, 690, 262], [120, 410, 509, 486, 115, 566])
        const [l0, l1] = at2([650, 886], [60, 480]), k = pp(A, 'before5', 0.6, 0.35)
        const calm = pp(A, 'calm5', 0.35), rs = [0, 1].map(i => pp(A, 'restore5', 0.35, i * 0.25))
        return (
          <g opacity={planO} data-obj="plan before change">
            <path d={`M ${l0} ${ly} L ${mix(l0, l1 - 4, k)} ${ly}`} stroke={SEC} strokeWidth="3.4" strokeLinecap="round" />
            <path d={`M ${l1 - 12} ${ly - 8} L ${l1} ${ly} L ${l1 - 12} ${ly + 8}`} fill="none" stroke={SEC} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(k * 3 - 2)} />
            <circle cx={ax} cy={ly} r="8" fill={PURPLE} stroke={BG} strokeWidth="2" opacity={clamp(k * 3)} />
            <rect x={bx - 8} y={ly - 8} width="16" height="16" rx="3" fill={WARN} stroke={BG} strokeWidth="2" opacity={clamp(k * 3 - 1.6)} />
            <Txt x={ax} y={ty} s={fs} w={800} o={clamp(k * 3)}>plan</Txt>
            <Txt x={bx} y={ty} s={fs} w={800} o={clamp(k * 3 - 1.6)}>change</Txt>
            {calm > 0.001 && <g opacity={calm} transform={around(fx, fy, calm)} data-obj="calm face"><circle cx={fx} cy={fy} r="24" fill={SURF} stroke={PRI} strokeWidth="2.8" /><path d={`M ${fx - 12} ${fy - 4} q 4 4 8 0 M ${fx + 4} ${fy - 4} q 4 4 8 0 M ${fx - 10} ${fy + 7} q 10 9 20 0`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" /></g>}
            {[10, 20, 50].map((v, i) => { const q = pp(A, 'list5', 0.3, 1.1 + i * 0.35) * (P ? 1 - pp(A, 'restore5', 0.25, -0.25) : 1), x = at2(773 + 44 * i, 296 + 52 * i), y = at2(262, 566); return q > 0.001 ? <g key={v} opacity={q}><rect x={x - 19} y={y - 15} width="38" height="30" rx="7" fill={SURF} stroke={PRI} strokeWidth="2" /><Txt x={x} y={y + 7} s={fs} w={800}>{v}</Txt></g> : null })}
            {rs.map((q, i) => (q > 0.001 ? <g key={i} opacity={q} transform={around(at2(705 + 126 * i, 265 + 150 * i), at2(375, 585), q)}><ConfigCard P={P} x={at2(650 + 126 * i, 200 + 150 * i)} y={at2(320, 532)} w={at2(110, 130)} h={104} name={['CoreSW', 'IDF2SW'][i]} mini={false} bars={[1, 1]} n={2} hi={bmp(A, 'restore5', 1.4, i * 0.25)} /></g> : null))}
          </g>
        )
      })()}

      {/* b6: who approves */}
      {mgrO > 0.001 && (() => { const [x, y] = at2([680, 182], [76, 520]); return <g opacity={mgrO} transform={around(x, y, mgrO)} data-obj="manager"><PersonGlyph x={x} y={y} s={2.5} /><g transform={`rotate(${A.reduced ? 0 : 7 * Math.sin(T * 5) * (1 - pp(A, 'board6', 0.4))} ${x + 26} ${y + 24})`}><StoryGlyph kind="pencil" x={x + (P ? 24 : 34)} y={y + 10} s={0.9} c={PURPLE} /></g></g> })()}
      {tblO > 0.001 && <g><BoardTable x={at2(768, 270)} y={at2(330, 532)} k={at2(1, 0.94)} o={tblO} ticket={pp(A, 'before6', 0.4)} nod={A.reduced ? 0 : T} /><Txt x={px} y={at2(432, 624)} s={fs} w={800} o={tblO}>CAB</Txt></g>}
      {slowO > 0.001 && (() => { const [x, y] = at2([836, 180], [448, 520]); return <g opacity={slowO}><Hourglass x={x} y={y} s={1.5} flow={A.reduced ? 0.5 : pp(A, 'slow6', 3, 0.2, lin)} /><XBadge x={x + 25} y={y - 30} s={0.95} o={pp(A, 'slow6', 0.3, 0.7)} tone="neutral" /></g> })()}
      {autO > 0.001 && (() => {
        const a = at2({ x: 680, y: 176, ex: 716, ey: 166, x1: 890, y0: 132, y1: 228 }, { x: 72, y: 508, ex: 104, ey: 500, x1: 300, y0: 468, y1: 538 })
        const b = at2({ x: 680, y: 346, ex: 716, ey: 324, x1: 890, y0: 258, y1: 390 }, { x: 462, y: 596, ex: 428, ey: 590, x1: 190, y0: 554, y1: 634 })
        const n = at2([842, 322], [236, 594])
        return (
          <g>
            <Cone x={a.ex} y={a.ey} x1={a.x1} y0={a.y0} y1={a.y1} p={pp(A, 'blind6', 0.6, 0.4)} o={autO} />
            <PersonGlyph x={a.x} y={a.y} s={2.4} o={autO} />
            <Cone x={b.ex} y={b.ey} x1={b.x1} y0={b.y0} y1={b.y1} p={pp(A, 'second6', 0.3)} o={secO} c={OK} />
            <PersonGlyph x={b.x} y={b.y} s={2.4} o={secO} />
            <g opacity={autO} data-obj="blind spot"><circle cx={n[0]} cy={n[1]} r="23" fill={SURF} stroke={pp(A, 'second6', 0.01, 0.2) ? OK : SEC} strokeWidth="3" strokeDasharray={pp(A, 'second6', 0.01, 0.2) ? undefined : '6 5'} /><Txt x={n[0]} y={n[1] + 10} s={28} w={900}>?</Txt></g>
          </g>
        )
      })()}

      {/* b7: when, and who hears about it */}
      <WeekStrip P={P} box={at2([640, 140, 896, 314], [44, 466, 496, 568])} o={wkO} crowd={A.reduced ? 1 : pp(A, 'fewest7', 0.9, 0, lin)} frame={frameAt} frameO={pp(A, 'window7', 0.3) * wkO} landed={land} />
      {envO > 0.001 && (() => { const [x0, x1, y, tx, ty] = at2([685, 752, 366, 830, 373], [116, 330, 606, 400, 613]); return <g opacity={envO}><Txt x={tx} y={ty} s={fs} w={800}>floor 2</Txt><StoryGlyph kind="envelope" x={mix(x0, x1, fly)} y={y - 26 * Math.sin(Math.PI * fly)} s={1.5} /><OkDot x={tx + (P ? 52 : 50)} y={y - 1} r={11} o={pp(A, 'before7', 0.25)} /></g> })()}

      {/* b8: the first Tuesday */}
      {five > 0.001 && (P
        ? <g opacity={five}><path d={`M 37 131 L 37 139 L ${mix(37, 315, five)} 139 L ${mix(37, 315, five)} 131`} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinejoin="round" /><Txt x={176} y={163} s={22} w={900}>5 of 8</Txt></g>
        : <g opacity={five}><path d={`M 38 105 L 29 105 L 29 ${mix(105, 315, five)} L 38 ${mix(105, 315, five)}`} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinejoin="round" /></g>)}
      {!P && five * pp(A, 'typed8', 0.3) > 0.001 && <Txt x={px} y={196} s={26} w={900} fill={PURPLE} o={five * pp(A, 'typed8', 0.3)}>5 of 8</Txt>}
      {since(A, 'typed8') >= 0 && (() => { const k = pp(A, 'typed8', 0.35, 0.22), bx = at2([650, 230, 886, 330], [140, 490, 400, 600]), cy = (bx[1] + bx[3]) / 2; return <g><Glow x={bx[0]} y={bx[1]} w={bx[2] - bx[0]} h={bx[3] - bx[1]} k={bmp(A, 'six8', 1.6, -0.3)} rx={10} /><Keyboard box={bx} o={k} /><WordChip x={px} y={cy - 2} text="not yet" h={34} o={pp(A, 'typed8', 0.3, 0.5) * (1 - clear)} /></g> })()}
      {tueO > 0.001 && (
        <g opacity={tueO} data-obj="note Tuesday">
          <Glow x={tue.x - tue.w / 2} y={tue.y - tue.h / 2} w={tue.w} h={tue.h} k={bmp(A, 'six8', 1.4, 0.3)} rx={3} pad={3} />
          <rect x={tue.x - tue.w / 2} y={tue.y - tue.h / 2} width={tue.w} height={tue.h} rx="3" fill={NOTE} stroke={WARN} strokeWidth="2.2" />
          {P ? <path d={`M ${tue.x - 7} ${tue.y + tue.h / 2} L ${tue.x} ${tue.y + tue.h / 2 + 8} L ${tue.x + 7} ${tue.y + tue.h / 2} Z`} fill={WARN} opacity={drop} /> : <path d={`M ${tue.x - tue.w / 2} ${tue.y - 7} L ${tue.x - tue.w / 2 - 9} ${tue.y} L ${tue.x - tue.w / 2} ${tue.y + 7} Z`} fill={WARN} opacity={drop} />}
          <Txt x={tue.x} y={tue.y + 7} s={fs} w={800}>Tuesday</Txt>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// change-types: RouteLanes
// ====================================================================================================================
// each lane reads left to right: what it is, the ticket, the people who approve it, the gate, the switch
const laneGeo = (P, i) => {
  const y0 = P ? 100 + 160 * i : 106 + 110 * i
  return P
    ? { x0: 28, x1: 512, y0, y1: y0 + 150, name: [44, y0 + 30], sub: [44, y0 + 138], glyph: [63, y0 + 78], tk: [137, y0 + 78], gate: [306, y0 + 78, 46, 64], people: [205, 234, 263], ps: 1.25, parked: [[386, -36], [386, 2], [386, 40]], folder: [388, y0 + 78], after: 387, sw: [475, y0 + 78], swS: 0.6, track: [90, 436] }
    : { x0: 60, x1: 900, y0, y1: y0 + 92, name: [76, y0 + 30], sub: [76, y0 + 57], sub2: [76, y0 + 81], glyph: [283, y0 + 46], tk: [376, y0 + 48], gate: [610, y0 + 46, 44, 76], people: [466, 509, 552], ps: 1.65, parked: [[660, 6], [712, 6], [764, 6]], folder: [714, y0 + 46], after: 712, sw: [838, y0 + 33], swS: 0.68, swName: [838, y0 + 82], track: [314, 794] }
}
// one gate, centred: open 0..1 folds its leaves to the posts; stamp 0..1 lands on its top
function Gate({ x, y, w, h, open = 0, stamp = 0, o = 1, hi = 0, stampHi = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, y0 = y - h / 2, k = clamp(open), leaf = mix(w / 2 - 5, 3, k)
  return (
    <g opacity={o} data-obj="gate">
      <Glow x={x0} y={y0} w={w} h={h} k={hi} rx={4} pad={4} />
      {[0, 1].map(i => { const lx = i ? x + w / 2 - 4 - leaf : x0 + 4; return <g key={i}><rect x={lx} y={y0 + 10} width={leaf} height={h - 14} fill={tint(SEC, 24)} stroke={SEC} strokeWidth="1.8" />{k < 0.6 && [0.33, 0.66].map(q => <line key={q} x1={lx} y1={y0 + 10 + (h - 14) * q} x2={lx + leaf} y2={y0 + 10 + (h - 14) * q} stroke={SEC} strokeWidth="1.6" />)}</g> })}
      <path d={`M ${x0 + 2} ${y0 + h} L ${x0 + 2} ${y0 + 7} L ${x0 + w - 2} ${y0 + 7} L ${x0 + w - 2} ${y0 + h}`} fill="none" stroke={PRI} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {stamp > 0.001 && <StampBox x={x - 13} y={y0 - 5} s={26} p={stamp} hi={stampHi} o={clamp(stamp * 4)} />}
    </g>
  )
}
// a small job ticket: num 0..1 = its number bar; text = a word on it
function MiniTicket({ x, y, w = 44, h = 28, o = 1, num = 0, text, ts = 19, hi = 0, ok = 0 }) {
  if (!(o > 0.001)) return null
  const a = x - w / 2, b = y - h / 2, n = h * 0.15
  return (
    <g opacity={o} data-obj="ticket">
      <Glow x={a} y={b} w={w} h={h} k={hi} rx={4} pad={3} />
      <path d={`M ${a} ${b} L ${a + w} ${b} L ${a + w} ${y - n} A ${n} ${n} 0 0 0 ${a + w} ${y + n} L ${a + w} ${b + h} L ${a} ${b + h} L ${a} ${y + n} A ${n} ${n} 0 0 0 ${a} ${y - n} Z`} fill={SURF} stroke={PURPLE} strokeWidth="2.4" strokeLinejoin="round" />
      {text ? <Txt x={x} y={y + 7} s={ts} w={800} mono={/\d/.test(text)}>{text}</Txt> : <g><rect x={a + 8} y={b + 6} width={(w - 16) * (num > 0.001 ? clamp(num) : 0)} height="7" rx="2" fill={PURPLE} />{!(num > 0.5) && <path d={`M ${a + 9} ${b + 9} L ${a + w - 9} ${b + 9}`} stroke={SEC} strokeWidth="2.2" opacity={1 - clamp(num)} />}<path d={`M ${a + 9} ${b + 20} L ${a + w - 16} ${b + 20}`} stroke={SEC} strokeWidth="2.2" /></g>}
      {ok > 0.001 && <OkDot x={a + w} y={b} r={10} o={ok} />}
    </g>
  )
}
// a folder; pages 0..1 fill it
function Folder({ x, y, s = 1, o = 1, pages = 0, ok = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="folder">
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -30 -17 L -10 -17 L -4 -10 L 30 -10 L 30 22 L -30 22 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
        {[0, 1, 2].map(i => { const k = clamp(pages * 3 - i); return k > 0.001 ? <g key={i} opacity={k} transform={`translate(${-16 + i * 13} ${mix(-34, -6 + i, k)})`}><rect x="-9" y="-14" width="22" height="28" rx="2" fill={BG} stroke={PRI} strokeWidth="2" /><path d="M -4 -7 L 8 -7 M -4 -1 L 6 -1" stroke={SEC} strokeWidth="2" /></g> : null })}
        <path d="M -30 22 L -24 -1 L 36 -1 L 30 22 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
      </g>
      {ok > 0.001 && <OkDot x={x + 3 * s} y={y + 11 * s} r={9.5} o={ok} />}
    </g>
  )
}
// a panel or switch port in its frame
function PortBox({ box, o = 1, led = 0, on = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box
  return (
    <g opacity={o} data-obj="port">
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={6} pad={4} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="7" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <WallJack x={(x0 + x1) / 2} y={(y0 + y1) / 2} s={1.6} />
      {led > 0.001 && <circle cx={x1 - 14} cy={y0 + 14} r="5" fill={OK} opacity={led * on} />}
    </g>
  )
}

function ChangeTypes({ A, P }) {
  const T = clock(A), fs = fsOf(P)
  const at2 = (d, p) => (P ? p : d)
  const LG = [0, 1, 2].map(i => laneGeo(P, i))
  const pinP = pp(A, '#7', 0.3), noPin = 1 - pinP, sysOut = 1 - pp(A, 'system6', 0.35)
  // ---- b0
  const hs = since(A, 'halfway0'), half = pp(A, 'halfway0', 0.3) * (hs === Infinity ? 0 : 1 - clamp((hs - 2.6) / 0.35))
  const askOut = 1 - pp(A, 'three0', 0.25), tourO = 1 - pp(A, 'questions0', 0.3)
  const qO = pp(A, 'questions0', 0.4, 0.2) * askOut, mtO = pp(A, 'meeting0', 0.4) * askOut
  // ---- lanes
  const later = 1 - pp(A, 'request4', 0.3)
  const laneO = [0, 1, 2].map(i => pp(A, 'three0', 0.4, 0.25 + i * 0.3) * (i ? later : sysOut))
  const gateO = i => pp(A, 'approved0', 0.3) * laneO[i]
  // lane 1
  const once = pp(A, 'once1', 0.35), g1 = pp(A, 'once1', 0.4, 0.35)
  const sub1 = pp(A, 'preapproved1', 0.01) ? 'pre-approved' : 'existing VLAN'
  const sub1P = pp(A, 'preapproved1', 0.01) ? tpc(A, 'preapproved1', 'pre-approved', 0, 30) : tpc(A, 'exists1', 'existing VLAN')
  const rides = [2, 1, 0].map((slot, i) => { const q = smooth(pp(A, 'again1', 1.1, i * 0.6, lin)), G = LG[0], dq = P ? smooth(clamp(q * 2.4 - 1.4)) : q; return { x: mix(G.tk[0] - (P ? 14 : 20), G.parked[slot][0], q), y: G.tk[1] + mix(P ? 2 : 6, G.parked[slot][1], dq), o: pp(A, 'again1', 0.2, i * 0.6) * later } })
  // lane 2
  const roll = pp(A, 'route2', 0.7), ppl2 = k => pp(A, 'route2', 0.25, 0.35 + k * 0.1), g2 = pp(A, 'reviews2', 0.35, 0.3), go2 = smooth(pp(A, 'reviews2', 1, 0.65, lin))
  const x2 = mix(mix(LG[1].tk[0] - 44, LG[1].tk[0], roll), LG[1].after, go2)
  const seen2 = pp(A, 'reviews2', 0.25) * (1 - pp(A, 'emergency3', 0.3))
  const sub2 = pp(A, 'reviews2', 0.01) ? 'full review' : 'new subnet', sub2P = pp(A, 'reviews2', 0.01) ? tpc(A, 'reviews2', 'full review', 0, 30) : tpc(A, 'subnet2', 'new subnet')
  // lane 3
  const down = pp(A, 'down3', 0.3) * (1 - pp(A, 'quickly3', 0.3, 0.55)), g3 = pp(A, 'quickly3', 0.15), go3 = pp(A, 'quickly3', 0.7, 0.1, smooth)
  const x3 = mix(LG[2].tk[0], LG[2].sw[0] - (P ? 40 : 60), go3)
  const quick = pp(A, 'quickly3', 0.01), sub3 = quick ? 'approved fast' : 'tonight', sub3P = quick ? tpc(A, 'quickly3', 'approved fast', 0, 32) : tpc(A, 'tonight3', 'tonight')
  const doc3 = P ? ', documented after' : 'documented after', doc3P = tpc(A, 'after3', doc3, 0, 32)
  const ring = A.reduced ? 0.6 : 0.35 + 0.35 * Math.sin(T * 6)
  // ---- b4 … b6: one request
  const become = pp(A, 'becomes5', 0.35, 0.3), SR = at2([60, 220, 470, mix(350, 316, become)], [28, 270, 512, mix(400, 360, become)])
  const srO = pp(A, 'request4', 0.4, 0.3) * sysOut
  const vetO = io(A, 'user4', 'becomes5', 0.4, 0.3)
  const patchOut = 1 - pp(A, 'asking6', 0.3)
  const PX = at2({ a: [520, 226, 640, 290], at: [580, 318], b: [760, 226, 860, 290], bt: [810, 318], icon: [543, 376], map: [580, 384], closed: [60, 358] }, { a: [40, 388, 160, 444], at: [100, 472], b: [360, 388, 470, 444], bt: [415, 472], icon: [63, 523], map: [100, 530], closed: [28, 592] })
  const pat = pp(A, 'patch5', 0.35) * patchOut, free = pp(A, 'free5', 0.35) * patchOut
  const cy = (PX.a[1] + PX.a[3]) / 2, cord = Array.from({ length: 17 }, (_, i) => [mix(PX.a[2], PX.b[0], i / 16), cy + 13 * Math.sin((Math.PI * i) / 16)])
  const cordP = pp(A, 'free5', 0.6, 0.55)
  const ridePts = [[SR[2] - 46, SR[3] - 28], [LG[0].tk[0] - (P ? 0 : 10), LG[0].tk[1]], [LG[0].after, LG[0].tk[1]]]
  const rq = pp(A, 'standard5', 1.3, 0, smooth), rideO = pp(A, 'becomes5', 0.3, 0.65) * sysOut
  const [rx, ry] = pointAlong(ridePts, rq)
  // b6
  const sysO = pp(A, 'system6', 0.35, 0.15) * noPin, into = pp(A, 'system6', 0.45, 0.4, smooth)
  const TR = at2([230, 130, 730, 296], [28, 150, 512, 310]), slots = at2([[362, 242], [598, 242]], [[150, 256], [390, 256]])
  const BAR = at2([230, 384, 730, 408], [60, 420, 480, 444]), opn = pp(A, 'opened6', 0.3) * noPin, cls = pp(A, 'closed6', 0.7) * noPin, took = pp(A, 'day6', 0.35) * noPin
  // b7
  const cols = at2([200, 480, 760], [106, 270, 434]), said = ['standard7', 'normal7', 'emergency7'].map(k => bmp(A, k, 1.8))
  const done = pp(A, 'day6', 0.3, 0.35)
  const pill = (() => { const s = since(A, 'day6'); return s === Infinity ? (A.b === 7 ? 1 - pp(A, '#7', 0.3, 1.6) : 0) : pp(A, 'day6', 0.25, 0.3) })()
  const person = (x, y, s, o, key) => <PersonGlyph key={key} x={x} y={y} s={s} o={o} />
  return (
    <g>
      <Tracker P={P} fill={done} pulse={Math.max(bmp(A, 'halfway0', 2), bmp(A, 'day6', 1.4, 0.35))} pill={pill} lane={P ? (A.b === 0 ? pp(A, 'three0', 0.3) : 1 - pp(A, 'backout7', 0.25)) : 1} />
      {/* b0 */}
      {half > 0.001 && (() => { const tx = 'past halfway ✓', w = bw(tx, 20) + 24; return <g opacity={half} data-obj="chip"><rect x={28} y={32} width={w} height="28" rx="14" fill={tint(OK, 16)} stroke={OK} strokeWidth="2" /><Txt x={40} y={53} s={fs} w={800} anchor="start">{tx}</Txt></g> })()}
      {tourO > 0.001 && <Ticket P={P} form="slim" box={at2([170, 236, 790, 280], [28, 236, 512, 276])} o={tourO} title="Printer VLAN, floor 2" stamps={Array(8).fill(1)} stageHi={Array.from({ length: 8 }, (_, i) => Math.max(bmp(A, '#0', 0.7, 0.8 + i * 0.22), bmp(A, 'one0', 0.8, i * 0.16)))} />}
      {qO > 0.001 && <g transform={around(480, 230, qO)}><Txt x={at2(480, 270)} y={at2(276, 276)} s={116} w={900} fill={PURPLE} o={qO}>?</Txt></g>}
      {mtO > 0.001 && <BoardTable x={at2(480, 270)} y={at2(362, 376)} k={0.76} o={mtO} nod={A.reduced ? 0 : T} />}

      {/* the lanes */}
      {LG.map((G, i) => {
        const lo = laneO[i]
        if (!(lo > 0.001)) return null
        const y = G.tk[1], d3 = i === 2 ? down : 0
        const name = ['Standard', 'Normal', 'Emergency'][i], nk = ['standard1', 'normal2', 'emergency3'][i]
        const sub = [sub1, sub2, sub3][i], sp = [sub1P, sub2P, sub3P][i]
        const swHi = [0, bmp(A, 'core2', 1.8), bmp(A, 'quickly3', 1.2, 0.6)][i]
        return (
          <g key={i} opacity={lo} data-obj={`lane ${i + 1}`}>
            <Glow x={G.x0} y={G.y0} w={G.x1 - G.x0} h={G.y1 - G.y0} k={0.7 * bmp(A, nk, 1.2)} rx={10} pad={0} />
            <rect x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="12" fill={tint(SEC, 7)} stroke={SEC} strokeWidth="2" />
            <path d={`M ${G.track[0]} ${y} L ${G.track[1]} ${y}`} stroke={SEC} strokeWidth="2.4" strokeDasharray="3 8" strokeLinecap="round" opacity="0.8" />
            <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={G.swS} t={T} reduced={A.reduced} hi={swHi} stroke={PRI} o={1 - 0.6 * d3} />
            <Txt x={G.name[0]} y={G.name[1]} s={P ? 20 : 22} w={900} anchor="start">{typ(name, tpc(A, nk, name))}</Txt>
            <Txt x={G.sub[0]} y={G.sub[1]} s={fs} w={600} anchor="start">{typ(sub, sp) + (P && i === 2 && quick ? typ(doc3, doc3P) : '')}</Txt>
            {!P && i === 2 && doc3P > 0 && <Txt x={G.sub2[0]} y={G.sub2[1]} s={fs} w={600} anchor="start">{typ(doc3, doc3P)}</Txt>}
            <Gate x={G.gate[0]} y={G.gate[1]} w={G.gate[2]} h={G.gate[3]} o={pp(A, 'approved0', 0.3)} open={[g1, g2, g3][i]} stamp={i ? 0 : once} hi={bmp(A, 'approved0', 1.4)} stampHi={i ? 0 : Math.max(bmp(A, 'once1', 1.4, 0.3), pp(A, 'meeting5', 0.3) * (1 - pp(A, 'asking6', 0.3)))} />
          </g>
        )
      })}
      {gateO(0) > 0.001 && (
        <g opacity={sysOut}>
          {(() => { const k = pp(A, 'jack1', 0.35), [x, y] = LG[0].glyph; return k > 0.001 ? <g transform={around(x, y, k)}><WallJack x={x} y={y} s={1.5} o={k} hi={bmp(A, 'jack1', 1.4)} /></g> : null })()}
          {rides.map((r, i) => <MiniTicket key={i} x={r.x} y={r.y} o={r.o} num={pp(A, 'ticket1', 0.3)} hi={bmp(A, 'ticket1', 1.5)} />)}
        </g>
      )}
      {laneO[1] > 0.001 && (
        <g opacity={laneO[1]}>
          {(() => { const k = pp(A, 'subnet2', 0.35), [x, y] = LG[1].glyph; return k > 0.001 ? <g opacity={k} transform={`translate(${x} ${y}) scale(${1.25 * pop(k)})`} data-obj="printer"><Glyph kind="printer" c={PRI} /></g> : null })()}
          {LG[1].people.map((x, i) => person(x, LG[1].gate[1], LG[1].ps, ppl2(i), i))}
          {seen2 > 0.001 && LG[1].people.map((x, i) => <OkDot key={i} x={x + 11} y={LG[1].gate[1] - LG[1].ps * 17} r={9} o={clamp(seen2 * 3 - i)} />)}
          {roll > 0.001 && <MiniTicket x={x2} y={LG[1].tk[1]} w={P ? 96 : 104} h={P ? 34 : 38} o={pp(A, 'route2', 0.25)} text="CR-1042" hi={bmp(A, 'route2', 1.2, 0.5)} />}
          {!P && <Txt x={LG[1].swName[0]} y={LG[1].swName[1]} s={fs} w={800} o={pp(A, 'core2', 0.3)}>CoreSW</Txt>}
        </g>
      )}
      {laneO[2] > 0.001 && (
        <g opacity={laneO[2]}>
          {down > 0.001 && (() => { const [x, y] = LG[2].sw, w = P ? 37 : 42, h = P ? 18 : 20; return <g opacity={down}><rect x={x - w} y={y - h} width={2 * w} height={2 * h} rx="9" fill="none" stroke={WARN} strokeWidth="3" /><rect x={x - w - 5} y={y - h - 5} width={2 * w + 10} height={2 * h + 10} rx="12" fill="none" stroke={WARN} strokeWidth="2.4" opacity={ring} /></g> })()}
          {(() => { const k = pp(A, 'flaw3', 0.35) * (1 - pp(A, 'quickly3', 0.3, 0.5)), [x, y] = LG[2].sw, d = P ? 34 : 40, wob = A.reduced ? 0 : 3 * Math.sin(T * 5); return k > 0.001 ? <g opacity={k} fill="none" strokeLinecap="round" strokeLinejoin="round" data-obj="flaw"><path d={`M ${x - 2} ${y - 13} l 5 8 l -7 6 l 6 10`} stroke={WARN} strokeWidth="3" /><path d={`M ${x - d - 34 + wob} ${y} L ${x - d - 8 + wob} ${y} M ${x - d - 17 + wob} ${y - 8} l 9 8 l -9 8`} stroke={WARN} strokeWidth="3.4" /></g> : null })()}
          {(() => { const k = pp(A, 'tonight3', 0.35), [x, y] = LG[2].glyph; return k > 0.001 ? <StoryGlyph kind="moon" x={x} y={y} s={1.25 * pop(k)} o={k} /> : null })()}
          {LG[2].people.slice(1).map((x, i) => person(x, LG[2].gate[1], LG[2].ps, pp(A, 'small3', 0.25, i * 0.12), i))}
          <MiniTicket x={x3} y={LG[2].tk[1]} w={P ? 60 : 64} h={P ? 32 : 36} text="fix" o={pp(A, 'tonight3', 0.3, 0.2) * (1 - pp(A, 'quickly3', 0.2, 0.6))} />
          <Folder x={LG[2].folder[0] - (P ? 2 : 3)} y={LG[2].folder[1] + (P ? 3 : 4)} s={P ? 0.8 : 1} o={pp(A, 'skipped3', 0.35)} pages={pp(A, 'after3', 0.8, 0, lin)} ok={pp(A, 'full3', 0.25)} />
        </g>
      )}

      {/* b4 … b6: a service request */}
      {srO > 0.001 && (
        <g>
          <DocSheet P={P} box={SR} o={srO} kind="ticket" title="Service request" titleP={tpc(A, 'request4', 'Service request', 0.35)} dense hi={bmp(A, 'becomes5', 1.4)}
            rows={[{ v: 'activate jack, room 217', p: tpc(A, 'twoseventeen4', 'activate jack, room 217', 0, 30) }, { v: 'guest Wi-Fi, one visitor', p: pp(A, 'guest4', 0.01), o: pp(A, 'guest4', 0.25) * (1 - pp(A, 'becomes5', 0.3)) }].slice(0, pp(A, 'becomes5', 0.3) < 1 ? 2 : 1)} />
        </g>
      )}
      {vetO > 0.001 && (() => { const [x, y, s] = at2([545, 286, 4], [270, 500, 4.2]); return <g opacity={vetO} transform={around(x, y, vetO)} data-obj="vet"><PersonGlyph x={x} y={y} s={s} /><g transform={`translate(${x} ${y + 9 * (s / 4)}) scale(${s / 4})`} fill="none" stroke={PURPLE} strokeWidth="4" strokeLinecap="round"><path d="M -14 -4 Q -14 18 0 20 Q 14 18 14 -4 M 0 20 L 0 29" /><circle cx="0" cy="34" r="5" fill={SURF} /></g></g> })()}
      {rideO > 0.001 && <MiniTicket x={rx} y={ry} w={54} h={34} num={1} o={rideO} hi={bmp(A, 'becomes5', 1.4, 0.65)} ok={pp(A, 'closed5', 0.3)} />}
      {pat > 0.001 && (
        <g>
          <PortBox box={PX.a} o={pat} hi={bmp(A, 'patch5', 1.4)} />
          <Txt x={PX.at[0]} y={PX.at[1]} s={fs} w={800} mono o={pat}>2A-07</Txt>
          <PortBox box={PX.b} o={free} led={1} on={pp(A, 'test5', 0.01) || A.reduced ? 1 : 0.25 + 0.75 * (Math.sin(T * 9) > 0 ? 1 : 0)} hi={bmp(A, 'ten5', 1.4)} />
          {cordP > 0.001 && <g opacity={patchOut} data-obj="cord"><path d={dOf(partialPts(cord, cordP))} fill="none" stroke={PURPLE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>}
          <Txt x={PX.bt[0]} y={PX.bt[1]} s={fs} w={800} o={free}>{typ('VLAN 10', tpc(A, 'ten5', 'VLAN 10'))}</Txt>
          <OkDot x={(PX.a[2] + PX.b[0]) / 2} y={cy + 12} r={13} o={pp(A, 'test5', 0.25) * patchOut} />
          <DocIcon kind="cablemap" x={PX.icon[0]} y={PX.icon[1]} s={1.1} o={pp(A, 'map5', 0.3) * patchOut} hi={bmp(A, 'map5', 1.4)} />
          <Txt x={PX.map[0]} y={PX.map[1]} s={fs} w={800} anchor="start" o={patchOut}>{typ('217 → 2A-07', tpc(A, 'map5', '217 → 2A-07', 0.1))}</Txt>
        </g>
      )}
      {pp(A, 'closed5', 0.3) * patchOut > 0.001 && (() => { const k = pp(A, 'closed5', 0.3), tx = 'CLOSED · same morning', w = bw(tx, fs) + 24, [x, y] = PX.closed; return <g opacity={k * patchOut} transform={`translate(${x + w / 2} ${y - 7}) scale(${mix(1.08, 1, k)})`} data-obj="closed"><rect x={-w / 2} y="-16" width={w} height="32" rx="5" fill={tint(OK, 18)} stroke={OK} strokeWidth="2.4" /><Txt x={0} y={7} s={fs} w={900}>{tx}</Txt></g> })()}
      {/* b6 */}
      <Txt x={at2(265, 270)} y={at2(348, 392)} s={fs} w={800} fill={PURPLE} o={pp(A, 'asking6', 0.3, 0.2) * sysOut}>the request = asking</Txt>
      <Txt x={at2(700, 398)} y={at2(224, 130)} s={fs} w={800} fill={PURPLE} o={pp(A, 'doing6', 0.3) * sysOut}>the change = doing</Txt>
      {sysO > 0.001 && (
        <g>
          <g opacity={sysO} data-obj="ticketing system"><rect x={TR[0]} y={TR[1]} width={TR[2] - TR[0]} height={TR[3] - TR[1]} rx="14" fill={tint(SEC, 9)} stroke={PRI} strokeWidth="3" /><Txt x={(TR[0] + TR[2]) / 2} y={TR[1] + 40} s={at2(24, 22)} w={800}>ticketing system</Txt></g>
          {['request · asking', 'change · doing'].map((tx, i) => <MiniTicket key={tx} x={slots[i][0]} y={slots[i][1] - 16 * (1 - into)} w={at2(204, 200)} h={54} text={tx} ts={at2(21, 20)} o={sysO * into} hi={Math.max(bmp(A, 'opened6', 1.4, i * 0.15), bmp(A, 'closed6', 1.4, i * 0.15))} />)}
        </g>
      )}
      {opn > 0.001 && (
        <g data-obj="time bar">
          <rect x={BAR[0]} y={BAR[1]} width={BAR[2] - BAR[0]} height={BAR[3] - BAR[1]} rx="7" fill={tint(SEC, 12)} stroke={SEC} strokeWidth="2" opacity={opn} />
          <rect x={BAR[0]} y={BAR[1]} width={Math.max(10, (BAR[2] - BAR[0]) * cls)} height={BAR[3] - BAR[1]} rx="7" fill={PURPLE} opacity={opn} />
          <Txt x={BAR[0]} y={BAR[3] + 30} s={fs} w={800} anchor="start" o={opn}>opened 8:10</Txt>
          <Txt x={BAR[2]} y={BAR[3] + 30} s={fs} w={800} anchor="end" o={clamp(cls * 2 - 1)}>closed 9:30</Txt>
          {took > 0.001 && (() => { const m = (BAR[0] + BAR[2]) / 2, y = BAR[3] + 74; return <g opacity={took} transform={around(m, y, took)}><Txt x={m} y={y} s={at2(30, 28)} w={900} fill={PURPLE}>1 h 20 min</Txt></g> })()}
        </g>
      )}

      {/* b7: the exam pin, three gates side by side in the free band */}
      {pinP > 0.001 && [0, 1, 2].map(i => {
        const o = pp(A, '#7', 0.35, 0.2 + i * 0.08), x = cols[i], gx = x - (P ? 40 : 0), gy = at2(180, 129)
        const px = at2(280, 134) + (x - cols[0])
        return (
          <g key={i} opacity={o} data-obj={`gate ${i + 1}`}>
            {said[i] > 0.001 && <rect x={at2(x - 100, x - 79)} y={at2(102, 66)} width={at2(236, 158)} height={at2(166, 130)} rx="12" fill={tint(WARN, 9)} stroke={WARN} strokeWidth="2.4" opacity={said[i]} />}
            <Txt x={at2(x + 18, x)} y={at2(128, 89)} s={at2(22, 20)} w={900}>{['Standard', 'Normal', 'Emergency'][i]}</Txt>
            <Gate x={gx} y={gy} w={P ? 40 : 44} h={P ? 56 : 80} open={i === 0 ? 1 : i === 1 ? said[1] : said[2]} />
            {i === 0
              ? <StampBox x={px - 20} y={gy - 20} s={40} p={1} />
              : Array.from({ length: i === 1 ? 3 : 2 }, (_, j) => { const n = i === 1 ? 3 : 2, st = at2(27, 24); return <PersonGlyph key={j} x={px + (j - (n - 1) / 2) * st} y={gy + 2} s={at2(1.25, 1.1)} /> })}
            {/* one line on phones: the exam card starts just below */}
            <Txt x={at2(x + 18, x)} y={at2(252, 184)} s={fs} w={700}>{['pre-approved', 'full review', at2('fast, documented after', 'fast, docs after')][i]}</Txt>
          </g>
        )
      })}
      {since(A, 'backout7') >= 0 && <Txt x={at2(60, 270)} y={at2(58, 54)} s={at2(22, 20)} w={800} anchor={P ? 'middle' : 'start'} fill={PURPLE}>{typ('backout plan: before the change', tpc(A, 'backout7', 'backout plan: before the change'))}</Txt>}
    </g>
  )
}

registerAnims({ 'change-ticket': ChangeTicket, 'change-types': ChangeTypes })
