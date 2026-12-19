'use client'
// Chapter 1.1 video scenes added when the lesson was split into two parts (Phase 211):
// - `header-fields`: a header "up close", built as a table one field at a time, with a second example beside it and the
//   fields that differ outlined. Data-driven from scene.visual, so later chapters reuse it (802.1Q tag, UDP, IPv6…).
// - `domains`: collision domains vs broadcast domains on a hub, a switch, and a router.
import { KIT, registerAnims, backOut, easeInOut } from '@/components/guide/LessonAnims'

const { Txt, Device, Pill, Arrow, tint, clamp, mix, typed, wrapText, along } = KIT

// visual: {
//   caption, total?, totalCue?,
//   fields: [{ k, label, size?, cue, dim? }]
//   cols[1].mark?: [fieldKey]                      optional: only these rows get the ≠ outline (default: every value that differs)
//   cols[1].valCues?: { fieldKey: cue }            optional: that second-column value fades in on its own cue (not with the column)        row + first example value appear on the field's cue
//   cols:   [{ name, vals: { k: text } }, { name, cue, vals }]   2nd column appears on its cue; differing values are outlined
//   notes:  [{ cue, text }]                          lines under the table (a common mistake, an exam twist)
//   cols[1].swap?: { cue, from: { fieldKey: fromFieldKey } }   desktop: on cue, column 1's value in row `from` flies into
//           column 2's row (the ports swapping in a reply); the arriving values appear when the flight lands
//   cols[1].arrow?: { cue, from, to, label }       desktop: an arrow from column 1's `from` cell to column 2's `to` cell
//   cols[1].was?: { fieldKey: text }               phone (one column at a time): a small "was …" note inside that value's cell, right-aligned before the ≠
//   preview?: { cue, n?, keep? }   empty row slots that appear on cue before any field is named (n slots, default = fields);
//           on `keep` the extra slots fall away and the rest settle where the real rows will land ("lots of fields, five matter")
//   ruler?: { cue, out?, rows: [{ label, cue, groups: [[name, bytes]] }] }   byte-for-byte size comparison drawn over the
//           dimmed table (one box per byte, same scale for every row), e.g. UDP's 8 bytes against TCP's 20
//           chapter 1.8 (CC9), per row, all optional: groupCues [cue per group], pWrap (phone boxes per row),
//           total { text, cue } (see RulerRow); keep the desktop label ≤ 4 characters at 24 units ("Wrap")
// }
// The table's geometry (exported for wrappers such as chapter 1.4's `pair-rule`, which draw socket outlines, pills and
// their own mini table on the same rows). n = number of fields (or the fields array).
export function hfLayout(P, fields) {
  const n = Array.isArray(fields) ? fields.length : fields
  const W = P ? 540 : 960
  const top = P ? 150 : 150
  const rh = P ? Math.min(70, 400 / n) : Math.min(58, 300 / n)
  const lx = P ? 28 : 52
  const lw = P ? 190 : 262
  const colX = P ? [lx + lw + 14, lx + lw + 14] : [lx + lw + 18, lx + lw + 18 + 318]
  const colW = P ? W - 36 - colX[0] : 280
  const sz = P ? 19 : 20
  const bottom = top + n * rh
  // row i: its rectangle (x, y, w, h as drawn) and the values' baseline
  const row = i => ({ x: lx - 12, y: top + i * rh + 4, w: W - 2 * lx + 24, h: rh - 8, valY: top + i * rh + rh / 2 + 6 })
  return { W, top, rh, lx, lw, colX, colW, sz, bottom, n, row }
}

