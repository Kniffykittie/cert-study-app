'use client'
// Chapter 1.3 (cloud concepts) video scenes. Source of truth: docs/video-plans/network-plus-1-3.md (APPROVED v3).
// This file: VpcMap (the one shared drawing of Brightwater's cloud network, used by vpc, gateways, sg-lists,
// connectivity and final) and its helpers. The scenes themselves register at the bottom of this file and np-1-3b.js.
import { KIT, registerAnims, easeInOut } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Device, Check, tint, clamp, mix, along } = KIT

// ---------- VpcMap: fixed slots (desktop 960×540, phone 540×675) ----------
// Every scene that shows the network uses these exact positions, so a dissolve between two map scenes only cross-fades
// the overlays. Phone layout: one-line device names, address tags beside the devices, bottom band y 490–660.
export function vpcSlots(P) {
  return P ? {
    clinic: { box: [20, 45, 180, 115], records: [65, 100], r1: [155, 100], label: [110, 62] },
    cloud: [395, 105], cloudS: 1.55, update: [395, 94],
    entry: { customer: [80, 90], attacker: [80, 150] },
    vpc: [20, 190, 500, 290], vpcLabel: [290, 212],
    igw: [410, 190], vgw: [170, 190],
    pub: [36, 222, 468, 118], pubTitle: [52, 244],
    lb: [110, 282], web: [250, 282], nat: [420, 282],
    priv: [36, 352, 468, 118], privTitle: [52, 374],
    db: [420, 412], gate: [300, 352], door: [470, 412],
    extras: [[150, 412], [230, 412]],
    s: 0.65, band: [490, 660],
  } : {
    clinic: { box: [30, 230, 180, 230], records: [120, 400], r1: [120, 300], label: [120, 250] },
    cloud: [330, 200], cloudS: 2.0, update: [330, 205],
    entry: { customer: [90, 110], attacker: [90, 190] },
    vpc: [460, 70, 470, 430], vpcLabel: [480, 92],
    igw: [460, 160], vgw: [460, 400],
    pub: [490, 105, 420, 163], pubTitle: [505, 128],
    lb: [555, 178], web: [700, 178], nat: [850, 178],
    priv: [490, 300, 420, 185], privTitle: [505, 472],
    db: [700, 368], gate: [700, 300], door: [765, 368],
    extras: [[575, 368], [845, 368]],
    s: 0.8, free: [40, 290, 390, 230],
  }
}

// An edge glyph (internet gateway / VPN gateway): a small rounded box sitting on the VPC's border
function EdgeGate({ x, y, kind, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={kind === 'door' ? 'internet gateway' : 'vpn gateway'}>
      {glow > 0 && <circle cx={x} cy={y} r="30" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x - 18} y={y - 15} width="36" height="30" rx="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <g transform={`translate(${x} ${y}) scale(0.7)`}><Glyph kind={kind} c="var(--text-primary)" /></g>
    </g>
  )
}

// The security list's gate on the private subnet's top border (two posts and a bar) and the security group's badge
// reader on the database's door
export function GateIcon({ x, y, o = 1, open = 0, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="security list">
      <rect x="-15" y="-12" width="5" height="24" rx="1.5" fill="var(--text-primary)" />
      <rect x="10" y="-12" width="5" height="24" rx="1.5" fill="var(--text-primary)" />
      <rect x="-10" y={-4} width={20 * (1 - open)} height="5" rx="2" fill="var(--warning)" />
    </g>
  )
}
export function BadgeReader({ x, y, o = 1, lit = 0, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="security group">
      <rect x="-9" y="-14" width="18" height="28" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <circle cx="0" cy="-5" r="3.5" fill={lit > 0 ? 'var(--success)' : 'var(--text-secondary)'} opacity={0.5 + 0.5 * lit} />
      <rect x="-5" y="3" width="10" height="5" rx="1" fill="var(--text-secondary)" />
    </g>
  )
}

const lines2 = (P, a, b) => (P ? [`${a} ${b}`] : [a, b])

