'use client'
// Chapter 1.4 (ports, protocols, services, traffic types) shared drawings. Source of truth:
// docs/video-plans/network-plus-1-4.md (APPROVED v3), "Shared drawings (np-1-4.js)". The scenes live in np-1-4a.js …
// np-1-4f.js and import these, so a callback is literally the same picture:
// - EdgeStrip + edgeSlots + edgePoints: clinic · firewall · internet · cloud (VPC) at fixed slots (the chapter's VpcMap)
// - DoorBuilding + doorGeo: a server drawn as a building of numbered doors (1.1's PortsTcp building look)
// - LogLines + logSpanX: a firewall log window in mono (spans placed by character index, no text measuring)
// - MsgLadder + ladderGeo: two actors with lifelines and messages between them (port tags at both ends, broadcasts)
// - PacketBar: a packet as labelled blocks (header / data / encrypted / new), horizontal or vertical
// - LabStrip: the one in-class lab pointer ("Lab 11 · watch the swap" + up to two small items)
// TicketCard / ticketShot live in KIT (LessonAnims.js); RuleRows, Tube, ClockPill, Spinner, KeyIcon, Person, LockBadge,
// PktChip and walk in np-1-3.js; Stream in np-1-2b.js; Glyph in np-1-2.js.
// Every text on phones is ≥ 19 units and stays ≥ 24 units from the frame edge at the default slots.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Device, DevShape, Pill, Check, Arrow, XBadge, Firewall, tint, clamp, mix, wrapText } = KIT

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
// mono text that keeps runs of spaces (log columns line up), with an optional typed prefix
function Mono({ x, y, s, w = 700, fill = 'var(--text-primary)', anchor = 'start', o = 1, children }) {
  if (o <= 0.001) return null
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{children}</text>
}
const fitW = (text, s, k = 0.56) => String(text).length * s * k

// ====================================================================================================================
// EdgeStrip
// ====================================================================================================================
// Fixed slots. Desktop: clinic x 40–250 · firewall x 330 · internet x 470–640 · cloud x 700–920, all on y 300. Phone: a
// column at x 100 (cloud/VPC y 120, internet 260, firewall 400, clinic 560) so x 190–516 stays free for text.
export function edgeSlots(P) {
  return P ? {
    y: null,
    clinic: { box: [24, 474, 152, 176], title: [100, 497], r1: [100, 530], sw: [100, 568], pc: [100, 602], r1s: 0.5, sws: 0.4, pcs: 0.55, pcLabel: [100, 640], r1Label: [124, 536, 'start'], swLabel: null, solo: [100, 548], soloLabel: [100, 600] },
    fw: [100, 400],
    net: [100, 262], netS: 0.75, netLabel: [100, 312],
    cloud: { box: [24, 50, 152, 144], tag: [100, 72], srv: [100, 112], srvS: 0.5, name: [100, 154], addr: [100, 178] },
    links: [[[100, 194], [100, 240]], [[100, 318], [100, 346]], [[100, 424], [100, 474]]],
    inner: [[[100, 530], [100, 568]], [[100, 568], [100, 602]]],
  } : {
    clinic: { box: [40, 230, 210, 140], title: [52, 252, 'start'], r1: [226, 300], sw: [164, 300], pc: [96, 300], r1s: 0.55, sws: 0.45, pcs: 0.55, pcLabel: [96, 343], r1Label: [226, 343, 'middle'], swLabel: [164, 281], solo: [145, 292], soloLabel: [145, 343] },
    fw: [330, 300],
    net: [555, 300], netS: 1.1, netLabel: [555, 360],
    cloud: { box: [700, 218, 220, 170], tag: [810, 242], srv: [810, 302], srvS: 0.7, name: [810, 352], addr: [810, 375] },
    links: [[[248, 300], [296, 300]], [[364, 300], [488, 300]], [[623, 300], [700, 300]]],
    inner: [[[96, 300], [164, 300]], [[164, 300], [226, 300]]],
  }
}

// Where things are (after the phone shiftY), for chips that travel the strip: pc, sw, r1, fw, net, srv, and `path` =
// FrontDesk → switch → R1 → firewall → internet → booking server.
export function edgePoints(P, slots, shiftY = 0) {
  const S = { ...edgeSlots(P), ...(slots || {}) }
  const dy = P ? shiftY : 0
  const sh = p => [p[0], p[1] + dy]
  const pts = { pc: sh(S.clinic.pc), sw: sh(S.clinic.sw), r1: sh(S.clinic.r1), fw: sh(S.fw), net: sh(S.net), srv: sh(S.cloud.srv) }
  return { ...pts, path: [pts.pc, pts.sw, pts.r1, pts.fw, pts.net, pts.srv] }
}