export function HeaderFields({ A, P, scene }) {
  const v = scene.visual
  const F = v.fields
  const C = v.cols || []
  const n = F.length
  const { W, top, rh, lx, lw, colX, colW, sz, bottom } = hfLayout(P, n)
  const has2 = C.length > 1
  const c2cue = has2 ? C[1].cue : null
  const c2 = has2 ? A.p(c2cue, 0.5) : 0
  // cols[1].phoneCue (Phase 223): the phone's column crossfade waits for its own cue (default: the column's cue, as before)
  const pcue = has2 && C[1].phoneCue ? C[1].phoneCue : null
  const pc2 = pcue ? A.p(pcue, 0.5) : c2
  const diff = k => has2 && (C[1].mark ? C[1].mark.includes(k) : C[1].vals[k] !== undefined && C[1].vals[k] !== C[0].vals[k])
  const headO = k => (P && has2 ? (k === 0 ? 1 - pc2 : pc2) : k === 0 ? 1 : c2)
  const rul = v.ruler ? A.p(v.ruler.cue, 0.45) * (v.ruler.out ? 1 - A.p(v.ruler.out, 0.4) : 1) : 0
  return (
    <g>
      <Txt x={lx} y={P ? 60 : 70} s={P ? 24 : 28} w={900} anchor="start">{v.caption}</Txt>
      {v.total && <Txt x={P ? lx : W - lx} y={P ? 94 : 70} s={sz} w={800} anchor={P ? 'start' : 'end'} fill="var(--text-secondary)" o={v.totalCue ? A.p(v.totalCue, 0.4) : 1}>{v.total}</Txt>}
      {C.map((c, ci) => (
        <Txt key={ci} x={colX[ci] + 12} y={top - 18} s={P ? 19 : 19} w={800} anchor="start" fill="var(--purple-text)" o={headO(ci)}>{c.name}</Txt>
      ))}
      {v.preview && (() => {
        const pv = v.preview, N = pv.n || n
        const k = pv.keep ? A.p(pv.keep, 0.7, 0, easeInOut) : 0
        const rhN = (bottom - top) / N
        return Array.from({ length: N }, (_, i) => {
          const inO = A.p(pv.cue, 0.35, i * (N > 6 ? 0.06 : 0.12))
          if (inO <= 0.001) return null
          const kept = i < n
          const y = kept ? mix(top + i * rhN, top + i * rh, k) : top + i * rhN + 30 * k
          const h = kept ? mix(rhN, rh, k) : rhN
          const filled = kept ? A.p(F[i].cue, 0.45) : 0
          const o = inO * (kept ? 1 - filled : 1 - k) * 0.9
          return o > 0.001 && <rect key={i} x={lx - 12} y={y + 4} width={W - 2 * lx + 24} height={Math.max(6, h - 8)} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="6 6" opacity={o} />
        })
      })()}
      <g opacity={1 - 0.85 * rul}>
      {F.map((f, i) => {
        const p = A.p(f.cue, 0.45, 0, backOut)
        if (p <= 0.001) return null
        const y = top + i * rh
        const slide = -36 * (1 - Math.min(1, p))
        const v0 = String(C[0]?.vals[f.k] ?? '')
        const v1 = has2 ? String(C[1].vals[f.k] ?? '') : ''
        const t0 = typed(v0, A.p(f.cue, 0.6, 0.25))
        const changed = diff(f.k)
        const vcRaw = has2 && C[1].valCues ? C[1].valCues[f.k] : null
        const swapped = !P && has2 && C[1].swap && C[1].swap.from[f.k]
        // a swapped value waits for its flight to land
        const vc = vcRaw
        const vcDelay = swapped ? 0.75 : 0
        const dO = changed ? (vc ? A.p(vc, 0.4, 0.3 + vcDelay) : A.p(c2cue, 0.4, 0.5 + i * 0.12)) : 0
        const valY = y + rh / 2 + 6
        return (
          <g key={f.k} opacity={Math.min(1, p * 1.4)} transform={`translate(${slide} 0)`}>
            <rect x={lx - 12} y={y + 4} width={W - 2 * lx + 24} height={rh - 8} rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <Txt x={lx + 4} y={f.size ? y + rh / 2 - 2 : valY} s={sz} w={800} anchor="start" fill={f.dim ? 'var(--text-secondary)' : 'var(--text-primary)'}>{f.label}</Txt>
            {f.size && <Txt x={lx + 4} y={y + rh / 2 + 20} s={P ? 19 : 18} w={600} anchor="start" fill="var(--text-secondary)">{f.size}</Txt>}
            <g opacity={P && has2 ? 1 - pc2 : 1}>
              <Txt x={colX[0] + 12} y={valY} s={sz} w={800} anchor="start" mono={!f.dim}>{t0}</Txt>
            </g>
            {has2 && (pcue ? Math.max(c2, vc ? A.p(vc, 0.4, vcDelay) : 0) > 0 : c2 > 0) && (
              <g opacity={pcue && P ? pc2 * (vc ? A.p(vc, 0.4, vcDelay) : c2) : vc ? A.p(vc, 0.4, vcDelay) : P ? c2 : Math.min(1, A.p(c2cue, 0.4, i * 0.12))}>
                {changed && <rect x={colX[1]} y={y + 9} width={colW} height={rh - 18} rx="8" fill={tint('var(--warning)', 22)} stroke="var(--warning)" strokeWidth="2.5" opacity={dO} />}
                <Txt x={colX[1] + 12} y={valY} s={sz} w={800} anchor="start" mono={!f.dim}>{v1}</Txt>
                {changed && <Txt x={colX[1] + colW - 12} y={valY} s={sz} w={900} anchor="end" fill="var(--warning)" o={dO}>≠</Txt>}
                {P && C[1].was && C[1].was[f.k] && <Txt x={colX[1] + colW - 40} y={valY} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={dO}>{C[1].was[f.k]}</Txt>}
              </g>
            )}
          </g>
        )
      })}
      {!P && has2 && C[1].swap && A.on(C[1].swap.cue) && (() => {
        const sp = A.p(C[1].swap.cue, 0.7, 0, easeInOut)
        if (sp >= 1) return null
        return Object.entries(C[1].swap.from).map(([k, fk]) => {
          const ti = F.findIndex(f => f.k === k), fi = F.findIndex(f => f.k === fk)
          const y0 = top + fi * rh + rh / 2 + 6, y1 = top + ti * rh + rh / 2 + 6
          return <Txt key={k} x={mix(colX[0] + 12, colX[1] + 12, sp)} y={mix(y0, y1, sp) - 18 * Math.sin(Math.PI * sp)} s={sz} w={900} anchor="start" mono fill="var(--warning)">{String(C[0].vals[fk])}</Txt>
        })
      })()}
      {!P && has2 && C[1].arrow && A.on(C[1].arrow.cue) && (() => {
        const ar = C[1].arrow
        const fi = F.findIndex(f => f.k === ar.from), ti = F.findIndex(f => f.k === ar.to)
        const y0 = top + fi * rh + rh / 2, y1 = top + ti * rh + rh / 2
        return <Arrow x1={colX[0] + 110} y1={y0} x2={colX[1] + 4} y2={y1} p={A.p(ar.cue, 0.7, 0.3, easeInOut)} c="var(--text-primary)" w={3} label={ar.label} ls={sz} />
      })()}
      </g>
      {rul > 0.001 && <Ruler A={A} P={P} R={v.ruler} o={rul} top={top} bottom={bottom} W={W} />}
      {(v.notes || []).map((nt, i) => {
        const nextCue = (v.notes[i + 1] || {}).cue
        const o = A.p(nt.cue, 0.45) * (nextCue ? 1 - A.p(nextCue, 0.3) : 1)
        if (o <= 0.001) return null
        const lines = wrapText(nt.text, P ? 38 : 72)
        const y0 = bottom + 34
        return (
          <g key={i} opacity={o}>
            {lines.map((l, j) => <Txt key={j} x={W / 2} y={y0 + j * (P ? 27 : 28)} s={sz} w={800} fill={nt.warn ? 'var(--warning)' : 'var(--text-primary)'}>{l}</Txt>)}
          </g>
        )
      })}
    </g>
  )
}