// o: opacity per slot (missing = hidden): clinic, cloud, update, vpc, vpcLabel, igw, vgw, pub, lb, web, nat, priv, db,
// gate, door, extras. hi: a soft glow per slot (0..1). lbl: opacity per label (defaults to the slot's). shift: phone-only
// translate { y, part: 'map' | 'vpc' } already eased by the scene. webN: how many web servers (2 by default, up to 6 in
// final; phone draws a count chip instead of more icons). children: overlays drawn inside the shifted VPC group.
export function VpcMap({ P, t, reduced, o = {}, hi = {}, lbl = {}, shiftY = 0, shiftPart = 'map', webN = 2, children, mapChildren }) {
  const S = vpcSlots(P)
  const s = S.s, fs = P ? 19 : 19
  const L = k => (lbl[k] ?? o[k] ?? 0)
  const vpcShift = shiftPart === 'vpc' ? shiftY : 0, mapShift = shiftPart === 'map' ? shiftY : 0
  const [vx, vy, vw, vh] = S.vpc
  const sub = (r, title, tp, k) => (o[k] || 0) > 0.001 && (
    <g opacity={o[k]}>
      <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="12" fill={tint('var(--text-secondary)', 8)} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" />
      <Txt x={tp[0]} y={tp[1]} s={fs} w={800} anchor="start" fill="var(--text-secondary)" o={L(k + 'Title') || 1}>{title}</Txt>
    </g>
  )
  const devLabel = (x, y, parts, k, dy) => L(k) > 0.001 && parts.map((p, i) => <Txt key={i} x={x} y={y + dy + i * 22} s={fs} w={700} o={L(k)}>{p}</Txt>)
  const webs = Math.min(P ? 2 : webN, 6)
  return (
    <g transform={`translate(0 ${mapShift})`}>
      {/* clinic (desktop left column; phone inset) */}
      {(o.clinic || 0) > 0.001 && (
        <g opacity={o.clinic}>
          <rect x={S.clinic.box[0]} y={S.clinic.box[1]} width={S.clinic.box[2]} height={S.clinic.box[3]} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={S.clinic.label[0]} y={S.clinic.label[1]} s={fs} w={800} fill="var(--text-secondary)">Clinic</Txt>
          {!P && <Txt x={S.clinic.label[0]} y={S.clinic.box[1] + S.clinic.box[3] + 26} s={18} w={600} mono fill="var(--text-secondary)">192.168.10.0/24</Txt>}
          <Device type="router" x={S.clinic.r1[0]} y={S.clinic.r1[1]} s={P ? 0.55 : 0.75} />
          <Device type="server" x={S.clinic.records[0]} y={S.clinic.records[1]} s={P ? 0.5 : 0.7} t={t} reduced={reduced} />
          {L('clinicNames') > 0.001 && <>
            <Txt x={S.clinic.r1[0]} y={S.clinic.r1[1] + (P ? 36 : 44)} s={fs} w={700} o={L('clinicNames')}>R1</Txt>
            <Txt x={S.clinic.records[0]} y={S.clinic.records[1] + (P ? 36 : 50)} s={fs} w={700} o={L('clinicNames')}>Records</Txt>
          </>}
        </g>
      )}
      {/* the internet */}
      {(o.cloud || 0) > 0.001 && (
        <g opacity={o.cloud}>
          <Device type="cloud" x={S.cloud[0]} y={S.cloud[1]} s={S.cloudS} />
          <Txt x={S.cloud[0]} y={S.cloud[1] + (P ? -26 : -30)} s={fs} w={800} fill="var(--text-secondary)">Internet</Txt>
          {L('update') > 0.001 && <>
            <Txt x={S.update[0]} y={S.update[1] + (P ? 6 : 8)} s={fs} w={700} o={L('update')}>Update server</Txt>
            <Txt x={S.update[0]} y={S.update[1] + (P ? 28 : 32)} s={fs} w={600} mono o={L('update')} fill="var(--text-secondary)">198.51.100.10</Txt>
          </>}
        </g>
      )}
      <g transform={`translate(0 ${vpcShift})`}>
        {(o.vpc || 0) > 0.001 && (
          <g opacity={o.vpc}>
            <rect x={vx} y={vy} width={vw} height={vh} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="3" />
            <Txt x={S.vpcLabel[0]} y={S.vpcLabel[1]} s={fs} w={900} anchor={P ? 'middle' : 'start'} o={L('vpcLabel') || 1}>VPC 10.20.0.0/16</Txt>
          </g>
        )}
        {sub(S.pub, P ? 'Public subnet · 10.20.1.0/24' : 'Public subnet · 10.20.1.0/24', S.pubTitle, 'pub')}
        {sub(S.priv, 'Private subnet · 10.20.2.0/24', S.privTitle, 'priv')}
        <EdgeGate x={S.igw[0]} y={S.igw[1]} kind="door" o={o.igw || 0} glow={hi.igw || 0} />
        {L('igw') > 0.001 && (P
          ? lines2(false, 'Internet', 'gateway').map((p, i) => <Txt key={i} x={432} y={162 + i * 20} s={fs} w={700} anchor="start" o={L('igw')}>{p}</Txt>)
          : <Txt x={445} y={112} s={fs} w={700} anchor="end" o={L('igw')}>Internet gateway</Txt>)}
        <EdgeGate x={S.vgw[0]} y={S.vgw[1]} kind="lock" o={o.vgw || 0} glow={hi.vgw || 0} />
        {L('vgw') > 0.001 && (P
          ? <Txt x={146} y={215} s={fs} w={700} anchor="end" o={L('vgw')}>VPN gateway</Txt>
          : <g opacity={L('vgw')}><line x1={422} y1={378} x2={442} y2={394} stroke="var(--text-secondary)" strokeWidth="2" /><Txt x={420} y={382} s={fs} w={700} anchor="end">VPN gateway</Txt></g>)}
        {/* public subnet: load balancer, web stack, NAT gateway */}
        <Appl x={S.lb[0]} y={S.lb[1]} kind="fork" s={s} o={o.lb || 0} glow={hi.lb || 0} />
        {devLabel(S.lb[0], S.lb[1], P ? ['Load balancer'] : ['Load', 'balancer'], 'lb', P ? 45 : 50)}
        {(o.web || 0) > 0.001 && (
          <g opacity={o.web}>
            {hi.web > 0 && <circle cx={S.web[0]} cy={S.web[1]} r={P ? 30 : 38} fill="var(--warning)" opacity={0.3 * hi.web} />}
            {Array.from({ length: webs }, (_, i) => {
              const dx = P ? (i === 0 ? 8 : -8) : webs > 2 ? (i - (webs - 1) / 2) * 30 : (i === 0 ? 10 : -10)
              const dy = webs > 2 && !P ? 0 : (i === 0 ? 6 : -6)
              return <g key={i} opacity={i === 0 ? 1 : 0.75}><Device type="server" x={S.web[0] + dx} y={S.web[1] + dy} s={s * 0.85} t={t} reduced={reduced} /></g>
            }).reverse()}
            {P && webN > 2 && <Txt x={S.web[0] + 42} y={S.web[1] - 20} s={fs} w={900} anchor="start">{`×${webN}`}</Txt>}
          </g>
        )}
        {devLabel(S.web[0], S.web[1], P ? ['Booking web'] : ['Booking web', '10.20.1.10'], 'web', P ? 45 : 50)}
        {P && L('webAddr') > 0.001 && <Txt x={280} y={287} s={fs} w={600} mono anchor="start" fill="var(--text-secondary)" o={L('webAddr')}>10.20.1.10</Txt>}
        <Appl x={S.nat[0]} y={S.nat[1]} kind="nat" s={s} o={o.nat || 0} glow={hi.nat || 0} />
        {devLabel(S.nat[0], S.nat[1], P ? ['NAT gateway'] : ['NAT', 'gateway'], 'nat', P ? 45 : 50)}
        {/* private subnet: the database, the list's gate, the group's badge reader, extra servers */}
        <GateIcon x={S.gate[0]} y={S.gate[1]} o={o.gate || 0} s={P ? 0.9 : 1} />
        <Device type="db" x={S.db[0]} y={S.db[1]} s={s} o={o.db || 0} glow={hi.db || 0} />
        {devLabel(S.db[0], S.db[1], P ? ['Booking DB'] : ['Booking DB', '10.20.2.10'], 'db', P ? 45 : 49)}
        {P && L('dbAddr') > 0.001 && <Txt x={398} y={417} s={fs} w={600} mono anchor="end" fill="var(--text-secondary)" o={L('dbAddr')}>10.20.2.10</Txt>}
        <BadgeReader x={S.door[0]} y={S.door[1]} o={o.door || 0} lit={hi.door || 0} s={P ? 0.9 : 1} />
        {(o.extras || 0) > 0.001 && S.extras.map(([x, y], i) => <g key={i} opacity={o.extras}><Device type="server" x={x} y={y} s={s * 0.8} t={t} reduced={reduced} /></g>)}
        {children}
      </g>
      {mapChildren}
    </g>
  )
}