// o: opacity per part (default 1): clinic, fw, net, cloud, links, fwSlot (a dashed empty slot where the firewall goes,
// default 0). lbl: label opacities (default 1): clinicTitle, pc, sw, r1, fw, net, cloudTag, srv, addr. hi: soft glows
// (0..1): pc, r1, fw, net, srv. names: label text overrides { clinicTitle, pc, sw, r1, fw, net, cloudTag, srv, addr }.
// clinicKind 'office' (FrontDesk + switch + R1) | 'router' (R1 alone, e.g. "R1 · 203.0.113.1") | 'phones' (desk phones in
// place of FrontDesk); cloudKind 'vpc' (box + booking server) | 'router' (CloudGW without the box). fwNew 0..1 = a NEW
// tag on the firewall. shiftY: phone-only translate. slots: the scene's own slots, merged over edgeSlots(P).
// children are drawn inside the shifted group (same coordinates as the slots).
export function EdgeStrip({ P, t = 0, reduced, slots, shiftY = 0, o = {}, lbl = {}, hi = {}, names = {}, clinicKind = 'office', cloudKind = 'vpc', fwNew = 0, children }) {
  const S = { ...edgeSlots(P), ...(slots || {}) }
  const O = k => (o[k] ?? 1)
  const L = k => (lbl[k] ?? 1)
  const N = { clinicTitle: 'Clinic', pc: 'FrontDesk', sw: 'Switch', r1: 'R1', fw: 'Firewall', net: 'Internet', cloudTag: P ? 'VPC' : 'VPC · public subnet', srv: 'Booking server', addr: '10.20.1.10', ...names }
  const fs = 19
  const C = S.clinic, K = S.cloud
  const glow = (x, y, r, k) => (hi[k] || 0) > 0.001 && <circle cx={x} cy={y} r={r} fill="var(--warning)" opacity={0.3 * hi[k]} />
  const line = (a, b, key) => <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.55" />
  return (
    <g transform={P && shiftY ? `translate(0 ${shiftY})` : undefined}>
      {O('links') > 0.001 && <g opacity={O('links')}>{S.links.map((l, i) => (i === S.links.length - 1 && cloudKind === 'router' && !P ? line(l[0], [K.srv[0] - 30, l[1][1]], i) : line(l[0], l[1], i)))}</g>}
      {/* clinic */}
      {O('clinic') > 0.001 && (
        <g opacity={O('clinic')} data-obj="clinic">
          <rect x={C.box[0]} y={C.box[1]} width={C.box[2]} height={C.box[3]} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={C.title[0]} y={C.title[1]} s={fs} w={800} anchor={C.title[2] || 'middle'} fill="var(--text-secondary)" o={L('clinicTitle')}>{N.clinicTitle}</Txt>
          {clinicKind !== 'router' && S.inner.map((l, i) => line(l[0], l[1], `in${i}`))}
          {(() => { const r = clinicKind === 'router' ? C.solo : C.r1; return <>{glow(r[0], r[1], 26, 'r1')}<Device type="router" x={r[0]} y={r[1]} s={clinicKind === 'router' ? C.r1s + 0.15 : C.r1s} /></> })()}
          {clinicKind !== 'router' && <Device type="switch" x={C.sw[0]} y={C.sw[1]} s={C.sws} t={t} reduced={reduced} />}
          {clinicKind !== 'router' && glow(C.pc[0], C.pc[1], 26, 'pc')}
          {clinicKind === 'office' && <Device type="pc" x={C.pc[0]} y={C.pc[1]} s={C.pcs} />}
          {clinicKind === 'phones' && <g transform={`translate(${C.pc[0]} ${C.pc[1]}) scale(${P ? 0.85 : 1})`}><rect x="-26" y="-20" width="52" height="40" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" /><Glyph kind="deskphone" c="var(--text-primary)" /></g>}
          {clinicKind !== 'router' && L('pc') > 0.001 && <Txt x={C.pcLabel[0]} y={C.pcLabel[1]} s={fs} w={700} o={L('pc')}>{clinicKind === 'phones' && !names.pc ? 'Phones' : N.pc}</Txt>}
          {clinicKind !== 'router' && C.swLabel && L('sw') > 0.001 && <Txt x={C.swLabel[0]} y={C.swLabel[1]} s={fs} w={700} o={L('sw')}>{N.sw}</Txt>}
          {L('r1') > 0.001 && (clinicKind === 'router'
            ? (P ? wrapText(N.r1, 12) : [N.r1]).map((l, k) => <Txt key={k} x={C.soloLabel[0]} y={C.soloLabel[1] + k * 22} s={fs} w={800} o={L('r1')}>{l}</Txt>)
            : <Txt x={C.r1Label[0]} y={C.r1Label[1]} s={fs} w={800} anchor={C.r1Label[2] || 'middle'} o={L('r1')}>{N.r1}</Txt>)}
        </g>
      )}
      {/* firewall slot */}
      {(o.fwSlot || 0) > 0.001 && <rect x={S.fw[0] - 38} y={S.fw[1] - 28} width="76" height="56" rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" opacity={o.fwSlot} />}
      {O('fw') > 0.001 && (
        <g opacity={O('fw')}>
          {(hi.fw || 0) > 0.001 && <rect x={S.fw[0] - 46} y={S.fw[1] - 34} width="92" height="68" rx="14" fill="var(--warning)" opacity={0.3 * hi.fw} />}
          <Firewall x={S.fw[0]} y={S.fw[1]} label={L('fw') > 0.5 ? N.fw : ''} />
          {fwNew > 0.001 && <Pill x={S.fw[0] + (P ? 66 : 0)} y={S.fw[1] + (P ? 6 : 50)} text="NEW" s={19} c="var(--text-primary)" o={clamp(fwNew)} />}
        </g>
      )}
      {/* internet */}
      {O('net') > 0.001 && (
        <g opacity={O('net')}>
          {glow(S.net[0], S.net[1], P ? 40 : 56, 'net')}
          <Device type="cloud" x={S.net[0]} y={S.net[1]} s={S.netS} />
          <Txt x={S.netLabel[0]} y={S.netLabel[1]} s={fs} w={800} fill="var(--text-secondary)" o={L('net')}>{N.net}</Txt>
        </g>
      )}
      {/* cloud: the VPC with the booking server, or CloudGW */}
      {O('cloud') > 0.001 && (
        <g opacity={O('cloud')} data-obj={cloudKind === 'vpc' ? 'vpc' : 'cloud gateway'}>
          {cloudKind === 'vpc' && <rect x={K.box[0]} y={K.box[1]} width={K.box[2]} height={K.box[3]} rx="14" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-primary)" strokeWidth="2.5" />}
          {cloudKind === 'vpc' && <Txt x={K.tag[0]} y={K.tag[1]} s={fs} w={800} fill="var(--text-secondary)" o={L('cloudTag')}>{N.cloudTag}</Txt>}
          {glow(K.srv[0], K.srv[1], 34, 'srv')}
          {cloudKind === 'vpc'
            ? <Device type="server" x={K.srv[0]} y={K.srv[1]} s={K.srvS} t={t} reduced={reduced} />
            : <Device type="router" x={K.srv[0]} y={K.srv[1]} s={K.srvS + 0.1} />}
          <Txt x={K.name[0]} y={K.name[1]} s={fs} w={800} o={L('srv')}>{cloudKind === 'router' && !names.srv ? 'CloudGW' : N.srv}</Txt>
          {N.addr && <Txt x={K.addr[0]} y={K.addr[1]} s={fs} w={600} mono o={L('addr')}>{cloudKind === 'router' && !names.addr ? '203.0.113.6' : N.addr}</Txt>}
        </g>
      )}
      {children}
    </g>
  )
}

// ====================================================================================================================
// DoorBuilding
// ====================================================================================================================
// Desktop: building x 560–900 from y_top, a 60-unit roof (name + address), then one 62-unit door row per door: door glyph
// at x 590, number plate at x 626 (mono 22, "TCP 3389" ends ≈ x 732), service name at x 744 (≤ 12 characters, ends ≤ 876).
// Height = 60 + 62 × doors (the plan's scene coordinates: 3 doors y 80–326, 6 doors y 80–452).
// Phone: building x 296–516 from y_top; roof plate y_top+10 … +54; doors from y_top+62 at a 52-unit pitch (plate baseline
// +20 at mono 20, name baseline +42 at 19); height = 62 + 52 × doors (six doors from y_top 270 end at y 644).
// A narrow building (x1 − x0 < 300, e.g. web-email's two-door server at x 700–900) uses the phone's stacked rows at the
// desktop pitch. `rows` (default doors.length) may be fractional while the building grows by a door.
export function doorGeo(P, { y_top, x0, x1, rows } = {}) {
  const X0 = x0 ?? (P ? 296 : 560), X1 = x1 ?? (P ? 516 : 900)
  const stacked = P || X1 - X0 < 300
  const roof = P ? 62 : 60, pitch = P ? 52 : 62
  const top = y_top
  const door = i => {
    const y0 = top + roof + i * pitch, cy = y0 + pitch / 2
    return stacked
      ? { y0, y1: y0 + pitch, cy, gx: X0 + 22, gy: cy, gh: P ? 38 : 44, gw: P ? 22 : 26, plateX: X0 + 46, plateY: y0 + (P ? 20 : 24), plateS: 20, plateH: P ? 25 : 28, nameX: X0 + 46, nameY: y0 + (P ? 42 : 49), nameS: 19, enter: [X0, cy] }
      : { y0, y1: y0 + pitch, cy, gx: X0 + 30, gy: cy, gh: 44, gw: 28, plateX: X0 + 66, plateY: cy + 8, plateS: 22, plateH: 34, nameX: X0 + 184, nameY: cy + 7, nameS: 20, enter: [X0, cy] }
  }
  const height = n => roof + pitch * n
  return { x0: X0, x1: X1, top, roof, pitch, stacked, door, height, bottom: n => top + height(n ?? rows ?? 0), cx: (X0 + X1) / 2 }
}

// The door glyph: a doorway with a leaf. swing 0 = shut, 1 = ajar; lit = warm fill inside (behind the leaf).
export function DoorGlyph({ x, y, w = 28, h = 44, swing = 0, lit = 0, o = 1, open }) {
  if (o <= 0.001) return null
  const k = clamp(open ?? swing)
  const x0 = x - w / 2, y0 = y - h / 2
  const lw = w * (1 - 0.6 * k)
  return (
    <g opacity={o}>
      {lit > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={w + 12} height={h + 12} rx="8" fill="var(--warning)" opacity={0.28 * lit} />}
      <rect x={x0} y={y0} width={w} height={h} rx="3" fill={lit > 0.001 ? tint('var(--warning)', Math.round(20 + 40 * lit)) : tint('var(--text-secondary)', 30)} stroke="var(--text-secondary)" strokeWidth="2.5" />
      <path d={`M ${x0} ${y0} L ${x0 + lw} ${y0 - 4 * k} L ${x0 + lw} ${y0 + h + 4 * k} L ${x0} ${y0 + h} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx={x0 + lw - 5 * (1 - 0.3 * k)} cy={y + 2} r="2.4" fill="var(--text-primary)" />
    </g>
  )
}

// doors: [{ id, port, tr: 'TCP'|'UDP'|'TCP/UDP', name, state: 'none'|'shut'|'open'|'lit', o, swing (0..1 overrides the
// state's leaf), plate (string: replaces "TCP 443"; '' = a blank plate; null = no plate), plateO, nameO, trRing (0..1, an
// outline around the transport word), glow (0..1 soft wash behind the whole row) }]. name/addr: the roof plate.
// roofTag { text, o }: a pill landing on the roof edge. o: whole building. children: drawn on top.
export function DoorBuilding({ P, y_top, x0, x1, rows, doors = [], name, addr, roofTag, o = 1, nameO = 1, children }) {
  if (o <= 0.001) return null
  const G = doorGeo(P, { y_top, x0, x1, rows })
  const n = rows ?? doors.length
  const H = G.height(n)
  return (
    <g opacity={o} data-obj="building">
      <rect x={G.x0} y={G.top} width={G.x1 - G.x0} height={H} rx="16" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-secondary)" strokeWidth="2.5" />
      {P
        ? <rect x={G.x0 + 10} y={G.top + 8} width={G.x1 - G.x0 - 20} height="46" rx="9" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" opacity={nameO} />
        : <line x1={G.x0 + 14} y1={G.top + G.roof} x2={G.x1 - 14} y2={G.top + G.roof} stroke="var(--border)" strokeWidth="2" />}
      <Txt x={G.cx} y={G.top + (P ? 28 : 27)} s={P ? 19 : 21} w={800} o={nameO}>{name}</Txt>
      {addr && <Txt x={G.cx} y={G.top + (P ? 49 : 50)} s={19} w={600} mono o={nameO}>{addr}</Txt>}
      {doors.map((d, i) => {
        if (i >= Math.ceil(n - 0.001) || d.state === 'none' || (d.o ?? 1) <= 0.001) return null
        const g = G.door(i)
        const k = d.swing ?? (d.state === 'open' || d.state === 'lit' ? 1 : 0)
        const lit = d.state === 'lit' ? 1 : d.lit || 0
        const plate = d.plate !== undefined ? d.plate : d.port != null ? `${d.tr || 'TCP'} ${d.port}` : ''
        const pw = plate ? fitW(plate, g.plateS, 0.6) + 14 : P ? 96 : 110
        const tr = String(plate || '').split(' ')[0]
        return (
          <g key={d.id || i} opacity={d.o ?? 1}>
            {(d.glow || 0) > 0.001 && <rect x={G.x0 + 6} y={g.y0 + 3} width={G.x1 - G.x0 - 12} height={G.pitch - 6} rx="10" fill="var(--warning)" opacity={0.22 * d.glow} />}
            <DoorGlyph x={g.gx} y={g.gy} w={g.gw} h={g.gh} swing={k} lit={lit} />
            {plate !== null && (
              <g opacity={d.plateO ?? 1}>
                <rect x={g.plateX - 7} y={g.plateY - g.plateS * 0.36 - g.plateH / 2} width={pw} height={g.plateH} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
                {(d.trRing || 0) > 0.001 && tr && <rect x={g.plateX - 4} y={g.plateY - g.plateS * 0.36 - g.plateH / 2 + 3} width={fitW(tr, g.plateS, 0.6) + 8} height={g.plateH - 6} rx="5" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={d.trRing} />}
                {plate && <Mono x={g.plateX} y={g.plateY} s={g.plateS} w={800}>{plate}</Mono>}
              </g>
            )}
            {d.name && <Txt x={g.nameX} y={g.nameY} s={g.nameS} w={700} anchor="start" o={d.nameO ?? 1}>{d.name}</Txt>}
          </g>
        )
      })}
      {roofTag && (roofTag.o ?? 1) > 0.001 && <Pill x={G.cx} y={G.top - 4} text={roofTag.text} s={19} c="var(--text-primary)" o={roofTag.o ?? 1} />}
      {children}
    </g>
  )
}

// ====================================================================================================================
// LogLines
// ====================================================================================================================
// A firewall log in mono, every character 0.6 em wide, so a span's x is its character index × 0.6 × size.
// Desktop: window x 40–920, text size 22, 44 units per entry (window height 26 + 44 × entries), brackets in a 60-unit
// band under the entry (bracket at baseline +12, label baseline +42). Phone: window x 24–516, THREE lines per entry at
// mono 19, 32 per line (`DENY   TCP` / `192.168.10.11:51544` / `→ 10.20.1.10:443`), entry height 96; a bracket's label
// sits to the RIGHT of its own line from x 280 ("← Who?").
export function logLayout(P, { x, y, w, s, pitch } = {}) {
  const X = x ?? (P ? 24 : 40), Wd = w ?? (P ? 492 : 880), S = s ?? (P ? 19 : 22)
  const lp = 32, ep = pitch ?? (P ? 96 : 44)
  return {
    x: X, w: Wd, s: S, tx: X + (P ? 12 : 16), pitch: ep, linePitch: lp,
    // baseline of entry i (phone: of its line j)
    base: (i, j = 0) => (P ? y + 24 + i * ep + j * lp : y + 42 + i * ep),
    height: n => (P ? 8 + n * ep - 8 : 26 + n * ep),
    cx: idx => X + (P ? 12 : 16) + idx * S * 0.6,
  }
}
// default phone lines from a desktop entry "ACTION  PROTO  src → dst"
export function logPhoneLines(text) {
  const m = String(text).match(/^(\S+)\s+(\S+)\s+(\S+)\s+→\s+(\S+)(.*)$/)
  return m ? [`${m[1]}   ${m[2]}`, m[3], `→ ${m[4]}${m[5] || ''}`] : [String(text)]
}
// find a span: { sub, nth? } or { from, to } in a text → [from, to)
function spanOf(text, sp) {
  if (sp.from != null) return [sp.from, sp.to]
  let at = -1
  for (let k = 0; k <= (sp.nth || 0); k++) at = String(text).indexOf(sp.sub, at + 1)
  return at < 0 ? null : [at, at + sp.sub.length]
}
// x range of a span in a log entry (desktop) or in one of its phone lines → { x0, x1, line }
export function logSpanX(P, L, entry, sp) {
  if (!P) { const r = spanOf(entry.text, sp); return r && { x0: L.cx(r[0]), x1: L.cx(r[1]), line: 0 } }
  const lines = entry.lines || logPhoneLines(entry.text)
  for (let j = 0; j < lines.length; j++) { if (sp.line != null && sp.line !== j) continue; const r = spanOf(lines[j], sp); if (r) return { x0: L.cx(r[0]), x1: L.cx(r[1]), line: j } }
  return null
}

// entries: [{ text, lines? (phone), typed (0..1), o, glow (0..1), verdict?: { text, o, tone: 'ok'|'blocked' } (desktop,
// right end), marks?: [{ sub | from/to, nth?, line?, kind: 'ring'|'hl'|'strike'|'under', o, c }] }]
// brackets: [{ entry, sub | from/to, nth?, line?, label, o, p (bracket draw 0..1) }]
// title: a small tab above the window ("Firewall log"). frameO: the window's own opacity.
export function LogLines({ P, x, y, w, s, pitch, entries = [], brackets = [], title, titleO = 1, frameO = 1, o = 1, children }) {
  if (o <= 0.001) return null
  const L = logLayout(P, { x, y, w, s, pitch })
  const n = Math.max(1, entries.length)
  const H = L.height(n)
  return (
    <g opacity={o} data-obj="log window">
      {frameO > 0.001 && <rect x={L.x} y={y} width={L.w} height={H} rx="10" fill={tint('var(--text-secondary)', 8)} stroke="var(--text-secondary)" strokeWidth="2" opacity={frameO} />}
      {title && <Txt x={L.x + 4} y={y - 10} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={titleO * frameO}>{title}</Txt>}
      {entries.map((e, i) => {
        const eo = e.o ?? 1
        if (eo <= 0.001) return null
        const lines = P ? (e.lines || logPhoneLines(e.text)) : [e.text]
        const total = lines.reduce((a, l) => a + l.length, 0)
        let left = Math.round(total * clamp(e.typed ?? 1))
        return (
          <g key={i} opacity={eo}>
            {(e.glow || 0) > 0.001 && <rect x={L.x + 4} y={L.base(i, 0) - (P ? 22 : 28)} width={L.w - 8} height={P ? lines.length * L.linePitch : 38} rx="8" fill="var(--warning)" opacity={0.25 * e.glow} />}
            {(e.marks || []).map((m, k) => {
              const r = logSpanX(P, L, e, m)
              if (!r || (m.o ?? 1) <= 0.001) return null
              const by = L.base(i, r.line)
              const c = m.c || 'var(--warning)'
              if (m.kind === 'hl') return <rect key={k} x={r.x0 - 3} y={by - L.s * 0.85} width={r.x1 - r.x0 + 6} height={L.s * 1.15} rx="5" fill={c} opacity={0.35 * (m.o ?? 1)} />
              if (m.kind === 'strike') return <line key={k} x1={r.x0} y1={by - L.s * 0.32} x2={mix(r.x0, r.x1, clamp(m.p ?? 1))} y2={by - L.s * 0.32} stroke={c} strokeWidth="3" opacity={m.o ?? 1} />
              if (m.kind === 'under') return <line key={k} x1={r.x0} y1={by + 5} x2={r.x1} y2={by + 5} stroke={c} strokeWidth="3" opacity={m.o ?? 1} />
              return <rect key={k} x={r.x0 - 3} y={by - L.s * 0.9} width={r.x1 - r.x0 + 6} height={L.s * 1.25} rx="6" fill="none" stroke={c} strokeWidth="2.5" opacity={m.o ?? 1} />
            })}
            {lines.map((l, j) => { const shown = l.slice(0, Math.max(0, left)); left -= l.length; return shown && <Mono key={j} x={L.tx} y={L.base(i, j)} s={L.s} w={700}>{shown}</Mono> })}
            {!P && e.verdict && (e.verdict.o ?? 1) > 0.001 && <Txt x={L.x + L.w - 16} y={L.base(i)} s={19} w={800} anchor="end" fill={e.verdict.tone === 'fault' ? 'var(--error-text)' : 'var(--text-primary)'} o={e.verdict.o ?? 1}>{e.verdict.text}</Txt>}
          </g>
        )
      })}
      {brackets.map((b, k) => {
        const e = entries[b.entry || 0]
        if (!e || (b.o ?? 1) <= 0.001) return null
        const r = logSpanX(P, L, e, b)
        if (!r) return null
        const by = L.base(b.entry || 0, r.line)
        if (P) return (
          <g key={k} opacity={b.o ?? 1}>
            <line x1={r.x0} y1={by + 5} x2={mix(r.x0, r.x1, clamp(b.p ?? 1))} y2={by + 5} stroke="var(--text-primary)" strokeWidth="2.5" />
            {b.label && <Txt x={b.px ?? 280} y={by} s={19} w={800} anchor="start">{`← ${b.label}`}</Txt>}
          </g>
        )
        const bx1 = mix(r.x0, r.x1, clamp(b.p ?? 1))
        return (
          <g key={k} opacity={b.o ?? 1}>
            <path d={`M ${r.x0} ${by + 8} L ${r.x0} ${by + 14} L ${bx1} ${by + 14} L ${bx1} ${by + 8}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
            {b.label && <Txt x={(r.x0 + r.x1) / 2} y={by + 42} s={19} w={800}>{b.label}</Txt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// MsgLadder
// ====================================================================================================================
// Two actors with lifelines; messages are arrows with a label above and a small port tag at each end (below the arrow).
// Desktop: actors x 170 / 790, first message y 170, pitch 54. Phone: actors x 90 / 450, first message y 180, pitch 58,
// at most 7 rows; a tag at the right actor is right-aligned at x 516, at the left actor left-aligned at x 24.
// tags: the actors carry port tags under their names (the heads then sit 88 above the first message)
export function ladderGeo(P, { xs, top, pitch, headY, tags } = {}) {
  const X = xs || (P ? [90, 450] : [170, 790])
  const T = top ?? (P ? 180 : 170), Pt = pitch ?? (P ? 58 : 54)
  return { xs: X, top: T, pitch: Pt, headY: headY ?? T - (tags ? 88 : P ? 62 : 58), rowY: i => T + i * Pt, mid: (X[0] + X[1]) / 2 }
}

// actors: [{ name, sub?, o, glow, dev? (Device type drawn under the name), tag?: { text, o } (a port tag under the head)}]
// rows: [{ label, dir: 1 (left → right) | -1, p (0..1 drawing), o, dash, c, from (tag at the sender), to (tag at the
// receiver), fromO, toO, labelO, broadcast (ripples from the sender + a dashed arrow), ok (0..1 ✓ at the head), blocked
// (0..1 neutral ✕ at the head), y (override) }]. lifeTo: where the lifelines end (default below the last row).
export function MsgLadder({ P, t = 0, reduced, xs, top, pitch, headY, actors = [], rows = [], lifeTo, o = 1, lifeO = 1, children }) {
  if (o <= 0.001) return null
  const G = ladderGeo(P, { xs, top, pitch, headY, tags: actors.some(a => a.tag) })
  const end = lifeTo ?? G.rowY(Math.max(rows.length, 1)) - G.pitch / 2 + 10
  const ls = P ? 19 : 20
  return (
    <g opacity={o}>
      {actors.map((a, k) => {
        const x = G.xs[k]
        const ao = a.o ?? 1
        if (ao <= 0.001) return null
        return (
          <g key={k} opacity={ao} data-obj={a.name}>
            {(a.glow || 0) > 0.001 && <rect x={x - 70} y={G.headY - 30} width="140" height="44" rx="12" fill="var(--warning)" opacity={0.3 * a.glow} />}
            <Txt x={P ? (k === 0 ? Math.max(26, x - 66) : Math.min(512, x + 66)) : x} y={G.headY} s={P ? 19 : 20} w={800} anchor={P ? (k === 0 ? 'start' : 'end') : 'middle'}>{a.name}</Txt>
            {a.sub && <Txt x={P ? (k === 0 ? Math.max(26, x - 66) : Math.min(512, x + 66)) : x} y={G.headY + 22} s={19} w={600} anchor={P ? (k === 0 ? 'start' : 'end') : 'middle'} fill="var(--text-secondary)">{a.sub}</Txt>}
            {a.tag && (a.tag.o ?? 1) > 0.001 && <Pill x={P ? (k === 0 ? 26 : 512) : x} y={G.headY + (a.sub ? 50 : 28)} text={a.tag.text} s={19} anchor={P ? (k === 0 ? 'start' : 'end') : 'middle'} c="var(--text-primary)" o={a.tag.o ?? 1} />}
            <line x1={x} y1={G.headY + (a.sub || a.tag ? 40 : 14) + (a.tag ? 22 : 0)} x2={x} y2={end} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity={0.6 * lifeO} />
          </g>
        )
      })}
      {rows.map((r, i) => {
        const ro = r.o ?? 1
        const p = clamp(r.p ?? 1)
        if (ro <= 0.001 || p <= 0.001) return null
        const y = r.y ?? G.rowY(i)
        const [a, b] = (r.dir ?? 1) > 0 ? [G.xs[0], G.xs[1]] : [G.xs[1], G.xs[0]]
        const sgn = b > a ? 1 : -1
        const x1 = a + 8 * sgn, x2 = b - 8 * sgn
        const hx = mix(x1, x2, p)
        const c = r.c || 'var(--text-primary)'
        const tagSide = x => (P ? (x < G.mid ? [26, 'start'] : [512, 'end']) : [x + (x < G.mid ? 12 : -12), x < G.mid ? 'start' : 'end'])
        const [fx, fa] = tagSide(a), [tx, ta] = tagSide(b)
        return (
          <g key={i} opacity={ro}>
            {r.broadcast && !reduced && [0, 1, 2].map(k => {
              const q = ((t * 0.9 + k / 3) % 1)
              return <circle key={k} cx={a} cy={y} r={10 + 46 * q} fill="none" stroke={c} strokeWidth="2.5" opacity={0.6 * (1 - q) * p} />
            })}
            {r.broadcast && reduced && <circle cx={a} cy={y} r="30" fill="none" stroke={c} strokeWidth="2.5" opacity="0.4" />}
            <Arrow x1={x1} y1={y} x2={x2} y2={y} p={p} c={c} w={3} dash={r.dash || (r.broadcast ? '9 7' : undefined)} />
            {r.label && <Txt x={(G.xs[0] + G.xs[1]) / 2} y={y - 11} s={ls} w={800} o={(r.labelO ?? 1) * clamp(p * 2 - 0.4)}>{r.label}</Txt>}
            {r.from && <Txt x={fx} y={y + (P ? 24 : 21)} s={19} w={700} mono anchor={fa} fill="var(--text-primary)" o={r.fromO ?? 1}>{r.from}</Txt>}
            {r.to && <Txt x={tx} y={y + (P ? 24 : 21)} s={19} w={700} mono anchor={ta} fill="var(--text-primary)" o={(r.toO ?? 1) * clamp(p * 1.5 - 0.5)}>{r.to}</Txt>}
            {(r.ok || 0) > 0.001 && <Check x={x2 + 26 * sgn * (P ? 0 : 1)} y={y - (P ? 24 : 0)} s={0.8} o={r.ok} />}
            {(r.blocked || 0) > 0.001 && <XBadge x={hx} y={y + 10} s={0.72} o={r.blocked} tone="neutral" />}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// PacketBar
// ====================================================================================================================
// A packet as labelled blocks. Horizontal on desktop (blocks left to right, each `w` wide, ≤ 800 total), vertical on the
// phone (outer header on top, each block `w` tall, width `bw`) unless `vertical` says otherwise. Kinds: 'hdr' (a header:
// tinted fill), 'data' (plain), 'enc' (dashed outline; its text scrambles while scr > 0), 'new' (a header that enters with
// a NEW tag on p 0 → 1).
// blocks: [{ label, w, kind, o, p (enter, for 'new'), sub (a second small line), hi (0..1 glow), scr (0..1, 'enc' default
// 1), c (stroke) }] or [label, w, kind]. callouts: [{ at (block index), text, o, side: 'below'|'above'|'right'|'left' }]
// — a field call-out hanging beside a block on a short leader.
const SCR = '#%&*@$?!§¤+=~^'
function scramble(text, amt, t, reduced) {
  if (amt <= 0.001) return text
  const tick = reduced ? 3 : Math.floor(t * 9)
  return String(text).split('').map((ch, i) => (ch === ' ' || ((i * 7 + 3) % 10) / 10 >= amt ? ch : SCR[(i * 5 + tick * 3 + ch.charCodeAt(0)) % SCR.length])).join('')
}
export function packetBlocks(P, { x, y, blocks, vertical, h, bw }) {
  const V = vertical ?? P
  const H = h ?? (P ? 52 : 56), BW = bw ?? (P ? 300 : 0)
  const bs = blocks.map(b => (Array.isArray(b) ? { label: b[0], w: b[1], kind: b[2] || 'hdr' } : b))
  let at = V ? y : x
  return bs.map(b => {
    const r = V ? { x, y: at, w: BW, h: b.w } : { x: at, y, w: b.w, h: H }
    at += b.w
    return { ...b, r }
  })
}
export function PacketBar({ P, x, y, blocks = [], vertical, h, bw, s, t = 0, reduced, o = 1, callouts = [], children }) {
  if (o <= 0.001) return null
  const V = vertical ?? P
  const fs = s ?? (P ? 19 : 20)
  const B = packetBlocks(P, { x, y, blocks, vertical, h, bw })
  return (
    <g opacity={o} data-obj="packet">
      {B.map((b, i) => {
        const bo = b.o ?? 1
        const kind = b.kind || 'hdr'
        const pe = kind === 'new' ? clamp(b.p ?? 1) : 1
        if (bo <= 0.001 || pe <= 0.001) return null
        const gap = 4
        const rx = b.r.x + (V ? 0 : gap / 2), ry = b.r.y + (V ? gap / 2 : 0)
        const rw = b.r.w - (V ? 0 : gap), rh = b.r.h - (V ? gap : 0)
        const off = kind === 'new' ? (1 - pe) * -26 : 0
        const enc = kind === 'enc'
        const fill = enc ? 'var(--surface)' : kind === 'data' ? 'var(--surface)' : tint('var(--text-secondary)', 16)
        const stroke = b.c || (kind === 'data' ? 'var(--text-secondary)' : 'var(--text-primary)')
        const label = enc ? scramble(b.label, b.scr ?? 1, t, reduced) : b.label
        const cx = rx + rw / 2, cy = ry + rh / 2
        return (
          <g key={i} opacity={bo * pe} transform={off ? `translate(${V ? 0 : off} ${V ? off : 0})` : undefined}>
            {(b.hi || 0) > 0.001 && <rect x={rx - 5} y={ry - 5} width={rw + 10} height={rh + 10} rx="11" fill="var(--warning)" opacity={0.3 * b.hi} />}
            <rect x={rx} y={ry} width={rw} height={rh} rx="7" fill={fill} stroke={stroke} strokeWidth={enc ? 2.5 : 2.5} strokeDasharray={enc ? '7 5' : undefined} />
            <Txt x={cx} y={b.sub ? cy - 3 : cy + fs * 0.36} s={fs} w={800} mono={enc}>{label}</Txt>
            {b.sub && <Txt x={cx} y={cy + 19} s={19} w={600} fill="var(--text-secondary)">{b.sub}</Txt>}
            {kind === 'new' && <Pill x={V ? rx + rw - 8 : cx} y={V ? cy + 6 : ry - 16} text="NEW" s={19} anchor={V ? 'end' : 'middle'} c="var(--text-primary)" o={pe} />}
          </g>
        )
      })}
      {callouts.map((c, k) => {
        const b = B[c.at]
        if (!b || (c.o ?? 1) <= 0.001) return null
        const side = c.side || (V ? 'right' : 'below')
        const { x: bx, y: by, w: bw2, h: bh } = b.r
        const tw = fitW(c.text, 19, 0.5) + 20
        const pt = side === 'right' ? [bx + bw2 + 14, by + bh / 2] : side === 'left' ? [bx - 14, by + bh / 2] : side === 'above' ? [bx + bw2 / 2, by - 14] : [bx + bw2 / 2, by + bh + 14]
        const pill = side === 'right' ? [pt[0] + 10, pt[1] + 6, 'start'] : side === 'left' ? [pt[0] - 10, pt[1] + 6, 'end'] : side === 'above' ? [pt[0], pt[1] - 18, 'middle'] : [pt[0], pt[1] + 30, 'middle']
        const from = side === 'right' ? [bx + bw2, pt[1]] : side === 'left' ? [bx, pt[1]] : side === 'above' ? [pt[0], by] : [pt[0], by + bh]
        const to = side === 'right' ? [pill[0] - 2, pt[1]] : side === 'left' ? [pill[0] + 2, pt[1]] : side === 'above' ? [pt[0], pill[1] + 9] : [pt[0], pill[1] - 18]
        return (
          <g key={k} opacity={c.o ?? 1}>
            <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="var(--text-primary)" strokeWidth="2" />
            <Pill x={pill[0]} y={pill[1]} text={c.text} s={19} anchor={pill[2]} c="var(--text-primary)" w={Math.round(tw)} />
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// LabStrip
// ====================================================================================================================
// The one in-class lab pointer: "Lab N · what you'll do", at most two small items on its right (a glyph, a device or a
// short text), each with its own opacity and an optional turn (rot, degrees). Usually the bottom band: desktop y 450–510,
// phone y 600–650. p 0..1 types the text; hi 0..1 = a soft glow.
// Two-line variant (chapter 1.5): `sub` draws a second line (19 / 600, --text-secondary) under the title, typed by
// `subP` (0..1); the strip is then h 64 on desktop and 70 on phones by default, the title at +26 / +28 and the sub at
// +52 / +56. Without `sub` nothing changes.
export function LabStrip({ P, x, y, w, h, lab, text, items = [], o = 1, p = 1, hi = 0, sub, subP = 1 }) {
  if (o <= 0.001) return null
  const two = sub != null && sub !== ''
  const X = x ?? (P ? 24 : 40), Wd = w ?? (P ? 492 : 880), Hh = h ?? (two ? (P ? 70 : 64) : P ? 50 : 60)
  const full = `Lab ${lab} · ${text}`
  const shown = full.slice(0, Math.round(full.length * clamp(p)))
  const cy = y + Hh / 2
  const ix = X + 28
  return (
    <g opacity={o} data-obj="lab strip">
      {hi > 0.001 && <rect x={X - 5} y={y - 5} width={Wd + 10} height={Hh + 10} rx="16" fill="var(--warning)" opacity={0.3 * hi} />}
      <rect x={X} y={y} width={Wd} height={Hh} rx="12" fill={tint('var(--accent-purple)', 12)} stroke="var(--purple-text)" strokeWidth="2" />
      <g fill="none" stroke="var(--purple-text)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <rect x={ix - 13} y={cy - 11} width="26" height="17" rx="3" />
        <path d={`M ${ix - 6} ${cy + 12} L ${ix + 6} ${cy + 12} M ${ix} ${cy + 6} L ${ix} ${cy + 12}`} />
      </g>
      {two
        ? <>
          <Txt x={X + 54} y={y + (P ? 28 : 26)} s={P ? 19 : 20} w={800} anchor="start">{shown}</Txt>
          <Txt x={X + 54} y={y + (P ? 56 : 52)} s={19} w={600} anchor="start" fill="var(--text-secondary)">{String(sub).slice(0, Math.round(String(sub).length * clamp(subP)))}</Txt>
        </>
        : <Txt x={X + 54} y={cy + 7} s={P ? 19 : 20} w={800} anchor="start">{shown}</Txt>}
      {items.slice(0, 2).map((it, k) => {
        const io = it.o ?? 1
        if (io <= 0.001) return null
        const cx = X + Wd - 30 - (items.length - 1 - k) * 52
        if (it.text) return <Pill key={k} x={X + Wd - 14 - (items.length - 1 - k) * 120} y={cy + 6} text={it.text} s={19} anchor="end" c="var(--text-primary)" o={io} />
        return (
          <g key={k} opacity={io} transform={`translate(${cx} ${cy}) rotate(${it.rot || 0})`}>
            <circle r="20" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            {it.dev
              ? <g transform={`scale(${it.dev === 'switch' ? 0.28 : 0.42})`}><DevShape type={it.dev} /></g>
              : <g transform="scale(0.62)"><Glyph kind={it.glyph || 'swap'} c="var(--text-primary)" /></g>}
          </g>
        )
      })}
    </g>
  )
}