// One box per byte, every row on the same scale, so the sizes compare at a glance. Boxes fill left to right on the row's cue.
function Ruler({ A, P, R, o, top, bottom, W }) {
  const max = Math.max(...R.rows.map(r => r.groups.reduce((n, g) => n + g[1], 0)))
  const x0 = P ? 92 : 170
  const bw = ((P ? W - 30 : W - 110) - x0) / max
  const rowGap = (bottom - top - 40) / R.rows.length
  return (
    <g opacity={o}>
      <rect x={P ? 14 : 70} y={top - 6} width={W - (P ? 28 : 140)} height={bottom - top + 12} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" opacity="0.96" />
      {R.rows.map((r, ri) => {
        const y = top + 50 + ri * rowGap
        // chapter 1.8 (CC9): per-group cues, a phone wrap and a typed total (all optional)
        if (r.groupCues || (P && r.pWrap) || r.total) return <RulerRow key={r.label} A={A} P={P} r={r} y={y} x0={x0} bw={bw} top={top} W={W} />
        const n = r.groups.reduce((t, g) => t + g[1], 0)
        const p = A.p(r.cue, 0.9)
        const shown = Math.round(n * p)
        let at = 0
        return (
          <g key={r.label} opacity={Math.min(1, p * 3)}>
            <Txt x={x0 - 14} y={y + 8} s={P ? 21 : 24} w={900} anchor="end">{r.label}</Txt>
            {Array.from({ length: n }, (_, i) => <rect key={i} x={x0 + i * bw + 1.5} y={y - 18} width={bw - 3} height={36} rx="4" fill={i < shown ? tint('var(--accent-blue)', 40) : 'none'} stroke="var(--accent-blue)" strokeWidth="1.5" opacity={i < shown ? 1 : 0.25} />)}
            <Txt x={x0 + n * bw + 10} y={y + 8} s={P ? 19 : 20} w={900} anchor="start" o={clamp(p * 2 - 1)}>{n}</Txt>
            {r.groups.map(([name, b]) => {
              const gx = x0 + at * bw
              at += b
              const go = clamp((shown - (at - b)) / b)
              return (
                <g key={name} opacity={go}>
                  <line x1={gx + 3} y1={y + 24} x2={gx + b * bw - 3} y2={y + 24} stroke="var(--text-secondary)" strokeWidth="2" />
                  <Txt x={gx + (b * bw) / 2} y={y + 48} s={P ? 19 : 19} w={700} fill="var(--text-secondary)">{name}</Txt>
                </g>
              )
            })}
          </g>
        )
      })}
    </g>
  )
}