// Phone-only shift of the map (desktop never shifts): from the previous map scene's shift to this one's, on a cue
export function mapShift(A, P, from, to, cue) {
  if (!P) return 0
  if (!cue) return to
  return from + (to - from) * A.p(cue, 0.8, 0, easeInOut)
}

// ---------- shared drawings used by several 1.3 scenes ----------

// The cold-open year chart (open b0–b1), reused as the callback in cloud-why, shared, scaling b6 and final b6 so it is
// literally the same picture. 52 weekly bars; weeks 9–14 (March–April) are the vaccination-season spike at 3×.
// grow 0..1 = normal bars rising (left to right), spike 0..1 = the spring bars reaching 3×, cap 0..1 = the flat
// peak-sized capacity line drawing left to right, band 0..1 = the hatched "idle" gap under it, stepped 0..1 = the
// capacity line morphing to follow the bars (elasticity), axis = month initials opacity.
const WEEKS = 52
const BASE = Array.from({ length: WEEKS }, (_, i) => 0.24 + 0.05 * Math.sin(i * 1.7) + 0.03 * Math.cos(i * 0.9))
const SPRING = i => i >= 9 && i <= 14
export function MiniChart({ x, y, w, h, grow = 1, spike = 1, cap = 0, band = 0, stepped = 0, axis = 0, o = 1, P, label }) {
  if (o <= 0.001) return null
  const bw = w / WEEKS
  const hOf = i => BASE[i] * (SPRING(i) ? 1 + 2 * spike : 1)
  const peak = 0.86
  const top = v => y + h - v * h
  // the stepped capacity hugs each week's bookings with a little headroom (rounded to whole servers)
  const stepV = i => Math.min(peak, Math.ceil((hOf(i) + 0.06) * 10) / 10)
  const capV = i => peak + (stepV(i) - peak) * stepped
  const capPts = []
  const capW = w * cap
  for (let i = 0; i < WEEKS; i++) {
    const x0 = x + i * bw, x1 = x0 + bw
    if (x0 > x + capW) break
    capPts.push(`${x0.toFixed(1)},${top(capV(i)).toFixed(1)}`, `${Math.min(x1, x + capW).toFixed(1)},${top(capV(i)).toFixed(1)}`)
  }
  const months = 'JFMAMJJASOND'
  return (
    <g opacity={o} data-obj="year chart">
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke="var(--text-secondary)" strokeWidth="2" />
      {Array.from({ length: WEEKS }, (_, i) => {
        const g = clamp(grow * 1.4 - (i / WEEKS) * 0.4)
        const v = hOf(i) * g
        return v > 0.002 && <rect key={i} x={x + i * bw + bw * 0.15} y={top(v)} width={bw * 0.7} height={v * h} rx={Math.min(2, bw * 0.2)} fill={SPRING(i) && spike > 0.05 ? 'var(--warning)' : tint('var(--accent-blue)', 70)} />
      })}
      {band > 0.001 && (
        <g opacity={band}>
          {Array.from({ length: WEEKS }, (_, i) => !SPRING(i) && <rect key={i} x={x + i * bw} y={top(capV(i))} width={bw} height={Math.max(0, top(hOf(i)) - top(capV(i)))} fill={tint('var(--text-secondary)', 22)} />)}
          {label && <Txt x={x + w * 0.62} y={top(peak) + (top(0.3) - top(peak)) / 2 + 7} s={P ? 19 : 20} w={800} fill="var(--text-primary)">{label}</Txt>}
        </g>
      )}
      {capPts.length > 1 && <polyline points={capPts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeDasharray={stepped > 0.5 ? undefined : '9 6'} />}
      {axis > 0.001 && months.split('').map((m, i) => <Txt key={i} x={x + (i + 0.5) * (w / 12)} y={y + h + (P ? 24 : 26)} s={19} w={700} fill="var(--text-secondary)" o={clamp(axis * 1.6 - (i / 12) * 0.6)}>{m}</Txt>)}
    </g>
  )
}

// The one "Out, but never in" pill (open b2, gateways b7, final b6): the same words, the same look each time.
export function OutPill({ x, y, o = 1, p = 1, s = 21, P }) {
  if (o <= 0.001) return null
  const text = 'Out, but never in'
  const w = Math.round(text.length * s * 0.56 + 34)
  return (
    <g opacity={o} data-obj="out but never in">
      <rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.6} rx={s * 0.8} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={x} y={y + s * 0.14} s={P ? Math.max(19, s) : s} w={900}>{text.slice(0, Math.round(text.length * clamp(p)))}</Txt>
    </g>
  )
}

