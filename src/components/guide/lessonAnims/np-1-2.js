'use client'
// Chapter 1.2 (networking appliances) video scenes, part 1: the booking-site path (cold open + final), title, roadmap,
// physical vs virtual, routers/switches/home router, firewall rules. Part 2 is np-1-2b.js. Shared drawings come from
// KIT in LessonAnims.js; the appliance box + glyphs below are new and reused by part 2 (and later chapters).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'

const { Txt, Device, DevShape, Pill, Check, Arrow, Chip, Burst, XBadge, Qmark, Firewall, tint, clamp, mix, bump, shake, along, wrapText } = KIT

// ---------- appliance box + glyphs (one look per job, every chapter) ----------

export function Glyph({ kind, c = 'var(--text-secondary)' }) {
  const st = { fill: 'none', stroke: c, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (kind === 'eye') return <g><path d="M -20 0 Q 0 -17 20 0 Q 0 17 -20 0 Z" {...st} /><circle r="6" fill={c} /></g>
  if (kind === 'stop') {
    const pts = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return `${(16 * Math.cos(a)).toFixed(1)},${(16 * Math.sin(a)).toFixed(1)}` }).join(' ')
    return <g><polygon points={pts} {...st} /><line x1="-7" y1="0" x2="7" y2="0" stroke={c} strokeWidth="4" strokeLinecap="round" /></g>
  }
  if (kind === 'fork') return <g {...st}><path d="M -20 0 L -4 0 L 14 -12 M -4 0 L 14 12" /><path d="M 8 -15 L 15 -12 L 12 -5 M 8 15 L 15 12 L 12 5" /></g>
  if (kind === 'swap') return <g {...st}><path d="M -18 -7 L 16 -7 M 10 -13 L 16 -7 L 10 -1" /><path d="M 18 7 L -16 7 M -10 1 L -16 7 L -10 13" /></g>
  if (kind === 'disks') return <g>{[10, 0, -10].map(dy => <ellipse key={dy} cx="0" cy={dy} rx="17" ry="6" fill="var(--surface)" stroke={c} strokeWidth="3" />)}</g>
  if (kind === 'wifi') return <g {...st}><path d="M -18 -3 Q 0 -20 18 -3" /><path d="M -11 4 Q 0 -7 11 4" /><circle cx="0" cy="11" r="3" fill={c} stroke="none" /></g>
  if (kind === 'globe') return <g {...st}><circle r="16" /><ellipse rx="7" ry="16" /><line x1="-16" y1="0" x2="16" y2="0" /></g>
  if (kind === 'lock') return <g><rect x="-12" y="-3" width="24" height="18" rx="3" fill={c} /><path d="M -7 -3 L -7 -9 A 7 7 0 0 1 7 -9 L 7 -3" {...st} /></g>
  if (kind === 'queue') return <g>{[[-10, 32], [0, 24], [10, 16]].map(([dy, w]) => <rect key={dy} x="-16" y={dy - 3} width={w} height="6" rx="2" fill={c} />)}</g>
  if (kind === 'modem') return <g {...st}><path d="M -18 0 Q -12 -11 -6 0 T 6 0 T 18 0" /></g>
  if (kind === 'vm') return <g><rect x="-18" y="-13" width="36" height="26" rx="4" fill="none" stroke={c} strokeWidth="2.5" strokeDasharray="5 4" /><Txt x={0} y={7} s={19} w={900}>VM</Txt></g>
  if (kind === 'ttl') return <Txt x={0} y={7} s={18} w={900} mono>TTL</Txt>
  // chapter 1.3: internet gateway (an arched door), NAT gateway (many arrows merging into one), WAN optimizer (squeeze)
  if (kind === 'door') return <g {...st}><path d="M -11 15 L -11 -4 A 11 11 0 0 1 11 -4 L 11 15" /><line x1="-17" y1="15" x2="17" y2="15" /><circle cx="5" cy="5" r="1.8" fill={c} stroke="none" /></g>
  if (kind === 'nat') return <g {...st}><path d="M -19 -11 L -4 0 M -19 0 L -4 0 M -19 11 L -4 0 M -4 0 L 16 0 M 10 -6 L 16 0 L 10 6" /></g>
  if (kind === 'compress') return <g {...st}><path d="M -19 -12 L -6 -4 L 6 -4 L 19 -12 M -19 12 L -6 4 L 6 4 L 19 12" /><line x1="-6" y1="0" x2="6" y2="0" /></g>
  // chapter 1.4: file sharing (folder), traps / alerts (bell), a VoIP desk phone, eavesdropping (ear), a cooling fan
  // (the UPS / environment sensors), identity (fingerprint)
  if (kind === 'folder') return <g {...st}><path d="M -18 -11 L -6 -11 L -2 -6 L 18 -6 L 18 13 L -18 13 Z" /><line x1="-18" y1="-1" x2="18" y2="-1" /></g>
  if (kind === 'bell') return <g {...st}><path d="M -12 9 L -12 -2 A 12 12 0 0 1 12 -2 L 12 9 L 15 12 L -15 12 Z" /><path d="M -4 15 A 4 4 0 0 0 4 15" /><line x1="0" y1="-14" x2="0" y2="-17" /></g>
  if (kind === 'deskphone') return <g {...st}><path d="M -18 -4 Q -18 -14 -8 -14 L 8 -14 Q 18 -14 18 -4 L 12 -4 L 10 -9 L -10 -9 L -12 -4 Z" /><rect x="-13" y="0" width="26" height="14" rx="3" /><circle cx="-5" cy="7" r="1.6" fill={c} stroke="none" /><circle cx="0" cy="7" r="1.6" fill={c} stroke="none" /><circle cx="5" cy="7" r="1.6" fill={c} stroke="none" /></g>
  if (kind === 'ear') return <g {...st}><path d="M -9 -4 A 10 11 0 1 1 9 4 Q 4 8 4 13 A 5 5 0 0 1 -6 14" /><path d="M -3 -4 A 4 4 0 1 1 3 1" /></g>
  if (kind === 'fan') return <g {...st}><circle r="16" />{[0, 120, 240].map(a => <path key={a} d="M 0 0 Q 4 -11 0 -13 Q -6 -8 0 0" transform={`rotate(${a})`} fill={c} />)}<circle r="2.5" fill={c} stroke="none" /></g>
  if (kind === 'fingerprint') return <g {...st}><path d="M -10 10 Q -13 0 -10 -7 A 11 11 0 0 1 10 -7 Q 13 0 10 10" /><path d="M -5 13 Q -7 2 -5 -3 A 5 5 0 0 1 5 -3 Q 7 2 4 13" /><line x1="0" y1="-1" x2="0" y2="14" /></g>
  // chapter 1.5 (transmission media): a twisted pair (one solid, one dashed wire), coax (concentric rings), fiber (a line
  // with a light dot), an optic (a small module with its pull tab), a satellite dish, a cell tower, a motor with a spark,
  // a tablet, and two topologies for the next-class row (star; spine and leaf)
  if (kind === 'twist') return <g {...st}><path d="M -20 0 C -14 -11, -6 -11, 0 0 S 14 11, 20 0" /><path d="M -20 0 C -14 11, -6 11, 0 0 S 14 -11, 20 0" strokeDasharray="4 4" /></g>
  if (kind === 'coax') return <g><circle r="16" fill="none" stroke={c} strokeWidth="3" /><circle r="10.5" fill="none" stroke={c} strokeWidth="2.2" strokeDasharray="2.5 2.5" /><circle r="4" fill={c} /></g>
  if (kind === 'fiber') return <g><line x1="-20" y1="0" x2="20" y2="0" stroke={c} strokeWidth="3" strokeLinecap="round" /><circle cx="9" cy="0" r="8" fill={c} opacity="0.25" /><circle cx="9" cy="0" r="4.5" fill={c} /></g>
  if (kind === 'optic') return <g {...st}><rect x="-12" y="-10" width="30" height="20" rx="3" /><path d="M -12 -6 L -19 -6 L -19 6 L -12 6" /><circle cx="10" cy="-4" r="2" fill={c} stroke="none" /><circle cx="10" cy="4" r="2" fill={c} stroke="none" /></g>
  if (kind === 'dish') return <g {...st}><path d="M -16 -12 A 19 19 0 0 0 10 14 Z" /><path d="M -3 1 L 9 -11" /><circle cx="10" cy="-12" r="2.5" fill={c} stroke="none" /><path d="M 0 8 L 4 17 M -6 17 L 12 17" /></g>
  if (kind === 'tower') return <g {...st}><path d="M -9 18 L 0 -8 L 9 18 M -6 9 L 6 9 M -4 2 L 4 2" /><path d="M -12 -14 A 14 14 0 0 0 -12 -2 M 12 -14 A 14 14 0 0 1 12 -2" /><path d="M -17 -18 A 20 20 0 0 0 -17 2 M 17 -18 A 20 20 0 0 1 17 2" /><circle cx="0" cy="-9" r="2.5" fill={c} stroke="none" /></g>
  if (kind === 'motor') return <g {...st}><rect x="-17" y="-10" width="26" height="20" rx="4" /><line x1="9" y1="0" x2="17" y2="0" /><path d="M -10 -10 L -10 -14 M -2 -10 L -2 -14" /><path d="M 13 -18 L 9 -11 L 15 -11 L 11 -4" strokeWidth="2.4" /></g>
  // chapter 1.8 (CC7): a phone (narrower than the tablet, with a speaker slot)
  if (kind === 'phone') return <g {...st}><rect x="-9" y="-17" width="18" height="34" rx="4" /><line x1="-3" y1="-12" x2="3" y2="-12" strokeWidth="2" /><circle cx="0" cy="12" r="1.6" fill={c} stroke="none" /></g>
  if (kind === 'tablet') return <g {...st}><rect x="-12" y="-17" width="24" height="34" rx="4" /><line x1="-7" y1="-11" x2="7" y2="-11" strokeWidth="2" /><circle cx="0" cy="12" r="1.8" fill={c} stroke="none" /></g>
  if (kind === 'star-topo') {
    const pts = [0, 72, 144, 216, 288].map(a => [15 * Math.sin((a * Math.PI) / 180), -15 * Math.cos((a * Math.PI) / 180)])
    return <g>{pts.map(([x, y], i) => <line key={i} x1="0" y1="0" x2={x} y2={y} stroke={c} strokeWidth="2.4" />)}{pts.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r="3.6" fill={c} />)}<circle r="5.5" fill="var(--surface)" stroke={c} strokeWidth="2.6" /></g>
  }
  if (kind === 'spine-leaf') {
    const sp = [-9, 9], lf = [-16, 0, 16]
    return <g>{sp.flatMap(x => lf.map(l => <line key={`${x}${l}`} x1={x} y1="-10" x2={l} y2="11" stroke={c} strokeWidth="2" />))}{sp.map(x => <rect key={`s${x}`} x={x - 5} y="-15" width="10" height="9" rx="2" fill={c} />)}{lf.map(x => <rect key={`l${x}`} x={x - 4.5} y="8" width="9" height="8" rx="2" fill="var(--surface)" stroke={c} strokeWidth="2.2" />)}</g>
  }
  // chapter 1.6 (topologies): the shapes and designs as small glyphs (Ladder rows, class-plan row glyphs, tags)
  if (kind === 'hub-spoke') {
    const pts = [[-15, -11], [15, -11], [15, 11], [-15, 11]]
    return <g>{pts.map(([x, y], i) => <line key={i} x1="0" y1="0" x2={x} y2={y} stroke={c} strokeWidth={i === 0 ? 4 : 2.2} strokeLinecap="round" />)}{pts.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r={i === 0 ? 4.4 : 3.6} fill={c} />)}<circle r="6.5" fill="var(--surface)" stroke={c} strokeWidth="2.6" /></g>
  }
  if (kind === 'p2p') return <g><line x1="-13" y1="0" x2="13" y2="0" stroke={c} strokeWidth="3" strokeLinecap="round" /><circle cx="-15" cy="0" r="5" fill={c} /><circle cx="15" cy="0" r="5" fill={c} /></g>
  if (kind === 'mesh') {
    const pts = [[-13, -12], [13, -12], [13, 12], [-13, 12]]
    return <g>{pts.flatMap((a, i) => pts.slice(i + 1).map((b, j) => <line key={`${i}${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth="2" />))}{pts.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r="4.2" fill={c} />)}</g>
  }
  if (kind === 'hybrid') {
    const star = cx => [[0, -9], [8, 5], [-8, 5]].map(([x, y], i) => <g key={`${cx}${i}`}><line x1={cx} y1="0" x2={cx + x} y2={y} stroke={c} strokeWidth="2" /><circle cx={cx + x} cy={y} r="2.8" fill={c} /></g>)
    return <g>{star(-13)}{star(13)}<line x1="-13" y1="0" x2="13" y2="0" stroke={c} strokeWidth="2.6" /><circle cx="-13" cy="0" r="4" fill="var(--surface)" stroke={c} strokeWidth="2.2" /><circle cx="13" cy="0" r="4" fill="var(--surface)" stroke={c} strokeWidth="2.2" /></g>
  }
  if (kind === 'tiers') return <g>{[[-12, 16], [0, 26], [12, 34]].map(([y, w]) => <rect key={y} x={-w / 2} y={y - 3.5} width={w} height="7" rx="2" fill={c} />)}</g>
  if (kind === 'collapsed') return <g>{[[-6, 22], [7, 34]].map(([y, w]) => <rect key={y} x={-w / 2} y={y - 4} width={w} height="8" rx="2" fill={c} />)}</g>
  if (kind === 'ns') return <g {...st} strokeWidth="2.8"><line x1="0" y1="-14" x2="0" y2="14" /><path d="M -6 -9 L 0 -16 L 6 -9 M -6 9 L 0 16 L 6 9" /></g>
  if (kind === 'ew') return <g {...st} strokeWidth="2.8"><line x1="-13" y1="0" x2="13" y2="0" strokeDasharray="4 4" /><path d="M -10 -6 L -17 0 L -10 6 M 10 -6 L 17 0 L 10 6" /></g>
  if (kind === 'balance') return <g {...st} strokeWidth="2.4"><line x1="0" y1="-15" x2="0" y2="14" /><line x1="-9" y1="15" x2="9" y2="15" /><line x1="-16" y1="-11" x2="16" y2="-11" /><path d="M -16 -11 L -21 0 L -11 0 Z M 16 -11 L 11 0 L 21 0 Z" /></g>
  if (kind === 'rack') return <g><rect x="-11" y="-16" width="22" height="32" rx="2.5" fill="none" stroke={c} strokeWidth="2.6" />{[-9, -1, 7].map(y => <rect key={y} x="-7" y={y} width="14" height="5" rx="1" fill={c} />)}</g>
  // chapter 1.7 (IPv4 addressing): a router (a circle with four arrows), a mask tag (a small "/n" pill with an amber
  // outline), a printer, and a card-payment reader
  if (kind === 'router') return <g {...st} strokeWidth="2.4"><circle r="15" /><path d="M -4 -4 L -11 -11 M -11 -6 L -11 -11 L -6 -11 M 4 4 L 11 11 M 11 6 L 11 11 L 6 11 M 4 -4 L 11 -11 M 6 -11 L 11 -11 L 11 -6 M -4 4 L -11 11 M -11 6 L -11 11 L -6 11" /></g>
  if (kind === 'mask') return <g><rect x="-20" y="-13" width="40" height="26" rx="13" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.6" /><text x="0" y="7" fontSize="19" fontWeight="900" textAnchor="middle" fill={c}>/n</text></g>
  if (kind === 'printer') return <g {...st} strokeWidth="2.4"><rect x="-10" y="-16" width="20" height="9" rx="1.5" /><rect x="-17" y="-7" width="34" height="15" rx="3" /><rect x="-10" y="3" width="20" height="13" rx="1.5" fill="var(--surface)" /><line x1="-6" y1="9" x2="6" y2="9" strokeWidth="1.8" /></g>
  if (kind === 'cardreader') return <g {...st} strokeWidth="2.4"><rect x="-12" y="-17" width="24" height="34" rx="4" /><rect x="-8" y="-13" width="16" height="9" rx="1.5" />{[-6, 0, 6].flatMap(dx => [3, 9].map(dy => <circle key={`${dx}${dy}`} cx={dx} cy={dy} r="1.6" fill={c} stroke="none" />))}<path d="M -5 -22 L 5 -22" strokeWidth="2.6" /></g>
  // chapter 2.4 (physical installations, Part 2's title): a UPS (a box with a battery), a PDU (a strip of outlets), a
  // thermometer, and a flame
  if (kind === 'ups24') return <g {...st}><rect x="-19" y="-13" width="38" height="26" rx="4" /><rect x="-12" y="-6" width="20" height="12" rx="2" strokeWidth="2.4" /><path d="M 11 -2 L 11 2" strokeWidth="3.4" /><path d="M -7 -2 L -7 2 M -2 -2 L -2 2" strokeWidth="2.8" /></g>
  if (kind === 'pdu24') return <g {...st}><rect x="-20" y="-8" width="40" height="16" rx="4" />{[-12, 0, 12].map(dx => <path key={dx} d={`M ${dx - 2.4} -2.5 L ${dx - 2.4} 2.5 M ${dx + 2.4} -2.5 L ${dx + 2.4} 2.5`} strokeWidth="2.2" />)}</g>
  if (kind === 'thermo24') return <g {...st}><path d="M -4.5 6 L -4.5 -13 A 4.5 4.5 0 0 1 4.5 -13 L 4.5 6 A 7.5 7.5 0 1 1 -4.5 6 Z" strokeWidth="2.6" /><circle cx="0" cy="12" r="3.6" fill={c} stroke="none" /><path d="M 0 10 L 0 -6" strokeWidth="2.8" /><path d="M 9 -11 L 13 -11 M 9 -4 L 13 -4" strokeWidth="2.2" /></g>
  if (kind === 'fire24') return <g {...st}><path d="M 1 -18 Q 3 -9 9 -4 Q 14 1 12 8 Q 9 17 0 17 Q -9 17 -12 8 Q -13 1 -7 -5 Q -6 0 -3 1 Q -5 -10 1 -18 Z" /><path d="M 0 5 Q 5 9 3 13 Q 0 16 -3 13 Q -5 9 0 5 Z" fill={c} strokeWidth="1.6" /></g>
  // chapter 3.1 (processes and procedures, Part 2): a month page with one day marked, a file with an arrow going up (an
  // update), a job ticket with notched ends, and a settings card with a star (the golden configuration)
  if (kind === 'calendar31') return <g {...st}><rect x="-16" y="-12" width="32" height="28" rx="4" /><path d="M -16 -3 L 16 -3 M -8 -17 L -8 -8 M 8 -17 L 8 -8" /><rect x="3" y="3" width="8" height="7" rx="1.5" fill={c} stroke="none" /></g>
  if (kind === 'update31') return <g {...st}><path d="M -13 -17 L 4 -17 L 13 -8 L 13 17 L -13 17 Z" /><path d="M 4 -17 L 4 -8 L 13 -8" strokeWidth="2.2" /><path d="M 0 12 L 0 -2 M -6 4 L 0 -3 L 6 4" /></g>
  if (kind === 'ticket31') return <g {...st}><path d="M -19 -12 L 19 -12 L 19 -4 A 4 4 0 0 0 19 4 L 19 12 L -19 12 L -19 4 A 4 4 0 0 0 -19 -4 Z" /><path d="M -9 -4 L 9 -4 M -9 4 L 4 4" strokeWidth="2.4" /></g>
  if (kind === 'golden31') {
    const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 4.2 : 9.5; return `${(r * Math.cos(a)).toFixed(1)},${(-3 + r * Math.sin(a)).toFixed(1)}` }).join(' ')
    return <g><rect x="-15" y="-17" width="30" height="34" rx="4" {...st} /><polygon points={pts} fill={c} /><line x1="-8" y1="11" x2="8" y2="11" stroke={c} strokeWidth="2.4" strokeLinecap="round" /></g>
  }
  if (kind === 'cdp-ring') return <g><circle r="5" fill={c} /><circle r="10" fill="none" stroke={c} strokeWidth="2.2" /><path d="M -14 -9 A 17 17 0 0 0 -14 9 M 14 -9 A 17 17 0 0 1 14 9" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></g>
  return null
}

// An appliance: a rounded box with its job's glyph. Labels are drawn by the scene (so they can swap or move).
export function Appl({ x, y, kind, s = 1, o = 1, glow = 0, glowColor = 'var(--warning)', stroke = 'var(--text-secondary)' }) {
  if (o <= 0.001) return null
  const w = 76 * s, h = 52 * s
  return (
    <g opacity={o} data-obj={kind}>
      {glow > 0 && <rect x={x - w / 2 - 8} y={y - h / 2 - 8} width={w + 16} height={h + 16} rx="14" fill={glowColor} opacity={0.3 * glow} />}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8 * s} fill="var(--surface)" stroke={stroke} strokeWidth="3" />
      <g transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind={kind} c={stroke} /></g>
    </g>
  )
}

// A packet: one rounded chip with a short label.
export function Pkt({ x, y, t, o = 1, c = 'var(--warning)', w, s = 1 }) {
  if (o <= 0.001) return null
  return <Chip x={x} y={y} o={o} s={s} parts={[{ t, w: w || Math.max(46, String(t).length * 11 + 22), c }]} />
}

// Label helper: below / above / left / right of an object whose half-height is `hh` (half-width `hw`).
export function Lbl({ x, y, text, side = 'below', hh = 26, hw = 38, s = 20, o = 1, fill, w = 700 }) {
  if (o <= 0.001 || !text) return null
  if (side === 'above') return <Txt x={x} y={y - hh - 10} s={s} o={o} fill={fill} w={w}>{text}</Txt>
  if (side === 'left') return <Txt x={x - hw - 10} y={y + s * 0.35} s={s} anchor="end" o={o} fill={fill} w={w}>{text}</Txt>
  if (side === 'right') return <Txt x={x + hw + 10} y={y + s * 0.35} s={s} anchor="start" o={o} fill={fill} w={w}>{text}</Txt>
  return <Txt x={x} y={y + hh + s + 6} s={s} o={o} fill={fill} w={w}>{text}</Txt>
}

// Where a packet is after travelling the stops in `pts`, given the progress of each hop (0..1).
export function hopPos(pts, hops) {
  let i = 0
  while (i < hops.length && hops[i] >= 1) i++
  if (i >= hops.length) return pts[pts.length - 1]
  return along([pts[i], pts[i + 1]], hops[i])
}

const Wd = P => (P ? 540 : 960)
const Hd = P => (P ? 675 : 540)

// ---------- cold open + final: one tap through the booking site ----------

function pathL(P) {
  return P
    ? { C: [140, 110], NET: [400, 110], box: { x: 40, y: 215, w: 460, h: 440 }, FW: [270, 315], IPS: [270, 410], LB: [270, 505], W1: [150, 590], W2: [390, 590], CDN: [262, 178], sv: 0.72, side: 'left',
        job: { FW: [330, 315, 'start'], IPS: [330, 410, 'start'], LB: [330, 505, 'start'], W2: [270, 612, 'middle'] }, boxLbl: [58, 246, 'start'] }
    : { C: [115, 300], NET: [240, 300], box: { x: 315, y: 110, w: 615, h: 360 }, FW: [390, 300], IPS: [520, 300], LB: [655, 300], W1: [840, 205], W2: [840, 385], CDN: [178, 150], sv: 0.78, side: 'below',
        job: { FW: [390, 505, 'middle'], IPS: [520, 505, 'middle'], LB: [655, 505, 'middle'], W2: [840, 505, 'middle'] }, boxLbl: [333, 142, 'start'] }
}

function PathScene({ A, P, final }) {
  const L = pathL(P)
  const b = A.b, t = A.t
  const open = final ? 1 : b === 1 ? A.p('half', 0.6, 0, easeInOut) : b > 1 ? 1 : 0
  const qOpen = final ? 0 : b === 1 ? A.p('half', 0.4, 0.3) : b > 1 ? 1 : 0
  const NAMECUE = { FW: 'fw', IPS: 'ips', LB: 'lb', W1: 'srv', W2: 'srv' }
  const labO = k => (!final ? 0 : b === 0 ? 0 : b === 1 ? A.p(NAMECUE[k], 0.4) : 1)
  const qOf = k => (final ? 1 - labO(k) : qOpen)
  const qPulse = !final && b === 3 ? bump(A.since('name'), 0.8) : 0
  const B = L.box
  // the request's hops: customer → internet → firewall → IPS → load balancer → web 2
  const pts = [L.C, L.NET, L.FW, L.IPS, L.LB, L.W2]
  const hops = final
    ? [b === 0 ? 0 : 1, b === 0 ? 0 : 1, b === 1 ? A.p('fw', 0.7, -0.4, easeInOut) : b > 1 ? 1 : 0, b === 1 ? A.p('ips', 0.6, -0.3, easeInOut) : b > 1 ? 1 : 0, b === 1 ? A.p('lb', 0.6, -0.3, easeInOut) : b > 1 ? 1 : 0]
    : [b === 1 ? A.p('go', 1.0, 0, easeInOut) : b > 1 ? 1 : 0, b === 2 ? A.p('allow', 0.7, -0.5, easeInOut) : b > 2 ? 1 : 0, b === 2 ? A.p('att', 0.6, -0.4, easeInOut) : b > 2 ? 1 : 0, b === 2 ? A.p('pick', 0.6, -0.4, easeInOut) : b > 2 ? 1 : 0, b === 2 ? A.p('build', 0.6, -0.4, easeInOut) : b > 2 ? 1 : 0]
  if (final && b === 0) { hops[0] = A.p('tap', 0.8, 0.2, easeInOut); hops[1] = 0 }
  let pos = hopPos(pts, hops)
  // before the box opens, the request waits outside it
  if (!final && b === 1 && open < 1) {
    const edge = P ? [L.FW[0], B.y - 24] : [B.x - 30, L.NET[1]]
    pos = along([L.C, L.NET, edge], A.p('go', 1.4, 0, easeInOut))
  }
  const reqO = final ? (b === 0 ? A.p('tap', 0.3) : 1) : b === 0 ? 0 : b === 1 ? A.p('go', 0.3) : b === 2 ? 1 : 1 - A.p('#3', 0.4)
  const jobs = final ? [
    { k: 'FW', text: 'Allowed ✓', cue: 'fw', beat: 1 },
    { k: 'IPS', text: 'Clean ✓', cue: 'ips', beat: 1 },
    { k: 'LB', text: 'Picks Web 2', cue: 'lb', beat: 1 },
    { k: 'W2', text: 'Builds page', cue: 'srv', beat: 1 },
  ] : [
    { k: 'FW', text: 'Allowed?', cue: final ? 'fw' : 'allow', beat: final ? 1 : 2 },
    { k: 'IPS', text: 'Attack?', cue: final ? 'ips' : 'att', beat: final ? 1 : 2 },
    { k: 'LB', text: 'Pick one', cue: final ? 'lb' : 'pick', beat: final ? 1 : 2 },
    { k: 'W2', text: 'Build page', cue: final ? 'srv' : 'build', beat: final ? 1 : 2 },
  ]
  const jobO = j => (b === j.beat ? A.p(j.cue, 0.4, 0, backOut) : b > j.beat ? 1 : 0)
  const glowOf = j => (b === j.beat ? bump(A.since(j.cue), 1.4) : 0)
  const lbl = (k, text, side, hh, hw) => {
    const [x, y] = L[k]
    return (
      <g key={k + 'l'}>
        <Lbl x={x} y={y} text={text} side={side} hh={hh} hw={hw} s={P ? 19 : 20} o={open * labO(k)} />
        {b === 1 && final && <Burst x={x} y={y} s={A.since(NAMECUE[k])} r={30} reduced={A.reduced} up />}
      </g>
    )
  }
  const linkO = open
  const seg = (a, c2, o = 1) => <line key={a + c2} x1={L[a][0]} y1={L[a][1]} x2={L[c2][0]} y2={L[c2][1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity={0.55 * o} />
  const lbRp = final && b >= 1 ? (b === 1 ? A.p('rp', 0.4) : 1) : 0
  const cdnO = final && b >= 1 ? (b === 1 ? A.p('cdn', 0.45, 0, backOut) : 1) : 0
  const closedO = 1 - open
  const qCard = final && b === 2 ? A.p('done', 0.45) : 0
  return (
    <g>
      <g opacity={1 - 0.75 * qCard}>
      {seg('C', 'NET')}
      <Device type="pc" x={L.C[0]} y={L.C[1]} label="Customer" fs={P ? 19 : 21} s={0.9} glow={b === 0 ? bump(A.since('tap'), 1) : 0} t={t} reduced={A.reduced} />
      <Device type="cloud" x={L.NET[0]} y={L.NET[1]} label="Internet" fs={P ? 19 : 21} s={P ? 0.8 : 0.9} />
      {(b === 0 || final) && (() => {
        const o = final ? (b === 0 ? 1 - A.p('tap', 0.4, 0.8) : 0) : A.p('site', 0.4)
        return <g><Pill x={L.C[0]} y={L.C[1] - (P ? 62 : 70)} text="Book appointment" s={18} o={o} c="var(--accent-blue)" />{!A.reduced && <circle cx={L.C[0]} cy={L.C[1] - (P ? 62 : 70)} r={20 + 40 * clamp(A.since('tap') / 0.5)} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.since('tap') >= 0 && A.since('tap') < 0.5 ? 1 - A.since('tap') / 0.5 : 0} />}</g>
      })()}
      {/* the booking site: one closed box until "half a dozen machines" opens it */}
      <rect x={B.x} y={B.y} width={B.w} height={B.h} rx="18" fill={closedO > 0.01 ? `color-mix(in srgb, var(--surface) ${Math.round(100 * closedO)}%, transparent)` : 'none'} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray={open > 0.5 ? '10 8' : undefined} />
      {closedO > 0.01 && <g opacity={closedO}><Txt x={B.x + B.w / 2} y={B.y + B.h / 2 - 4} s={P ? 26 : 30} w={900}>Brightwater</Txt><Txt x={B.x + B.w / 2} y={B.y + B.h / 2 + (P ? 30 : 34)} s={P ? 24 : 26} w={700} fill="var(--text-secondary)">booking site</Txt></g>}
      <Txt x={L.boxLbl[0]} y={L.boxLbl[1]} s={P ? 19 : 20} w={800} anchor={L.boxLbl[2]} fill="var(--text-secondary)" o={open}>Brightwater booking site</Txt>
      {(() => { const e = P ? [L.FW[0], B.y] : [B.x, L.NET[1]]; return <line x1={P ? L.NET[0] - 34 : L.NET[0]} y1={P ? L.NET[1] + 16 : L.NET[1]} x2={open > 0.5 ? L.FW[0] : e[0]} y2={open > 0.5 ? L.FW[1] : e[1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.55" /> })()}
      <g opacity={open}>
        {seg('FW', 'IPS')}{seg('IPS', 'LB')}{seg('LB', 'W1')}{seg('LB', 'W2')}
        <Firewall x={L.FW[0]} y={L.FW[1]} label="" />
        <Appl x={L.IPS[0]} y={L.IPS[1]} kind="stop" glow={glowOf(jobs[1])} />
        <Appl x={L.LB[0]} y={L.LB[1]} kind="fork" glow={glowOf(jobs[2])} />
        <Device type="server" x={L.W1[0]} y={L.W1[1]} s={L.sv} t={t} reduced={A.reduced} />
        <Device type="server" x={L.W2[0]} y={L.W2[1]} s={L.sv} t={t} reduced={A.reduced} glow={glowOf(jobs[3])} glowColor="var(--success)" />
        {glowOf(jobs[0]) > 0 && <rect x={L.FW[0] - 42} y={L.FW[1] - 32} width="84" height="64" rx="12" fill="var(--warning)" opacity={0.3 * glowOf(jobs[0])} />}
      </g>
      {lbl('FW', 'Firewall', 'above', 24, 34)}
      {lbl('IPS', 'IPS', L.side, 26, 38)}
      {lbl('LB', 'Load balancer', L.side, 26, 38)}
      {lbl('W1', 'Web 1', 'below', 26, 20)}
      {lbl('W2', 'Web 2', 'below', 26, 20)}
      {lbRp > 0 && <Txt x={P ? L.LB[0] - 48 : L.LB[0]} y={P ? L.LB[1] - 24 : L.LB[1] + 74} s={P ? 19 : 19} w={700} anchor={P ? 'end' : 'middle'} fill="var(--purple-text)" o={lbRp}>+ reverse proxy</Txt>}
      {['FW', 'IPS', 'LB', 'W1', 'W2'].map(k => qOf(k) > 0.001 && <Qmark key={k} x={P && k[0] !== 'W' ? L[k][0] - 62 : L[k][0]} y={P && k[0] !== 'W' ? L[k][1] : L[k][1] - (k[0] === 'W' ? 52 : 48)} s={(0.8 + 0.25 * qPulse) * Math.min(1, qOf(k))} o={qOf(k) * open} />)}
      {jobs.map(j => {
        const [x, y, anchor] = L.job[j.k]
        return <Pill key={j.k} x={x} y={y} text={j.text} s={P || final ? 19 : 20} anchor={anchor} o={Math.min(1, jobO(j)) * open} c="var(--text-primary)" />
      })}
      {cdnO > 0 && (
        <g opacity={Math.min(1, cdnO)}>
          <Appl x={L.CDN[0]} y={L.CDN[1]} kind="globe" s={0.8} />
          <Lbl x={L.CDN[0]} y={L.CDN[1]} text="CDN edge" side={P ? 'right' : 'above'} hh={21} hw={31} s={P ? 19 : 20} />
          <Arrow x1={L.CDN[0] + (P ? -26 : -22)} y1={L.CDN[1] + (P ? -10 : 24)} x2={L.C[0] + (P ? 38 : 6)} y2={L.C[1] + (P ? 4 : -34)} p={b === 1 ? A.p('cdn', 0.6, 0.3) : 1} c="var(--text-primary)" w={3} />
        </g>
      )}
      <Pkt x={pos[0]} y={pos[1] - (P ? 0 : 0)} t="Book" o={reqO} c="var(--accent-blue)" />
      </g>
      {qCard > 0 && (() => {
        const rows = [['Allow or block by address + port', 'Firewall', 'q1'], ['Block attacks inline', 'IPS', 'q2'], ['Alert from a copy', 'IDS', 'q3'], ['Share the load', 'Load balancer', 'q4'], ['Copies near the visitors', 'CDN', 'q5']]
        const C = P ? { x: 24, y: 96, w: 492, h: 500, r0: 196, dy: 78 } : { x: 130, y: 70, w: 700, h: 400, r0: 170, dy: 58 }
        return (
          <g opacity={qCard}>
            <rect x="0" y="0" width={P ? 540 : 960} height={P ? 675 : 540} fill="var(--background)" opacity="0.88" />
            <rect x={C.x} y={C.y} width={C.w} height={C.h} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <Txt x={C.x + C.w / 2} y={C.y + 52} s={P ? 22 : 26} w={900}>{P ? 'What does it need done?' : 'What does the scenario need done?'}</Txt>
            {rows.map(([job, box, cue], i) => {
              const o = A.p(cue, 0.4)
              const y = C.r0 + i * C.dy
              return P ? (
                <g key={box} opacity={o} transform={`translate(${12 * (1 - o)} 0)`}>
                  <Txt x={C.x + 24} y={y} s={19} w={700} anchor="start" fill="var(--text-secondary)">{job}</Txt>
                  <Txt x={C.x + 24} y={y + 28} s={21} w={900} anchor="start">{`→ ${box}`}</Txt>
                </g>
              ) : (
                <g key={box} opacity={o} transform={`translate(${12 * (1 - o)} 0)`}>
                  <Txt x={C.x + 36} y={y} s={21} w={700} anchor="start" fill="var(--text-secondary)">{job}</Txt>
                  <Txt x={C.x + C.w - 36} y={y} s={22} w={900} anchor="end">{`→ ${box}`}</Txt>
                </g>
              )
            })}
          </g>
        )
      })()}
    </g>
  )
}
const PathOpen = props => <PathScene {...props} />
const PathFinal = props => <PathScene {...props} final />

// ---------- title ----------

function Title12({ A, P, scene }) {
  const v = scene.visual
  const W = Wd(P), H = Hd(P)
  const icons = [['pc'], ['cloud'], ['fw'], ['stop'], ['fork'], ['server'], ['globe']]
  const n = icons.length
  const x0 = P ? 60 : 130, x1 = P ? 480 : 830
  const subLines = wrapText(v.sub || '', P ? 30 : 56)
  return (
    <g>
      {icons.map(([k], i) => {
        const x = mix(x0, x1, i / (n - 1)), y = P ? 120 : 110
        const o = 0.22 * A.p('#0', 0.6, 0.2 + i * 0.35)
        if (k === 'pc' || k === 'cloud' || k === 'server') return <g key={i} opacity={o}><g transform={`translate(${x} ${y}) scale(${P ? 0.6 : 0.8})`}><DevShape type={k} /></g></g>
        if (k === 'fw') return <g key={i} opacity={o}><Firewall x={x} y={y} label="" /></g>
        return <g key={i} opacity={o}><Appl x={x} y={y} kind={k} s={P ? 0.6 : 0.8} /></g>
      })}
      <line x1={x0} y1={P ? 120 : 110} x2={x1} y2={P ? 120 : 110} stroke="var(--text-secondary)" strokeWidth="3" opacity={0.12 * A.p('#0', 0.8)} />
      <Txt x={W / 2} y={H * 0.4} s={P ? 20 : 22} w={800} fill="var(--purple-text)" o={A.p('#0', 0.4)}>{v.kicker}</Txt>
      <g transform={`translate(0 ${18 * (1 - A.p('#0', 0.7, 0.1))})`} opacity={A.p('#0', 0.5, 0.1)}>
        <Txt x={W / 2} y={H * 0.4 + (P ? 70 : 84)} s={P ? 54 : 72} w={900}>{v.title}</Txt>
      </g>
      {subLines.map((l, i) => <Txt key={l} x={W / 2} y={H * 0.4 + (P ? 125 : 140) + i * (P ? 32 : 34)} s={P ? 23 : 25} w={600} fill="var(--text-secondary)" o={A.p('simply', 0.6)}>{l}</Txt>)}
    </g>
  )
}

// ---------- roadmap: twelve jobs, each with its page ----------

const JOBS = [
  { n: 'Appliances', g: 'vm', cue: 'app', b: 0 }, { n: 'Routers & switches', g: 'router', cue: 'rs', b: 0 },
  { n: 'Firewalls', g: 'fw', cue: 'fw', b: 0 }, { n: 'IDS and IPS', g: 'eye', cue: 'ids', b: 0 }, { n: 'Load balancers', g: 'fork', cue: 'lb', b: 0 }, { n: 'Proxies', g: 'swap', cue: 'px', b: 0 },
  { n: 'NAS and SAN', g: 'disks', cue: 'st', b: 1 }, { n: 'Wi-Fi', g: 'wifi', cue: 'wifi', b: 1 }, { n: 'CDNs', g: 'globe', cue: 'cdn', b: 1 }, { n: 'VPNs', g: 'lock', cue: 'vpn', b: 1 },
  { n: 'QoS', g: 'queue', cue: 'qos', b: 1 }, { n: 'Two TTLs', g: 'ttl', cue: 'ttl', b: 1 },
]
function JobMap({ A, P }) {
  const cols = P ? 3 : 4
  const tw = P ? 156 : 210, th = P ? 124 : 112, gx = P ? 10 : 10, gy = P ? 14 : 24
  const x0 = (Wd(P) - (cols * tw + (cols - 1) * gx)) / 2
  const rows = Math.ceil(JOBS.length / cols)
  const y0 = (Hd(P) - (rows * th + (rows - 1) * gy)) / 2
  return (
    <g>
      {JOBS.map((j, i) => {
        const x = x0 + (i % cols) * (tw + gx), y = y0 + Math.floor(i / cols) * (th + gy)
        const pop = A.b === j.b ? A.p(j.cue, 0.45, 0, backOut) : A.b > j.b ? 1 : 0
        if (pop <= 0.001) return <rect key={j.n} x={x} y={y} width={tw} height={th} rx="14" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" />
        const now = A.b === j.b
        const lines = wrapText(j.n, P ? 12 : 10)
        const sc = 0.85 + 0.15 * Math.min(1, pop)
        const cx = x + tw / 2, cy = y + th / 2
        const ix = P ? cx : x + 40, iy = P ? y + 42 : cy
        return (
          <g key={j.n} opacity={Math.min(1, pop) * (now ? 1 : 0.78)} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
            <rect x={x} y={y} width={tw} height={th} rx="14" fill="var(--surface)" stroke={now ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={now ? 2.5 : 1.5} />
            {j.g === 'router'
              ? <g transform={`translate(${ix} ${iy}) scale(0.62)`}><DevShape type="router" /></g>
              : j.g === 'fw' ? <g transform={`translate(${ix} ${iy}) scale(0.62) translate(${-ix} ${-iy})`}><Firewall x={ix} y={iy} label="" /></g>
              : <g transform={`translate(${ix} ${iy})`}><Glyph kind={j.g} c="var(--text-primary)" /></g>}
            {lines.map((l, k) => P
              ? <Txt key={l} x={cx} y={y + 88 + k * 22 - (lines.length - 1) * 8} s={19} w={800}>{l}</Txt>
              : <Txt key={l} x={x + 76} y={cy + 7 + (k - (lines.length - 1) / 2) * 24} s={20} w={800} anchor="start">{l}</Txt>)}
            <Txt x={x + tw - 10} y={P ? y + 22 : y + 24} s={P ? 19 : 17} w={700} anchor="end" fill="var(--text-secondary)">{`p.${i + 1}`}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ---------- physical vs virtual ----------

function PhysVirt({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { lx: 140, rx: 390, ty: 74, top: 104, rack: { x: 60, w: 160, y: 104, h: 196 }, host: { x: 284, w: 212, y: 104, h: 196 }, tagY: 352, qY: 410, apY: 560 }
    : { lx: 260, rx: 700, ty: 96, top: 128, rack: { x: 170, w: 180, y: 128, h: 230 }, host: { x: 570, w: 260, y: 128, h: 230 }, tagY: 410, qY: 440, apY: 480 }
  const intro = b === 0 ? 1 : b === 1 ? 1 - A.p('phys', 0.4) : 0
  const phys = b === 1 ? A.p('phys', 0.45, 0.2) : b > 1 ? 1 : 0
  const virt = b === 2 ? A.p('virt', 0.45) : b > 2 ? 1 : 0
  const titleL = intro > 0.5 ? 'General-purpose server' : 'Physical appliance'
  const titleR = intro > 0.5 ? 'Appliance' : 'Virtual appliance'
  const tLo = intro > 0.5 ? (b === 0 ? 1 : (intro - 0.5) * 2) : phys
  const tRo = intro > 0.5 ? (b === 0 ? 1 : (intro - 0.5) * 2) : virt
  const apps = ['Mail', 'Files', 'Web', 'Database']
  const R = L.rack, Hs = L.host
  const rackSlot = i => ({ x: R.x + 14, y: R.y + 20 + i * ((R.h - 30) / 4), w: R.w - 28, h: (R.h - 30) / 4 - 8 })
  const vmY = i => Hs.y + 12 + i * (P ? 44 : 50)
  const tags = b >= 3 ? (b === 3 ? A.p('ans', 0.8, 0.4, easeInOut) : 1) : 0
  const tagO = b === 3 ? A.p('clinic', 0.4) : b > 3 ? 1 : 0
  const tag2O = b === 3 ? A.p('site', 0.4) : b > 3 ? 1 : 0
  const cX = mix(P ? 170 : 410, L.lx, tags), sX = mix(P ? 370 : 560, L.rx, tags)
  const tY = mix(L.qY, L.tagY, tags)
  const minO = b === 2 ? A.p('min', 0.4) : b === 3 ? 1 - A.p('#3', 0.3) : 0
  const sameO = b === 4 ? A.p('same', 0.4) : 0
  const apO = b === 4 ? A.p('ap', 0.45, 0, backOut) : 0
  return (
    <g>
      <Txt x={L.lx} y={L.ty} s={P ? 19 : 22} w={900} o={tLo}>{titleL}</Txt>
      <Txt x={L.rx} y={L.ty} s={P ? 19 : 22} w={900} o={tRo}>{titleR}</Txt>
      {intro > 0 && (
        <g opacity={intro}>
          <Device type="server" x={L.lx} y={P ? 170 : 200} t={t} reduced={A.reduced} />
          {apps.map((a, i) => <Pill key={a} x={L.lx + (i % 2 ? 1 : -1) * (P ? 55 : 64)} y={(P ? 262 : 300) + Math.floor(i / 2) * (P ? 46 : 48)} text={a} s={P ? 19 : 20} o={A.p('gp', 0.35, 0.25 + i * 0.18)} />)}
          <g><Firewall x={L.rx} y={P ? 170 : 200} label="" /></g>
          <Pill x={L.rx} y={P ? 262 : 300} text={A.on('fw') ? 'Firewall only' : 'One job'} s={P ? 19 : 20} o={A.p('one', 0.4, 0.3)} c="var(--text-primary)" />
        </g>
      )}
      {phys > 0 && (
        <g opacity={phys}>
          {[0, 1, 2].map(i => <line key={i} x1={P ? 24 : 40} y1={R.y + 60 + i * 34} x2={mix(P ? 24 : 40, R.x, b === 1 ? A.p('cables', 0.6, i * 0.15) : 1)} y2={R.y + 60 + i * 34} stroke="var(--text-secondary)" strokeWidth="4" strokeLinecap="round" />)}
          <rect x={R.x} y={R.y} width={R.w} height={R.h} rx="8" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="3" />
          {[0, 1, 2, 3].map(i => { const s = rackSlot(i); return <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx="4" fill={i === 1 ? 'var(--surface)' : 'none'} stroke="var(--border)" strokeWidth="1.5" /> })}
          {(() => { const s = rackSlot(1); const k = b === 1 ? A.p('rack', 0.4, 0, backOut) : 1; return <g transform={`translate(0 ${-30 * (1 - Math.min(1, k))})`} opacity={Math.min(1, k)}><Firewall x={s.x + s.w / 2} y={s.y + s.h / 2} label="" /></g> })()}
        </g>
      )}
      {virt > 0 && (
        <g opacity={virt}>
          <rect x={Hs.x} y={Hs.y} width={Hs.w} height={Hs.h} rx="10" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="3" />
          <rect x={Hs.x + 12} y={Hs.y + Hs.h - 44} width={Hs.w - 24} height="32" rx="6" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
          <Txt x={Hs.x + Hs.w / 2} y={Hs.y + Hs.h - 21} s={19} w={700} fill="var(--text-secondary)">Server or cloud</Txt>
          {['Web VM', 'Database VM', 'Firewall VM'].map((v, i) => {
            const isFw = i === 2
            const o = isFw ? (b === 2 ? A.p('vm', 0.4, 0, backOut) : 1) : (b === 2 ? A.p('virt', 0.4, 0.2 + i * 0.15) : 1)
            return (
              <g key={v} opacity={Math.min(1, o)}>
                <rect x={Hs.x + 16} y={vmY(i)} width={Hs.w - 32} height={P ? 36 : 40} rx="6" fill={isFw ? 'var(--surface)' : 'none'} stroke={isFw ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={isFw ? 2.5 : 1.5} strokeDasharray="6 4" />
                <Txt x={Hs.x + Hs.w / 2} y={vmY(i) + (P ? 25 : 27)} s={19} w={isFw ? 900 : 700} fill={isFw ? 'var(--text-primary)' : 'var(--text-secondary)'}>{v}</Txt>
              </g>
            )
          })}
          {(b > 2 || A.on('cloud')) && <g opacity={b === 2 ? A.p('cloud', 0.4) : 1} transform={`translate(${Hs.x + Hs.w - 6} ${Hs.y + 2}) scale(0.55)`}><DevShape type="cloud" /></g>}
        </g>
      )}
      <Pill x={L.rx} y={L.tagY} text="Ready in minutes" s={P ? 19 : 20} o={minO} c="var(--text-primary)" />
      {tagO > 0 && (
        <g>
          <Pill x={cX} y={tY} text="Clinic" s={P ? 19 : 20} o={tagO} c="var(--text-primary)" />
          <Pill x={sX} y={tY} text="Booking site" s={P ? 19 : 20} o={tag2O} c="var(--text-primary)" />
          {b === 3 && <><Qmark x={cX} y={tY - 44} s={0.6} o={tagO * (1 - A.p('ans', 0.3))} /><Qmark x={sX} y={tY - 44} s={0.6} o={tag2O * (1 - A.p('ans', 0.3))} /></>}
          {(b > 3 || (b === 3 && A.on('ans', 1.2))) && <><Check x={cX + (P ? 52 : 58)} y={tY - 6} o={b === 3 ? A.p('ans', 0.3, 1.2) : 1} /><Check x={sX + (P ? 84 : 90)} y={tY - 6} o={b === 3 ? A.p('ans', 0.3, 1.2) : 1} /></>}
        </g>
      )}
      {sameO > 0 && <Pill x={P ? 270 : 480} y={P ? 420 : 250} text={P ? 'Same job, same rules' : 'Same job'} s={P ? 19 : 20} o={sameO} c="var(--text-primary)" />}
      {!P && sameO > 0 && <Pill x={480} y={292} text="Same rules" s={20} o={A.p('same', 0.4, 0.3)} c="var(--text-primary)" />}
      {apO > 0 && (
        <g opacity={Math.min(1, apO)}>
          <Appl x={P ? 130 : 330} y={L.apY} kind="wifi" s={0.8} />
          <Txt x={P ? 180 : 380} y={L.apY - 4} s={P ? 19 : 20} w={800} anchor="start">Access point: always physical</Txt>
          <Txt x={P ? 180 : 380} y={L.apY + 22} s={P ? 19 : 19} w={600} anchor="start" fill="var(--text-secondary)" o={A.p('radio', 0.4)}>It needs a real radio</Txt>
        </g>
      )}
    </g>
  )
}

// ---------- router vs switch, and what's inside a home router ----------

function HomeRouter({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { net1: { cx: 270, cy: 190, rx: 220, ry: 135 }, pcs: [[150, 120], [270, 110], [390, 120]], sw: [270, 245], rt: [270, 395], net2: { cx: 270, cy: 560, rx: 220, ry: 80 }, srv: [380, 560], macP: [270, 330], ipP: [270, 455],
        home: [270, 180], parts: [[110, 380], [270, 380], [430, 380], [180, 545], [360, 545]] }
    : { net1: { cx: 245, cy: 260, rx: 205, ry: 165 }, pcs: [[135, 190], [245, 170], [355, 190]], sw: [245, 320], rt: [520, 320], net2: { cx: 790, cy: 300, rx: 150, ry: 150 }, srv: [790, 300], macP: [245, 470], ipP: [520, 470],
        home: [480, 160], parts: [[140, 380], [310, 380], [480, 380], [650, 380], [820, 380]] }
  const netO = b <= 1 ? 1 : b === 2 ? 1 - A.p('home', 0.45) : 0
  const swO = 1
  const rtO = b === 1 ? A.p('rt', 0.4, 0, backOut) : b > 1 ? 1 : 0
  const homeO = b === 2 ? A.p('home', 0.45, 0, backOut) : b === 3 ? 1 : b === 4 ? 1 - A.p('biz', 0.5) : 0
  const openP = b === 3 ? A.p('open', 0.5, 0, easeInOut) : b > 3 ? 1 : 0
  const parts = [
    { k: 'r', name: 'Router', draw: (x, y) => <Device type="router" x={x} y={y} s={0.9} /> },
    { k: 's', name: 'Switch', draw: (x, y) => <Device type="switch" x={x} y={y} s={0.8} t={t} reduced={A.reduced} /> },
    { k: 'ap', name: 'Access point', draw: (x, y) => <Appl x={x} y={y} kind="wifi" s={0.9} /> },
    { k: 'fw', name: 'Firewall', draw: (x, y) => <Firewall x={x} y={y} label="" /> },
    { k: 'modem', name: 'Modem', draw: (x, y) => <Appl x={x} y={y} kind="modem" s={0.9} /> },
  ]
  const sep = b === 4 ? A.p('sep', 0.5) : 0
  const big = b === 4 ? A.p('bigger', 0.5, 0, backOut) : 0
  const merge = b === 4 ? A.p('l3', 0.8, 0, easeInOut) : 0
  const H = L.home
  return (
    <g>
      {netO > 0 && (
        <g opacity={netO}>
          <ellipse cx={L.net1.cx} cy={L.net1.cy} rx={L.net1.rx} ry={L.net1.ry} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 8" opacity={swO} />
          <Txt x={P ? 66 : L.net1.cx} y={P ? 252 : L.net1.cy + L.net1.ry - 16} s={P ? 19 : 20} w={700} anchor={P ? 'start' : 'middle'} fill="var(--text-secondary)" o={swO}>Network 1</Txt>
          {L.pcs.map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={L.sw[0]} y2={L.sw[1]} stroke="var(--text-secondary)" strokeWidth="3" opacity={0.55 * swO} /><Device type="pc" x={x} y={y} s={0.75} o={swO} /></g>)}
          <Device type="switch" x={L.sw[0]} y={L.sw[1]} t={t} reduced={A.reduced} o={swO} glow={b === 0 ? bump(A.since('within'), 1.2) : 0} />
          <Pill x={L.macP[0]} y={L.macP[1]} text="Switch: MAC addresses" s={P ? 19 : 20} o={b === 0 ? A.p('mac', 0.4) : 1} c="var(--text-primary)" />
          {rtO > 0 && (
            <g opacity={Math.min(1, rtO)}>
              <line x1={L.sw[0]} y1={L.sw[1]} x2={L.rt[0]} y2={L.rt[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
              <line x1={L.rt[0]} y1={L.rt[1]} x2={L.srv[0]} y2={L.srv[1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.55" />
              <ellipse cx={L.net2.cx} cy={L.net2.cy} rx={L.net2.rx} ry={L.net2.ry} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 8" />
              <Txt x={P ? 150 : L.net2.cx} y={P ? L.net2.cy + 8 : L.net2.cy + L.net2.ry - 16} s={P ? 19 : 20} w={700} fill="var(--text-secondary)">Network 2</Txt>
              <Device type="server" x={L.srv[0]} y={L.srv[1]} s={0.7} t={t} reduced={A.reduced} />
              <Device type="router" x={L.rt[0]} y={L.rt[1]} glow={b === 1 ? bump(A.since('door'), 1.2) : 0} />
              <Pill x={L.ipP[0]} y={L.ipP[1]} text="Router: IP addresses" s={P ? 19 : 20} o={b === 1 ? A.p('ip', 0.4) : 1} c="var(--text-primary)" />
              {b === 1 && <Burst x={L.rt[0]} y={L.rt[1]} s={A.since('door')} r={34} reduced={A.reduced} />}
            </g>
          )}
        </g>
      )}
      {homeO > 0 && (
        <g opacity={Math.min(1, homeO)}>
          {[-1, 1].map(d => <line key={d} x1={H[0] + d * (P ? 100 : 110)} y1={H[1] - 40} x2={H[0] + d * (P ? 120 : 130)} y2={H[1] - 90} stroke="var(--text-secondary)" strokeWidth="5" strokeLinecap="round" />)}
          <rect x={H[0] - (P ? 150 : 170)} y={H[1] - 45 - 25 * openP} width={P ? 300 : 340} height={95} rx="16" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray={openP > 0.5 ? '10 8' : undefined} />
          <Txt x={H[0]} y={H[1] + 12 - 25 * openP} s={P ? 26 : 30} w={900}>Home router</Txt>
          {[0, 1, 2, 3].map(i => <circle key={i} cx={H[0] - 45 + i * 30} cy={H[1] + 32 - 25 * openP} r="4" fill="var(--success)" opacity={A.reduced ? 0.8 : 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}
          {b === 2 && <Qmark x={H[0] + (P ? 150 : 170)} y={H[1] - 55} s={0.9 * A.p('inside', 0.4, 0, backOut)} o={A.p('inside', 0.3)} />}
        </g>
      )}
      {b >= 3 && parts.map((pt, i) => {
        const pop = b === 3 ? A.p(pt.k, 0.45, 0, backOut) : 1
        if (merge > 0 && i <= 1) return null
        const [tx, ty] = L.parts[i]
        const x = mix(H[0], tx, Math.min(1, pop)), y = mix(H[1], ty, Math.min(1, pop))
        const s = 1 + 0.12 * Math.min(1, big)
        return (
          <g key={pt.k} opacity={Math.min(1, pop * 1.5) * (1 - merge)}>
            {sep > 0 && <rect x={tx - (P ? 70 : 76)} y={ty - 52} width={P ? 140 : 152} height="140" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={sep} />}
            {b === 3 && <line x1={H[0]} y1={H[1] + 26} x2={x} y2={y - 40} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 7" opacity={0.6 * (1 - A.p('#4', 0.4))} />}
            <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{pt.draw(x, y)}</g>
            <Txt x={x} y={y + 64} s={P ? 19 : 20} w={800}>{pt.name}</Txt>
          </g>
        )
      })}
      {b === 4 && <Pill x={P ? 270 : 480} y={P ? 120 : 160} text="Business: one box per job" s={P ? 20 : 22} o={A.p('sep', 0.4, 0.2) * (1 - merge)} c="var(--text-primary)" />}
      {merge > 0 && (() => {
        // the router and switch tiles slide together into one box: the layer 3 switch
        const mx = P ? 270 : 480, my = L.parts[0][1]
        const rx = mix(L.parts[0][0], mx - 40, merge), sx = mix(L.parts[1][0], mx + 40, merge)
        const ry = mix(L.parts[0][1], my, merge), sy = mix(L.parts[1][1], my, merge)
        const tileO = clamp((merge - 0.6) / 0.4)
        return (
          <g>
            <rect x={mx - 120} y={my - 52} width="240" height="140" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" opacity={tileO} />
            <Device type="router" x={rx} y={ry} s={0.75} />
            <Device type="switch" x={sx} y={sy} s={0.7} t={t} reduced={A.reduced} />
            <Txt x={mx} y={my + 64} s={P ? 20 : 21} w={900} o={tileO}>Layer 3 switch</Txt>
            <Txt x={mx} y={my + (P ? 112 : 104)} s={19} w={700} fill="var(--text-secondary)" o={A.p('sws', 0.35)}>switches inside each network</Txt>
            <Txt x={mx} y={my + (P ? 140 : 130)} s={19} w={700} fill="var(--text-secondary)" o={A.p('rts', 0.35)}>+ routes between them</Txt>
          </g>
        )
      })()}
    </g>
  )
}

// ---------- firewall rules ----------

const RULES = [
  { n: '1', act: 'Allow', port: 'TCP 443', to: 'Web server' },
  { n: '2', act: 'Allow', port: 'IPsec', to: 'VPN gateway' },
  { n: '3', act: 'Deny', port: 'Any', to: 'Records' },
]
function FwRules({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { net: [80, 130], fw: [250, 130], bk: [110, 275], rec: [270, 275], pc: [430, 275], tab: { x: 28, y: 358, w: 484, rh: 50 }, cols: [48, 82, 196, 320] }
    : { net: [80, 250], fw: [235, 250], bk: [410, 140], rec: [410, 290], pc: [410, 430], tab: { x: 528, y: 96, w: 404, rh: 52 }, cols: [548, 580, 680, 795] }
  const T = L.tab
  const rowY = i => T.y + 62 + i * T.rh
  const tableO = b === 0 ? A.p('rules', 0.4) : b === 5 ? 1 - A.p('#5', 0.4) : b === 6 ? 0 : 1
  const impO = b === 4 ? A.p('inv', 0.45, 0, backOut) : b > 4 ? 1 : 0
  // which rule row is lit (scanning top-down) for each packet
  const scan = (cue, upto, d = 0.28) => { const s = A.since(cue); if (!(s >= 0)) return -1; return Math.min(upto, Math.floor(s / d)) }
  let lit = -1, litBad = false, litOk = false, scanning = -1, noMatch = 0
  if (b === 1 && A.on('r1')) { lit = 0; litOk = A.on('ok') }
  if (b === 2 && A.on('p445')) { if (A.on('r3')) { lit = 2; litBad = true; noMatch = 2 } else if (A.on('s2')) { scanning = 1; noMatch = 1 } else if (A.on('s1')) { scanning = 0; noMatch = 0 } }
  if (b === 3 && A.on('none')) { const s = scan('none', 3, 0.35); scanning = s < 3 ? s : -1; noMatch = Math.min(s, 3) }
  if (b === 4) { noMatch = 3; if (A.on('imp')) { lit = 3; litBad = true } else scanning = 3 }
  // packets
  const fwIn = [L.fw[0] - (P ? 80 : 96), L.fw[1]]
  const inPath = (cue, delay = 0) => along([L.net, fwIn], A.p(cue, 0.9, delay, easeInOut))
  let pkt = null
  if (b === 1) {
    const pos = A.on('ok') ? along([fwIn, L.fw, L.bk], A.p('ok', 0.9, 0.2, easeInOut)) : inPath('pkt1')
    pkt = { pos, t: 'TCP 443', o: A.p('pkt1', 0.3) * (A.since('ok') > 1.3 ? 1 - clamp((A.since('ok') - 1.3) / 0.4) : 1), ok: A.on('ok') }
  }
  if (b === 2) pkt = { pos: inPath('pkt2'), t: 'TCP 445', o: A.p('pkt2', 0.3) * (A.on('deny') ? 1 - A.p('deny', 0.5, 0.4) : 1), bad: A.on('deny'), sh: shake(A.since('deny')) }
  if (b === 3) pkt = { pos: inPath('pkt3'), t: 'TCP 3389', o: A.p('pkt3', 0.3), q: A.on('none', 1.2) }
  if (b === 4) pkt = { pos: A.on('imp') ? along([fwIn, [fwIn[0], fwIn[1] + (P ? 0 : 0)]], 1) : fwIn, t: 'TCP 3389', o: 1 - A.p('drop', 0.5, 0.3), bad: A.on('drop'), sh: shake(A.since('drop')) }
  // stateful / stateless (beat 5)
  const st = b === 5
  const stO = st ? A.p('st', 0.4) : 0
  const slP = st ? A.p('sl', 0.4) : 0
  const outPos = st ? along([L.pc, L.fw, L.net], A.p('ask', 1.2, 0.3, easeInOut)) : null
  const repPos = st ? along([L.net, L.fw, L.pc], A.p('rep', 1.1, -0.4, easeInOut)) : null
  const rep2 = st ? along([L.net, [L.fw[0] - (P ? 64 : 74), L.fw[1]]], A.p('alone', 0.8, -0.6, easeInOut)) : null
  const devO = 1
  const fwGlow = b === 0 ? bump(A.since('edge'), 1.2) : 0
  const cards = [
    { k: 'ngfw', t: 'Next-generation firewall', s: 'Knows the app and the user' },
    { k: 'waf', t: 'Web application firewall', s: 'Guards one website' },
    { k: 'host', t: 'Host-based firewall', s: 'Runs on one computer' },
  ]
  return (
    <g>
      <g opacity={devO}>
        {[['net', 'fw'], ['fw', 'bk'], ['fw', 'rec'], ['fw', 'pc']].map(([a, c]) => <line key={a + c} x1={L[a][0]} y1={L[a][1]} x2={L[c][0]} y2={L[c][1]} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.5" />)}
        <Device type="cloud" x={L.net[0]} y={L.net[1]} s={P ? 0.75 : 0.9} label="Internet" fs={P ? 19 : 20} />
        {fwGlow > 0 && <rect x={L.fw[0] - 44} y={L.fw[1] - 34} width="88" height="68" rx="12" fill="var(--warning)" opacity={0.3 * fwGlow} />}
        <Firewall x={L.fw[0]} y={L.fw[1]} label="Firewall" />
        <Device type="server" x={L.bk[0]} y={L.bk[1]} s={0.68} t={t} reduced={A.reduced} label="Web server" fs={P ? 19 : 19} glow={b === 1 ? bump(A.since('ok') - 0.8, 1) : 0} glowColor="var(--success)" />
        <Device type="server" x={L.rec[0]} y={L.rec[1]} s={0.68} t={t} reduced={A.reduced} label="Records" fs={P ? 19 : 19} />
        <Device type="pc" x={L.pc[0]} y={L.pc[1]} s={0.75} label="Front desk" fs={P ? 19 : 19} glow={st ? bump(A.since('st'), 1) : 0} />
      </g>
      {tableO > 0 && (
        <g opacity={tableO}>
          <Txt x={T.x + 14} y={T.y + 18} s={P ? 19 : 19} w={800} anchor="start" fill="var(--text-secondary)">Rules</Txt>
          <Txt x={T.x + T.w - 14} y={T.y + 18} s={P ? 19 : 19} w={800} anchor="end" fill="var(--text-secondary)" o={b === 0 ? A.p('top', 0.4) : 1}>read top-down ↓</Txt>
          {[...RULES, { n: '·', act: 'Deny', port: 'Anything else', to: '', imp: true }].map((r, i) => {
            const y = rowY(i)
            const o = r.imp ? impO : (b === 0 ? A.p('rules', 0.35, 0.25 + i * 0.2) : 1)
            if (o <= 0.001) return null
            const on = lit === i
            const bad = on && (litBad || (r.imp && b >= 4))
            const good = on && litOk
            const sc = scanning === i && !on
            const miss = !on && !r.imp && i < noMatch && (b === 2 || b === 3 || b === 4)
            return (
              <g key={r.n} opacity={Math.min(1, o)}>
                <rect x={T.x} y={y - T.rh / 2 - 4} width={T.w} height={T.rh - 6} rx="8" fill={on ? tint(bad ? 'var(--error)' : 'var(--accent-blue)', 30) : 'var(--surface)'} stroke={on ? (bad ? 'var(--error)' : 'var(--text-primary)') : sc ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={on || sc ? 2.5 : 1.5} strokeDasharray={r.imp || sc ? '7 5' : undefined} opacity={miss ? 0.55 : 1} />
                {!good && !bad && <Txt x={L.cols[0]} y={y + 4} s={P ? 19 : 20} w={900} anchor="middle">{r.n}</Txt>}
                <Txt x={L.cols[1]} y={y + 4} s={P ? 19 : 20} w={800} anchor="start">{r.act}</Txt>
                <Txt x={L.cols[2]} y={y + 4} s={P ? 19 : 20} w={700} anchor="start" mono={!r.imp}>{r.port}</Txt>
                <Txt x={L.cols[3]} y={y + 4} s={P ? 19 : 20} w={700} anchor="start" fill="var(--text-secondary)">{miss && b === 3 ? 'no match' : r.to}</Txt>
                {good && <Check x={L.cols[0]} y={y - 3} o={A.p('ok', 0.3)} s={P ? 1 : 0.85} />}
                {bad && <Check x={L.cols[0]} y={y - 3} o={1} s={P ? 1 : 0.85} bad />}
                {r.imp && <Txt x={T.x + T.w / 2} y={y + T.rh / 2 + 18} s={P ? 19 : 19} w={700} fill="var(--purple-text)">the implicit deny</Txt>}
              </g>
            )
          })}
          {b === 1 && <Pill x={T.x + T.w / 2} y={rowY(3) + 16} text="First match wins" s={P ? 19 : 20} o={A.p('wins', 0.4) * (1 - A.p('pkt1', 0.3))} c="var(--text-primary)" />}
        </g>
      )}
      {pkt && (
        <g transform={`translate(${pkt.sh || 0} 0)`}>
          <Pkt x={pkt.pos[0]} y={pkt.pos[1]} t={pkt.t} o={pkt.o} c={pkt.bad ? 'var(--error)' : 'var(--accent-blue)'} />
          {pkt.bad && <XBadge x={pkt.pos[0]} y={pkt.pos[1] - 44} o={pkt.o} />}
          {pkt.q && <Qmark x={pkt.pos[0]} y={pkt.pos[1] - 48} s={0.6} o={A.p('none', 0.3, 1.2)} />}
        </g>
      )}
      {st && (
        <g>
          <Pkt x={outPos[0]} y={outPos[1]} t="Request" o={A.p('ask', 0.3, 0.3) * (1 - A.p('rem', 0.3, 0.6))} c="var(--accent-blue)" />
          <Pill x={L.fw[0] + (P ? 110 : 0)} y={P ? L.fw[1] - 6 : L.fw[1] + 70} text={slP > 0.5 ? 'Stateless' : 'Stateful'} s={P ? 19 : 20} o={stO} c="var(--text-primary)" anchor={P ? 'start' : 'middle'} />
          <g opacity={A.p('rem', 0.4) * (1 - slP)}>
            <rect x={P ? 40 : 60} y={P ? 400 : 330} width={P ? 460 : 300} height="78" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <Txt x={P ? 60 : 78} y={P ? 432 : 362} s={P ? 19 : 19} w={800} anchor="start" fill="var(--text-secondary)">Remembers</Txt>
            <Txt x={P ? 60 : 78} y={P ? 462 : 392} s={P ? 19 : 19} w={800} anchor="start" mono>Front desk ↔ web :443</Txt>
          </g>
          <Pkt x={repPos[0]} y={repPos[1]} t="Reply" o={A.p('rep', 0.3, -0.4) * (1 - slP)} c="var(--success)" />
          {A.on('rep', 0.6) && slP < 1 && <Check x={L.pc[0] + (P ? 0 : 54)} y={L.pc[1] - (P ? 58 : 0)} o={A.p('rep', 0.3, 0.6) * (1 - slP)} />}
          {slP > 0 && (
            <g opacity={slP}>
              <Pkt x={rep2[0]} y={rep2[1]} t="Reply" o={A.p('alone', 0.3, -0.6)} c="var(--error)" />
              {A.on('alone', 0.3) && <XBadge x={rep2[0]} y={rep2[1] - 44} o={A.p('alone', 0.3, 0.3)} />}
              <rect x={P ? 40 : 60} y={P ? 400 : 330} width={P ? 460 : 300} height="78" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={A.p('own', 0.4)} />
              <Txt x={P ? 60 : 78} y={P ? 432 : 362} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('own', 0.4)}>Needs its own rule:</Txt>
              <Txt x={P ? 60 : 78} y={P ? 462 : 392} s={19} w={800} anchor="start" mono o={A.p('own', 0.4)}>Allow replies inbound</Txt>
            </g>
          )}
        </g>
      )}
      {b === 6 && (() => {
        // three short scenes that clear before the next: NGFW (same port, two apps), WAF (a SQL injection stopped), host-based
        const ng = Math.min(1, A.p('ngfw', 0.45, 0, backOut)) * (1 - A.p('waf', 0.4)), wf = Math.min(1, A.p('waf', 0.45, 0, backOut)) * (1 - A.p('host', 0.4)), hs = Math.min(1, A.p('host', 0.45, 0, backOut))
        const hpos = P ? [L.pc[0] + 52, L.pc[1] - 30] : [L.pc[0] + 66, L.pc[1]]
        const sqlP = A.p('sql', 1.0, 0, easeInOut)
        // the side stage: desktop uses the empty right half, phone the empty band under the map
        const Q = P ? { x: 20, y: 352, w: 500, h: 300, fw: 330, fy: 520, sv: 462, in: 150 } : { x: 478, y: 84, w: 450, h: 400, fw: 740, fy: 300, sv: 878, in: 596 }
        return (
          <g>
            {[[ng, 'Next-generation firewall', 'sees the app and the user', 'Firewall'], [wf, 'Web application firewall', 'guards one website', 'WAF']].map(([o, h1, h2, fwLab], pi) => o > 0.001 && (
              // each fancier firewall gets its own small stage in the empty half of the frame, so nothing lands on the map's labels
              <g key={pi} opacity={o}>
                <rect x={Q.x} y={Q.y} width={Q.w} height={Q.h} rx="16" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" opacity="0.9" />
                <Txt x={Q.x + Q.w / 2} y={Q.y + 36} s={P ? 20 : 21} w={900}>{h1}</Txt>
                <Txt x={Q.x + Q.w / 2} y={Q.y + 64} s={19} w={700} fill="var(--text-secondary)">{h2}</Txt>
                <line x1={Q.x + 24} y1={Q.fy} x2={Q.sv} y2={Q.fy} stroke="var(--text-secondary)" strokeWidth="3" opacity="0.4" />
                <Firewall x={Q.fw} y={Q.fy} label="" />
                <Txt x={Q.fw} y={Q.fy + 50} s={19} w={800}>{fwLab}</Txt>
                <Device type="server" x={Q.sv} y={Q.fy} s={0.7} label={pi ? 'Booking site' : 'Web server'} fs={19} />
              </g>
            ))}
            {ng > 0.001 && (
              <g opacity={ng}>
                <Pkt x={mix(Q.in, Q.sv - 30, A.p('allow', 1.0, 0, easeInOut))} y={Q.fy - 46} t="Booking · 443" w={P ? 150 : 156} c="var(--accent-blue)" o={A.p('ngfw', 0.3, 0.3) * (1 - A.p('allow', 0.3, 1.0))} />
                <Txt x={mix(Q.in, Q.sv - 30, A.p('allow', 1.0, 0, easeInOut))} y={Q.fy - 76} s={19} w={700} fill="var(--text-secondary)" o={A.p('ngfw', 0.3, 0.6) * (1 - A.p('allow', 0.3, 1.0))}>User: dana</Txt>
                {A.on('allow', 0.9) && <Check x={Q.sv + 40} y={Q.fy - 40} o={A.p('allow', 0.3, 0.9)} />}
                <g transform={`translate(${shake(A.since('blk'))} 0)`}>
                  <Pkt x={Q.in} y={Q.fy + 48} t="File share · 443" w={P ? 170 : 176} c={A.on('blk') ? 'var(--error)' : 'var(--accent-blue)'} o={A.p('ngfw', 0.3, 0.8)} />
                  {A.on('blk') && <XBadge x={Q.in} y={Q.fy + 8} o={A.p('blk', 0.3)} />}
                </g>
              </g>
            )}
            {wf > 0.001 && (
              <g opacity={wf}>
                {A.on('sql') && <Pkt x={mix(Q.x - 40, Q.in, sqlP)} y={Q.fy - 46} t="' OR 1=1 --" w={128} c={sqlP >= 1 ? 'var(--error)' : 'var(--warning)'} o={Math.min(1, sqlP * 4)} />}
                {sqlP >= 1 && <XBadge x={Q.in + 82} y={Q.fy - 46} o={A.p('sql', 0.3, 1.0)} />}
                <Txt x={Q.x + Q.w / 2} y={Q.y + Q.h - 26} s={19} w={800} fill="var(--warning)" o={A.p('sql', 0.4, 0.9)}>Blocked: SQL injection</Txt>
              </g>
            )}
            <g opacity={hs}>
              <g transform={`translate(${hpos[0]} ${hpos[1]}) scale(0.55) translate(${-hpos[0]} ${-hpos[1]})`}><Firewall x={hpos[0]} y={hpos[1]} label="" /></g>
              <Txt x={P ? hpos[0] - 30 : hpos[0] + 26} y={P ? hpos[1] - 26 : hpos[1] + 7} s={19} w={800} anchor={P ? 'middle' : 'start'}>Host-based</Txt>
              <Pill x={P ? 270 : hpos[0] + 26} y={P ? 430 : hpos[1] + 48} anchor={P ? 'middle' : 'start'} text="Still protected on café Wi-Fi" s={19} o={A.p('any', 0.4)} c="var(--text-primary)" />
            </g>
          </g>
        )
      })()}
    </g>
  )
}

registerAnims({
  'path-open': PathOpen,
  'path-final': PathFinal,
  'title-12': Title12,
  'job-map': JobMap,
  'phys-virt': PhysVirt,
  'home-router': HomeRouter,
  'fw-rules': FwRules,
})