// One ruler row with the chapter 1.8 options (CC9):
// - groupCues: [cue per group]: each group's boxes fill left to right in 0.4 s on its own cue, its label + underline with
//   it (the row itself appears on r.cue; without groupCues the whole row fills on r.cue as before)
// - pWrap: n (phones): the row wraps after box n into rows of n boxes (17-unit boxes from x 40, row pitch 64), each
//   row's group labels under it (a group split by the wrap is labelled on the side holding most of it), and the row
//   label moves ABOVE row 1, start-anchored at (40, row 1 top − 12), 19 / 900. Row 1 sits 60 lower than the plain row
//   (box centre top + 110: y 260 with the table's top 150)
// - total { text, cue }: replaces the box count at the row's end, typed on its cue (0.6 s). Desktop: right of the boxes
//   when it fits inside x 936, else end-anchored at the boxes' right end, 30 above the row; phone: end-anchored at
//   (500, last row + 76), under the last row's group labels
function RulerRow({ A, P, r, y, x0, bw, top, W }) {
  const n = r.groups.reduce((t, g) => t + g[1], 0)
  const rowO = Math.min(1, A.p(r.cue, 0.9) * 3)
  const gc = r.groupCues
  const starts = []
  r.groups.reduce((a, g) => { starts.push(a); return a + g[1] }, 0)
  // fill per box (0..1)
  const whole = gc ? 0 : A.p(r.cue, 0.9)
  const fillOf = i => {
    if (!gc) return i < Math.round(n * whole) ? 1 : 0
    const g = starts.findIndex((s, k) => i >= s && i < s + r.groups[k][1])
    if (g < 0 || !gc[g] || !A.has(gc[g])) return gc[g] ? 0 : 1
    const k = clamp(A.since(gc[g]) / 0.4)
    return i - starts[g] < Math.round(r.groups[g][1] * k) ? 1 : 0
  }
  const groupO = g => (gc ? (gc[g] && A.has(gc[g]) ? clamp(A.since(gc[g]) / 0.4) : gc[g] ? 0 : 1) : clamp((Math.round(n * whole) - starts[g]) / r.groups[g][1]))
  const wrap = P && r.pWrap ? r.pWrap : 0
  const pitchX = wrap ? (P ? 18 : bw) : bw
  const bx0 = wrap ? 40 : x0
  const rowY0 = wrap ? top + 110 : y
  const rowsN = wrap ? Math.ceil(n / wrap) : 1
  const pos = i => (wrap ? [bx0 + (i % wrap) * pitchX, rowY0 + Math.floor(i / wrap) * 64] : [x0 + i * bw, y])
  const bh = wrap ? 30 : 36
  const boxes = Array.from({ length: n }, (_, i) => {
    const [bx, by] = pos(i)
    const f = fillOf(i)
    return <rect key={i} x={bx + 1.5} y={by - bh / 2} width={pitchX - 3} height={bh} rx="4" fill={f ? tint('var(--accent-blue)', 40) : 'none'} stroke="var(--accent-blue)" strokeWidth="1.5" opacity={f ? 1 : 0.25} />
  })
  // group labels: one per group, on the row segment holding most of the group
  const labels = r.groups.map(([name, b], g) => {
    const s0 = starts[g], s1 = s0 + b
    let seg = [s0, s1]
    if (wrap) {
      const segs = []
      for (let rr = Math.floor(s0 / wrap); rr <= Math.floor((s1 - 1) / wrap); rr++) segs.push([Math.max(s0, rr * wrap), Math.min(s1, (rr + 1) * wrap)])
      seg = segs.reduce((m, q) => (q[1] - q[0] > m[1] - m[0] ? q : m), segs[0])
    }
    const [ax, ay] = pos(seg[0])
    const w = (seg[1] - seg[0]) * pitchX
    const go = groupO(g)
    if (go <= 0.001) return null
    return (
      <g key={name} opacity={go}>
        {wrap
          ? (() => { const out = []; for (let rr = Math.floor(s0 / wrap); rr <= Math.floor((s1 - 1) / wrap); rr++) { const a = Math.max(s0, rr * wrap), z = Math.min(s1, (rr + 1) * wrap); const [lx, ly] = pos(a); out.push(<line key={rr} x1={lx + 3} y1={ly + bh / 2 + 6} x2={lx + (z - a) * pitchX - 3} y2={ly + bh / 2 + 6} stroke="var(--text-secondary)" strokeWidth="2" />) } return out })()
          : <line x1={ax + 3} y1={ay + 24} x2={ax + w - 3} y2={ay + 24} stroke="var(--text-secondary)" strokeWidth="2" />}
        <Txt x={ax + w / 2} y={wrap ? ay + bh / 2 + 28 : ay + 48} s={19} w={700} fill="var(--text-secondary)">{name}</Txt>
      </g>
    )
  })
  const T = r.total
  const tk = T ? (T.cue && A.has(T.cue) ? clamp(A.since(T.cue) / 0.6) : T.cue ? 0 : 1) : clamp(whole * 2 - 1)
  const tText = T ? T.text : String(n)
  const shown = T ? tText.slice(0, Math.round(tText.length * tk)) : tText
  const tWide = tText.length * (P ? 19 : 20) * 0.58
  let tPos
  if (wrap) tPos = [500, rowY0 + (rowsN - 1) * 64 + 76, 'end']
  else if (x0 + n * bw + 10 + tWide <= W - 24) tPos = [x0 + n * bw + 10, y + 8, 'start']
  else tPos = [x0 + n * bw, y - 30, 'end']
  return (
    <g opacity={rowO}>
      {wrap
        ? <Txt x={40} y={rowY0 - bh / 2 - 12} s={19} w={900} anchor="start">{r.label}</Txt>
        : <Txt x={x0 - 14} y={y + 8} s={P ? 21 : 24} w={900} anchor="end">{r.label}</Txt>}
      {boxes}
      {(T ? tk > 0.001 : tk > 0.001) && <Txt x={tPos[0]} y={tPos[1]} s={P ? 19 : 20} w={900} anchor={tPos[2]} o={T ? 1 : tk}>{shown}</Txt>}
      {labels}
    </g>
  )
}