// ---------- shared helpers moved here when chapter 1.4 reused them (Phase 223) ----------
// Each one is the 1.3 drawing exactly as it was (moved, not redrawn), so 1.3's frames don't change.

// position along consecutive legs [[points, progress], …]: the first unfinished leg decides
export function walk(legs) {
  for (const [pts, p] of legs) if (p < 1) return along(pts, p)
  const last = legs[legs.length - 1][0]
  return last[last.length - 1]
}

// a clock time in a pill (np-1-3e autoscale / cloud-day; chapter 1.4 log-open)
export function ClockPill({ x, y, text, o = 1, w = 160, s = 20, pop = 0 }) {
  if (o <= 0.001) return null
  const cx = x - w / 2 + 20
  return (
    <g opacity={o} data-obj="clock" transform={`translate(${x} ${y}) scale(${1 + 0.08 * pop}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - 17} width={w} height="34" rx="17" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <circle cx={cx} cy={y} r="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d={`M ${cx} ${y - 6} L ${cx} ${y} L ${cx + 5} ${y + 3}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <Txt x={x + 12} y={y + 7} s={s} w={800}>{text}</Txt>
    </g>
  )
}

// a loading spinner
export function Spinner({ x, y, t, o = 1, reduced, r = 11 }) {
  if (o <= 0.001) return null
  const a = reduced ? 0 : t * 360
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`}>
      <circle r={r} fill="none" stroke="var(--text-secondary)" strokeWidth="3" opacity="0.35" />
      <path d={`M ${r} 0 A ${r} ${r} 0 0 1 0 ${r}`} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  )
}

// a key (np-1-3e tenants; 1.4 IKE keys)
export function KeyIcon({ x, y, c, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round">
      <circle cx="-9" cy="0" r="7" />
      <path d="M -2 0 L 14 0 M 9 0 L 9 6 M 14 0 L 14 6" />
    </g>
  )
}

// a person, head and shoulders (1.3 attacker; 1.4 eavesdropper, admin)
export function Person({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="attacker">
      <circle cx={x} cy={y - 8} r="8" fill="none" stroke="var(--text-primary)" strokeWidth="3" />
      <path d={`M ${x - 15} ${y + 16} Q ${x - 15} ${y + 2} ${x} ${y + 2} Q ${x + 15} ${y + 2} ${x + 15} ${y + 16}`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

// a map pin; chosen = filled
export function MapPin({ x, y, o = 1, chosen = 0, drop = 1 }) {
  if (o <= 0.001) return null
  const dy = -(1 - drop) * 24
  return (
    <g opacity={o} transform={`translate(${x} ${y + dy})`}>
      <path d="M 0 0 C -3 -8 -11 -13 -11 -22 A 11 11 0 1 1 11 -22 C 11 -13 3 -8 0 0 Z" fill={chosen > 0.5 ? 'var(--accent-blue)' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2.5" />
      <circle cx="0" cy="-22" r="4" fill={chosen > 0.5 ? 'var(--surface)' : 'var(--text-primary)'} />
    </g>
  )
}

// The packet itself in the NAT walkthrough (gateways b5–b8): a narrow three-row chip (From/To · address · :port) that
// travels on the map and is rewritten where it stands. old = { ip, port } being struck out; hl = highlight the port row.
// w = the chip's width (default CHIP_W; chapter 2.1 Part 2 passes 220 for 17-character mono lines); the text and the glow
// follow it.
export const CHIP_W = 156, CHIP_H = 76
export function PktChip({ x, y, lab, labAlt, altO = 0, ip, port, o = 1, glow = 0, old, oldO = 0, strike = 0, hlO = 0, hlC = 'var(--warning)', w = CHIP_W }) {
  if (o <= 0.001) return null
  const x0 = x - w / 2, tx = x0 + 12, cw = 19 * 0.6
  const row = (text, yy, k) => <Txt key={k} x={tx} y={yy} s={19} w={700} mono anchor="start">{text}</Txt>
  return (
    <g opacity={o} data-obj="packet">
      {glow > 0.001 && <rect x={x0 - 7} y={y - CHIP_H / 2 - 7} width={w + 14} height={CHIP_H + 14} rx="14" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x0} y={y - CHIP_H / 2} width={w} height={CHIP_H} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={1 - altO}>{lab}</Txt>
      {labAlt && altO > 0.001 && <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill="var(--warning)" o={altO}>{labAlt}</Txt>}
      {hlO > 0.001 && <rect x={tx - 3} y={y + 12} width={(port.length) * cw + 6} height={22} rx="4" fill={tint(hlC, 40)} opacity={hlO} />}
      {old && oldO > 0.001 && (
        <g opacity={oldO}>
          {row(old.ip, y + 7, 'oi')}{row(old.port, y + 29, 'op')}
          {strike > 0 && [[old.ip, y + 1], [old.port, y + 23]].map(([s, yy], i) => <line key={i} x1={tx} y1={yy} x2={tx + s.length * cw * strike} y2={yy} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />)}
        </g>
      )}
      {row(ip, y + 7, 'ip')}{row(port, y + 29, 'pt')}
    </g>
  )
}

// a tiny lock badge (surface disc + lock glyph)
export function LockBadge({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="lock">
      <circle r="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <g transform="translate(0 -2) scale(0.6)"><Glyph kind="lock" c="var(--text-primary)" /></g>
    </g>
  )
}

const T19 = props => <Txt s={19} {...props} />
// ---------- RuleRows: a numbered rule list read top down (the 1.2 firewall table's row-scan look) ----------
// Each row: { n, t1 (plain meaning), t2 (exact match text, already typed), o, st, struck, tick, nm, hi: [x0, x1, amount],
// glow (soft warning wash on the whole row), box: [x0, x1, amount] (neutral wash behind part of t2), tag (end text) }
// st: 'scan' = being checked (dashed outline) · 'miss' = checked, no match (dashed) · 'match' = the rule that applies
// (fill + ✓) · 'fault' = a real failure (red fill + red ✕) · 'blocked' = a rule doing its job on an attacker (neutral fill)
export function RuleRows({ L, top, rows }) {
  return rows.map((r, i) => {
    if (!(r.o > 0.001)) return null
    const y = top + i * L.pitch
    const st = r.st
    const fill = st === 'match' ? tint('var(--accent-blue)', 28) : st === 'fault' ? tint('var(--error)', 30) : st === 'blocked' ? tint('var(--text-primary)', 16) : 'var(--surface)'
    const stroke = st === 'fault' ? 'var(--error)' : st ? 'var(--text-primary)' : 'var(--border)'
    const l1 = y + (L.rh > 48 ? 21 : 20), l2 = y + (L.rh > 48 ? 43 : 40)
    const ro = r.struck ? 1 - 0.7 * r.struck : 1
    return (
      <g key={r.k || i} opacity={Math.min(1, r.o) * ro} data-obj={`rule ${r.n}`}>
        {r.glow > 0.001 && <rect x={L.x - 5} y={y - 5} width={L.w + 10} height={L.rh + 10} rx="11" fill="var(--warning)" opacity={0.35 * r.glow} />}
        <rect x={L.x} y={y} width={L.w} height={L.rh} rx="8" fill={fill} stroke={stroke} strokeWidth={st ? (st === 'fault' ? 3 : 2.5) : 1.5} strokeDasharray={st === 'scan' || st === 'miss' ? '7 5' : undefined} />
        {r.hi && r.hi[2] > 0.001 && <rect x={L.txtX + r.hi[0] - 3} y={l2 - 18} width={r.hi[1] - r.hi[0] + 6} height="23" rx="5" fill="var(--warning)" opacity={0.4 * r.hi[2]} />}
        {st === 'match' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} />
          : st === 'fault' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} bad />
            : <T19 x={L.numX} y={l1} w={900}>{r.n}</T19>}
        <T19 x={L.txtX} y={l1} w={800} anchor="start">{r.t1}</T19>
        {r.box && r.box[2] > 0.001 && <rect x={L.txtX + r.box[0] - 3} y={l2 - 16} width={r.box[1] - r.box[0] + 6} height="20" rx="5" fill="var(--text-primary)" opacity={0.22 * r.box[2]} />}
        {r.t2 && <T19 x={L.txtX} y={l2} w={700} anchor="start">{r.t2}</T19>}
        {r.tag && r.tag[1] > 0.001 && (
          <g opacity={r.tag[1]}>
            <rect x={L.x + L.w - 4 - r.tag[2]} y={l2 - 17} width={r.tag[2]} height="22" rx="11" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <T19 x={L.x + L.w - 4 - r.tag[2] / 2} y={l2} w={800}>{r.tag[0]}</T19>
          </g>
        )}
        {r.nm > 0.001 && <T19 x={L.x + L.w - 12} y={r.t2 ? l2 : l1} w={800} anchor="end" o={r.nm}>no match</T19>}
        {r.tick > 0.001 && <Check x={L.x + L.w - 22} y={l2 - 6} s={L.rh > 48 ? 0.95 : 0.7} o={r.tick} />}
        {r.struck > 0.001 && <line x1={L.txtX - 6} y1={l1 - 6} x2={L.txtX + 6 + 340 * r.struck} y2={l1 - 6} stroke="var(--text-primary)" strokeWidth="3" />}
      </g>
    )
  })
}

// the polyline up to fraction p of its length
export function partial(pts, p) {
  if (p >= 1) return pts
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  let left = clamp(p) * seg.reduce((a, d) => a + d, 0)
  const out = [pts[0]]
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue }
    const k = seg[i] ? left / seg[i] : 0
    out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)])
    break
  }
  return out
}
export const dOf = pts => pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
// the VPN tunnel tube (1.2's tunnel look, drawn along a bent path): two walls and a tinted inside
export function Tube({ pts, p = 1, o = 1, dash, glow = 0, w = 26 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const d = dOf(partial(pts, p))
  const st = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={o} data-obj="vpn tunnel">
      {glow > 0 && <path d={d} {...st} stroke="var(--warning)" strokeWidth={w + 16} opacity={0.3 * glow} />}
      <path d={d} {...st} stroke="var(--text-primary)" strokeWidth={w + 4} opacity="0.75" strokeDasharray={dash} />
      <path d={d} {...st} stroke="var(--background)" strokeWidth={w - 1} />
      <path d={d} {...st} stroke="var(--text-secondary)" strokeWidth={w - 1} opacity="0.2" />
    </g>
  )
}

export { clamp }
