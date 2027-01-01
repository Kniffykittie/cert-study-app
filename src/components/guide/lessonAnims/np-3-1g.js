'use client'
// Chapter 3.1 Part 2 scenes, file g: versions, running, audit, recipes, which, final. Source of truth:
// docs/video-plans/network-plus-3-1b.md (APPROVED v2), the scenes' Boxes and said → shown tables, plus Part 1's shared sections
// (docs/video-plans/network-plus-3-1.md). Cue keys come from ch-3-1b-lesson.js. Shared drawings: np-3-1.js.
// - `three-configs` (versions): production, backup and golden as three config cards; the backups are a deck that turns
// - `running-startup` (running): TwoStores (a switch cut open: memory | saved), MonthLine
// - `golden-audit` (audit): the golden sheet, ConfigFront, the desk port demo, 40 tiles
// - `recipe-kitchen` (recipes): KitchenPics, SafePic
// - `need-match` (which): NeedCards, four family doors
// - `tuesday-again` (final): HqNight by day, the ticket strip, five habits, three slots
// Amber = a change, a trap, drift or a what-if; neutral ✕ = ruled out or not allowed. Nothing here is a real fault, so no red.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { DoorGlyph, LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { CmdCard } from '@/components/guide/lessonAnims/np-2-1a'
import { WallJack } from '@/components/guide/lessonAnims/np-2-2'
import { Glow, KeyGlyph, OkDot, PersonGlyph, Pill, TLine } from '@/components/guide/lessonAnims/np-2-3e'
import { ShopGlyph } from '@/components/guide/lessonAnims/np-2-4'
import { CoreCable, OpenSlots, WhatIf, cutAt, openSlotBox } from '@/components/guide/lessonAnims/np-3-1d'
import { BinderTracker, ConfigCard, DocIcon, DocSheet, GoldStar, HqNight, Ticket, hqGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, Burst, tint, clamp, mix, bump } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const ease = x => { const q = clamp(x); return q * q * (3 - 2 * q) }
const fsOf = P => (P ? 19 : 20)
const lerp = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers that tolerate a cue the scene doesn't define (A.since is ±Infinity for a cue in another beat)
const has = (A, k) => !!k && (k[0] === '#' || A.has(k))
const pp = (A, k, dur = 0.45, delay = 0, e) => (has(A, k) ? A.p(k, dur, delay, e) : 0)
const since = (A, k) => { if (!has(A, k)) return -Infinity; const s = A.since(k); return s === Infinity ? 1e6 : s }
const inBeat = (A, k) => { const s = since(A, k); return s >= 0 && s < 1e5 }
const tpc = (A, k, text, delay = 0, rate = 26) => pp(A, k, Math.max(0.25, String(text || '').length / rate), delay, lin)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return s >= 0 && s < dur && !A.reduced ? bump(s, dur) : 0 }
// in on cue a, out on cue b
const io = (A, a, b, dIn = 0.4, dOut = 0.35, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// a glow that rises on k and is gone `hold` seconds later
const glowOn = (A, k, hold = 1.6) => { const s = since(A, k); return s >= 0 && s < 1e5 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const burstAt = (A, k, x, y, r = 22, delay = 0) => (inBeat(A, k) ? <Burst key={`bu-${k}-${x}`} x={x} y={y} s={A.since(k) - delay} r={r} reduced={A.reduced} /> : null)
// a value that moves to a new target on each cue: steps [[cue, value, dur, delay]]
const seq = (A, init, steps) => steps.reduce((v, [k, x, d = 0.4, dl = 0]) => mix(v, x, pp(A, k, d, dl, ease)), init)

// ---------------------------------------------------------------------------------------------------------------------
// small shared pieces
const TOPICS = ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?']
// the lane's tracker: `slot` is being taught, the earlier ones are done, `cue` fills it (phones: its pill shows for 2.5 s)
function Tracker({ A, P, slot, cue }) {
  const k = pp(A, cue, 0.35), s = since(A, cue)
  const fill = TOPICS.map((_, i) => (i < slot ? 1 : i === slot ? k : 0))
  return <BinderTracker P={P} slots={TOPICS} noun="topics" fill={fill} teaching={slot} pulse={fill.map((_, i) => (i === slot ? bmp(A, cue, 1.4) : 0))} pPillO={P && s >= 0 && s < 1e5 ? clamp(Math.min(s / 0.25, (2.5 - s) / 0.3)) : 0} />
}
// moving dashes along a line (a cable that carries traffic)
function Flow({ pts, o = 1, t = 0, reduced, on = 1, c = SEC, w = 3 }) {
  if (!(o > 0.001)) return null
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ')
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {on > 0.001 && <path d={d} fill="none" stroke={OK} strokeWidth={w + 1.4} strokeDasharray="4 15" strokeDashoffset={reduced ? 0 : -((t * 34) % 19)} strokeLinecap="round" opacity={on} />}
    </g>
  )
}
// a row of small port lights; `on` 0..1, blinking at their own pace
function Leds({ x, y, n = 6, gap = 14, r = 3.6, on = 1, t = 0, reduced }) {
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + i * gap} cy={y} r={r} fill={on > 0.02 ? OK : tint(SEC, 40)} opacity={on > 0.02 ? on * (reduced ? 1 : 0.45 + 0.55 * (Math.sin(t * (5 + (i % 3) * 1.7) + i * 2.1) > -0.2 ? 1 : 0)) : 1} />)}</g>
}
function Floppy({ x, y, s = 1, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="disk">
      {hi > 0.001 && <circle r="25" fill={WARN} opacity={0.3 * hi} />}
      <path d="M -16 -16 L 10 -16 L 16 -10 L 16 16 L -16 16 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="-8" y="-16" width="14" height="10" fill={tint(SEC, 40)} stroke={PRI} strokeWidth="2" /><rect x="-10" y="1" width="20" height="15" fill="none" stroke={PRI} strokeWidth="2" />
    </g>
  )
}
// an arrow that turns back (undo / the way back), about 40 wide
const BackArrow = ({ x, y, s = 1, o = 1, c = PRI }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M -14 -4 L 4 -4 Q 16 -4 16 6 Q 16 15 4 15 L -4 15" /><path d="M -6 -12 L -15 -4 L -6 4" /></g> : null)
const QDot = ({ x, y, o = 1, r = 13.5, s = 19 }) => (o > 0.001 ? <g opacity={o}><circle cx={x} cy={y} r={r} fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={x} y={y + s * 0.36} s={s} w={900}>?</Txt></g> : null)

// a question on a card, its answer on the line below (empty until it's said): `icon` sits at the left
function QCard({ P, box, q, qP = 1, ans, ansP = 0, ok = 0, hi = 0, o = 1, icon }) {
  if (!(o > 0.001)) return null
  const [x, y, w, h] = box, s = fsOf(P), tx = x + (icon ? 78 : 20)
  return (
    <g opacity={o} data-obj="question card">
      <Glow x={x} y={y} w={w} h={h} k={hi} />
      <rect x={x} y={y} width={w} height={h} rx="11" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      {icon}
      <TLine x={tx} y={y + h / 2 - 8} text={q} p={qP} s={s} w={800} anchor="start" />
      <line x1={tx} y1={y + h - 11} x2={x + w - 52} y2={y + h - 11} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" opacity={1 - ansP} />
      <Txt x={tx} y={y + h - 13} s={s + 1} w={900} anchor="start" fill={OK} o={ansP}>{ans}</Txt>
      <OkDot x={tx + String(ans || '').length * 12.4 + 24} y={y + h - 20} r={11} o={ok} />
    </g>
  )
}

// ====================================================================================================================
// 15 · versions — `three-configs`
// ====================================================================================================================
const verGeo = P => (P
  ? { c: [[176, 100], [176, 244], [176, 388]], w: 336, h: 126, n: 3, name: i => [28, 136 + 144 * i], q: i => [28, 166 + 144 * i], a: 'start', sw: [270, 140], srv: [62, 344], back: [-5, -5], drop: [128, 340], card: [51, 546, 438, 80] }
  : { c: [[260, 120], [480, 120], [700, 120]], w: 200, h: 176, n: 4, name: i => [360 + 220 * i, 326], q: i => [360 + 220 * i, 356], a: 'middle', sw: [150, 205], srv: [456, 394], back: [4, -7], drop: [580, 86], card: [261, 426, 438, 78] })
const lineY = (y, i) => y + 58 + 28 * i // baseline of a ConfigCard's line i
// a config card of this scene: gray lines, the trunk list in line 2, `crook` 0..1 = line 3 is badly configured; `ownO` shows
// the two slots a golden card leaves open (name, address), `ownP` fills them
function VCard({ P, G, at, list, listP = 1, crook = 0, ownO = 0, ownP = 0, bars = 1, ...rest }) {
  const [x, y] = at
  const lines = ['', list || '', '', ''].slice(0, G.n)
  const b = [bars * (1 - ownO), list ? 0 : bars, bars * (1 - clamp(crook * 2)), bars].slice(0, G.n)
  const w0 = (G.w - 32) * 0.52, w1 = (G.w - 32) * 0.4, by = lineY(y, 0) - 17
  return (
    <ConfigCard P={P} x={x} y={y} w={G.w} h={G.h} lines={lines} bars={b} ps={[1, listP, 1, 1]} {...rest}>
      {crook > 0.001 && (
        <g opacity={clamp(crook * 2)}>
          <rect x={x + 16} y={lineY(y, 2) - 14 - (P ? 3 : 0)} width={P ? 170 : 60} height="14" rx="3" fill={WARN} transform={`rotate(${((P ? -3 : -8) * clamp(crook)).toFixed(2)} ${x + 16 + (P ? 85 : 30)} ${lineY(y, 2) - 7})`} />
          <Txt x={x + (P ? 200 : 86)} y={lineY(y, 2) - (P ? 2 : 0)} s={19} w={800} anchor="start" fill={WARN}>wrong line</Txt>
        </g>
      )}
      {ownO > 0.001 && [[x + 14, w0, 0], [x + 22 + w0, w1, 1]].map(([a, w, i]) => (
        <g key={i} opacity={ownO}>
          <rect x={a} y={by} width={w} height="20" rx="5" fill="none" stroke={PURPLE} strokeWidth="2" strokeDasharray={ownP > 0.95 ? undefined : '5 4'} />
          <rect x={a + 4} y={by + 4} width={Math.max(0, (w - 8) * clamp(ownP * 2 - i))} height="12" rx="3" fill={PURPLE} />
        </g>
      ))}
    </ConfigCard>
  )
}
const LIST = '10,20,50', LIST70 = '10,20,50,70'
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function ThreeConfigs({ A, P }) {
  const t = A.t, G = verGeo(P), s = fsOf(P), [c0, c1, c2] = G.c
  const three = pp(A, 'three0', 0.35), live = pp(A, 'live1', 0.4), side = pp(A, 'side3', 0.35) * (1 - pp(A, 'storm3', 0.35))
  // phones: the row being taught is full, the others at 45%
  const foc = i => (P ? seq(A, 1, [['now1', i === 0 ? 1 : 0.45], ['then2', i === 1 ? 1 : 0.45], ['bad3', i < 2 ? 1 : 0.45], ['week3', i === 1 ? 1 : 0.45], ['should4', i === 2 ? 1 : 0.45], ['trap5', i < 2 ? 1 : 0.45], ['three5', 1]]) : 1)
  const rowO = 1 - 0.86 * side, textO = 1 - side
  // card 1 · production
  const list1 = since(A, 'typed1') >= 0 ? LIST70 : LIST
  const list1P = since(A, 'typed1') >= 0 ? mix(8.01 / 11, 1, pp(A, 'typed1', 0.5, 0.15, lin)) : 1
  const crook1 = seq(A, 0, [['bad3', 1, 0.35], ['restore3', 0, 0.15, 1], ['badly5', 1, 0.35], ['new6', 0, 0.35]])
  const crook2 = seq(A, 0, [['copy5', 1, 0.05, 0.7], ['new6', 0, 0.35]])
  const blank = pp(A, 'new6', 0.4), fromG = pp(A, 'golden6', 0.75, 0, ease), built = fromG >= 0.999 ? 1 : 0
  const own = pp(A, 'name6', 0.7, 0, lin), prod = pp(A, 'production6', 0.4)
  const cordO = live * (1 - blank) + prod
  // card 2 · the deck of backups
  const mv = pp(A, 'moment2', 0.75, 0, ease), deck = mv >= 0.999 ? 1 : 0
  const day = inBeat(A, 'week3') ? DAYS[Math.min(6, Math.floor(A.since('week3') / 0.26))] : 'Sun'
  const faces = [['moment2', null, LIST70], ['last2', 'last night', LIST70], ['befores2', 'the night before', LIST70], ['ten2', 'before CR-1042', LIST], ['restore3', 'last night', LIST70], ['week3', day, LIST70], ['storm3', 'last night', LIST70]]
  let f = 0
  faces.forEach((x, i) => { if (since(A, x[0]) >= 0) f = i })
  const turn = f ? pp(A, faces[f][0], 0.35, 0, ease) : 1
  const backs = seq(A, 0, [['many2', 2, 0.5]])
  const tagO = P ? 1 : 1 - pp(A, 'last2', 0.2)
  const back1 = pp(A, 'restore3', 1.05, 0, ease), copy5 = pp(A, 'copy5', 0.7, 0, ease)
  const face = (i, k, dx, dy) => k > 0.001 && <g key={i} opacity={k} transform={`translate(${dx} ${dy})`}><VCard P={P} G={G} at={c1} list={faces[i][2]} name={faces[i][1]} tag="backup" tagO={tagO} crook={crook2} hi={i === f ? 0.8 * Math.max(glowOn(A, faces[f][0], 1.1), glowOn(A, 'twice3', 1.2), glowOn(A, 'copy5', 1.8) * (copy5 >= 0.999 ? 1 : 0)) : 0} /></g>
  // card 3 · golden
  const gold = pp(A, 'approved4', 0.45), tag3 = P ? 1 : 1 - pp(A, 'type4', 0.2)
  const flyQ = pp(A, 'version4', 0.8, 0, ease), star = [c2[0] + G.w - 6, c2[1] - 5]
  const flyA = P ? [250, 534] : [520, 86], fly = inBeat(A, 'version4') && flyQ < 0.999
  const q3 = i => seq(A, 0, [[['now1', 'then2', 'should4'][i], 1, 0.35]])
  const grow = i => bmp(A, 'now5b', 1.3, 0.25 * i)
  const board = pp(A, 'storm3', 0.35, 0.25) * (1 - pp(A, 'should4', 0.35)), then3 = pp(A, 'backup3b', 0.15)
  // b6: the new switch starts a stack of its own, in the slot the old one left
  const n1 = pp(A, 'night6', 0.5, 0, ease), n2 = pp(A, 'before6', 0.45, 0.05, ease)
  const trap = pp(A, 'trap5', 0.35, 0.3) * (1 - pp(A, 'three5', 0.3)), isnt = pp(A, 'isnt5', 0.25)
  const trapY = P ? 590 : 484, trapX = P ? 270 : 480
  const drops = [['night6', 'moon'], ['before6', 'ticket']]
  const swO = P ? 1 - three : 1
  return (
    <g>
      <Tracker A={A} P={P} slot={3} />
      <g transform={P ? undefined : 'translate(0 20)'}>
      {/* b0: the switch, the old list, the backups that waited on the server */}
      {swO > 0.001 && (
        <g opacity={swO}>
          <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={P ? 1.15 : 0.85} t={t} reduced={A.reduced} hi={P ? 0 : Math.max(glowOn(A, 'live1', 1.6), glowOn(A, 'new6', 1.6), glowOn(A, 'production6', 1.4))} />
          {!P && blank * (1 - prod) > 0.001 && <g opacity={blank * (1 - prod)}>{[-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={G.sw[0] + (dx - 3.5) * 0.85} y={G.sw[1] + 4} width="6.2" height="5.4" rx="1" fill={tint(SEC, 40)} />)}</g>}
          <Txt x={G.sw[0]} y={P ? 198 : 260} s={s} w={800} o={1 - blank}>IDF2SW</Txt>
          {!P && <Txt x={G.sw[0]} y={260} s={s} w={800} o={blank}>new switch</Txt>}
        </g>
      )}
      {three < 0.999 && (
        <g opacity={1 - three}>
          <Pill x={P ? 270 : 285} y={P ? 238 : 206} text="10, 20, 50" o={pp(A, 'list0', 0.35)} hi={glowOn(A, 'list0', 1.6)} s={20} />
          {pp(A, 'backups0', 0.4) > 0.001 && (() => {
            const k = pp(A, 'backups0', 0.4), bx = P ? 140 : 460, by = P ? 306 : 166
            return (
              <g opacity={k}>
                <ConfigCard P={P} x={bx + 14 + 30 * (1 - k)} y={by - 14} w={P ? 250 : 182} h={P ? 92 : 104} lines={['', '']} bars={1} />
                <ConfigCard P={P} x={bx} y={by} w={P ? 250 : 182} h={P ? 92 : 104} name="backups" lines={[LIST, '']} bars={[0, 1]} his={[glowOn(A, 'backups0', 2.4), 0]} />
                <Dev type="server" x={P ? 270 : 735} y={P ? 468 : 220} s={P ? 1 : 1.1} t={t} reduced={A.reduced} hi={glowOn(A, 'backups0', 2.2)} />
              </g>
            )
          })()}
        </g>
      )}
      {/* the three places */}
      <g opacity={rowO}>
        {G.c.map(([x, y], i) => <ConfigCard key={i} P={P} x={x} y={y} w={G.w} h={G.h} dash={1} o={foc(i) * pp(A, 'three0', 0.35, 0.3 + 0.12 * i) * (1 - [live * (1 - blank) + built, deck * (1 - blank) + (n1 >= 0.999 ? 1 : 0), gold][i])} hi={glowOn(A, ['production0', 'backup0', 'golden0'][i], 1.2)} />)}
        {!P && cordO > 0.001 && <Flow pts={[[G.sw[0] + 41, G.sw[1]], [c0[0], G.sw[1]]]} o={cordO} t={t} reduced={A.reduced} />}
        <g opacity={foc(0)}>
          <VCard P={P} G={G} at={c0} list={list1} listP={list1P} name="IDF2SW" tag="running" tagO={pp(A, 'runningconfig1', 0.35)} crook={crook1} o={live * (1 - blank) * (back1 > 0 && back1 < 0.999 ? clamp(1 - back1 * 6) : 1)} diff={[0, clamp(pp(A, 'changed1', 0.25) - pp(A, 'then2', 0.3))]}
            his={[0, glowOn(A, 'typed1', 1.6)]} hi={glowOn(A, 'runningconfig1', 1.3)} />
          {inBeat(A, 'typed1') && A.since('typed1') < 1.4 && <rect x={c0[0] + 19 + list1P * 11 * 11.4} y={lineY(c0[1], 1) - 15} width="9" height="19" fill={PRI} opacity={Math.floor(A.since('typed1') * 4) % 2 ? 0 : 0.9} />}
          {built > 0 && <VCard P={P} G={G} at={c0} ownO={1} ownP={own} name={P ? 'new switch' : null} hi={glowOn(A, 'production6', 1.4)} />}
          {P && live > 0.001 && <g opacity={live * (1 - blank) + prod}><Leds x={c0[0] + (built ? 146 : 132)} y={c0[1] + 17} n={6} on={1} t={t} reduced={A.reduced} /></g>}
        </g>
        {n1 >= 0.999 && (
          <g opacity={foc(1)}>
            <VCard P={P} G={G} at={lerp(c1, [c1[0] + G.back[0], c1[1] + G.back[1]], pp(A, 'before6', 0.4))} ownO={1} ownP={1} name="night 1" />
            {n2 >= 0.999 && <VCard P={P} G={G} at={c1} ownO={1} ownP={1} name="before change" hi={glowOn(A, 'change6', 1.4)} />}
          </g>
        )}
        {deck > 0 && blank < 0.999 && (
          <g opacity={foc(1) * (1 - blank)}>
            {[2, 1].map(k => <VCard key={k} P={P} G={G} at={[c1[0] + G.back[0] * k, c1[1] + G.back[1] * k]} bars={0} o={clamp(backs - (k - 1))} />)}
            {turn < 0.999 && face(f - 1, clamp(1 - turn * 2.5), -16 * turn, 12 * turn)}
            {face(f, f ? clamp((turn - 0.4) * 2.5) : 1, G.back[0] * (1 - turn), G.back[1] * (1 - turn))}
          </g>
        )}
        {gold > 0.001 && (
          <g opacity={foc(2) * gold} transform={`translate(0 ${(12 * (1 - gold)).toFixed(1)})`}>
            <VCard P={P} G={G} at={c2} name="access switch" nameO={pp(A, 'type4', 0.35, 0.1)} tag="golden" tagO={tag3} ownO={1} hi={Math.max(glowOn(A, 'approved4', 1.6), glowOn(A, 'type4', 1.3), glowOn(A, 'settings4', 1.8), inBeat(A, 'version4') && flyQ > 0.99 ? glowOn(A, 'version4', 2.4) : 0, glowOn(A, 'golden6', 1.2))} />
            <GoldStar x={star[0]} y={star[1]} s={0.85 * (1 + 0.5 * bmp(A, 'version4', 0.7, 0.75))} />
          </g>
        )}
        {burstAt(A, 'version4', star[0], star[1], 20, 0.8)}
      </g>
      {/* copies always leave from the card they come from */}
      {mv > 0.001 && mv < 0.999 && <VCard P={P} G={G} at={lerp(c0, c1, mv)} list={LIST70} name="IDF2SW" hi={0.7} />}
      {back1 > 0.001 && back1 < 0.999 && <VCard P={P} G={G} at={lerp(c1, c0, back1)} list={LIST70} name="last night" hi={0.7} />}
      {copy5 > 0.001 && copy5 < 0.999 && <VCard P={P} G={G} at={lerp(c0, c1, copy5)} list={LIST70} name="IDF2SW" crook={1} hi={0.7} />}
      {fromG > 0.001 && fromG < 0.999 && <VCard P={P} G={G} at={lerp(c2, c0, fromG)} ownO={1} hi={0.7} />}
      {[n1, n2].map((q, i) => (q > 0.001 && q < 0.999 ? <VCard key={`n${i}`} P={P} G={G} at={lerp(c0, c1, P ? mix(0.5, 1, q) : q)} ownO={1} ownP={1} o={clamp(q * 6)} hi={0.7} /> : null))}
      <OkDot x={P ? c0[0] + G.w - 4 : G.sw[0] + 42} y={P ? c0[1] + G.h - 6 : G.sw[1] - 20} r={12} o={pp(A, 'restore3', 0.25, 1.05) * (1 - pp(A, 'week3', 0.3))} />
      <Pill x={P ? 474 : 652} y={P ? 324 : 280} text="×2" o={pp(A, 'twice3', 0.3) * (1 - pp(A, 'week3', 0.3))} hi={glowOn(A, 'twice3', 1.4)} />
      {fly && <Pill x={mix(flyA[0], star[0] - (P ? 70 : 60), flyQ)} y={mix(flyA[1], star[1], flyQ)} text="approved" o={clamp(since(A, 'version4') / 0.15) * clamp((1 - flyQ) * 5)} icon={<GoldStar x={0} y={0} s={0.62} />} iconW={24} />}
      {/* names and questions */}
      {three > 0.001 && textO > 0.001 && (
        <g opacity={textO}>
          {['production', 'backup', 'golden'].map((n, i) => {
            const k = tpc(A, ['production0', 'backup0', 'golden0'][i], n, 0, 24), [x, y] = G.name(i), [qx, qy] = G.q(i), kq = q3(i), g = grow(i)
            return (
              <g key={n} opacity={foc(i)}>
                <TLine x={x} y={y} text={n} p={k} w={800} s={P ? 20 : 22} anchor={G.a} hi={glowOn(A, ['production0', 'backup0', 'golden0'][i], 1)} />
                {i === 2 && <GoldStar x={P ? 116 : x + 54} y={y - 7} s={0.6} o={pp(A, 'golden0', 0.3, 0.25) * (1 - gold)} />}
                <TLine x={qx} y={qy} text="?" o={pp(A, 'question0', 0.3) * (1 - kq)} w={900} s={22} anchor={G.a} hi={glowOn(A, 'question0', 1.6)} />
                <TLine x={qx} y={qy} text={['now?', 'then?', 'should?'][i]} o={kq} w={800} s={(P ? 20 : 22) * (1 + 0.14 * g)} anchor={G.a} fill={PURPLE} hi={Math.max(glowOn(A, ['now1', 'then2', 'should4'][i], 1.6), i === 1 ? glowOn(A, 'thenq3', 2) : 0, g)} />
              </g>
            )
          })}
          <TLine x={P ? 28 : 800} y={P ? 484 : 386} text="= baseline" p={tpc(A, 'baseline4', '= baseline')} w={700} s={s} anchor={G.a} hi={glowOn(A, 'baseline4', 1.6)} o={foc(2)} />
        </g>
      )}
      <g opacity={pp(A, 'somewhere2', 0.4) * (P ? textO * foc(1) : 1 - 0.65 * side)}>
        <Dev type="server" x={G.srv[0]} y={G.srv[1]} s={P ? 0.62 : 0.6} t={t} reduced={A.reduced} hi={glowOn(A, 'somewhere2', 1.8)} />
        {!P && <Txt x={488} y={402} s={20} w={700} anchor="start">MonitorServer</Txt>}
      </g>
      {/* two nights side by side */}
      {side > 0.001 && (() => {
        const [x0, y0, x1, y1] = P ? [28, 220, 512, 440] : [260, 104, 890, 340]
        const w = P ? 220 : 280, h = P ? 148 : 176, cy = y0 + (y1 - y0 - h) / 2, ax = x0 + 14, bx = x1 - 14 - w, d = pp(A, 'difference3', 0.3), sl = 40 * (1 - side), n = P ? 3 : 4
        const L = v => ['', '', `port 5: VLAN ${v}`, ''].slice(0, n)
        return (
          <g opacity={side}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.2" />
            <ConfigCard P={P} x={ax - sl} y={cy} w={w} h={h} name="Monday" lines={L(10)} bars={[1, 1, 0, 1].slice(0, n)} diff={[0, 0, d]} his={[0, 0, d]} />
            <ConfigCard P={P} x={bx + sl} y={cy} w={w} h={h} name="Tuesday" lines={L(20)} bars={[1, 1, 0, 1].slice(0, n)} diff={[0, 0, d]} his={[0, 0, d]} />
            <Txt x={(x0 + x1) / 2} y={lineY(cy, 2) + 2} s={P ? 20 : 28} w={900} o={P ? 0 : d}>≠</Txt>
            {!P && [0, 1].map(i => <Txt key={i} x={(x0 + x1) / 2} y={lineY(cy, i)} s={22} w={700} fill={SEC} o={pp(A, 'side3', 0.25, 0.5 + 0.2 * i)}>=</Txt>)}
          </g>
        )
      })()}
      <QCard P={P} box={G.card} o={board} q="What settings did it have before?" qP={tpc(A, 'settings3', 'What settings did it have before?', 0, 30)} ans="backup" ansP={then3} ok={then3} hi={Math.max(glowOn(A, 'start3', 1.4), glowOn(A, 'backup3b', 1.6))}
        icon={<CloudBolt x={G.card[0] + 42} y={G.card[1] + 40} s={0.68} />} />
      {trap > 0.001 && (
        <g opacity={trap}>
          <Glow x={trapX - 118} y={trapY - 27} w={236} h={38} k={Math.max(glowOn(A, 'trap5', 2), glowOn(A, 'isnt5', 1.8))} />
          <Txt x={trapX} y={trapY} s={24} w={800} o={1 - isnt}>backup = golden?</Txt>
          <Txt x={trapX} y={trapY} s={24} w={800} o={isnt}>backup ≠ golden</Txt>
        </g>
      )}
      {/* b6: each night, and before each change, one more copy joins the stack */}
      {drops.map(([k, what], i) => {
        const o = pp(A, k, 0.25) * (i ? 1 : 1 - pp(A, 'before6', 0.25))
        if (!(o > 0.001)) return null
        return (
          <g key={k} opacity={o}>
            {what === 'moon' ? <StoryGlyph kind="moon" x={G.drop[0]} y={G.drop[1]} s={0.95} /> : <g transform={`translate(${G.drop[0]} ${G.drop[1]})`}><Glyph kind="ticket31" c={PRI} /></g>}
          </g>
        )
      })}
      </g>
    </g>
  )
}

// ====================================================================================================================
// 16 · running — `running-startup` (TwoStores, MonthLine)
// ====================================================================================================================
const runGeo = P => (P
  ? { out: [23, 91, 494, 430], mem: [28, 96, 484, 204], sav: [28, 316, 484, 200], ml: [44, 118], sl: [44, 338], w: 420, h: 134, c1: [60, 134], c2: [60, 354], leds: [78, 284, 12, 28], lock: [422, 337, 0.72], pill: [462, 308],
    mon: { y: 548, ly: 574, x: [80, 215, 350] }, person: [270, 580], nc: [210, 606], off: [210, 638], pc: [450, 592], cloud: [270, 584], cmd: [28, 548, 484, 78], tag: [270, 546], slim: [28, 562, 484, 48], bolt: [270, 78], save: [92, 566], rem: [262, 566], strip: [24, 592, 492, 50] }
  : { out: [55, 105, 850, 280], mem: [60, 110, 410, 270], sav: [490, 110, 410, 270], ml: [80, 140], sl: [510, 140], w: 362, h: 176, c1: [84, 154], c2: [514, 154], leds: [104, 355, 12, 26], lock: [863, 132, 0.85], pill: [480, 244],
    mon: { y: 452, ly: 480, x: [240, 400, 560] }, person: [470, 478], nc: [400, 508], off: [480, 412], pc: [785, 480], cloud: [660, 476], cmd: [60, 440, 500, 76], tag: [480, 416], slim: [280, 446, 400, 48], bolt: [480, 90], save: [330, 422], rem: [500, 422], strip: [40, 452, 880, 60] })
// one config line (its text, or a gray bar) on its way from card to card, on an opaque strip
function FlyLine({ x, y, text, w = 200, o = 1 }) {
  return (
    <g opacity={o}>
      <rect x={x - 8} y={y - 20} width={w + 16} height="28" rx="6" fill={SURF} stroke={WARN} strokeWidth="2" />
      {text ? <Txt x={x} y={y} s={19} w={700} anchor="start" mono>{text}</Txt> : <rect x={x} y={y - 14} width={w} height="14" rx="3" fill={tint(SEC, 48)} />}
    </g>
  )
}
const CloudBolt = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="storm">
    <path d="M -34 6 Q -42 -14 -22 -16 Q -14 -32 6 -26 Q 24 -34 30 -16 Q 46 -12 36 6 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M 4 -8 L -8 12 L 2 12 L -4 30 L 14 6 L 4 6 L 10 -8 Z" fill={WARN} stroke={BG} strokeWidth="1.6" strokeLinejoin="round" />
  </g>
) : null)
const Bolt = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><path d="M 3 -14 L -9 3 L -1 3 L -4 14 L 9 -4 L 1 -4 Z" fill={WARN} stroke={BG} strokeWidth="1.6" strokeLinejoin="round" /></g> : null)
// the "=" / "≠" between two copies
const EqPill = ({ x, y, o = 1, ne, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o}>
    {hi > 0.001 && <circle cx={x} cy={y} r="26" fill={WARN} opacity={0.35 * hi} />}
    <circle cx={x} cy={y} r="18" fill={SURF} stroke={ne ? WARN : OK} strokeWidth="2.6" /><Txt x={x} y={y + 8} s={24} w={900}>{ne ? '≠' : '='}</Txt>
  </g>
) : null)
const V10 = 'port 5: VLAN 10', V20 = 'port 5: VLAN 20', HOSTN = 'hostname IDF2SW', ADDR = 'address 10.61.10.3', TEMP = 'Fa0/24: TEMP-TEST'