// ---------- collision domains vs broadcast domains ----------
function Domains({ A, P }) {
  const b = A.b, t = A.t
  const L1 = P
    ? { hub: [270, 300], pcs: [[100, 170], [440, 170], [100, 440], [440, 440]], lbl: 600 }
    : { hub: [480, 250], pcs: [[260, 150], [700, 150], [260, 360], [700, 360]], lbl: 476 }
  const L2 = P
    ? { a: [270, 190], b: [270, 500], r: [270, 345], pa: [[100, 110], [440, 110]], pb: [[100, 585], [440, 585]], lbl: 345 }
    : { a: [250, 250], b: [710, 250], r: [480, 250], pa: [[110, 150], [110, 360]], pb: [[850, 150], [850, 360]], lbl: 470 }
  const routerP = b >= 3 ? (b === 3 ? A.p('#3', 0.6, 0, easeInOut) : 1) : 0
  const devType = b === 0 || (b === 1 && !A.on('sw')) ? 'hub' : 'switch'
  const collOne = b === 0 ? A.p('coll', 0.5) : b === 1 ? 1 - A.p('sw', 0.4) : 0
  const perPort = b === 1 ? A.p('each', 0.5) : b === 2 ? 1 : 0
  const bdom = b === 2 ? A.p('bdom', 0.5) : 0
  const bc = b === 2 ? A.p('bc', 1.0, 0, easeInOut) : 0
  const sz = P ? 19 : 20
  const H = L1.hub
  const ell = (cx, cy, rx, ry, o, dash, c = 'var(--text-secondary)') => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={tint(c, 10)} fillOpacity="0.5" stroke={c} strokeWidth="2.5" strokeDasharray={dash} opacity={o} />
  const L1o = 1 - routerP
  return (
    <g>
      {L1o > 0.001 && (
        <g opacity={L1o}>
          {collOne > 0 && ell(H[0], H[1], P ? 230 : 330, P ? 220 : 170, collOne, '9 7', 'var(--warning)')}
          {bdom > 0 && ell(H[0], H[1], P ? 238 : 340, P ? 230 : 176, bdom, '3 6', 'var(--accent-blue)')}
          {L1.pcs.map(([x, y], i) => {
            const mx = mix(x, H[0], 0.42), my = mix(y, H[1], 0.42)
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={H[0]} y2={H[1]} stroke="var(--text-secondary)" strokeWidth="3" opacity="0.55" />
                {perPort > 0 && <ellipse cx={mx} cy={my} rx={P ? 70 : 140} ry={P ? 42 : 64} transform={`rotate(${(Math.atan2(H[1] - y, H[0] - x) * 180) / Math.PI} ${mx} ${my})`} fill="none" stroke="var(--warning)" strokeWidth="2.5" strokeDasharray="9 7" opacity={Math.min(1, A.p('each', 0.4, i * 0.15)) * (b === 2 ? 0.5 : 1)} />}
                <Device type="pc" x={x} y={y} s={0.7} />
              </g>
            )
          })}
          <g opacity={1}>
            <Device type={devType} x={H[0]} y={H[1]} s={0.9} t={t} reduced={A.reduced} />
            <Txt x={H[0]} y={H[1] + (P ? 48 : 50)} s={sz} w={800}>{devType === 'hub' ? 'Hub' : 'Switch'}</Txt>
          </g>
          {b === 2 && bc > 0 && bc < 1 && L1.pcs.slice(1).map(([x, y], i) => {
            const pos = along([L1.pcs[0], H, [x, y]], bc)
            return <circle key={i} cx={pos[0]} cy={pos[1]} r="9" fill="var(--warning)" />
          })}
          {b === 0 && <Pill x={P ? 270 : 480} y={L1.lbl} text="Hub: 1 collision domain for everyone" s={sz} o={A.p('coll', 0.45, 0.3)} c="var(--warning)" />}
          {b === 1 && <Pill x={P ? 270 : 480} y={L1.lbl} text="Switch: 1 collision domain per port" s={sz} o={A.p('each', 0.45, 0.6)} c="var(--warning)" />}
          {b === 2 && <Pill x={P ? 270 : 480} y={L1.lbl} text="…but 1 broadcast domain" s={sz} o={A.p('bdom', 0.45, 0.3)} c="var(--accent-blue)" />}
        </g>
      )}
      {routerP > 0.001 && (
        <g opacity={routerP * (b >= 4 ? 1 - A.p('#4', 0.4) : 1)}>
          {[['a', 'pa'], ['b', 'pb']].map(([s, ps], gi) => {
            const S = L2[s]
            const ctr = P ? [270, gi ? 540 : 150] : [gi ? 780 : 180, 250]
            const split = b === 3 ? A.p('stops', 0.5) : 1
            return (
              <g key={s}>
                {ell(ctr[0], ctr[1], P ? 250 : 165, P ? 118 : 190, split, '3 6', 'var(--accent-blue)')}
                <line x1={S[0]} y1={S[1]} x2={L2.r[0]} y2={L2.r[1]} stroke="var(--text-secondary)" strokeWidth="3" opacity="0.55" />
                {L2[ps].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={S[0]} y2={S[1]} stroke="var(--text-secondary)" strokeWidth="3" opacity="0.55" /><Device type="pc" x={x} y={y} s={0.65} /></g>)}
                <Device type="switch" x={S[0]} y={S[1]} s={0.8} t={t} reduced={A.reduced} />
              </g>
            )
          })}
          <Device type="router" x={L2.r[0]} y={L2.r[1]} s={0.85} />
          <Txt x={P ? L2.r[0] + 56 : L2.r[0]} y={P ? L2.r[1] + 8 : L2.r[1] + 52} s={sz} w={800} anchor={P ? 'start' : 'middle'}>Router</Txt>
          {b === 3 && (() => {
            const p = A.p('bc2', 0.9, 0, easeInOut)
            const from = L2.pa[0], sw = L2.a
            const pos = p < 0.6 ? along([from, sw], p / 0.6) : along([sw, L2.r], (p - 0.6) / 0.4)
            const stopped = A.on('stops')
            return !stopped || A.since('stops') < 0.8 ? <circle cx={pos[0]} cy={pos[1]} r="9" fill="var(--warning)" opacity={stopped ? 1 - clamp(A.since('stops') / 0.8) : 1} /> : null
          })()}
          <Pill x={P ? 270 : 480} y={P ? 652 : L2.lbl} text="Router: 2 broadcast domains" s={sz} o={b === 3 ? A.p('stops', 0.45, 0.4) : 1} c="var(--accent-blue)" />
        </g>
      )}
      {b >= 4 && (
        <g opacity={A.p('#4', 0.4)}>
          <rect x={P ? 24 : 200} y={P ? 176 : 96} width={P ? 492 : 560} height={P ? 200 : 210} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          {[['Hub', 'one collision domain, shared'], ['Switch', 'one collision domain per port'], ['Router', 'a broadcast domain per interface']].map(([d, r], i) => (
            <g key={d} opacity={A.p('#4', 0.4, 0.3 + i * 0.4)}>
              <Txt x={P ? 46 : 226} y={(P ? 226 : 146) + i * (P ? 56 : 62)} s={sz} w={900} anchor="start">{d}:</Txt>
              <Txt x={P ? 136 : 336} y={(P ? 226 : 146) + i * (P ? 56 : 62)} s={sz} w={700} anchor="start">{r}</Txt>
            </g>
          ))}
          {(() => {
            const c = A.p('five', 0.5)
            if (c <= 0) return null
            const sw = P ? [270, 470] : [440, 400]
            const ends = P ? [[70, 560], [170, 590], [370, 590], [470, 560], [270, 630]] : [[240, 470], [340, 490], [540, 490], [640, 470], [760, 400]]
            return (
              <g opacity={c}>
                <ellipse cx={P ? 270 : 470} cy={P ? 555 : 440} rx={P ? 252 : 340} ry={P ? 92 : 78} fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" strokeDasharray="3 6" opacity={A.p('one', 0.4)} />
                {ends.map(([x, y], i) => {
                  const [mx, my] = along([sw, [x, y]], 0.55)
                  return (
                    <g key={i}>
                      <line x1={sw[0]} y1={sw[1]} x2={x} y2={y} stroke="var(--text-secondary)" strokeWidth="3" opacity="0.55" />
                      <Device type={i === 4 ? 'router' : 'pc'} x={x} y={y} s={i === 4 ? 0.55 : 0.48} />
                      <g opacity={A.p('five', 0.3, 0.2 + i * 0.25)}>
                        <circle cx={mx} cy={my} r="15" fill="var(--background)" stroke="var(--warning)" strokeWidth="2.5" />
                        <Txt x={mx} y={my + 7} s={19} w={900}>{i + 1}</Txt>
                      </g>
                    </g>
                  )
                })}
                <Device type="switch" x={sw[0]} y={sw[1]} s={0.6} t={t} reduced={A.reduced} />
                <Pill x={P ? 410 : 700} y={P ? 455 : 352} text="1 broadcast domain" s={sz} o={A.p('one', 0.4, 0.2)} c="var(--accent-blue)" />
              </g>
            )
          })()}
        </g>
      )}
    </g>
  )
}

registerAnims({ 'header-fields': HeaderFields, domains: Domains })