function RunningStartup({ A, P }) {
  const t = A.t, G = runGeo(P), s = fsOf(P), L = (c, i) => [c[0] + 16, lineY(c[1], i)]
  // phones: a travelling line steps aside, goes up or down, and steps back, so it never crosses the other lines
  const way = (a, b, q) => (P ? [a[0] + 185 * clamp(Math.min(q, 1 - q) / 0.24), mix(a[1], b[1], clamp((q - 0.22) / 0.56))] : lerp(a, b, q))
  const on = k => since(A, k) >= 0
  // --- the two copies, line by line
  const moved = pp(A, 'only1', 0.35, 0, lin)
  const cover2 = io(A, 'march2', 'saved3'), cover1 = io(A, 'power2', 'saved3')
  const fall3 = pp(A, 'empties3', 0.7), back3 = i => pp(A, 'startupconfig3', 0.6, 0.12 * i, ease)
  const gen = io(A, 'switch4', 'cure4') // b4: another day, other settings: lines 2 and 3 are gray
  const fall4 = pp(A, 'restart4', 0.55), back4 = i => pp(A, 'restart4', 0.6, 0.6 + 0.12 * i, ease)
  const slide4 = pp(A, 'startup4', 0.35, 0, ease)
  const lost5 = io(A, 'lose5', 'compare5')
  const lab = pp(A, 'forty6', 0.4), desc = tpc(A, 'description6', TEMP.slice(7), 0, 14)
  const arrived3 = back3(2) >= 0.999, arrived4 = back4(1) >= 0.999
  // card 1's line 2
  let r2 = V10, s2 = V10
  if (on('only1')) r2 = V20
  if (on('march2')) r2 = V10 // March: the port is still where it was
  if (on('exam2')) r2 = V20
  if (on('startupconfig3')) r2 = V10
  if (on('cure4')) r2 = V20
  if (slide4 >= 0.999) s2 = V20
  if (lab > 0.5) { r2 = TEMP; s2 = 'Fa0/24:' }
  const labIn = lab > 0 && lab < 1 ? Math.abs(lab - 0.5) * 2 : 1
  const r2P = lab > 0.5 ? (7 + desc * 10) / 17 : inBeat(A, 'only1') ? mix(13.01 / 15, 1, moved) : inBeat(A, 'exam2') ? mix(13.01 / 15, 1, pp(A, 'exam2', 0.35, 0, lin)) : inBeat(A, 'march2') ? mix(13.01 / 15, 1, pp(A, 'march2', 0.3, 0, lin)) : 1
  const gone3 = i => (on('startupconfig3') ? (back3(i) >= 0.999 ? 0 : 1) : fall3)
  const gone4 = i => (i === 0 ? 0 : arrived4 ? 0 : back4(i - 1) >= 0.999 ? 0 : fall4)
  const lose1 = [0, 1, 2].map(i => Math.max(gone3(i), gone4(i), lost5))
  const lose2 = [0, 1, 2].map(() => lost5)
  const bars1 = [cover1, Math.max(cover1, gen), Math.max(cover1, gen)], bars2 = [cover2, Math.max(cover2, gen), Math.max(cover2, gen)]
  const some = io(A, 'some4', 'restart4', 0.3, 0.3)
  const diff1 = [0, Math.max(io(A, 'only1', 'march2', 0.3), io(A, 'saved3', 'empties3', 0.3), some, io(A, 'cure4', 'startup4', 0.3), pp(A, 'description6', 0.3)), some]
  const old = glowOn(A, 'old3', 1.8)
  const his1 = [0, Math.max(glowOn(A, 'setting1', 1.5), glowOn(A, 'exam2', 1.8), glowOn(A, 'saved3', 1.6), old, glowOn(A, 'some4', 1.6), glowOn(A, 'description6', 2), glowOn(A, 'find6', 2)), glowOn(A, 'some4', 1.6)]
  const his2 = [0, Math.max(glowOn(A, 'know1', 2.4), old), 0]
  // --- the switch itself
  const dark = io(A, 'power2', 'comes2', 0.3, 0.4), dead = io(A, 'dies5', 'compare5', 0.4)
  const lit = (0.25 + 0.75 * pp(A, 'obeys0', 0.4)) * (1 - dark) * (1 - dead)
  const body = 1 - 0.65 * Math.max(dark, dead)
  const outline = pp(A, 'twist0', 0.7, 0, ease), inside = glowOn(A, 'inside5', 2.2), outHi = Math.max(glowOn(A, 'switch4', 1.8), inside, glowOn(A, 'twist0', 1.2))
  const [ox, oy, ow, oh] = G.out
  // "≠" / "=" on the border
  const ne = Math.max(io(A, 'know1', 'march2', 0.3), pp(A, 'dont6', 0.3)), eq = Math.max(io(A, 'startup4', 'backup5', 0.25, 0.3, 0.1), io(A, 'compare5', 'forty6', 0.3))
  // --- the lower lane
  const month = io(A, 'march2', 'storm4'), M = G.mon
  const dotX = seq(A, M.x[0], [['may2', M.x[2], 0.8], ['march3', M.x[0], 0.4]])
  const backM = pp(A, 'march3', 0.3), shown = pp(A, 'showed3', 0.6, 0, lin)
  const walk = pp(A, 'finished1', 1.6, 0.25, ease), logQ = pp(A, 'log2', 1.1, 0.2, ease)
  const person0 = io(A, 'caught0', 'two0'), person1 = pp(A, 'finished1', 0.25) * clamp((1 - walk) * 4), person2 = pp(A, 'log2', 0.2) * clamp((1 - logQ) * 4)
  const cmd = io(A, 'cure4', 'backup5', 0.35, 0.3, 0.2)
  const tag = io(A, 'backup5', 'somewhere5', 0.35, 0.3, 0.25), slim = io(A, 'somewhere5', 'forty6', 0.4)
  const LX = G.leds, five = LX[0] + 4 * LX[3]
  const store = ([x, y, w, h], [tx, ty], name) => <g><rect x={x} y={y} width={w} height={h} rx="12" fill={tint(SEC, 9)} stroke={SEC} strokeWidth="2" /><Txt x={tx} y={ty} s={s} w={800} anchor="start" fill={SEC}>{name}</Txt></g>
  const start = pp(A, 'starts0', 0.3) * (1 - pp(A, 'setting1', 0.3))
  return (
    <g>
      <Tracker A={A} P={P} slot={3} />
      <g opacity={body}>
        {outHi > 0.001 && <rect x={ox - 3} y={oy - 3} width={ow + 6} height={oh + 6} rx="18" fill="none" stroke={WARN} strokeWidth="7" opacity={0.4 * outHi} />}
        <rect x={ox} y={oy} width={ow} height={oh} rx="15" fill="none" stroke={PRI} strokeWidth="2.6" pathLength="100" strokeDasharray="100 100" strokeDashoffset={100 * (1 - outline)} opacity={outline > 0.001 ? 1 : 0} />
        {store(G.mem, G.ml, 'memory')}{store(G.sav, G.sl, 'saved')}
        <g data-obj="port lights">
          {Array.from({ length: LX[2] }, (_, i) => <rect key={i} x={LX[0] + i * LX[3] - 7} y={LX[1] - 6} width="14" height="11" rx="2.5" fill={lit > 0.02 ? OK : tint(SEC, 30)} opacity={lit > 0.02 ? lit * (A.reduced || !on('obeys0') ? 1 : 0.4 + 0.6 * (Math.sin(t * (4 + (i % 4) * 1.3) + i * 1.9) > -0.3 ? 1 : 0)) : 1} />)}
          <Glow x={five - 13} y={LX[1] - 12} w={26} h={23} k={glowOn(A, 'works1', 2)} />
          <OkDot x={P ? LX[0] + 12.6 * LX[3] - 18 : LX[0] + 12.4 * LX[3] - 8} y={LX[1]} r={10} o={io(A, 'works1', 'march2')} />
        </g>
        <ConfigCard P={P} x={G.c1[0]} y={G.c1[1]} w={G.w} h={G.h} name="IDF2SW" tag="running-config" tagO={pp(A, 'runningconfig0', 0.3)} lines={[HOSTN, r2, ADDR]} ps={[1, r2P, 1]} bars={bars1} lose={lose1} diff={diff1} his={his1}
          hi={Math.max(glowOn(A, 'two0', 1.6), glowOn(A, 'runningconfig0', 1.8), glowOn(A, 'from4', 1.1))} o={1} />
        <ConfigCard P={P} x={G.c2[0]} y={G.c2[1]} w={G.w} h={G.h} name="IDF2SW" tag="startup-config" tagO={pp(A, 'startupconfig0', 0.3)} lines={[HOSTN, s2, ADDR]} bars={bars2} lose={lose2} his={his2} diff={[0, 0, 0]}
          hi={Math.max(glowOn(A, 'two0', 1.6), glowOn(A, 'startupconfig0', 1.8), slide4 >= 0.999 ? glowOn(A, 'startup4', 2) : 0)} />
        {/* Lab 40: the place where the saved copy has nothing */}
        {pp(A, 'startup6', 0.3) > 0.001 && <rect x={L(G.c2, 1)[0] + 8 * 11.4 + 2} y={L(G.c2, 1)[1] - 19} width={10 * 11.4} height="25" rx="5" fill={tint(WARN, 10)} stroke={WARN} strokeWidth="2.2" strokeDasharray="7 5" opacity={pp(A, 'startup6', 0.3)} />}
        <g opacity={pp(A, 'startupconfig0', 0.35)} transform={`translate(${G.lock[0]} ${G.lock[1]})`}>
          {Math.max(glowOn(A, 'survives3', 2.4), glowOn(A, 'copy4a', 1.6)) > 0.001 && <circle r="21" fill={WARN} opacity={0.35 * Math.max(glowOn(A, 'survives3', 2.4), glowOn(A, 'copy4a', 1.6))} />}
          <Floppy x={0} y={0} s={G.lock[2] * 0.86} />
        </g>
        <OkDot x={G.lock[0] - 30} y={G.lock[1] + 1} r={11} o={io(A, 'survives3', 'switch4', 0.25)} />
        {start > 0.001 && (P
          ? <KIT.Arrow x1={456} y1={354} x2={456} y2={270} p={1} dash="7 6" w={3} />
          : <KIT.Arrow x1={514} y1={300} x2={448} y2={300} p={1} dash="7 6" w={3} />)}
      </g>
      {/* the one movement of this scene: lines travel between the two copies */}
      {[HOSTN, V10, ADDR].map((tx, i) => { const q = back3(i); return q > 0.001 && q < 0.999 ? <FlyLine key={i} x={way(L(G.c2, i), L(G.c1, i), q)[0]} y={way(L(G.c2, i), L(G.c1, i), q)[1]} text={tx} w={tx.length * 11.4} /> : null })}
      {[1, 2].map(i => { const q = back4(i - 1), p = way(L(G.c2, i), L(G.c1, i), q); return q > 0.001 && q < 0.999 ? <FlyLine key={`r${i}`} x={p[0]} y={p[1]} w={P ? 170 : 200} /> : null })}
      {slide4 > 0.001 && slide4 < 0.999 && (() => { const p = way(L(G.c1, 1), L(G.c2, 1), slide4); return <FlyLine x={p[0]} y={p[1]} text={V20} w={171} /> })()}
      {/* what the learner has to work out */}
      {[[G.c1, cover1], [G.c2, cover2]].map(([c, k], i) => <QDot key={i} x={c[0] + G.w / 2} y={c[1] + (P ? 84 : 92)} r={24} s={30} o={Math.min(k, pp(A, 'happened2', 0.3))} />)}
      {dead > 0.001 && <rect x={ox} y={oy} width={ow} height={oh} rx="15" fill="none" stroke={WARN} strokeWidth="3" strokeDasharray="10 7" opacity={dead} />}
      <EqPill x={G.pill[0]} y={G.pill[1]} o={ne * labIn} ne hi={Math.max(glowOn(A, 'know1', 1.6), glowOn(A, 'dont6', 1.6))} />
      <EqPill x={G.pill[0]} y={G.pill[1]} o={eq} hi={Math.max(glowOn(A, 'compare5', 1.6), glowOn(A, 'startup4', 1.6))} />
      {/* the lower lane, one picture at a time */}
      {person0 > 0.001 && <g><PersonGlyph x={G.person[0]} y={G.person[1]} s={1.7} o={person0} /><QDot x={G.person[0] + 30} y={G.person[1] - 24} o={person0} r={15} /></g>}
      {person1 > 0.001 && <g transform={`translate(${(walk * (P ? 130 : 220)).toFixed(1)} ${A.reduced ? 0 : (-3 * Math.abs(Math.sin(walk * 12))).toFixed(1)})`}><PersonGlyph x={G.person[0]} y={G.person[1]} s={1.7} o={person1} /><Pill x={G.person[0] + 30} y={G.person[1] - 24} text="finished?" anchor="start" o={person1} /></g>}
      {month > 0.001 && (
        <g opacity={month}>
          <line x1={M.x[0]} y1={M.y} x2={M.x[2]} y2={M.y} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
          {shown > 0.001 && <line x1={M.x[0]} y1={M.y} x2={mix(M.x[0], M.x[2], shown)} y2={M.y} stroke={WARN} strokeWidth="4.5" strokeDasharray="2 9" strokeLinecap="round" />}
          {M.x.map((x, i) => <g key={i}><circle cx={x} cy={M.y} r="5" fill={BG} stroke={SEC} strokeWidth="2.4" /><Txt x={x} y={M.ly} s={s} w={700}>{['Mar', 'Apr', 'May'][i]}</Txt></g>)}
          <circle cx={dotX} cy={M.y} r={10 + 3 * bmp(A, 'march3', 1)} fill={backM > 0.5 ? WARN : PURPLE} stroke={BG} strokeWidth="2" />
          {inBeat(A, 'may2') && burstAt(A, 'may2', M.x[2], M.y, 14, 0.8)}
        </g>
      )}
      {person2 > 0.001 && (P
        ? <PersonGlyph x={80 - 36 * logQ} y={612} s={1.3} o={person2} />
        : <PersonGlyph x={190 - 90 * logQ} y={456} s={1.4} o={person2} />)}
      <TLine x={G.off[0]} y={G.off[1]} text="power out · 1 hour" p={tpc(A, 'power2', 'power out · 1 hour', 0.2)} o={month * (1 - pp(A, 'comes2', 0.35, 0.7))} w={800} s={s} anchor="middle" hi={glowOn(A, 'power2', 2)} />
      <TLine x={G.nc[0]} y={G.nc[1]} text="no changes since March" p={tpc(A, 'touched2', 'no changes since March')} o={month} w={700} s={s} anchor="middle" hi={glowOn(A, 'touched2', 1.8)} />
      <Dev type="pc" x={G.pc[0]} y={G.pc[1]} s={P ? 0.9 : 1} t={t} reduced={A.reduced} o={io(A, 'wrong2', 'storm4')} q={pp(A, 'wrong2', 0.3, 0.2)} hi={glowOn(A, 'wrong2', 2)} />
      <CloudBolt x={G.cloud[0]} y={G.cloud[1]} s={P ? 1.4 : 1.3} o={io(A, 'storm4', 'cure4', 0.4, 0.3)} />
      {cmd > 0.001 && <CmdCard P={P} x={G.cmd[0]} y={G.cmd[1]} w={G.cmd[2]} h={G.cmd[3]} prompt="IDF2SW#" lines={[{ text: 'copy running-config startup-config', typed: tpc(A, 'copy4', 'copy running-config startup-config', 0, 22), glow: glowOn(A, 'copy4', 2.6) * 0.7 }]} o={cmd} />}
      {tag > 0.001 && <><Pill x={G.tag[0]} y={G.tag[1]} text="= backup?" s={22} w={110} o={tag} hi={glowOn(A, 'backup5', 1.4)} /><XBadge x={G.tag[0] + 88} y={G.tag[1]} s={0.8} o={tag * pp(A, 'backup5', 0.3, 0.9)} tone="neutral" /></>}
      {slim > 0.001 && (
        <g opacity={slim} data-obj="latest backup">
          <Glow x={G.slim[0]} y={G.slim[1]} w={G.slim[2]} h={G.slim[3]} k={Math.max(glowOn(A, 'somewhere5', 2.4), glowOn(A, 'latest5', 1.4))} />
          <rect x={G.slim[0]} y={G.slim[1]} width={G.slim[2]} height={G.slim[3]} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <DocIcon kind="backup" x={G.slim[0] + 30} y={G.slim[1] + 24} s={0.72} />
          <Txt x={G.slim[0] + 58} y={G.slim[1] + 31} s={s} w={800} anchor="start">backup on MonitorServer</Txt>
        </g>
      )}
      <EqPill x={G.tag[0]} y={P ? 540 : 416} o={io(A, 'latest5', 'forty6', 0.25)} hi={glowOn(A, 'latest5', 1.4)} />
      <Bolt x={G.bolt[0]} y={G.bolt[1]} s={0.95} o={pp(A, 'power6', 0.3)} />
      {inBeat(A, 'power6') && <circle cx={G.bolt[0]} cy={G.bolt[1]} r="19" fill={WARN} opacity={0.25 * glowOn(A, 'power6', 2)} />}
      {pp(A, 'find6', 0.3) > 0.001 && <StoryGlyph kind="magnifier" x={G.c1[0] + G.w - (P ? 100 : 60)} y={L(G.c1, 1)[1] - 6 + (A.reduced ? 0 : 2.5 * Math.sin(t * 2.4))} s={1.1} o={pp(A, 'find6', 0.3)} />}
      <TLine x={G.save[0]} y={G.save[1]} text="ticket + save" p={Math.max((6.01 / 13) * tpc(A, 'ticket6', 'ticket'), pp(A, 'save6b', 0.01) * mix(6.01 / 13, 1, tpc(A, 'save6b', ' + save')))} w={800} s={22} hi={Math.max(glowOn(A, 'ticket6', 1.2), glowOn(A, 'save6b', 1.2))} />
      <TLine x={G.rem[0]} y={G.rem[1]} text="or remove it" p={tpc(A, 'remove6', 'or remove it')} w={800} s={22} hi={glowOn(A, 'remove6', 1.4)} />
      <LabStrip P={P} x={G.strip[0]} y={G.strip[1]} w={G.strip[2]} h={G.strip[3]} lab={40} text="find the unsaved line" o={pp(A, 'forty6', 0.35, 0.25)} hi={glowOn(A, 'forty6', 2)} />
    </g>
  )
}

// ====================================================================================================================
// 17 · audit — `golden-audit` (DocSheet golden, ConfigFront, the desk port demo, 40 tiles)
// ====================================================================================================================
const AUDIT_ROWS = ['login banner', 'console password + timeout', 'enable secret', 'password encryption', 'logs, with time', 'PortFast + BPDU guard']
const AUDIT_KEYS = ['banner1', 'console1', 'secret1', 'stored1', 'logs1', 'desk1']
const REAL = ['banner ▮▮▮▮', 'exec-timeout 5 0', 'enable secret ▮▮▮▮', 'service password-encryption', 'logging 10.61.10.6', 'spanning-tree portfast']
// gray bars stand for lines nobody has read yet
const AUDIT_BARS = [150, 262, 138, 204, 160, 222]
const auditGeo = P => (P
  ? { box: k => [28, 96, 512, mix(424, 228, k)], first: 168, okX: 483, front: [120, 438, 300, 82], fName: [270, 543], aud: [270, 577], strip: [24, 592, 492, 50], gap: [52, 388, 290, 28],
    demo: { mid: 90, a: [28, 104, 484, 214], b: [28, 340, 484, 214], pcs: [66, 116, 166], port: 250, sw: 448, cy: 122, s: 0.46, sws: 0.62 }, fast: { pc: [70, 500], x1: 104, x2: 190, sw: [236, 500], tx: [292, 507] }, drift: [[28, 472], [28, 506]], noT: [180, 532, 180, 84], exc: { x: 44, y: 258, pitch: 34, pr: [424, 354], tk: [28, 408, 484, 52], tag: [270, 494] },
    q: [[270, 556, 'middle'], [270, 556, 'middle'], [270, 608, 'middle']], fix: { rout: [28, 479], low: [124, 479], gate: [250, 472], std: [286, 479], tk: [110, 568], disk: [250, 568], card: [352, 529, 84, 78], ar: [[152, 218], [282, 342]] },
    grid: { x: 40, y: 100, dx: 57.5, dy: 58, w: 48, h: 44 }, moon: [440, 440], list: [90, 490, 360, 78] }
  : { box: k => [60, 96, 450, mix(440, 236, k)], first: 168, okX: 424, front: [540, 136, 340, 114], fName: [710, 282], aud: [710, 118], strip: [40, 452, 880, 60], gap: [474, 393, 326, 28],
    demo: { mid: 84, a: [60, 104, 840, 176], b: [60, 300, 840, 176], pcs: [110, 196, 282, 368], port: 520, sw: 790, cy: 108, s: 0.66, sws: 0.8 }, fast: { pc: [110, 484], x1: 148, x2: 282, sw: [326, 484], tx: [392, 491] }, drift: [[60, 488]], noT: [700, 448, 180, 62], exc: { x: 484, y: 168, pitch: 42, pr: [745, 288], tk: [80, 264, 320, 62], tag: [240, 362] },
    q: [[60, 488, 'start'], [60, 488, 'start'], [330, 488, 'start']], fix: { rout: [60, 489], low: [156, 489], gate: [288, 482], std: [326, 489], tk: [600, 482], disk: [706, 482], card: [778, 449, 92, 66], ar: [[642, 676], [734, 768]] },
    grid: { x: 200, y: 110, dx: 70, dy: 60, w: 58, h: 48 }, moon: [830, 140], list: [300, 432, 360, 72] })
// a switch's front: a small console port and screen at the left, 24 ports, one uplink
function ConfigFront({ x, y, w, h, o = 1, hi = 0, screen = 0, cons = 0, ports = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const px = x + w * 0.25, pw = (w * 0.7) / 12, ph = Math.min(18, h * 0.2)
  return (
    <g opacity={o} data-obj="switch front">
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={12} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <Glow x={x + 14} y={y + h * 0.18} w={w * 0.15} h={h * 0.26} k={screen} rx={4} pad={4} />
      <rect x={x + 14} y={y + h * 0.18} width={w * 0.15} height={h * 0.26} rx="4" fill={screen > 0.05 ? tint(WARN, 30) : BG} stroke={SEC} strokeWidth="2" />
      {[0.36, 0.64].map(k => <line key={k} x1={x + 20} x2={x + 8 + w * 0.15 - (k > 0.5 ? 10 : 0)} y1={y + h * (0.18 + 0.26 * k)} y2={y + h * (0.18 + 0.26 * k)} stroke={SEC} strokeWidth="2.2" />)}
      <Glow x={x + 18} y={y + h * 0.6} w={w * 0.1} h={h * 0.22} k={cons} rx={4} pad={4} />
      <rect x={x + 18} y={y + h * 0.6} width={w * 0.1} height={h * 0.22} rx="3" fill={cons > 0.05 ? tint(WARN, 40) : BG} stroke={SEC} strokeWidth="2" />
      {Array.from({ length: 24 }, (_, i) => {
        const cx = px + (i % 12) * pw, cy = y + h * (i < 12 ? 0.24 : 0.56), lit = clamp(ports * 1.6 - (i % 12) * 0.05)
        return <g key={i}><rect x={cx} y={cy} width={pw - 5} height={ph} rx="2.5" fill={lit > 0.02 ? tint(WARN, 45 * lit) : BG} stroke={lit > 0.5 ? WARN : SEC} strokeWidth="1.8" /><circle cx={cx + (pw - 5) / 2} cy={cy + ph + 5} r="2.2" fill={OK} opacity={reduced ? 0.9 : 0.35 + 0.6 * (Math.sin(t * (4 + (i % 5)) + i * 1.7) > -0.2 ? 1 : 0)} /></g>
      })}
    </g>
  )
}
const Moon = ({ x, y, s = 1, o = 1 }) => <StoryGlyph kind="moon" x={x} y={y} s={s} o={o} />
// a small ticket shape (no text inside unless given)
function MiniTicket({ x, y, w = 60, h = 32, o = 1, text, ok = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, y0 = y - h / 2, r = Math.min(7, h * 0.18)
  return (
    <g opacity={o} data-obj="ticket">
      <Glow x={x0} y={y0} w={w} h={h} k={hi} />
      <path d={`M ${x0} ${y0} L ${x0 + w} ${y0} L ${x0 + w} ${y - r} A ${r} ${r} 0 0 0 ${x0 + w} ${y + r} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} L ${x0} ${y + r} A ${r} ${r} 0 0 0 ${x0} ${y - r} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      {text ? <Txt x={x0 + 24} y={y + 7} s={20} w={800} anchor="start">{text}</Txt> : [0.36, 0.64].map(k => <line key={k} x1={x0 + 14} x2={x0 + w - (k > 0.5 ? 24 : 14)} y1={y0 + h * k} y2={y0 + h * k} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" />)}
      <OkDot x={x0 + w - 28} y={y} r={12} o={ok} />
    </g>
  )
}
// one switch as a tile
function SwTile({ x, y, w, h, amber = 0, seen = 0, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="tile">
      <Glow x={x - w / 2} y={y - h / 2} w={w} h={h} k={hi} pad={3} rx={6} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="6" fill={amber > 0.02 ? tint(WARN, 32 * amber) : SURF} stroke={amber > 0.5 ? WARN : SEC} strokeWidth={amber > 0.5 ? 2.8 : 2} />
      <line x1={x - w * 0.32} x2={x + w * 0.32} y1={y - h * 0.18} y2={y - h * 0.18} stroke={SEC} strokeWidth="2.2" />
      {[-0.3, -0.1, 0.1, 0.3].map(k => <circle key={k} cx={x + w * k} cy={y + h * 0.16} r={w * 0.05} fill={amber > 0.5 ? WARN : seen > 0.5 ? OK : tint(SEC, 50)} />)}
    </g>
  )
}

function GoldenAudit({ A, P }) {
  const t = A.t, G = auditGeo(P), s = fsOf(P), all = 1 - pp(A, 'one6', 0.35)
  const fold = clamp(pp(A, 'different4', 0.5, 0, ease) - pp(A, 'fix5', 0.5, 0, ease)), box = G.box(fold), y = i => G.first + 42 * i
  const run = pp(A, 'run2', 0.45), ex = io(A, 'name4', 'fix5', 0.4, 0.3), real = run * (1 - fold)
  const cur = since(A, 'clean5') >= 0 ? null : since(A, 'fix5') >= 0 ? 5 : since(A, 'different4') >= 0 ? null : since(A, 'portfast2') >= 0 ? 5 : null
  const rows = AUDIT_ROWS.map((v, i) => ({
    v, p: tpc(A, AUDIT_KEYS[i], v),
    ok: i < 5 ? pp(A, 'five2', 0.2, 0.25 * i) : pp(A, 'clean5', 0.25), hi: i === 5 ? Math.max(glowOn(A, 'sixth1', 1.4), glowOn(A, 'guard1', 1.4), glowOn(A, 'gap3', 2.2), glowOn(A, 'fix5', 2.4), glowOn(A, 'clean5', 1.4)) : glowOn(A, AUDIT_KEYS[i], 1.3),
    warn: i === 5 ? pp(A, 'no2', 0.3) * (1 - pp(A, 'add5', 0.4, 0.5)) : 0, warnMark: 0,
  }))
  // phones have room for one sheet: from "Run it on IDF2SW" it is IDF2SW's own (`mine`), never the golden one with a gap
  const mine = AUDIT_ROWS.map((v, i) => (i < 5
    ? { v, p: 1, ok: pp(A, 'five2', 0.2, 0.25 * i), warnMark: 0 }
    : { v: 'PortFast', p: tpc(A, 'portfast2', 'PortFast'), ok: pp(A, 'portfast2', 0.25, 0.3), hi: glowOn(A, 'portfast2', 1.4), warnMark: 0 }))
  const barsOf = (rs, o) => o * (1 - fold) > 0.001 && rs.map((r, i) => { const k = clamp(1 - r.p * 5); return k > 0.001 && (
    <g key={i} opacity={k * o * (1 - fold)}>
      <Glow x={box[0] + 20} y={y(i) - 19} w={AUDIT_BARS[i] + 8} h={26} k={bmp(A, 'six0', 0.7, 0.16 * i)} pad={0} rx={6} />
      <rect x={box[0] + 24} y={y(i) - 14} width={AUDIT_BARS[i]} height="15" rx="3" fill={tint(SEC, 48)} />
    </g>
  ) })
  const rul = pp(A, 'line0', 1.5, 0, ease), rulO = inBeat(A, 'line0') ? clamp(Math.min(since(A, 'line0') / 0.2, (2 - since(A, 'line0')) / 0.3)) : 0
  const gapO = pp(A, 'no2', 0.35) * (1 - fold), filled = pp(A, 'add5', 0.3, 0.55)
  const glyphs = [['banner1', 'screen'], ['console1', 'port'], ['secret1', 'key'], ['stored1', 'lock'], ['logs1', 'server'], ['desk1', 'ports']]
  // the desk port demo
  const D = G.demo, demo = io(A, 'matters2', 'gap3', 0.35, 0.35), sheetO = 1 - demo, bpdu = pp(A, 'comes2b', 1, 0, ease), shut = pp(A, 'comes2b', 0.25, 1), known = pp(A, 'plugged2', 0.35), wo = pp(A, 'without2', 0.35)
  const rip = since(A, 'trouble2') >= 0 ? since(A, 'trouble2') : -1
  const fast = io(A, 'portfast2', 'matters2', 0.35, 0.3), online = pp(A, 'online2', 0.3)
  // drift, spelled out as it is said
  const d1 = tpc(A, 'drift3', 'drift'), d2 = tpc(A, 'difference3', ' = a difference'), d3 = pp(A, 'recorded3', 0.25, 0, lin), lane3 = 1 - pp(A, 'different4', 0.3)
  const full = P ? 'drift = a difference' : 'drift = a difference nobody recorded'
  const X = G.exc, exY = i => X.y + X.pitch * i
  const EX = [['hostname IDF2SW', 'name4', 1], ['10.61.10.3', 'address4', 1], ['Fa0/9  · VLAN 10', 'other4', 0], ['Fa0/10 · VLAN 70', 'seventy4', 0], ['Fa0/11 · VLAN 10', 'other4', 0]]
  const wrongQ = io(A, 'different4', 'diff4b', 0.35, 0.3, 0.3), diffQ = io(A, 'diff4b', 'fix5'), recQ = io(A, 'recorded4', 'fix5', 0.3)
  const F = G.fix, fixO = all, open = pp(A, 'approved5', 0.5, 0, ease), rideQ = pp(A, 'ticket5', 0.5, 0, ease)
  // forty tiles
  const g = G.grid, tile = i => [g.x + g.w / 2 + g.dx * (i % 8), g.y + g.h / 2 + g.dy * Math.floor(i / 8)], ME = P ? 19 : 20, OFF = [11, 29]
  const one = pp(A, 'one6', 0.6, 0, ease), forty = i => pp(A, 'forty6', 0.3, 0.035 * ((i * 7) % 40))
  const scan = pp(A, 'tool6', P ? 3 : 3, 0, lin), seen = i => clamp((scan * 40 - i) * 2)
  const sp = scan * 39.99, sr = Math.floor(sp / 8), sc = (sp % 8) * (8 / 8), starAt = [g.x + g.w / 2 + g.dx * Math.min(7, sc), g.y + g.h / 2 + g.dy * sr]
  const starO = inBeat(A, 'tool6') ? clamp(Math.min(since(A, 'tool6') / 0.2, (3.4 - since(A, 'tool6')) / 0.3)) : 0
  const short = pp(A, 'short6', 0.35), dropQ = pp(A, 'short6', 0.7, 0.35, ease), list = pp(A, 'short6', 0.3, 0.2)
  return (
    <g>
      <Tracker A={A} P={P} slot={3} />
      {all > 0.001 && (
        <g opacity={all}>
          <g opacity={sheetO}>
          <DocSheet P={P} box={box} kind="golden" title="Golden · access switch" pitch={42} rows={rows} o={P ? 1 - run : 1} fold={{ at: 0, rows: 5, text: '5 lines ✓', p: fold }} hi={Math.max(glowOn(A, 'golden0b', 1.6), P ? 0 : glowOn(A, 'clean5', 1.2))}>
            {barsOf(rows, 1)}
            {/* five of the six are the learner's own, from Lab 37 */}
            {[0, 1, 2, 3, 4].map(i => <Txt key={i} x={P ? 432 : 438} y={y(i)} s={19} w={700} anchor="end" fill={PURPLE} o={pp(A, 'five1', 0.3, 0.3 + 0.12 * i) * (1 - pp(A, 'run2', 0.3))}>Lab 37</Txt>)}
          </DocSheet>
          <GoldStar x={box[2] - 46} y={box[1] + 21} s={0.72} o={P ? 1 - run : 1} />
          {P && run > 0.001 && (
            <g opacity={run}>
              <DocSheet P={P} box={box} kind="config" title="IDF2SW" sub="checked against golden" pitch={42} rows={mine} focus={cur} fold={{ at: 0, rows: 5, text: '5 lines ✓', p: fold }} hi={Math.max(glowOn(A, 'run2', 1.6), glowOn(A, 'clean5', 1.2))}>{barsOf(mine, 1)}</DocSheet>
              <GoldStar x={248} y={box[1] + 20} s={0.6} />
            </g>
          )}
          {/* phones: what each line is about, at the row's end, until the audit ticks it */}
          {P && fold < 0.5 && glyphs.map(([k, kind], i) => {
            const o = pp(A, k, 0.3, 0.2) * (1 - pp(A, 'run2', 0.3))
            if (!(o > 0.001)) return null
            const gx = G.okX - 2, gy = y(i) - 7
            if (kind === 'key') return <KeyGlyph key={k} x={gx} y={gy} o={o} />
            if (kind === 'lock') return <StoryGlyph key={k} kind="padlock" x={gx} y={gy} s={0.62} o={o} />
            if (kind === 'server') return <g key={k} opacity={o}><Dev type="server" x={gx + 2} y={gy} s={0.36} t={t} reduced={A.reduced} /><StoryGlyph kind="stopwatch" x={gx - 30} y={gy} s={0.62} o={pp(A, 'time1', 0.3)} /></g>
            return <g key={k} opacity={o} fill="none" stroke={PRI} strokeWidth="2.2">{kind === 'screen' ? <><rect x={gx - 12} y={gy - 9} width="24" height="17" rx="3" /><path d={`M ${gx - 7} ${gy - 3} h 13 M ${gx - 7} ${gy + 2} h 8`} /></> : kind === 'port' ? <><rect x={gx - 11} y={gy - 9} width="22" height="18" rx="3" /><path d={`M ${gx - 5} ${gy - 4} h 10 v 8 h -10 z`} /></> : [0, 1, 2].map(j => <rect key={j} x={gx - 14 + j * 10} y={gy - 5} width="8" height="10" rx="1.5" />)}</g>
          })}
          {/* the real switch */}
          <ConfigFront x={G.front[0]} y={G.front[1]} w={G.front[2]} h={G.front[3]} o={1 - run} hi={glowOn(A, 'real0', 1.6)} screen={glowOn(A, 'banner1', 2)} cons={glowOn(A, 'console1', 2.4)} ports={glowOn(A, 'desk1', 3)} t={t} reduced={A.reduced} />
          <Txt x={G.fName[0]} y={G.fName[1]} s={s} w={800} o={1 - run}>IDF2SW</Txt>
          <TLine x={G.aud[0]} y={G.aud[1]} text="audit" p={tpc(A, 'audit0', 'audit')} o={1 - run} anchor="middle" w={800} s={22} hi={glowOn(A, 'audit0', 1.6)} />
          {!P && run < 0.999 && (
            <g opacity={1 - run}>
              <KeyGlyph x={600} y={345} s={2} o={pp(A, 'secret1', 0.35)} />
              <StoryGlyph kind="padlock" x={668} y={344} s={1.3} o={pp(A, 'stored1', 0.35)} />
              {pp(A, 'logs1', 0.35) > 0.001 && <g opacity={pp(A, 'logs1', 0.35)}><Flow pts={[[790, 250], [790, 308]]} t={t} reduced={A.reduced} /><Dev type="server" x={790} y={345} s={0.95} t={t} reduced={A.reduced} hi={glowOn(A, 'logs1', 1.5)} /></g>}
              <StoryGlyph kind="stopwatch" x={848} y={345} s={1.4} o={pp(A, 'time1', 0.35)} />
            </g>
          )}
          {rulO > 0.001 && <g opacity={rulO} fill={WARN}><rect x={P ? 40 : 72} y={mix(148, P ? 404 : 416, rul)} width={P ? 460 : 366} height="6" rx="3" /><rect x={G.front[0] + 8} y={G.front[1] + mix(8, G.front[3] - 14, rul)} width={G.front[2] - 16} height="6" rx="3" /></g>}
          {/* its own lines, opposite the rows */}
          {!P && run > 0.001 && (
            <g opacity={run}>
              <rect x={464} y={96} width={436} height={344} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.2" />
              <path d="M 465 105 Q 465 97 473 97 L 891 97 Q 899 97 899 105 L 899 138 L 465 138 Z" fill={tint(SEC, 13)} /><line x1={464} x2={900} y1={138} y2={138} stroke={PRI} strokeWidth="1.6" opacity="0.6" />
              <Dev type="switch" x={502} y={118} s={0.42} t={t} reduced={A.reduced} />
              <Txt x={536} y={126} s={22} w={800} anchor="start">IDF2SW</Txt>
              {REAL.map((tx, i) => { const q = pp(A, 'run2', 0.35, 0.35 + 0.2 * i, lin); return q > 0.001 && real > 0.001 && <Txt key={i} x={484} y={y(i)} s={19} w={700} anchor="start" mono o={real * (i === 5 ? 1 : 1)}>{tx.slice(0, Math.round(tx.length * q))}</Txt> })}
              {REAL.map((tx, i) => { const k = i < 5 ? pp(A, 'five2', 0.2, 0.25 * i) : pp(A, 'portfast2', 0.25); return <OkDot key={i} x={872} y={y(i) - 7} r={11} o={k * real} /> })}
              <Glow x={474} y={y(5) - 23} w={326} h={30} k={glowOn(A, 'portfast2', 1.4) * real} />
            </g>
          )}
          {/* the line that isn't there */}
          {gapO > 0.001 && (
            <g opacity={gapO * (P && cur != null && cur !== 5 ? 0.45 : 1)}>
              <Glow x={G.gap[0]} y={G.gap[1]} w={G.gap[2]} h={G.gap[3]} pad={3} k={Math.max(glowOn(A, 'no2', 1.6), glowOn(A, 'gap3', 2.2))} />
              <rect x={G.gap[0]} y={G.gap[1]} width={G.gap[2]} height={G.gap[3]} rx="6" fill={tint(WARN, 10)} stroke={WARN} strokeWidth="2.2" strokeDasharray="7 5" opacity={1 - filled} />
              <Txt x={G.gap[0] + 10} y={G.gap[1] + 20} s={19} w={700} anchor="start" mono o={0.5 * (inBeat(A, 'took3') ? clamp(Math.min(since(A, 'took3') / 0.3, (1.8 - since(A, 'took3')) / 0.5)) : 0)}>bpduguard enable</Txt>
              <TLine x={G.gap[0] + 10} y={G.gap[1] + 20} text={`${P ? '+ ' : ''}bpduguard enable`} p={tpc(A, 'add5', 'bpduguard enable')} mono s={19} w={700} />
            </g>
          )}
          <OkDot x={P ? G.okX : 872} y={G.gap[1] + 14} r={11} o={pp(A, 'clean5', 0.25) * real} />
          </g>
          {/* b2: what PortFast gives a PC */}
          {fast > 0.001 && (
            <g opacity={fast}>
              <Flow pts={[[G.fast.x1, G.fast.pc[1]], [G.fast.x2, G.fast.pc[1]]]} t={t} on={online} reduced={A.reduced} />
              <Dev type="pc" x={G.fast.pc[0]} y={G.fast.pc[1]} s={P ? 0.8 : 0.9} t={t} reduced={A.reduced} hi={glowOn(A, 'online2', 1.4)} />
              <Dev type="switch" x={G.fast.sw[0]} y={G.fast.sw[1]} s={P ? 0.72 : 0.9} t={t} reduced={A.reduced} />
              <TLine x={G.fast.tx[0]} y={G.fast.tx[1]} text="online, no wait" p={Math.max((6.01 / 15) * tpc(A, 'online2', 'online'), pp(A, 'wait2', 0.01) * mix(6.01 / 15, 1, tpc(A, 'wait2', ', no wait')))} w={800} s={22} hi={glowOn(A, 'wait2', 1.4)} />
            </g>
          )}
          {/* b2: what BPDU guard does on a desk port: the same desk, with it and without it */}
          {demo > 0.001 && [0, 1].map(k => {
            const o = demo * (k ? pp(A, 'without2', 0.35, 0.2) : 1), [x, y0, w, h] = k ? D.b : D.a, yy = k ? y0 : y0 + D.mid * (1 - pp(A, 'without2', 0.45, 0, ease)), cy = yy + D.cy, sh = k ? 0 : shut, cx = D.port, mx = P ? 128 : 239
            if (!(o > 0.001)) return null
            return (
              <g key={k} opacity={o} data-obj="desk port">
                <rect x={x} y={yy} width={w} height={h} rx="12" fill={tint(SEC, 8)} stroke={SEC} strokeWidth="2" />
                <TLine x={x + 18} y={yy + 33} text={k ? 'no BPDU guard' : 'with BPDU guard'} p={k ? tpc(A, 'without2', 'no BPDU guard') : 1} w={800} s={22} hi={k ? glowOn(A, 'without2', 1.8) : glowOn(A, 'shuts2', 1.6)} />
                <line x1={D.pcs[0]} y1={cy} x2={cx - 26} y2={cy} stroke={k && rip >= 0 ? WARN : SEC} strokeWidth="3.4" strokeDasharray={k && rip >= 0 ? '9 8' : undefined} strokeDashoffset={k && rip >= 0 && !A.reduced ? (t * 34) % 17 : 0} />
                {D.pcs.map((px, i) => { const hit = k && rip >= 0 ? clamp((rip - 0.14 * (D.pcs.length - 1 - i)) / 0.25) : 0; return <Dev key={i} type="pc" x={px} y={cy} s={D.s} t={t} reduced={A.reduced} hi={hit * 0.9} /> })}
                {k > 0 && <TLine x={mx} y={cy + (P ? 56 : 54)} text="the whole floor" p={tpc(A, 'whole2', 'the whole floor', 0, 40)} anchor="middle" w={800} s={s} hi={glowOn(A, 'floor2', 1.6)} />}
                {/* the cable and whatever is at its end */}
                <line x1={cx + 26} y1={cy} x2={D.sw - (P ? 34 : 44)} y2={cy} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" opacity={k ? 1 : pp(A, 'comes2b', 0.25)} />
                {!k && <g opacity={pp(A, 'comes2b', 0.25) * (1 - known)}><rect x={D.sw - 36} y={cy - 26} width="72" height="52" rx="9" fill={SURF} stroke={SEC} strokeWidth="2.4" strokeDasharray="7 6" /><Txt x={D.sw} y={cy + 9} s={26} w={900}>?</Txt></g>}
                <Dev type="switch" x={D.sw} y={cy} s={D.sws} t={t} reduced={A.reduced} o={k ? 1 : known} hi={k ? 0 : glowOn(A, 'plugged2', 1.6)} />
                {!k && <TLine x={D.sw} y={cy + (P ? 52 : 48)} text="a switch" p={tpc(A, 'plugged2', 'a switch', 0.1)} anchor="middle" w={800} s={s} />}
                <rect x={cx - 26} y={cy - 26} width="52" height="52" rx="7" fill={k ? tint(WARN, 24) : SURF} stroke={k ? WARN : PRI} strokeWidth="2.6" />
                <WallJack x={cx} y={cy} s={1.2} />
                {sh > 0.001 && <g><rect x={cx - 22} y={cy - 22} width="44" height={44 * sh} rx="4" fill={`color-mix(in srgb, ${SEC} 55%, ${SURF})`} />{sh > 0.9 && <XBadge x={cx} y={cy} s={0.78} tone="neutral" />}</g>}
                {!k && <TLine x={cx} y={cy + (P ? 52 : 50)} text="port shut" p={pp(A, 'comes2b', 0.25, 1.05)} anchor="middle" w={800} s={s} hi={glowOn(A, 'msg2', 1.6)} />}
                {/* the message itself */}
                {!k && bpdu > 0.001 && <Pill x={mix(D.sw - (P ? 78 : 92), cx + (P ? 74 : 80), bpdu)} y={cy} text="BPDU" o={clamp(bpdu * 8)} hi={glowOn(A, 'msg2', 1.4)} />}
              </g>
            )
          })}
          {/* b3: drift */}
          <Glow x={G.drift[0][0] - 8} y={G.drift[0][1] - 25} w={74} h={34} k={glowOn(A, 'drift3', 1.6) * lane3} />
          <TLine x={G.drift[0][0]} y={G.drift[0][1]} text={full} p={P ? (5 * d1 + 15 * d2) / 20 : (5 * d1 + 15 * d2 + 16 * d3) / 36} o={lane3} s={24} w={800} />
          {P && <TLine x={G.drift[1][0]} y={G.drift[1][1]} text="nobody recorded" p={d3} o={lane3} s={24} w={800} hi={glowOn(A, 'recorded3', 1.6)} />}
          {pp(A, 'ticket3', 0.35) * lane3 > 0.001 && (
            <g opacity={pp(A, 'ticket3', 0.35) * lane3}>
              <Glow x={G.noT[0]} y={G.noT[1]} w={G.noT[2]} h={G.noT[3]} k={glowOn(A, 'ticket3', 1.8)} />
              <rect x={G.noT[0]} y={G.noT[1]} width={G.noT[2]} height={G.noT[3]} rx="8" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="8 6" />
              <Txt x={G.noT[0] + G.noT[2] / 2} y={G.noT[1] + G.noT[3] / 2 + 7} s={20} w={800} fill={SEC}>no ticket</Txt>
            </g>
          )}
          {/* b4: different, but recorded */}
          {ex > 0.001 && (
            <g opacity={ex}>
              {EX.map(([tx, k, ok], i) => {
                const q = i === 2 || i === 4 ? pp(A, k, 0.35, i === 4 ? 0.15 : 0) : tpc(A, k, tx), w = tx.length * 11.4
                return (
                  <g key={i} opacity={i === 2 || i === 4 ? 0.9 * q : 1}>
                    <Glow x={X.x - 8} y={exY(i) - 21} w={w + 16 + (i === 3 ? 34 : 0)} h={28} k={i === 3 ? Math.max(glowOn(A, 'seventy4', 2), glowOn(A, 'printer24', 1.6)) : i < 2 ? glowOn(A, k, 1.4) : 0} pad={0} />
                    <Txt x={X.x} y={exY(i)} s={19} w={700} anchor="start" mono fill={i === 2 || i === 4 ? SEC : PRI}>{i === 2 || i === 4 ? tx : tx.slice(0, Math.round(tx.length * q))}</Txt>
                    <OkDot x={X.x + w + 24} y={exY(i) - 7} r={11} o={ok * pp(A, k, 0.25, 0.7)} />
                    {i === 3 && <Txt x={X.x + w + 20} y={exY(i) + 1} s={24} w={900} o={pp(A, k, 0.25, 0.65)}>≠</Txt>}
                  </g>
                )
              })}
              <g opacity={pp(A, 'printer24', 0.35)} transform={`translate(${X.pr[0]} ${X.pr[1]}) scale(1.25)`}><Glyph kind="printer" c={PRI} /></g>
              {pp(A, 'ten4c', 0.4) > 0.001 && (() => {
                const k = pp(A, 'ten4c', 0.4), [tx, ty, tw, th] = X.tk
                return (
                  <g opacity={k}>
                    {!P && <path d={`M ${tx + tw} ${ty + th / 2} L 464 ${ty + th / 2}`} stroke={PURPLE} strokeWidth="3" strokeDasharray="7 6" fill="none" />}
                    {P && <path d={`M ${X.pr[0]} ${X.pr[1] + 22} L ${X.pr[0]} ${ty}`} stroke={PURPLE} strokeWidth="3" strokeDasharray="7 6" fill="none" />}
                    <MiniTicket x={tx + tw / 2} y={ty + th / 2} w={tw} h={th} text="CR-1042" ok={pp(A, 'ten4c', 0.25, 0.5)} hi={glowOn(A, 'ten4c', 2)} />
                  </g>
                )
              })()}
              <TLine x={X.tag[0]} y={X.tag[1]} text="approved exception" p={tpc(A, 'exception4', 'approved exception')} anchor="middle" w={800} s={s} hi={glowOn(A, 'exception4', 1.6)} />
            </g>
          )}
          <TLine x={G.q[0][0]} y={G.q[0][1]} anchor={G.q[0][2]} text="≠ always wrong?" o={wrongQ} s={24} w={800} hi={glowOn(A, 'different4', 2.2)} />
          <TLine x={G.q[1][0]} y={G.q[1][1]} anchor={G.q[1][2]} text="is it different?" o={diffQ * mix(1, 0.5, pp(A, 'recorded4', 0.3))} s={24} w={800} fill={SEC} />
          <TLine x={G.q[2][0]} y={G.q[2][1]} anchor={G.q[2][2]} text="is it recorded?" o={recQ} s={24} w={800} hi={glowOn(A, 'recorded4', 2)} />
          {/* b5: the fix, as a standard change */}
          {since(A, 'fix5') >= 0 && (
            <g opacity={fixO}>
              <TLine x={F.rout[0]} y={F.rout[1]} text="routine" p={tpc(A, 'routine5', 'routine')} w={800} s={s} hi={glowOn(A, 'routine5', 1.3) * (1 - pp(A, 'lowrisk5', 0.15))} />
              <TLine x={F.low[0]} y={F.low[1]} text="low risk" p={tpc(A, 'lowrisk5', 'low risk')} w={800} s={s} hi={glowOn(A, 'lowrisk5', 1.3)} />
              {open > 0.001 && (
                <g opacity={clamp(open * 2)} transform={`translate(${F.gate[0]} ${F.gate[1]})`} data-obj="gate">
                  <Glow x={-23} y={-32} w={46} h={66} pad={3} k={glowOn(A, 'approved5', 1.6)} />
                  <path d="M -20 32 L -20 -6 L 20 -6 L 20 32" fill="none" stroke={PRI} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M -17 -2 L ${mix(17, -5, open).toFixed(1)} ${(-2 + 5 * open).toFixed(1)} L ${mix(17, -5, open).toFixed(1)} ${(32 - 1 * open).toFixed(1)} L -17 32 Z`} fill={tint(OK, 22)} stroke={OK} strokeWidth="2.6" strokeLinejoin="round" />
                  <g transform="translate(0 -20) rotate(-6)" opacity={pp(A, 'approved5', 0.2, 0.35)}><rect x="-11" y="-11" width="22" height="22" rx="3" fill={SURF} /><rect x="-11" y="-11" width="22" height="22" rx="3" fill={tint(PURPLE, 24)} stroke={PURPLE} strokeWidth="2.6" /><path d="M -5.5 0.5 L -1.5 5 L 6 -5" fill="none" stroke={PURPLE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></g>
                </g>
              )}
              <TLine x={F.std[0]} y={F.std[1]} text="standard change" p={tpc(A, 'standard5', 'standard change')} w={800} s={s} hi={glowOn(A, 'standard5', 1.6)} />
              {F.ar.map(([a, b], i) => <KIT.Arrow key={i} x1={a} y1={F.tk[1]} x2={b} y2={F.tk[1]} p={pp(A, ['save5', 'backup5'][i], 0.3)} w={2.6} />)}
              {rideQ > 0.001 && <MiniTicket x={mix(F.tk[0] - 28, F.tk[0], rideQ)} y={F.tk[1]} w={P ? 62 : 66} h={P ? 30 : 32} o={clamp(rideQ * 6)} />}
              <Floppy x={F.disk[0]} y={F.disk[1]} s={1.15} o={pp(A, 'save5', 0.3)} hi={glowOn(A, 'save5', 1.2)} />
              <ConfigCard P={P} x={F.card[0]} y={F.card[1]} w={F.card[2]} h={F.card[3]} n={3} o={pp(A, 'backup5', 0.35)} hi={glowOn(A, 'backup5', 1.4)} />
            </g>
          )}
        </g>
      )}
      {pp(A, 'lab0', 0.35) * (1 - pp(A, 'run2', 0.3)) > 0.001 && <LabStrip P={P} x={G.strip[0]} y={G.strip[1]} w={G.strip[2]} h={G.strip[3]} lab={40} text="the audit" o={pp(A, 'lab0', 0.35) * (1 - pp(A, 'run2', 0.3))} hi={glowOn(A, 'lab0', 1.8)} />}
      {/* b6: one, then forty, then only the differences */}
      {one > 0.001 && (
        <g>
          {Array.from({ length: 40 }, (_, i) => {
            const [x, yy] = tile(i), me = i === ME, k = me ? 1 : forty(i), z = me ? mix(P ? 4 : 4.4, 1, one) : 1, am = OFF.includes(i) ? short : 0
            return <SwTile key={i} x={x} y={yy} w={g.w * z} h={g.h * z} o={me ? clamp(one * 1.6) : k} seen={seen(i)} amber={am} hi={me ? glowOn(A, 'one6', 2) : am * glowOn(A, 'short6', 1.6)} />
          })}
          <GoldStar x={starAt[0]} y={starAt[1]} s={1.1} o={starO} />
          <Moon x={G.moon[0]} y={G.moon[1]} s={1.5} o={pp(A, 'night6', 0.4)} />
          {list > 0.001 && (
            <g opacity={list}>
              <Glow x={G.list[0]} y={G.list[1]} w={G.list[2]} h={G.list[3]} k={glowOn(A, 'differences6', 1.6)} />
              <rect x={G.list[0]} y={G.list[1]} width={G.list[2]} height={G.list[3]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.2" />
              {[0, 1].map(i => <rect key={i} x={G.list[0] + 18} y={G.list[1] + G.list[3] / 2 - 20 + i * 24} width={110 * pp(A, 'short6', 0.3, 0.95 + 0.1 * i)} height="15" rx="4" fill={WARN} />)}
              <TLine x={G.list[0] + 156} y={G.list[1] + G.list[3] / 2 + 8} text="2 differences" o={pp(A, 'differences6', 0.3)} s={22} w={800} />
            </g>
          )}
          {OFF.map((n, i) => { const [x, yy] = tile(n), q = dropQ; return q > 0.001 && q < 0.999 ? <rect key={n} x={mix(x, G.list[0] + 73, q) - 30} y={mix(yy, G.list[1] + G.list[3] / 2 - 12 + i * 24, q) - 8} width="60" height="15" rx="4" fill={WARN} /> : null })}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 18 · recipes — `recipe-kitchen` (KitchenPics, SafePic)
// ====================================================================================================================
const kitGeo = P => (P
  ? { lamp: [456, 118], c: [[135, 170], [135, 336], [135, 502]], z: 0.78, shelf: 72, n: i => [246, 176 + 166 * i], na: 'start', ne: [300, 256], dr: [324, 254], two: [[140, 300], [400, 300]], eq: [270, 306], tz: 1.46, card: [[28, 150], [284, 150]], cs: [228, 300, 60, 34, 126, 150, 30],
    safe: [50, 96, 260, 234], ms: [180, 360], who: [[375, 186], [465, 186]], bld: [270, 465], as: [270, 570], sw: [135, 418], plan: [135, 494], ch: [135, 534], q: [320, 370, 140, 100], hope: [390, 500], ex: [[34, 96], [200, 96], [366, 96]], ew: 140, eh: 100, en: 224, eq2: 252 }
  : { lamp: [480, 92], c: [[200, 218], [480, 218], [760, 218]], z: 1, shelf: 90, n: i => [200 + 280 * i, 344], na: 'middle', ne: [340, 226], dr: [340, 258], two: [[330, 236], [630, 236]], eq: [480, 248], tz: 1.15, card: [[210, 120], [530, 120]], cs: [220, 226, 52, 26, 100, 110, 23],
    safe: [130, 110, 260, 240], ms: [260, 380], who: [[482, 214], [588, 214]], bld: [785, 226], as: [785, 330], sw: [555, 200], plan: [555, 274], ch: [555, 318], q: [720, 140, 130, 104], hope: [785, 276], ex: [[120, 100], [400, 100], [680, 100]], ew: 160, eh: 110, en: 240, eq2: 270 })
function RecipeCard({ x, y, z = 1, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${z})`} data-obj="recipe card">
      <Glow x={-72} y={-88} w={144} h={174} k={hi} />
      <rect x="-72" y="-88" width="144" height="174" rx="9" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <circle cx="0" cy="-88" r="6" fill={PURPLE} stroke={BG} strokeWidth="2" />
      <GoldStar x={0} y={-54} s={1.15} />
      <line x1="-50" x2="50" y1="-24" y2="-24" stroke={PRI} strokeWidth="2" opacity="0.6" />
      {[92, 74, 86, 60].map((w, i) => <g key={i}><circle cx="-48" cy={-2 + 22 * i} r="3.4" fill={SEC} /><rect x="-38" y={-7 + 22 * i} width={w} height="10" rx="3" fill={tint(SEC, 55)} /></g>)}
    </g>
  )
}
// a plate of food; `salt` 0..1 = the extra grains lying on it
function Plate({ x, y, z = 1, o = 1, hi = 0, salt = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${z})`} data-obj="plate">
      {hi > 0.001 && <circle r="84" fill={WARN} opacity={0.25 * hi} />}
      <circle r="74" fill={SURF} stroke={PRI} strokeWidth="2.8" /><circle r="54" fill={tint(SEC, 10)} stroke={SEC} strokeWidth="2" />
      <path d="M -36 6 Q -28 -30 4 -28 Q 34 -26 30 -2 Q 26 16 -2 14 Q -30 24 -36 6 Z" fill={tint(WARN, 30)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M -18 -6 Q -8 -16 4 -14 M 2 2 Q 12 -4 18 -10" fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {[[-16, 32], [-4, 36], [8, 32], [2, 26], [-10, 26]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="5" fill={tint(OK, 55)} stroke={PRI} strokeWidth="1.4" />)}
      {[[-20, 0], [-8, -12], [6, -4], [16, -14], [-2, 6], [22, 0], [-28, -4], [10, -20]].map(([a, b], i) => <circle key={`s${i}`} cx={a} cy={b} r="2.6" fill={PRI} opacity={clamp(salt * 8 - i)} />)}
    </g>
  )
}
function Photo({ x, y, rot = 0, o = 1, ring = 0, tab, z = 1, salt = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} data-obj="photo">
      <rect x="-50" y="-52" width="100" height="108" rx="5" fill={SURF} stroke={ring > 0.5 ? WARN : PRI} strokeWidth={ring > 0.5 ? 4 : 2.4} />
      <rect x="-41" y="-43" width="82" height="66" rx="3" fill={tint(SEC, 16)} stroke={SEC} strokeWidth="1.6" />
      <circle cx="0" cy="-10" r="26" fill={SURF} stroke={PRI} strokeWidth="2" /><path d="M -13 -8 Q -9 -20 3 -18 Q 14 -16 11 -7 Q 6 0 -4 -1 Q -12 1 -13 -8 Z" fill={tint(WARN, 30)} stroke={PRI} strokeWidth="1.6" />
      {salt > 0.001 && [[-8, -9], [-1, -13], [4, -7], [8, -12], [-4, -5]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="2.1" fill={PRI} opacity={salt} />)}
      {tab === true ? <rect x="-20" y="33" width="40" height="11" rx="3" fill={tint(SEC, 55)} /> : tab ? <Txt x={0} y={46} s={20} w={800}>{tab}</Txt> : null}
    </g>
  )
}
const Shaker = ({ x, y, s = 1, o = 1, t = 0, reduced }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="salt">
    <g transform={`rotate(${-128 + (reduced ? 0 : 7 * Math.sin(t * 9))})`}><path d="M -11 -20 L 11 -20 L 14 18 L -14 18 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><path d="M -11 -20 Q 0 -34 11 -20 Z" fill={tint(SEC, 40)} stroke={PRI} strokeWidth="2.4" /></g>
    {[0, 1, 2, 3].map(i => { const q = reduced ? i / 4 : (t * 1.5 + i * 0.25) % 1; return <circle key={i} cx={-24 - 5 * (i % 2)} cy={18 + 36 * q} r="2.6" fill={PRI} opacity={1 - q * 0.5} /> })}
  </g>
) : null)
// a safe drawn as a thick see-through frame, so what it protects stays visible; `shut` 0..1
function SafePic({ x, y, w, h, shut = 0, hi = 0, o = 1 }) {
  if (!(shut > 0.001) || !(o > 0.001)) return null
  const k = 1 + 0.12 * (1 - shut), cx = x + w / 2, cy = y + h / 2
  return (
    <g opacity={o * clamp(shut * 1.6)} transform={`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`} data-obj="safe">
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={18} pad={4} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="14" fill="none" stroke={PRI} strokeWidth="12" /><rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="14" fill="none" stroke={SURF} strokeWidth="7" />
      {[0.25, 0.75].map(q => <rect key={q} x={x - 5} y={y + h * q - 14} width="10" height="28" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />)}
      <g transform={`translate(${x + w - 30} ${y + h / 2}) rotate(${-90 * (1 - shut)})`}><circle r="16" fill={SURF} stroke={PRI} strokeWidth="3" />{[0, 60, 120].map(a => <line key={a} x1="-15" x2="15" y1="0" y2="0" stroke={PRI} strokeWidth="2.6" transform={`rotate(${a})`} />)}<circle r="5" fill={PURPLE} stroke={BG} strokeWidth="1.5" /></g>
    </g>
  )
}
// a second site: a small building with a place for one copy
const Site2 = ({ x, y, o = 1, hi = 0, copy = 0, P }) => (o > 0.001 ? (
  <g opacity={o} data-obj="second building">
    <Glow x={x - 74} y={y - 60} w={148} h={132} k={hi} />
    <path d={`M ${x - 82} ${y - 50} L ${x} ${y - 74} L ${x + 82} ${y - 50} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><rect x={x - 74} y={y - 50} width="148" height="122" fill={SURF} stroke={PRI} strokeWidth="2.6" />
    {[-52, 52].map(dx => [-32, 6].map(dy => <rect key={`${dx}${dy}`} x={x + dx - 11} y={y + dy} width="22" height="22" rx="2" fill={tint(WARN, 28)} stroke={SEC} strokeWidth="1.8" />))}
    <rect x={x - 28} y={y - 30} width="56" height="50" rx="5" fill={BG} stroke={SEC} strokeWidth="2" strokeDasharray={copy > 0.9 ? undefined : '5 4'} />
    {copy > 0.9 && <ConfigCard P={P} x={x - 22} y={y - 24} w={44} h={38} n={2} />}
    <rect x={x - 11} y={y + 40} width="22" height="32" fill={tint(SEC, 30)} stroke={SEC} strokeWidth="2" />
  </g>
) : null)

function RecipeKitchen({ A, P }) {
  const t = A.t, G = kitGeo(P), s = fsOf(P), z = G.z, [k0, k1, k2] = G.c
  const kit = 1 - pp(A, 'limit1', 0.4), same = pp(A, 'identical1', 0.55, 0, ease), sw = pp(A, 'switches1', 0.4), gone1 = 1 - pp(A, 'album2', 0.35)
  const lit = pp(A, 'kitchen0', 0.4), fan = pp(A, 'photos1', 0.5, 0, ease), filed = pp(A, 'files0', 0.7, 0, ease)
  const flash = inBeat(A, 'photo0') ? clamp(1 - (since(A, 'photo0') - 0.05) / 0.5) * clamp(since(A, 'photo0') / 0.05) : 0
  const p1 = lerp(k1, G.two[0], same), plateZ = mix(z, G.tz, same)
  const names = [['golden · should', 'golden0'], ['production · now', 'production0'], ['backups · then', 'backups0']]
  const saltFall = inBeat(A, 'salt1') ? clamp(Math.min(since(A, 'salt1') / 0.3, (3.2 - since(A, 'salt1')) / 0.4)) : 0
  // the safe
  const [sx, sy, sW, sH] = G.safe, exam = pp(A, '#4', 0.4), safeO = pp(A, 'album2', 0.4) * (1 - exam), cx = sx + sW / 2, cardAt = [cx - 98, sy + (P ? 36 : 40)]
  const lock = pp(A, 'lock2', 0.5, 0, ease), who = io(A, 'limit2', 'try3', 0.35, 0.3), bld = io(A, 'keep2', 'try3', 0.35, 0.3), trip = pp(A, 'keep2', 1.1, 0.25, ease)
  const from = [cx, sy + sH / 2], tripAt = P ? [mix(from[0], G.bld[0], trip) + 110 * Math.sin(Math.PI * trip), mix(from[1], G.bld[1] - 5, trip)] : [mix(from[0], G.bld[0], trip), mix(from[1], G.bld[1] - 5, trip) + 92 * Math.sin(Math.PI * trip)]
  const out = pp(A, 'try3', 0.7, 0.2, ease), into = pp(A, 'spare3', 0.6, 0, ease), up = pp(A, 'comes3', 0.35), bench = pp(A, 'try3', 0.35, 0.15) * (1 - exam)
  const mid = P ? [270, 300] : [430, 200], cardP = into > 0 ? lerp(mid, G.sw, into) : lerp(from, mid, out)
  const hopeO = pp(A, 'never3', 0.35) * (1 - exam)
  return (
    <g>
      <Tracker A={A} P={P} slot={3} cue="three3b" />
      <g transform={P ? undefined : 'translate(480 98) scale(1.12) translate(-480 -74)'}>
      {/* the kitchen */}
      {kit > 0.001 && (
        <g opacity={kit}>
          <g transform={`translate(${G.lamp[0]} ${G.lamp[1]})`} data-obj="lamp">
            {lit > 0.001 && <path d={P ? 'M -26 12 L 26 12 L 38 56 L -38 56 Z' : 'M -26 12 L 26 12 L 64 40 L -64 40 Z'} fill={WARN} opacity={0.2 * lit} />}
            <line x1="0" y1="-18" x2="0" y2="-10" stroke={PRI} strokeWidth="3" /><path d="M -26 12 Q -22 -10 0 -10 Q 22 -10 26 12 Z" fill={lit > 0.1 ? tint(WARN, 55 * lit) : SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
          </g>
          {G.c.map(([x, y], i) => <line key={i} x1={x - G.shelf} x2={x + G.shelf} y1={y + 94 * z} y2={y + 94 * z} stroke={SEC} strokeWidth="4" strokeLinecap="round" />)}
          <RecipeCard x={k0[0]} y={k0[1]} z={z} o={pp(A, 'card0', 0.4)} hi={Math.max(glowOn(A, 'card0', 1.6), glowOn(A, 'golden0', 1.4))} />
          {(fan > 0.3 ? [0, 1, 3, 2] : [0, 1, 2, 3]).map(i => {
            const top = fan > 0.3 ? 2 : 3
            const o = i === 3 ? pp(A, 'photo0', 0.3, 0.1) : pp(A, 'files0', 0.3, 0.12 * (2 - i)), j = i - 1.5
            const x = k2[0] + (mix((i - 3) * 9 * filed, j * 38, fan)) * z, y = k2[1] + (mix((i - 3) * 7 * filed, Math.abs(j) * 8 - 6, fan) + 16) * z
            return <Photo key={i} x={x} y={y} rot={mix(0, j * 11, fan)} z={z} o={o} ring={i === 2 ? pp(A, 'photos1', 0.2, 0.55) : 0} tab={filed > 0.3 ? (i === top ? ['Mon', 'Tue', 'Wed', 'Thu'][i] : true) : null} salt={i > 1 ? pp(A, 'photos1', 0.3, 0.35) : 0} />
          })}
          {flash > 0.001 && <circle cx={k2[0]} cy={k2[1]} r={(50 + 40 * (1 - flash)) * z} fill={PRI} opacity={0.55 * flash} />}
          {names.map(([n, k], i) => { const [x, y] = G.n(i); return <TLine key={n} x={x} y={y} text={n} p={i === 2 ? 1 : tpc(A, k, n)} o={pp(A, k, 0.2)} anchor={G.na} w={800} s={P ? 20 : 21} hi={glowOn(A, k, 1.6)} /> })}
          <Txt x={G.ne[0]} y={G.ne[1]} s={P ? 26 : 32} w={900} fill={WARN} o={pp(A, 'drift1', 0.3)}>≠</Txt>
          <TLine x={G.dr[0]} y={G.dr[1]} text="drift" p={tpc(A, 'drift1', 'drift', 0.1)} anchor={P ? 'start' : 'middle'} w={800} s={22} hi={glowOn(A, 'drift1', 1.8)} />
        </g>
      )}
      <Plate x={p1[0]} y={p1[1]} z={plateZ} o={pp(A, 'plate0', 0.4) * (1 - sw)} hi={Math.max(glowOn(A, 'plate0', 1.4), glowOn(A, 'production0', 1.4), glowOn(A, 'limit1', 1.4))} salt={clamp((since(A, 'salt1') - 0.3) / 2) * (1 - pp(A, 'limit1', 0.4))} />
      <Shaker x={k1[0] + 52 * z} y={k1[1] - 62 * z} s={z} o={saltFall} t={t} reduced={A.reduced} />
      <Plate x={mix(P ? 440 : 700, G.two[1][0], same)} y={G.two[1][1]} z={G.tz} o={same * (1 - sw)} />
      <Txt x={G.eq[0]} y={G.eq[1] + 4} s={34} w={900} o={same * (1 - sw)}>=</Txt>
      {/* two switches share the recipe, and each has something of its own */}
      {sw * gone1 > 0.001 && (
        <g opacity={sw * gone1}>
          {G.card.map(([x, y], i) => {
            const own = pp(A, 'name1', 0.45, 0.25 * i, ease), [w, h, ny, nh, ry, rh, rp] = G.cs, nw = i ? w * 0.48 : w - 28
            return (
              <g key={i} data-obj="switch card">
                <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
                <Dev type="switch" x={x + w / 2} y={y + ny / 2 + 2} s={P ? 0.7 : 0.6} t={t} reduced={A.reduced} />
                <Glow x={x + 14} y={y + ry} w={w - 28} h={rh} k={glowOn(A, 'share1', 1.5)} pad={3} />
                <rect x={x + 14} y={y + ry} width={w - 28} height={rh} rx="7" fill={tint(SEC, 12)} stroke={SEC} strokeWidth="1.8" />
                {[0.82, 0.62, 0.74, 0.52].map((k, j) => <rect key={j} x={x + 26} y={y + ry + rp * 0.55 + rp * j} width={(w - 52) * k} height={rp * 0.5} rx="3" fill={tint(SEC, 55)} />)}
                <Glow x={x + 14} y={y + ny} w={w - 28} h={nh} k={glowOn(A, 'top1', 2)} pad={3} />
                <rect x={x + 14} y={y + ny} width={w - 28} height={nh} rx="6" fill="none" stroke={PURPLE} strokeWidth="2" strokeDasharray="6 5" opacity={1 - own} />
                <rect x={x + 14} y={y + ny} width={nw * own} height={nh} rx="6" fill={PURPLE} />
              </g>
            )
          })}
          <Txt x={G.eq[0]} y={G.card[0][1] + G.cs[2] + G.cs[3] / 2 + 12} s={P ? 32 : 36} w={900} fill={WARN} o={pp(A, 'differ1', 0.25)}>≠</Txt>
          <Txt x={G.eq[0]} y={G.card[0][1] + G.cs[4] + G.cs[5] / 2 + 12} s={P ? 32 : 36} w={900} o={pp(A, 'share1', 0.25)}>=</Txt>
        </g>
      )}
      {/* the album becomes a stack of config cards, and a safe closes round it */}
      {safeO > 0.001 && (
        <g opacity={safeO}>
          {[2, 1].map(k => <ConfigCard key={k} P={P} x={cardAt[0] + 6 * k} y={cardAt[1] - 7 * k} w={182} h={154} n={1} bars={0} />)}
          <ConfigCard P={P} x={cardAt[0]} y={cardAt[1]} w={182} h={154} name="backup" lines={['', 'password ▮▮▮', 'key ▮▮▮▮', '']} bars={[1, 1 - pp(A, 'passwords2', 0.3), 1 - pp(A, 'passwords2', 0.3, 0.9), 1]} his={[0, glowOn(A, 'passwords2', 0.8), glowOn(A, 'passwords2', 2.8) * pp(A, 'passwords2', 0.2, 1), 0]} hi={glowOn(A, 'album2', 1.4)} />
          <SafePic x={sx} y={sy} w={sW} h={sH} shut={lock} hi={glowOn(A, 'lock2', 1.8)} />
          <TLine x={G.ms[0]} y={G.ms[1]} text="MonitorServer" p={tpc(A, 'album2', 'MonitorServer', 0.3)} anchor="middle" w={800} s={s} />
        </g>
      )}
      {who > 0.001 && (
        <g opacity={who}>
          {G.who.map(([x, y], i) => <g key={i} opacity={i ? pp(A, 'limit2', 0.3, 0.45) : 1}><PersonGlyph x={x} y={y} s={2.5} />{i ? <XBadge x={x + 30} y={y - 34} s={0.85} tone="neutral" o={pp(A, 'limit2', 0.25, 0.75)} /> : <KeyGlyph x={x + 6} y={y + 52} s={1.7} c={OK} />}</g>)}
        </g>
      )}
      <Site2 P={P} x={G.bld[0]} y={G.bld[1]} o={bld} copy={trip >= 0.999 ? 1 : 0} hi={glowOn(A, 'another2', 1.4)} />
      <TLine x={G.as[0]} y={G.as[1]} text="another site" o={bld * pp(A, 'another2', 0.2)} p={1} anchor="middle" w={800} s={s} hi={glowOn(A, 'another2', 1.4)} />
      {trip > 0.001 && trip < 0.999 && <ConfigCard P={P} x={tripAt[0] - 24} y={tripAt[1] - 21} w={48} h={42} n={2} hi={0.7} />}
      {/* try one out */}
      {bench > 0.001 && (
        <g opacity={bench}>
          <Glow x={G.sw[0] - 76} y={G.sw[1] - 28} w={152} h={56} k={glowOn(A, 'spare3', 1.6)} />
          <line x1={G.sw[0] - 84} x2={G.sw[0] + 84} y1={G.sw[1] + 34} y2={G.sw[1] + 34} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
          <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={1.35} t={t * up} reduced={A.reduced} />
          {up < 0.999 && <g opacity={1 - up}>{[-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={G.sw[0] + (dx - 3.5) * 1.35} y={G.sw[1] + 6.4} width="9.6" height="8.4" rx="1" fill={tint(SEC, 40)} />)}</g>}
          {into < 0.999 && out > 0.001 && <ConfigCard P={P} x={cardP[0] - 26} y={cardP[1] - 23} w={52} h={46} n={2} hi={0.7} o={clamp((1 - into) * 4)} />}
          <OkDot x={G.sw[0] + 66} y={G.sw[1] - 26} r={14} o={up} />
          <TLine x={G.plan[0]} y={G.plan[1]} text="a plan ✓" p={tpc(A, 'plan3', 'a plan ✓')} anchor="middle" w={800} s={22} hi={glowOn(A, 'plan3', 1.8)} />
          <Pill x={G.ch[0]} y={G.ch[1]} text="chapter 3.3" w={136} o={pp(A, 'three3b', 0.3)} hi={glowOn(A, 'three3b', 1.6)} />
        </g>
      )}
      {hopeO > 0.001 && (
        <g opacity={hopeO}>
          <ConfigCard P={P} x={G.q[0]} y={G.q[1]} w={G.q[2]} h={G.q[3]} n={3} hi={glowOn(A, 'never3', 1.6)} />
          <QDot x={G.q[0] + G.q[2] / 2} y={G.q[1] + G.q[3] / 2 + 6} r={24} s={30} />
          <TLine x={G.hope[0]} y={G.hope[1]} text="a hope" p={tpc(A, 'hope3', 'a hope')} anchor="middle" w={800} s={22} hi={glowOn(A, 'hope3', 1.6)} />
        </g>
      )}
      </g>
      {/* the exam card's three words, above it */}
      {exam > 0.001 && (
        <g opacity={exam}>
          {G.ex.map(([x, y], i) => (
            <g key={i}>
              <Glow x={x} y={y} w={G.ew} h={G.eh} k={glowOn(A, ['production4', 'saved4', 'approved4'][i], 2.6)} pad={6} />
              <ConfigCard P={P} x={x} y={y} w={G.ew} h={G.eh} n={P ? 3 : 2} bars={1} star={i === 2 ? 1 : 0} mini />
              <Txt x={x + G.ew / 2} y={G.en} s={P ? 20 : 22} w={800}>{['production', 'backup', 'golden'][i]}</Txt>
              <Txt x={x + G.ew / 2} y={G.eq2} s={P ? 20 : 22} w={800} fill={PURPLE}>{['now?', 'then?', 'should?'][i]}</Txt>
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 19 · which — `need-match` (NeedCards)
// ====================================================================================================================
const FAMS = [['Documents', 'binder'], ['Life cycle', 'calendar'], ['Change', 'ticket'], ['Configuration', 'config']]
const doorBox = (P, i) => (P ? [28 + 250 * (i % 2), 76 + 64 * (i > 1 ? 1 : 0), 234, 56] : [54 + 230 * i, 72, 152, 94])
// one family's door: `full` 0..1 = named (45% before that), `open` 0..1 = the leaf swings out and the inside is lit
function FamilyDoor({ P, i, full = 0, open = 0, hi = 0 }) {
  const [x, y, w, h] = doorBox(P, i), [name, icon] = FAMS[i], dim = Math.max(0.5, full), hx = P ? x + 24 : x, lw = P ? 18 : 22
  return (
    <g data-obj="family door">
      <Glow x={hx} y={y} w={x + w - hx} h={h} k={hi} rx={8} pad={3} />
      <rect x={hx} y={y} width={x + w - hx} height={h} rx="6" fill={SURF} stroke={open > 0.5 ? WARN : PRI} strokeWidth={open > 0.5 ? 3 : 2.2} opacity={dim} />
      {open > 0.001 && <rect x={hx + 3} y={y + 3} width={x + w - hx - 6} height={h - 6} rx="4" fill={WARN} opacity={0.16 * open} />}
      {open > 0.02 ? <path d={`M ${hx} ${y + 2} L ${hx - lw * open} ${y + 8 * open} L ${hx - lw * open} ${y + h - 2 + (P ? -6 : 6) * open} L ${hx} ${y + h - 2} Z`} fill={SURF} stroke={WARN} strokeWidth="2.6" strokeLinejoin="round" /> : null}
      {open < 0.4 && <circle cx={x + w - 10} cy={y + h / 2 + (P ? 0 : -14)} r="4" fill={PRI} opacity={dim * (1 - open * 2.5)} />}
      <DocIcon kind={icon} x={P ? hx + 28 : x + w / 2} y={P ? y + h / 2 : y + 36} s={P ? 0.86 : 1} o={dim} />
      <Txt x={P ? hx + 56 : x + w / 2} y={P ? y + h / 2 + 7 : y + 83} s={P ? 19 : 20} w={800} anchor={P ? 'start' : 'middle'} o={dim}>{name}</Txt>
    </g>
  )
}
// one question at a time: the need (`k`), then the family's door (`f` opens on `fk`), then the clue word (`ck`), and only then the item (`a`)
const NEEDS = [
  { k: 'jack1', f: 0, fk: 'document1', clue: 'both ends of a cable', ck: 'both1', a: 'map1', need: 'this jack: which port?', icon: 'cablemap', ans: 'cable map' },
  { k: 'same1', f: 0, fk: 'document2', clue: 'who has each address', ck: 'who1', a: 'ipam1', need: 'two devices, one address', icon: 'ipam', ans: 'IPAM' },
  { k: 'uptime1', f: 0, fk: 'document3', clue: 'numbers', ck: 'numbers1', a: 'sla1', need: 'how much uptime?', icon: 'sla', ans: 'SLA', whole: 1 },
  { k: 'patches2', f: 1, fk: 'life2', clue: 'patches', ck: 'clue2', a: 'support2', need: 'patches stop: when?', icon: 'calendar', ans: 'end of support', icon2: 'inventory', a2: 'dates2', ans2: ' · inventory' },
  { k: 'router2', f: 1, fk: 'life2b', a: 'decommissioning2', need: 'an old router must leave', icon: 'runbook', ans: 'decommissioning' },
  { k: 'reviewed2', f: 2, fk: 'management2', a: 'management2', need: 'reviewed, and undoable', icon: 'ticket', ans: 'change management', whole: 1 },
  { k: 'broke3', f: 3, fk: 'same3', clue: 'then?', ck: 'then3', a: 'backup3', need: 'yesterday back', icon: 'backup', ans: 'backup' },
  { k: 'agreed3', f: 3, fk: 'again3', clue: 'should?', ck: 'should3', a: 'golden3', need: 'set up as agreed?', icon: 'golden', ans: 'golden', whole: 1 },
]
// the picture of need i, centred on (x, y), about 170 × 84: what somebody needs, never the page that serves it
function NeedPic({ A, i, x, y, t }) {
  const R = A.reduced, dev = (type, dx, s = 1) => <Dev type={type} x={x + dx} y={y} s={s} t={t} reduced={R} />
  if (i === 0) return <g><WallJack x={x - 72} y={y} s={1.4} /><Flow pts={[[x - 52, y], [x - 4, y]]} t={t} reduced={R} /><QDot x={x - 28} y={y} />{dev('switch', 46, 0.85)}</g>
  if (i === 1) return <g>{dev('pc', -52, 1.05)}{dev('pc', 52, 1.05)}<path d={`M ${x - 52} ${y + 24} L ${x - 52} ${y + 36} L ${x + 52} ${y + 36} L ${x + 52} ${y + 24}`} fill="none" stroke={WARN} strokeWidth="2.6" /><rect x={x - 40} y={y + 25} width="80" height="22" rx="6" fill={SURF} stroke={WARN} strokeWidth="2.2" />{[0, 1, 2, 3].map(j => <rect key={j} x={x - 31 + 16.5 * j} y={y + 32} width="12" height="8" rx="2" fill={SEC} />)}</g>
  if (i === 2) return <g><Flow pts={[[x - 34, y], [x + 2, y]]} t={t} reduced={R} />{dev('pc', -62, 0.95)}{dev('cloud', 38, 0.8)}</g>
  if (i === 3) return <g transform={`translate(${x} ${y})`}><g transform="translate(-54 0) scale(1.9)"><Glyph kind="update31" c={PRI} /></g><XBadge x={-30} y={-24} s={0.75} tone="neutral" /><Dev type="switch" x={42} y={0} s={0.9} t={t} reduced={R} /></g>
  if (i === 4) return <g>{dev('router', -48, 1.15)}<ShopGlyph kind="truck" x={x + 46} y={y} s={1.9} /></g>
  if (i === 5) return <g><PersonGlyph x={x - 56} y={y} s={2} /><OkDot x={x - 24} y={y - 20} r={13} /><BackArrow x={x + 56} y={y} s={1.8} /></g>
  if (i === 6) return <g>{dev('switch', -44)}<BackArrow x={x + 56} y={y} s={1.6} /></g>
  return <g>{dev('switch', -52, 0.75)}<Txt x={x + 12} y={y + 9} s={25} w={900}>=?</Txt><PersonGlyph x={x + 52} y={y} s={1.3} /><PersonGlyph x={x + 80} y={y} s={1.3} /></g>
}
function NeedMatch({ A, P }) {
  const t = A.t
  const C = P ? { up: [28, 216, 484, 204], low: [28, 436, 484, 170], pic: [270, 286], need: [270, 390], ic: [98, 521], ans: [156, 530], clue: [156, 500], ans2: [156, 556] } : { up: [200, 190, 560, 140], low: [200, 330, 560, 140], pic: [316, 260], need: [424, 268], ic: [316, 400], ans: [424, 410], clue: [424, 380], ans2: [424, 432] }
  // a door opens when its family is said, and closes when the next need arrives
  const open = FAMS.map((_, f) => NEEDS.reduce((m, q, i) => (q.f === f ? Math.max(m, io(A, q.fk, NEEDS[i + 1]?.k || 'metrics4', 0.4, 0.3)) : m), 0))
  const doorHi = f => NEEDS.reduce((m, q) => (q.f === f ? Math.max(m, glowOn(A, q.fk, 1.4)) : m), glowOn(A, 'family2', 1.5))
  const named = ['document0', 'cycle0', 'change0', 'configuration0']
  const pair2 = pp(A, 'pair4', 0.4), one = 1 - pair2, half = pp(A, 'item0', 0.4, 0, ease)
  const cards = P ? [[28, 216, 484, 194], [28, 426, 484, 194]] : [[130, 190, 330, 250], [500, 190, 330, 250]]
  const needO = pp(A, 'need0', 0.35) * (1 - pp(A, 'jack1', 0.25))
  const line = (x, y, w, h, k) => { const n = 40, m = Math.max(1, Math.round(n * k)); return Array.from({ length: m + 1 }, (_, j) => `${j ? 'L' : 'M'} ${(x + (w * j) / n).toFixed(1)} ${(y + h / 2 - h * 0.2 * Math.sin(j * 0.62) - h * 0.09 * Math.sin(j * 1.7)).toFixed(1)}`).join(' ') }
  const gp = P ? { x: 300, y: 474, w: 184, h: 92 } : { x: 545, y: 286, w: 240, h: 84 }
  const tx = c => c[0] + 24, an = 'start'
  return (
    <g>
      <Tracker A={A} P={P} slot={4} cue="other4" />
      {FAMS.map((_, i) => <FamilyDoor key={i} P={P} i={i} full={pp(A, named[i], 0.3)} open={open[i]} hi={Math.max(glowOn(A, named[i], 1.4), doorHi(i))} />)}
      {/* one card at a time: a need above, what serves it below */}
      {one > 0.001 && (
        <g opacity={one}>
          <rect x={C.up[0]} y={C.up[1]} width={C.up[2]} height={C.up[3]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeDasharray={A.on('need0') ? undefined : '8 6'} opacity={A.on('need0') ? 1 : 0.55} />
          {half > 0.001 && <g opacity={half}><rect x={C.low[0]} y={C.low[1] - 30 * (1 - half)} width={C.low[2]} height={C.low[3]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" /></g>}
          {needO > 0.001 && (
            <g opacity={needO}>
              <TLine x={P ? 250 : 460} y={P ? 280 : 232} text="a need" p={tpc(A, 'need0', 'a need')} anchor="middle" s={28} w={800} />
              <QDot x={P ? 336 : 540} y={P ? 270 : 222} r={19} s={25} o={pp(A, 'need0', 0.25, 0.3)} />
              {[['family', 'document0', 0, -126], ['exact item', 'item0', 0.4, 22]].map(([tx, k, d, dx], i) => {
                const cx = (P ? 270 : 480) + dx, y = P ? 344 : 280
                return (
                  <g key={tx} opacity={pp(A, 'two0', 0.3, d)}>
                    {i === 1 && <Txt x={cx - 34} y={y} s={24} w={800} fill={SEC}>→</Txt>}
                    <circle cx={cx} cy={y - 8} r="14" fill="none" stroke={PURPLE} strokeWidth="2.4" />
                    <Txt x={cx} y={y - 1} s={20} w={800}>{i + 1}</Txt>
                    <TLine x={cx + 24} y={y} text={tx} s={P ? 22 : 24} w={800} hi={glowOn(A, k, 1.6)} />
                    {i === 0 && <TLine x={cx + 24} y={y + 34} text="+ a clue" p={tpc(A, 'clue0', '+ a clue')} s={P ? 22 : 24} w={800} fill={WARN} hi={glowOn(A, 'clue0', 1.6)} />}
                  </g>
                )
              })}
            </g>
          )}
          {/* the lower half waits with a "?" until the answer is said */}
          {[['before0', 'map1'], ['same1', 'ipam1'], ['uptime1', 'sla1'], ['patches2', 'support2'], ['router2', 'decommissioning2'], ['reviewed2', 'management2'], ['broke3', 'backup3'], ['agreed3', 'golden3']].map(([a, b]) => { const o = io(A, a, b, 0.3, 0.2); return o > 0.001 ? <QDot key={a} x={C.ic[0]} y={C.ic[1]} r={26} s={34} o={o * half} /> : null })}
          {NEEDS.map((q, i) => {
            const nx = NEEDS[i + 1]?.k, o = pp(A, q.k, 0.3, i ? 0.22 : 0.15) * (nx ? 1 - pp(A, nx, 0.22) : 1)
            if (!(o > 0.001)) return null
            const g = glowOn(A, q.a, 2)
            return (
              <g key={q.k} opacity={o}>
                <NeedPic A={A} i={i} x={C.pic[0]} y={C.pic[1]} t={t} />
                <TLine x={C.need[0]} y={C.need[1]} text={q.need} p={tpc(A, q.k, q.need, 0.2, 34)} anchor={P ? 'middle' : 'start'} s={24} w={800} />
                <Glow x={C.low[0]} y={C.low[1]} w={C.low[2]} h={C.low[3]} k={g} rx={12} pad={3} />
                <DocIcon kind={q.icon} x={C.ic[0]} y={C.ic[1]} s={P ? 1.7 : 1.9} o={pp(A, q.a, 0.25) * (q.a2 ? 1 - pp(A, q.a2, 0.25) : 1)} />
                {q.a2 && <DocIcon kind={q.icon2} x={C.ic[0]} y={C.ic[1]} s={P ? 1.7 : 1.9} o={pp(A, q.a2, 0.25)} />}
                {q.clue && <TLine x={C.clue[0]} y={C.clue[1]} text={q.clue} p={tpc(A, q.ck, q.clue, 0, 30)} s={24} w={800} fill={WARN} hi={glowOn(A, q.ck, 1.5)} />}
                <TLine x={C.ans[0]} y={q.clue ? C.ans2[1] : C.ans[1]} text={q.ans} p={q.whole ? 1 : tpc(A, q.a, q.ans)} o={pp(A, q.a, 0.2)} s={q.a2 ? 24 : 27} w={900} />
                {q.a2 && <TLine x={C.ans[0] + 180} y={C.ans2[1]} text={q.ans2.slice(1)} p={tpc(A, q.a2, q.ans2)} s={24} w={900} />}
              </g>
            )
          })}
        </g>
      )}
      {/* two different things are called "baseline" */}
      {pair2 > 0.001 && cards.map((c, j) => {
        const X = tx(c), sub = j ? 'metrics' : 'configuration', k = j ? 'metrics4' : 'settings4', eq = j ? '= chapter 3.2' : '= golden', e = j ? 'measurements4' : 'golden4'
        return (
          <g key={`b${j}`} opacity={pair2}>
            <Glow x={c[0]} y={c[1]} w={c[2]} h={c[3]} k={Math.max(glowOn(A, k, 1.4), glowOn(A, e, 1.8))} rx={12} pad={3} />
            <rect x={c[0]} y={c[1]} width={c[2]} height={c[3]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" />
            <Txt x={X} y={c[1] + 40} s={26} w={900} anchor={an}>baseline</Txt>
            <TLine x={X} y={c[1] + 72} text={sub} p={tpc(A, k, sub)} anchor={an} s={24} w={800} fill={PURPLE} />
            {j === 0 && <DocIcon kind="golden" x={P ? 390 : c[0] + 165} y={P ? c[1] + 97 : c[1] + 138} s={P ? 2.3 : 1.9} o={pp(A, 'settings4', 0.35, 0.15)} />}
            {j === 1 && (
              <g>
                <g opacity={pp(A, 'metrics4', 0.3, 0.2)}><path d={`M ${gp.x} ${gp.y} L ${gp.x} ${gp.y + gp.h} L ${gp.x + gp.w} ${gp.y + gp.h}`} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinecap="round" /></g>
                {A.on('normal4') && <path d={line(gp.x + 6, gp.y, gp.w - 14, gp.h, pp(A, 'normal4', 2.4, 0, lin))} fill="none" stroke={OK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />}
                <Pill x={P ? 420 : c[0] + 240} y={P ? c[1] + 26 : c[1] + 32} text="next class" w={P ? 112 : 116} dash={1} o={pp(A, 'next4', 0.3)} hi={glowOn(A, 'next4', 1.6)} />
              </g>
            )}
            <TLine x={X} y={P ? c[1] + 160 : c[1] + 226} text={eq} p={tpc(A, e, eq)} anchor={an} s={26} w={900} />
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// 20 · final — `tuesday-again` (HqNight by day, a ticket strip, five habits, the open's three slots)
// ====================================================================================================================
const HABITS = [['end dates', 'dates3'], ['check the hash', 'file3'], ['second reader', 'read3'], ['save + back up', 'save3'], ['match golden', 'compare3']]
function HabitPic({ A, i, x, y }) {
  const k = pp(A, HABITS[i][1], 0.3)
  if (!(k > 0.001)) return null
  if (i === 0) return <g opacity={k} transform={`translate(${x} ${y}) scale(2.2)`}><Glyph kind="calendar31" c={PRI} /></g>
  if (i === 1) return <g opacity={k} transform={`translate(${x} ${y}) scale(2.2)`}><Glyph kind="fingerprint" c={PRI} /></g>
  if (i === 2) return <g opacity={k}><PersonGlyph x={x - 30} y={y} s={1.9} /><rect x={x - 2} y={y - 27} width="42" height="54" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />{[0, 1].map(j => <line key={j} x1={x + 6} x2={x + 32 - 8 * j} y1={y - 16 + 10 * j} y2={y - 16 + 10 * j} stroke={SEC} strokeWidth="3" strokeLinecap="round" />)}<BackArrow x={x + 19} y={y + 11} s={0.85} c={PURPLE} o={pp(A, 'way3', 0.3)} />{glowOn(A, 'way3', 1.4) > 0.001 && <circle cx={x + 19} cy={y + 12} r="19" fill={WARN} opacity={0.35 * glowOn(A, 'way3', 1.4)} />}</g>
  if (i === 3) return <g opacity={k}><Floppy x={x - 26} y={y} s={1.5} /><DocIcon kind="backup" x={x + 28} y={y} s={1.15} o={pp(A, 'save3', 0.3, 0.8)} /></g>
  return <DocIcon kind="golden" x={x} y={y} s={1.6} o={k} />
}
function TuesdayAgain({ A, P }) {
  const t = A.t, R = A.reduced, H = hqGeo(P), s = fsOf(P), cw = s * 0.6
  const pc = [H.rooms[0].cx, P ? 226 : 200]
  const wi = io(A, 'missed2', 'monday2', 0.35, 0.3), dark = pp(A, 'missed2', 0.5, 0.2) * (1 - pp(A, 'backout2', 0.5, 0.2))
  const clock = A.on('three4') ? 'Sunday' : A.on('monday2') ? 'Monday' : A.on('sunday1') ? 'Sunday' : A.on('ten1') ? '10:00' : '9:58'
  const bye = pp(A, 'equipment3', 0.4), away = pp(A, 'equipment3', 0.6, 0.9) * (1 - pp(A, 'three4', 0.45, 0.15))
  const move = pp(A, 'missed2', 0.45, 0, ease), box = (P ? [28, 502, 512, 578] : [mix(130, 40, move), 440, mix(900, 670, move), 514])
  const stripO = pp(A, 'process0', 0.3) * (1 - bye)
  const tx = P ? box[0] + 18 : box[0] + 34 + 7 * cw + 20, ty = P ? box[3] - 16 : 484
  const man = P ? [270, 624] : [86, 480], step = pp(A, 'ticket1', 0.6, 0.1, ease)
  const pre = '… allowed vlan ', gap = pp(A, 'add1', 0.35, 0, ease), addX = tx + pre.length * cw, cmdO = io(A, 'exact1', 'tests1', 0.3, 0.25)
  const solid = pp(A, 'notices1', 0.3) * (1 - wi)
  const row = (text, key, end, extra = {}) => <TLine x={tx} y={ty} text={text} p={tpc(A, key, text)} o={end ? 1 - pp(A, end, 0.22) : 1} w={800} s={s} {...extra} />
  // b4: the line itself, with the word it was missing
  const cmdK = pp(A, 'line4', 0.4), wordK = pp(A, 'word4', 0.3, 0, ease), safeK = pp(A, 'anymore4', 0.35), cmdBox = P ? [28, 220, 484, 150] : [210, 200, 540, 130]
  const cmd1 = P ? 'switchport trunk allowed' : '', cmd2 = P ? 'vlan ' : 'switchport trunk allowed vlan ', cs = P ? 22 : 22, cwid = cs * 0.6, cX = P ? 82 : 249, cY = P ? [276, 322] : [276, 276]
  const qBox = P ? [146, 586, 248, 64] : [690, 438, 220, 76]
  const slotGlow = glowOn(A, 'just4', 2.6), habitsO = 1 - pp(A, 'three4', 0.35)
  const f2 = [H.x0, H.f2.y0, H.x1 - H.x0, H.f2.y1 - H.f2.y0]
  return (
    <g>
      <Glow x={H.x0} y={H.f2.y0} w={H.x1 - H.x0} h={H.ground - H.f2.y0} k={glowOn(A, 'equipment3', 0.8)} pad={4} />
      <g opacity={mix(1, 0.1, away) * (1 - 0.8 * cmdK)}>
        <HqNight P={P} t={t} reduced={R} day={1} floor2={0.85 * dark} cut={dark} clock={clock} clockO={1 - away} tagsO={0}
          clockHi={Math.max(glowOn(A, 'tuesday0', 1.6), glowOn(A, 'ten1', 1.4), glowOn(A, 'sunday1', 1.6), glowOn(A, 'monday2', 1.6))}
          slots={{ core: { o: 1, labelO: 1 } }} bb={{ o: 1, p: 1, lights: 1, pulse: 1, hi: glowOn(A, 'backbone0', 1.6) }} names={{ idf: 1 }}
          printer={{ room: 7, o: 1, solid, hi: Math.max(glowOn(A, 'printer0', 1.6), glowOn(A, 'notices1', 1.6)) }}>
          <Dev type="pc" x={pc[0]} y={pc[1]} s={P ? 0.55 : 0.72} t={t} reduced={R} stroke={PRI} o={mix(1, 0.4, dark)} />
          <CoreCable G={H} t={t} reduced={R} flow={1 - dark} />
          <XBadge x={cutAt(P)[0]} y={cutAt(P)[1]} s={0.95 + 0.25 * glowOn(A, 'minute2', 1.2)} o={dark} />
        </HqNight>
      </g>
      {dark > 0.001 && <rect x={f2[0]} y={f2[1]} width={f2[2]} height={f2[3]} fill="none" stroke={WARN} strokeWidth="3" strokeDasharray="10 7" opacity={dark} />}
      {glowOn(A, 'notices1', 1.8) > 0.001 && <rect x={f2[0]} y={f2[1]} width={f2[2]} height={f2[3]} fill="none" stroke={OK} strokeWidth="4" opacity={glowOn(A, 'notices1', 1.8)} />}
      <WhatIf o={wi} hi={glowOn(A, 'missed2', 1.4)} />
      {/* the lower lane */}
      {glowOn(A, 'technician0', 1.4) > 0.001 && <circle cx={man[0]} cy={man[1]} r="34" fill={WARN} opacity={0.32 * glowOn(A, 'technician0', 1.4)} />}
      <PersonGlyph x={man[0] - (P ? 0 : 34) * step} y={man[1]} s={P ? 1.7 : 2.4} o={pp(A, 'technician0', 0.3) * (1 - step)} />
      {stripO > 0.001 && (
        <Ticket P={P} form="strip" box={box} o={stripO} noP={tpc(A, 'ticket1', 'CR-1042')} hi={Math.max(glowOn(A, 'process0', 1.4), glowOn(A, 'nobody1', 2.2), glowOn(A, 'answers2', 1.8))} dim={pp(A, 'missed2', 0.3) * (1 - pp(A, 'minute2', 0.25))}
          status={A.on('answers2') ? 'CLOSED' : undefined} statusP={pp(A, 'answers2', 0.35)}>
          {row('risk: floor 2’s only way out', 'risk1', 'exact1', { hi: glowOn(A, 'risk1', 1.6) })}
          {cmdO > 0.001 && (
            <g opacity={cmdO}>
              <TLine x={tx} y={ty} text={pre} p={tpc(A, 'exact1', pre, 0, 40)} mono w={700} s={s} />
              <Txt x={addX + 4 * cw * gap} y={ty} s={s} w={700} anchor="start" mono o={pp(A, 'exact1', 0.15, 0.4)}>70</Txt>
              {gap > 0.4 && <g opacity={clamp((gap - 0.4) * 2)}><rect x={addX - 5} y={ty - s} width={3 * cw + 10} height={s + 9} rx="6" fill={tint(WARN, 22)} stroke={WARN} strokeWidth="2.6" /><Txt x={addX} y={ty} s={s} w={800} anchor="start" mono>add</Txt></g>}
            </g>
          )}
          {row('test 1 ✓ · test 2 ✓', 'tests1', 'missed2', { hi: glowOn(A, 'tests1', 1.4) })}
          {row('… allowed vlan 70', 'missed2', 'minute2', { mono: true, w: 700 })}
          {row('test 1 fails · 1 minute', 'minute2', 'backout2', { fill: WARN, hi: glowOn(A, 'minute2', 1.4) })}
          {row('backout: 10, 20, 50', 'backout2', 'monday2', { hi: glowOn(A, 'backout2', 1.4) })}
        </Ticket>
      )}
      <QCard P={P} box={qBox} o={pp(A, 'question2', 0.35) * (1 - bye)} q="What changed?" ans="CR-1042" ansP={pp(A, 'changed2', 0.15)} ok={pp(A, 'changed2', 0.2)} hi={Math.max(glowOn(A, 'question2', 1.2), glowOn(A, 'changed2', 2.2))} />
      {burstAt(A, 'changed2', qBox[0] + 124, qBox[1] + qBox[3] - 20, 13)}
      {cmdK > 0.001 && (
        <g opacity={cmdK} data-obj="the command">
          <Glow x={cmdBox[0]} y={cmdBox[1]} w={cmdBox[2]} h={cmdBox[3]} k={glowOn(A, 'line4', 1.4)} rx={12} />
          <rect x={cmdBox[0]} y={cmdBox[1]} width={cmdBox[2]} height={cmdBox[3]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          {P && <Txt x={cX} y={cY[0]} s={cs} w={700} anchor="start" mono>{cmd1}</Txt>}
          <Txt x={cX} y={cY[1]} s={cs} w={700} anchor="start" mono>{cmd2.trimEnd()}</Txt>
          <rect x={cX + cmd2.length * cwid - 6} y={cY[1] - cs - 2} width={3 * cwid + 12} height={cs + 12} rx="6" fill={wordK > 0.01 ? tint(safeK > 0.5 ? OK : WARN, 24 * wordK) : 'none'} stroke={safeK > 0.5 ? OK : WARN} strokeWidth="2.6" strokeDasharray={wordK > 0.5 ? undefined : '6 5'} />
          <Txt x={cX + cmd2.length * cwid} y={cY[1]} s={cs} w={900} anchor="start" mono o={wordK}>add</Txt>
          <Txt x={cX + (cmd2.length + 4) * cwid} y={cY[1]} s={cs} w={700} anchor="start" mono>70</Txt>
          <Glow x={cX + cmd2.length * cwid - 6} y={cY[1] - cs - 2} w={3 * cwid + 12} h={cs + 12} k={glowOn(A, 'word4', 1.6)} pad={4} />
          <TLine x={P ? 270 : 480} y={cmdBox[1] + cmdBox[3] + 46} text="just a change" o={pp(A, 'just4', 0.15)} anchor="middle" s={28} w={900} hi={glowOn(A, 'just4', 2)} />
        </g>
      )}
      {/* five habits, one card each */}
      {habitsO > 0.001 && A.on('five3') && (
        <g opacity={habitsO}>
          {HABITS.map(([n, k], i) => {
            const [x, y, w, h] = P ? [28, 110 + 96 * i, 484, 84] : [40 + 178 * i, 190, 168, 160], o = pp(A, 'five3', 0.3, 0.1 * i), on = pp(A, k, 0.25)
            return (
              <g key={k} opacity={o}>
                <Glow x={x} y={y} w={w} h={h} k={glowOn(A, k, 1.8)} rx={12} pad={3} />
                <rect x={x} y={y} width={w} height={h} rx="12" fill={SURF} stroke={on > 0.5 ? PRI : SEC} strokeWidth="2.4" strokeDasharray={on > 0.5 ? undefined : '8 6'} />
                <g transform={P ? `translate(84 ${y + h / 2}) scale(0.78)` : `translate(${x + w / 2} ${y + 66})`}><HabitPic A={A} i={i} x={0} y={0} /></g>
                <TLine x={P ? 146 : x + w / 2} y={P ? y + 49 : y + 146} text={n} p={i === 4 ? 1 : tpc(A, k, n, 0.1)} o={on} anchor={P ? 'start' : 'middle'} s={P ? 22 : 20} w={800} />
              </g>
            )
          })}
        </g>
      )}
      {/* the open's three slots, filled this time */}
      {[0, 1, 2].map(i => { const b = openSlotBox(P, i); return <Glow key={i} x={b[0]} y={b[1]} w={b[2] - b[0]} h={b[3] - b[1]} k={slotGlow} rx={10} pad={3} /> })}
      <OpenSlots P={P} o={1} items={['reviewed4', 'tested4', 'way4'].map((k, i) => ({ p: pp(A, 'three4', 0.3, 0.3 + 0.12 * i), done: pp(A, k, 0.25) }))} />
      {['reviewed4', 'tested4', 'way4'].map((k, i) => { const b = openSlotBox(P, i); return <g key={k}>{burstAt(A, k, b[2] - 22, (b[1] + b[3]) / 2)}</g> })}
    </g>
  )
}

registerAnims({
  'three-configs': ThreeConfigs,
  'running-startup': RunningStartup,
  'golden-audit': GoldenAudit,
  'recipe-kitchen': RecipeKitchen,
  'need-match': NeedMatch,
  'tuesday-again': TuesdayAgain,
})
