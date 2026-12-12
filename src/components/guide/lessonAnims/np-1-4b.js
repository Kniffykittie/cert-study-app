'use client'
// Chapter 1.4 video scenes, file b: Part 1, the IP types and remote access. Source of truth: docs/video-plans/network-plus-1-4.md
// (APPROVED v3), sections P1-8 … P1-11:
// - `proto-field` (P1 proto-field): the IP header's protocol field and the five-row IP types table (PacketBar)
// - `tcp-udp-pick` (P1 tcp-udp): four reasons, two bins, the UDP set and the memory aid
// - `ping-fail` (P1 ping-fail): ICMP's messages and the ping that times out while the website loads
// - `remote-doors` (P1 remote-access): Telnet 23, SSH 22 (+ SFTP), RDP 3389, VNC, and Dana's management policy (DoorBuilding)
// Colours: red only for a real fault (the exposed Telnet password); a blocked probe is the neutral ✕; amber = mix-up / trap.
// TCP / UDP / ICMP are told apart by shape (TCP square-edged, UDP rounded, ICMP dashed), never by layer colours.
import { KIT, registerAnims, backOut, easeInOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Tube, KeyIcon, Person, LockBadge, partial } from '@/components/guide/lessonAnims/np-1-3'
import { PacketBar, DoorBuilding, DoorGlyph, doorGeo, LabStrip } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, Pill, Check, Arrow, Burst, XBadge, Qmark, tint, clamp, mix, bump, shake, typed, along } = KIT

const lin = x => x
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
// a thing shown until beat `end` starts
const until = (A, end, d = 0.4) => 1 - A.p('#' + end, d)
// fade in on `inKey`, out on `outKey`
const span = (A, inKey, outKey, d = 0.4, dOut = 0.4) => A.p(inKey, d) * (outKey ? 1 - A.p(outKey, dOut) : 1)
// the latest fired value of a cue-driven sequence: events [[cueKey, value, crossfade seconds?]] in time order
function stateAt(A, events, init) {
  let cur = init, prev = init, k = 1
  for (const [key, v, d = 0.35] of events) {
    const p = A.p(key, d)
    if (p <= 0) break
    prev = cur; cur = v; k = p
  }
  return { cur, prev, k }
}

// mono text that keeps spaces
function Mono({ x, y, s = 19, w = 700, fill = 'var(--text-primary)', anchor = 'start', o = 1, children }) {
  if (o <= 0.001) return null
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{children}</text>
}

// A protocol chip: TCP = square-edged, UDP = rounded, ICMP = dashed outline, plain = soft corners.
function PChip({ x, y, w, h = 36, text, shape = 'plain', o = 1, glow = 0, s = 1, mono, fs = 19, strike = 0, dim = 0 }) {
  if (o <= 0.001) return null
  const rx = shape === 'tcp' ? 3 : shape === 'udp' ? h / 2 : 8
  const W = w || Math.round(String(text).length * fs * (mono ? 0.6 : 0.56) + 28)
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj={`chip ${text}`}>
      {glow > 0.001 && <rect x={-W / 2 - 7} y={-h / 2 - 7} width={W + 14} height={h + 14} rx={rx + 6} fill="var(--warning)" opacity={0.35 * glow} />}
      <rect x={-W / 2} y={-h / 2} width={W} height={h} rx={rx} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray={shape === 'icmp' ? '7 5' : undefined} opacity={1 - 0.5 * dim} />
      <Txt x={0} y={fs * 0.36} s={fs} w={800} mono={mono} o={1 - 0.5 * dim}>{text}</Txt>
      {strike > 0.001 && <line x1={-W / 2 + 8} y1={0} x2={-W / 2 + 8 + (W - 16) * clamp(strike)} y2={0} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}

// a terminal / app window with a title bar
function Win({ x, y, w, h, title, o = 1, children, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={title || 'window'}>
      {glow > 0.001 && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="14" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <rect x={x} y={y} width={w} height="26" rx="10" fill={tint('var(--text-secondary)', 26)} />
      <rect x={x} y={y + 14} width={w} height="12" fill={tint('var(--text-secondary)', 26)} />
      {[0, 1, 2].map(i => <circle key={i} cx={x + 16 + i * 14} cy={y + 13} r="4" fill="var(--text-secondary)" opacity="0.6" />)}
      {title && <Txt x={x + 62} y={y + 19} s={19} w={700} anchor="start" fill="var(--text-primary)">{title}</Txt>}
      {children}
    </g>
  )
}

// an envelope; open 0..1 lifts the flap; seal = a wax seal on the flap; glint 0..1 = a sparkle on the seal
function Envelope({ x, y, s = 1, o = 1, open = 0, seal = 1, glint = 0 }) {
  if (o <= 0.001) return null
  const fy = mix(0, -26, clamp(open))
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="envelope">
      <rect x="-30" y="-20" width="60" height="40" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d={`M -30 -20 L 0 ${2 + fy} L 30 -20`} fill={open > 0.5 ? 'none' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      {seal > 0.001 && <circle cx="0" cy={fy + 2} r="8" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="2" opacity={seal} />}
      {glint > 0.001 && [0, 60, 120, 180, 240, 300].map(a => {
        const c = Math.cos((a * Math.PI) / 180), sn = Math.sin((a * Math.PI) / 180)
        return <line key={a} x1={c * 12} y1={fy + 2 + sn * 12} x2={c * (12 + 9 * glint)} y2={fy + 2 + sn * (12 + 9 * glint)} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" opacity={glint} />
      })}
    </g>
  )
}

// ====================================================================================================================
// P1-8 · proto-field — Under the ports
// ====================================================================================================================
// Payload contents drawn inside a rect: 'tcp' | 'udp' (a header with two port fields) | 'icmp' (dashed, no ports) | 'q'
function Payload({ kind, r, o = 1, P }) {
  if (o <= 0.001 || !kind || kind === 'empty') return null
  if (kind === 'q') return <Qmark x={r.x + r.w / 2} y={r.y + r.h / 2} o={o} s={0.9} />
  const ix = r.x + 8, iy = r.y + 7, iw = r.w - 16, ih = r.h - 14
  const shape = kind === 'tcp' ? 3 : kind === 'udp' ? 16 : 8
  const side = iw > 300
  const title = kind === 'tcp' ? 'TCP header' : kind === 'udp' ? 'UDP header' : 'ICMP message'
  const boxes = kind !== 'icmp'
  return (
    <g opacity={o} data-obj={title}>
      <rect x={ix} y={iy} width={iw} height={ih} rx={shape} fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray={kind === 'icmp' ? '7 5' : undefined} />
      {side
        ? <Txt x={ix + 16} y={iy + ih / 2 + 7} s={19} w={800} anchor="start">{title}</Txt>
        : <Txt x={ix + iw / 2} y={iy + (boxes ? 22 : ih / 2 - 4)} s={19} w={800}>{title}</Txt>}
      {boxes && ['src port', 'dst port'].map((t, i) => {
        const bw = side ? 118 : (iw - 30) / 2
        const bx = side ? ix + iw - 12 - (2 - i) * (bw + 8) + 8 : ix + 10 + i * (bw + 10)
        const by = side ? iy + ih / 2 - 16 : iy + ih - 36
        return (
          <g key={t}>
            <rect x={bx} y={by} width={bw} height="30" rx={kind === 'udp' ? 12 : 3} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <Txt x={bx + bw / 2} y={by + 21} s={19} w={700}>{t}</Txt>
          </g>
        )
      })}
      {!boxes && <Txt x={side ? ix + iw - 16 : ix + iw / 2} y={side ? iy + ih / 2 + 7 : iy + ih / 2 + 20} s={19} w={700} anchor={side ? 'end' : 'middle'} fill="var(--text-secondary)">no port fields</Txt>}
    </g>
  )
}

function ProtoField({ A, P, scene }) {
  const V = scene.visual
  const T = V.table
  const b = A.b
  // what sits in the payload, and the protocol field's value
  const content = stateAt(A, [['ports', 'tcp'], ['udp', 'udp'], ['things', 'q'], ['six', 'tcp'], ['seventeen', 'udp'], ['one', 'icmp']], 'empty')
  const value = stateAt(A, [['cargo', '?', 0.6], ['six', '6'], ['seventeen', '17'], ['one', '1']], '')
  let kind = content.cur, prevKind = content.prev, kk = content.k
  let val = value.cur
  let valTyped = value.cur === '?' && value.prev === '' ? value.k : 1
  // b3 «packets»: the field flashes 6 → 17 → 1 (with its payload)
  let flash = 0
  if (b === 3 && A.on('packets')) {
    const s = A.since('packets')
    const seq = [['6', 'tcp'], ['17', 'udp'], ['1', 'icmp']]
    const i = A.reduced ? 2 : Math.min(2, Math.floor(s / 0.22))
    val = seq[i][0]; kind = seq[i][1]; prevKind = kind; kk = 1
    flash = A.reduced ? 1 : clamp(1 - Math.max(0, s - 0.7) / 0.6)
  }
  const valPop = b === 1 ? Math.max(bump(A.since('six'), 0.6), bump(A.since('seventeen'), 0.6), bump(A.since('one'), 0.6)) : 0
  const fieldHi = Math.max(A.p('field', 0.4) * until(A, 1), valPop, flash)
  // the receiver asks "?" (b0), answered once the field holds a number (b1)
  const recvO = A.p('receiver', 0.45) * (P ? 1 - A.p('cargo', 0.5) : 1)
  const recvAns = A.p('six', 0.4)
  const ipv6O = span(A, 'next', '#2', 0.45, 0.3)
  // b2 mix-up chips, popped on «stop»
  const popS = A.since('stop')
  const chipsOut = A.p('stop', 0.35)
  const mixO = A.p('wrong', 0.4) * (1 - chipsOut)
  const pingO = A.p('ping', 0.4) * (1 - chipsOut)
  const pingStrike = A.p('ping', 0.5, 0.5)
  const pingPop = popS >= 0 && popS < 0.35 ? 1 + 0.25 * (popS / 0.35) : 1
  const permitO = A.p('permit', 0.4) * (1 - chipsOut)
  // table
  const titleO = mix(0.4, 1, A.p('types', 0.5))
  const titleGlow = Math.max(bump(A.since('types'), 1.2), b === 3 ? bump(A.since('table'), 1.4) : 0)
  const tableGlow = b === 3 ? A.p('table', 0.4) * (1 - A.p('sctp', 0.6)) : 0
  const colO = A.p('only', 0.4)
  const rowO = [A.p('six', 0.4), A.p('seventeen', 0.4), A.p('one', 0.4), A.p('tunnels', 0.4), A.p('sctp', 0.5)]
  const portsO = [A.p('only', 0.35, 0.2), A.p('only', 0.35, 0.6), A.p('icmp2', 0.35), A.p('icmp2', 0.35, 0.4), A.p('answer', 0.4)]
  const numO = [A.p('fortyseven', 0.3), A.p('fifty', 0.3), A.p('fiftyone', 0.3)]
  const nameO = [A.p('gre', 0.3), A.p('esp', 0.3), A.p('ah', 0.3)]
  const labO = A.p('eleven', 0.45)
  const labP = A.p('eleven', 1.2, 0, lin)

  // ---------- geometry ----------
  const compress = P ? A.p('cargo', 0.7, 0, easeInOut) : 0
  const dimBar = 1
  let bar, payR, protoBlock
  if (!P) {
    const blocks = [
      { label: '…', w: 60, kind: 'hdr' },
      { label: 'Protocol', w: 130, kind: 'hdr', sub: ' ', hi: fieldHi },
      { label: 'Source', w: 110, kind: 'hdr' },
      { label: 'Destination', w: 140, kind: 'hdr' },
      { label: '', w: 260, kind: 'enc', scr: 0 },
    ]
    payR = { x: 502, y: 160, w: 256, h: 80 }
    protoBlock = { cx: 185, vy: 228 }
    bar = (
      <g>
        <Txt x={280} y={146} s={19} w={700} fill="var(--text-secondary)">IP header</Txt>
        <line x1={64} y1={152} x2={496} y2={152} stroke="var(--text-secondary)" strokeWidth="2" opacity="0.6" />
        <Txt x={630} y={146} s={19} w={700} fill="var(--text-secondary)">payload</Txt>
        <PacketBar P={false} x={60} y={160} h={80} blocks={blocks} t={A.t} reduced={A.reduced} />
      </g>
    )
  } else {
    // uncompressed (until «cargo»): vertical bar x 50–490, y 120–408; compressed: two blocks y 110–250
    const blocks = [
      { label: '…', w: 36, kind: 'hdr' },
      { label: 'Protocol', w: 64, kind: 'hdr', hi: fieldHi },
      { label: 'Source', w: 46, kind: 'hdr' },
      { label: 'Destination', w: 46, kind: 'hdr' },
      { label: '', w: 96, kind: 'enc', scr: 0 },
    ]
    const full = compress < 1 && (
      <g opacity={1 - compress}>
        <PacketBar P x={50} y={120} bw={440} blocks={blocks} t={A.t} reduced={A.reduced} />
        <Payload kind={kind} r={{ x: 50, y: 314, w: 440, h: 94 }} o={kk} P />
        {kk < 1 && <Payload kind={prevKind} r={{ x: 50, y: 314, w: 440, h: 94 }} o={1 - kk} P />}
      </g>
    )
    const hdrText = val ? `IP header · Protocol = ${typed(val, valTyped)}` : 'IP header · Protocol'
    const small = compress > 0 && (
      <g opacity={compress}>
        <PacketBar P x={50} y={110} bw={440} blocks={[{ label: hdrText, w: 70, kind: 'hdr', hi: fieldHi }, { label: '', w: 72, kind: 'enc', scr: 0 }]} t={A.t} reduced={A.reduced} />
        <Payload kind={kind} r={{ x: 50, y: 182, w: 440, h: 68 }} o={kk} P />
        {kk < 1 && <Payload kind={prevKind} r={{ x: 50, y: 182, w: 440, h: 68 }} o={1 - kk} P />}
      </g>
    )
    bar = <g opacity={dimBar}>{full}{small}</g>
  }

  // ---------- table ----------
  const TB = P
    ? { x: 24, w: 492, y: mix(440, 270, compress), h: mix(210, 360, compress), title: 30, row0: 70, pitch: 56, num: 114, name: 202, ports: 500 }
    : { x: 60, w: 840, y: 296, h: 220, title: 30, row0: 60, pitch: 35, num: 150, name: 250, ports: 660 }
  const rowY = i => TB.y + TB.row0 + i * TB.pitch
  const table = (
    <g data-obj="ip types table">
      {tableGlow > 0.001 && <rect x={TB.x - 6} y={TB.y - 6} width={TB.w + 12} height={TB.h + 12} rx="16" fill="var(--warning)" opacity={0.25 * tableGlow} />}
      <rect x={TB.x} y={TB.y} width={TB.w} height={TB.h} rx="12" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {titleGlow > 0.001 && <rect x={TB.x + 8} y={TB.y + 6} width={150} height={34} rx="9" fill="var(--warning)" opacity={0.3 * titleGlow} />}
      <Txt x={TB.x + 18} y={TB.y + TB.title} s={P ? 21 : 22} w={900} anchor="start" o={titleO}>{T.title}</Txt>
      {!P && <Txt x={TB.ports} y={TB.y + TB.title} s={19} w={800} fill="var(--text-secondary)" o={colO}>{T.col}</Txt>}
      <line x1={TB.x + 12} y1={TB.y + TB.title + 10} x2={TB.x + TB.w - 12} y2={TB.y + TB.title + 10} stroke="var(--border)" strokeWidth="2" />
      {T.rows.map((r, i) => {
        const o = rowO[i]
        if (o <= 0.001) return null
        const y = rowY(i)
        const dx = (1 - o) * -20
        const ro = r.dim ? 0.55 : i === 3 ? 0.85 : 1
        const portsText = P ? `ports: ${r.ports.toLowerCase()}` : r.ports
        return (
          <g key={i} opacity={o} transform={`translate(${dx} 0)`}>
            {i === 3
              ? (() => {
                  // "47 · 50 · 51": each number lights on its own word
                  const s = P ? 20 : 20, cw = s * 0.6, x0 = TB.num - (12 * cw) / 2
                  const tok = [['47', 0, numO[0]], ['·', 3, 0.4], ['50', 5, numO[1]], ['·', 8, 0.4], ['51', 10, numO[2]]]
                  return tok.map(([tx, at, to]) => <Mono key={at} x={x0 + at * cw} y={y + 7} s={s} w={800} o={mix(0.35, 1, to) * ro}>{tx}</Mono>)
                })()
              : <Mono x={TB.num} y={y + 7} s={20} w={800} anchor="middle" o={ro}>{r.n}</Mono>}
            {r.names
              ? (() => {
                  // "GRE · ESP · AH": each name lights on its own spoken word, beside its number
                  const xs = [0, 50, 66, 116, 132]
                  const tok = [[r.names[0], nameO[0]], ['·', 0.4], [r.names[1], nameO[1]], ['·', 0.4], [r.names[2], nameO[2]]]
                  return (
                    <g>
                      {tok.map(([tx, to], k) => <Txt key={k} x={TB.name + xs[k]} y={y + 7} s={20} w={800} anchor="start" o={mix(0.35, 1, to) * ro}>{tx}</Txt>)}
                      {!P && r.sub && <Txt x={TB.name + 178} y={y + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={ro}>{r.sub}</Txt>}
                    </g>
                  )
                })()
              : <Txt x={TB.name} y={y + 7} s={P ? 20 : 20} w={800} anchor="start" o={ro} fill={r.dim ? 'var(--text-secondary)' : 'var(--text-primary)'}>{r.name}</Txt>}
            {portsText && <Txt x={TB.ports} y={y + 7} s={P ? 19 : 20} w={800} anchor={P ? 'end' : 'middle'} o={i === 4 ? o : portsO[i]}>{portsText}</Txt>}
            {/* a neutral note beside (desktop) or under (phone) the name: SCTP has ports, it just isn't on the exam's list */}
            {r.tag && <Pill x={P ? TB.name : TB.name + 166} y={P ? y + 34 : y + 5} text={r.tag} s={19} anchor="start" c="var(--text-secondary)" o={portsO[i]} />}
          </g>
        )
      })}
    </g>
  )

  // ---------- overlays ----------
  const mixXY = P ? [86, 76] : [120, 272]
  const pingXY = P ? [228, 72] : [355, 272]
  const permitXY = P ? [401, 72] : [600, 272]
  const pingText = 'ping → port ?'
  const pingW = pingText.length * 19 * 0.6 + 28
  return (
    <g>
      {bar}
      {!P && <Payload kind={kind} r={payR} o={kk} />}
      {!P && kk < 1 && <Payload kind={prevKind} r={payR} o={1 - kk} />}
      {!P && val && <Mono x={protoBlock.cx} y={protoBlock.vy} s={24} w={900} anchor="middle">{typed(val, valTyped)}</Mono>}
      {/* the receiver */}
      {recvO > 0.001 && (() => {
        const [x, y] = P ? [470, 74] : [860, 196]
        return (
          <g opacity={recvO} data-obj="receiver">
            <Device type="server" x={x} y={y} s={P ? 0.6 : 0.75} t={A.t} reduced={A.reduced} />
            <Qmark x={x - (P ? 56 : 0)} y={y - (P ? 0 : 54)} s={0.85} o={1 - recvAns} />
            <Check x={x} y={y - 54} s={0.9} o={P ? 0 : recvAns} />
          </g>
        )
      })()}
      {ipv6O > 0.001 && <Pill x={P ? 270 : 185} y={P ? 74 : 272} text={V.ipv6} s={19} c="var(--text-secondary)" o={ipv6O} />}
      {table}
      {mixO > 0.001 && <Pill x={mixXY[0]} y={mixXY[1]} text={V.mixup} s={19} c="var(--warning)" o={mixO} />}
      {pingO > 0.001 && (
        <g opacity={pingO} transform={`translate(${pingXY[0]} ${pingXY[1]}) scale(${pingPop}) translate(${-pingXY[0]} ${-pingXY[1]})`} data-obj="ping chip">
          <rect x={pingXY[0] - pingW / 2} y={pingXY[1] - 18} width={pingW} height="36" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Mono x={pingXY[0] - pingW / 2 + 14} y={pingXY[1] + 7} s={19} w={800}>{pingText}</Mono>
          {pingStrike > 0.001 && <line x1={pingXY[0] - pingW / 2 + 14 + 7 * 19 * 0.6 - 3} y1={pingXY[1]} x2={pingXY[0] - pingW / 2 + 14 + mix(7, 13, pingStrike) * 19 * 0.6 + 3} y2={pingXY[1]} stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" />}
        </g>
      )}
      {permitO > 0.001 && <PChip x={permitXY[0]} y={permitXY[1]} text={V.chips.permit} mono o={permitO} />}
      <Burst x={pingXY[0]} y={pingXY[1]} s={popS} r={30} reduced={A.reduced} />
      <LabStrip P={P} x={P ? 24 : 60} y={P ? 44 : 248} w={P ? 492 : 700} h={P ? 50 : 44} lab={V.lab.lab} text={V.lab.text} o={labO} p={labP} hi={b === 3 ? bump(A.since('packets'), 1) : 0} />
    </g>
  )
}

// ====================================================================================================================
// P1-9 · tcp-udp — Why TCP or UDP?
// ====================================================================================================================
function ClockStruck({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="no resend">
      <circle r="11" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M 0 -6 L 0 0 L 5 3" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="-12" y1="12" x2="12" y2="-12" stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}
function PowerIcon({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="booting">
      <path d="M -6 -7 A 9 9 0 1 0 6 -7" fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="0" y1="-11" x2="0" y2="-2" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}
function HalfFile({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="broken file">
      <path d="M -14 -18 L 6 -18 L 14 -10 L 14 -4 L 4 0 L 14 4 L 14 18 L -14 18 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M -14 -4 L -4 0 L -14 4" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
}

function TcpUdpPick({ A, P, scene }) {
  const V = scene.visual
  const b = A.b, t = A.t
  const cardCues = ['every', 'tiny', 'nobody', 'simple']
  // ---------- geometry ----------
  const G = P
    ? { bins: [{ x: 24, w: 236 }, { x: 280, w: 236 }], by: 236, bh: 334, titleY: 266, my: 298,
        tcpSlot: i => [[88, 380], [196, 380], [88, 420], [196, 420]][i], udpSlot: i => [[344, 380], [452, 380], [344, 420], [452, 420], [344, 460], [452, 460], [344, 500]][i],
        chipW: 100, tagY: 460, tftpTag: [402, 507, 'start'], sip: [270, 612] }
    : { bins: [{ x: 80, w: 360 }, { x: 520, w: 360 }], by: 196, bh: 244, titleY: 226, my: 254,
        tcpSlot: i => [[190, 324], [330, 324], [190, 366], [330, 366]][i], udpSlot: i => [[590, 324], [700, 324], [810, 324], [590, 366], [700, 366], [810, 366], [590, 408]][i],
        chipW: 100, tagY: 408, tftpTag: [652, 415, 'start'], sip: [480, 486] }
  // UDP chips: [label, drop cue, light cue, slot]
  const udp = [['DNS', 'dns', 's1', 0], [V.voice, 'voice', null, 1], ['DHCP', 'dhcp', 's2', 2], ['NTP', 'time', 's4', 3], ['SNMP', 'monitoring', 's5', 4], ['syslog', 'log', 's6', 5], ['TFTP', 's3', 's3', 6]]
  const pulse = (k, d = 0.9) => (A.has(k) ? bump(A.since(k), d) : 0)
  const b5pulse = { DNS: pulse('quick'), NTP: pulse('constant'), SNMP: pulse('constant'), syslog: pulse('constant'), DHCP: pulse('d5'), TFTP: pulse('t5') }
  const titleO = mix(0.55, 1, A.p('compared', 0.5))
  const udpGlow = b === 4 ? A.p('set', 0.4) * (1 - A.p('set', 0.8, 2.2)) : 0
  const tcpGlow = b === 4 ? A.p('tcp4', 0.4) : b > 4 ? 0 : 0
  const allO = A.p('tcp4', 0.45)
  const cantO = span(A, 'partner', '#4', 0.45, 0.4)

  // ---------- reason cards ----------
  const slotO = A.p('four', 0.45)
  const fillP = cardCues.map(k => A.p(k, 0.45))
  let cards
  if (!P) {
    cards = V.reasons.map((r, i) => {
      const x = 40 + i * 225, y = 84, w = 205, h = 96
      const [main, verdict] = r.split(' → ')
      const f = fillP[i]
      return (
        <g key={i} opacity={Math.max(slotO, f)} data-obj={`reason ${i + 1}`}>
          <rect x={x} y={y} width={w} height={h} rx="12" fill={f > 0.001 ? tint('var(--text-secondary)', Math.round(10 * f)) : 'none'} stroke={f > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2" strokeDasharray={f > 0.5 ? undefined : '7 6'} />
          <circle cx={x + 24} cy={y + 24} r="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={x + 24} y={y + 31} s={19} w={900}>{i + 1}</Txt>
          <g opacity={f}>
            {(main.includes(', or ') ? [main.slice(0, main.indexOf(', or ') + 1), main.slice(main.indexOf(', or ') + 2)] : KIT.wrapText(main, 17)).map((l, k) => <Txt key={k} x={x + 14} y={y + 60 + k * 22} s={19} w={700} anchor="start">{l}</Txt>)}
            <Txt x={x + w - 16} y={y + 32} s={22} w={900} anchor="end">{`→ ${verdict}`}</Txt>
          </g>
        </g>
      )
    })
  } else {
    const cur = stateAt(A, cardCues.map((k, i) => [k, i, 0.45]), -1)
    const cardO = 1 - A.p('aid', 0.4)
    const one = (i, o) => {
      if (i < 0 || o <= 0.001) return null
      const [main, verdict] = V.reasons[i].split(' → ')
      return (
        <g key={i} opacity={o} data-obj={`reason ${i + 1}`}>
          <rect x={24} y={100} width={492} height={104} rx="14" fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={44} y={134} s={19} w={800} anchor="start" fill="var(--text-secondary)">{`Reason ${i + 1}`}</Txt>
          <Txt x={44} y={176} s={22} w={800} anchor="start">{main}</Txt>
          <Txt x={496} y={134} s={22} w={900} anchor="end">{`→ ${verdict}`}</Txt>
        </g>
      )
    }
    cards = (
      <g opacity={cardO}>
        {[0, 1, 2, 3].map(i => {
          const on = cur.cur >= i
          const x = 210 + i * 40
          return (
            <g key={i} opacity={slotO}>
              <circle cx={x} cy={70} r="14" fill={on ? 'var(--text-primary)' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2" />
              <Txt x={x} y={77} s={19} w={900} fill={on ? 'var(--background)' : 'var(--text-primary)'}>{i + 1}</Txt>
            </g>
          )
        })}
        {cur.cur < 0 && slotO > 0.001 && <rect x={24} y={100} width={492} height={104} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" opacity={slotO} />}
        {one(cur.cur, cur.k)}
        {cur.k < 1 && one(cur.prev, 1 - cur.k)}
      </g>
    )
  }

  // ---------- minis ----------
  const [tb, ub] = G.bins
  const my = G.my
  // TCP handshake (three arrows), top-left of the TCP bin
  const hs = P ? { a: 46, b: 140, y: my } : { a: 108, b: 238, y: my }
  const hsP = [0, 1, 2].map(i => A.p('handshake', 0.35, i * 0.35, lin))
  const noPartner = A.p('partner', 0.45) * (1 - A.p('#4', 0.5))
  const minisTCP = (
    <g data-obj="handshake">
      {A.p('handshake', 0.3) > 0.001 && (
        <g opacity={A.p('handshake', 0.3)}>
          <circle cx={hs.a} cy={hs.y - 4} r="6" fill="var(--text-primary)" />
          {noPartner < 1 && <circle cx={hs.b} cy={hs.y - 4} r="6" fill="var(--text-primary)" opacity={1 - noPartner} />}
          <Qmark x={hs.b} y={hs.y + 10} s={0.6} o={noPartner} />
          {[0, 1, 2].map(i => {
            const [x1, x2] = i === 1 ? [hs.b - 8, hs.a + 8] : [hs.a + 8, hs.b - 8]
            const y1 = hs.y + i * 15, y2 = y1 + 11
            return <g key={i} opacity={i === 0 ? 1 : 1 - noPartner}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} p={hsP[i]} w={2.5} /></g>
          })}
          <XBadge x={(hs.a + hs.b) / 2} y={hs.y + 4} s={0.6} o={noPartner} tone="neutral" />
        </g>
      )}
    </g>
  )
  // resend: pieces 1 2 3, piece 2 lost (dashed) then re-sent
  const rs = P ? { x: 170, y: my + 18, gap: 28 } : { x: 320, y: my + 18, gap: 34 }
  const rsO = A.p('resending', 0.35)
  const lostK = A.p('resending', 0.4, 0.5)
  const resentK = A.p('resending', 0.7, 1.1, backOut)
  const miniRS = rsO > 0.001 && (
    <g opacity={rsO} data-obj="resend">
      {[0, 1, 2].map(i => {
        const x = rs.x + i * rs.gap
        const lost = i === 1
        return <rect key={i} x={x - 10} y={rs.y - 10} width="20" height="20" rx="3" fill={lost ? 'none' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2.2" strokeDasharray={lost && lostK > 0.5 ? '4 3' : undefined} opacity={lost ? mix(1, 0.6, lostK) : 1} />
      })}
      {resentK > 0.001 && <rect x={mix(rs.x - 40, rs.x + rs.gap, resentK) - 10} y={rs.y - 30} width="20" height="20" rx="3" fill={tint('var(--text-primary)', 30)} stroke="var(--text-primary)" strokeWidth="2.2" opacity={clamp(resentK * 2)} />}
      {resentK > 0.5 && <path d={`M ${rs.x - 30} ${rs.y - 26} Q ${rs.x} ${rs.y - 38} ${rs.x + rs.gap - 14} ${rs.y - 22}`} fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="4 3" opacity={0.6} />}
    </g>
  )
  // UDP: one arrow, pieces fly with no reply; b2 = the DNS question / answer / retry on the same line
  const us = P ? { a: 300, b: 496, y: my + 14 } : { a: 570, b: 840, y: my + 14 }
  const sendsO = A.p('sends', 0.35) * until(A, 5)
  const fly = k => (A.reduced ? 1 : ((t * 0.5 + k / 3) % 1))
  const qP = A.p('question', 1.0, 0, easeInOut)
  const aP = A.p('question', 1.0, 1.0, easeInOut)
  const aLost = A.p('lost', 0.5)
  const retry = A.p('again', 0.4)
  const q2 = A.p('again', 1.0, 0.4, easeInOut)
  const miniUDP = sendsO > 0.001 && (
    <g opacity={sendsO} data-obj="udp sends">
      <circle cx={us.a} cy={us.y} r="6" fill="var(--text-primary)" />
      <circle cx={us.b} cy={us.y} r="6" fill="var(--text-primary)" />
      <Arrow x1={us.a + 8} y1={us.y} x2={us.b - 10} y2={us.y} p={A.p('sends', 0.5)} w={2.5} />
      {b < 2 && [0, 1, 2].map(k => <rect key={k} x={mix(us.a + 14, us.b - 30, fly(k)) - 7} y={us.y - 22} width="14" height="14" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={A.p('sends', 0.4)} />)}
      {b === 2 && qP > 0.001 && qP < 1 && <PChip x={mix(us.a + 20, us.b - 20, qP)} y={us.y - 20} w={34} h={26} text="Q" shape="udp" />}
      {b === 2 && aP > 0.001 && <PChip x={mix(us.b - 20, us.a + 20, Math.min(aP, aLost > 0 ? 0.5 : 1))} y={us.y + 20} w={34} h={26} text="A" shape="udp" o={(aP < 1 || aLost > 0 ? 1 : 0) * (1 - aLost)} />}
      {b >= 2 && retry > 0.001 && (
        <g opacity={retry * until(A, 3)}>
          <path d={`M ${us.a - 4} ${us.y - 12} A 14 14 0 1 1 ${us.a + 14} ${us.y - 4}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
          <path d={`M ${us.a + 14} ${us.y - 4} l 2 -9 l 6 7 z`} fill="var(--text-primary)" />
          {q2 > 0.001 && <PChip x={mix(us.a + 20, us.b - 20, q2)} y={us.y - 20} w={34} h={26} text="Q" shape="udp" o={q2 < 1 ? 1 : 1 - A.p('again', 0.3, 1.6)} />}
        </g>
      )}
    </g>
  )

  // ---------- chips ----------
  const drop = (k, d = 0.5) => A.p(k, d, 0, backOut)
  const tcpChips = V.tcpChips.map(([label, cue], i) => {
    const p = drop(cue)
    if (p <= 0.001) return null
    const [x, y] = G.tcpSlot(i)
    return <PChip key={label} x={x} y={y - (1 - clamp(p)) * 14} w={P ? 100 : 110} text={label} shape="tcp" o={clamp(p * 1.5)} glow={b === 4 ? bump(A.since('tcp4'), 1.2) : 0} />
  })
  const udpChips = udp.map(([label, cue, light, slot]) => {
    const p = drop(cue)
    if (p <= 0.001) return null
    const [x, y] = G.udpSlot(slot)
    const glow = Math.max(light ? pulse(light, 1.0) : 0, b === 5 ? b5pulse[label] || 0 : 0)
    return (
      <g key={label}>
        <PChip x={x} y={y - (1 - clamp(p)) * 14} w={G.chipW} text={label} shape="udp" o={clamp(p * 1.5)} glow={glow} />
        {label === V.voice && <ClockStruck x={x + G.chipW / 2 - 4} y={y - 18} o={A.p('resend', 0.4)} />}
        {label === 'DHCP' && b === 3 && A.on('everyone') && [0, 1, 2].map(k => {
          const q = A.reduced ? 0.5 : ((A.since('everyone') * 0.8 + k / 3) % 1)
          return <circle key={k} cx={x} cy={y} r={24 + 40 * q} fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity={0.55 * (1 - q)} />
        })}
        {label === 'TFTP' && <PowerIcon x={x + G.chipW / 2 - 2} y={y - 18} s={0.8} o={A.p('software', 0.4)} />}
      </g>
    )
  })
  const tagO = A.p('tiny4', 0.45)
  const sipP = drop('sip', 0.6)
  // ---------- b1 "broken": a half file on a struck path into the UDP bin ----------
  const brokenO = span(A, 'broken', '#2', 0.35, 0.4)
  const br = P ? { a: [120, 460], b: [400, 460], f: [270, 460] } : { a: [396, 408], b: [538, 408], f: [480, 408] }
  // ---------- b5 memory aid ----------
  const aidO = A.p('aid', 0.45)
  const words = [['UDP:', 'aid'], ['quick', 'q1'], ['·', 'q1'], ['constant', 'c1'], ['·', 'c1'], ['clueless', 'cl1']]
  const aidText = words.filter(([, k]) => A.p(k, 0.3) > 0).map(([w]) => w).join(' ')
  const aidGlow = b === 5 ? bump(A.since('address'), 1.2) : 0
  // desktop: above the reason cards (a band of its own); phone: in place of the cards, which fade on «aid»
  const aidXY = P ? [270, 150] : [480, 54]
  const aidW = 404
  const bootO = A.p('clueless', 0.45)
  const bootXY = P ? [330, 312] : [748, 54]
  return (
    <g>
      {cards}
      {/* bins */}
      {G.bins.map((bn, i) => {
        const glow = i === 1 ? udpGlow : tcpGlow
        return (
          <g key={i} data-obj={`${V.bins[i]} bin`}>
            {glow > 0.001 && <rect x={bn.x - 6} y={G.by - 6} width={bn.w + 12} height={G.bh + 12} rx="18" fill="var(--warning)" opacity={0.22 * glow} />}
            <rect x={bn.x} y={G.by} width={bn.w} height={G.bh} rx="14" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-primary)" strokeWidth={i === 0 ? 2.5 : 2.5} strokeOpacity={titleO} />
            <Txt x={bn.x + bn.w / 2} y={G.titleY} s={P ? 24 : 26} w={900} o={titleO}>{V.bins[i]}</Txt>
          </g>
        )
      })}
      {minisTCP}
      {miniRS}
      {miniUDP}
      {tcpChips}
      {udpChips}
      {/* labels sit INSIDE their panels as a chip row: "can't" / "everything else" in TCP; "file mover" on TFTP's row, right of its chip */}
      {cantO > 0.001 && <Pill x={tb.x + tb.w / 2} y={G.tagY + 4} text={V.cantTag} s={19} c="var(--text-primary)" o={cantO} />}
      {allO > 0.001 && <Pill x={tb.x + tb.w / 2} y={G.tagY + 4} text={V.tcpAll} s={19} c="var(--text-primary)" o={allO} />}
      {/* plain secondary text, not a pill, so it never reads as a seventh UDP service */}
      {tagO > 0.001 && <Txt x={G.tftpTag[0]} y={G.tftpTag[1]} s={19} w={800} anchor={G.tftpTag[2]} fill="var(--text-secondary)" o={tagO}>{V.tftpTag}</Txt>}
      {/* SIP can use either: a pill below both panels with a bracket up to each */}
      {sipP > 0.001 && (() => {
        const sw = Math.round(V.sip.length * 19 * 0.56 + 28), [sx, sy] = G.sip, by = G.by + G.bh + 4
        const k = clamp(sipP)
        return (
          <g opacity={clamp(sipP * 1.5)} data-obj="sip either">
            {[[sx - sw / 2, tb.x + tb.w / 2], [sx + sw / 2, ub.x + ub.w / 2]].map(([x0, x1], i) => (
              <path key={i} d={`M ${x0} ${sy} H ${mix(x0, x1, k)} ${k > 0.6 ? `V ${mix(sy, by, (k - 0.6) / 0.4)}` : ''}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
            ))}
            <PChip x={sx} y={sy - (1 - k) * 18} w={sw} text={V.sip} shape="plain" />
          </g>
        )
      })()}
      {brokenO > 0.001 && (
        <g opacity={brokenO * (A.reduced ? 1 : 0.65 + 0.35 * Math.abs(Math.cos(A.since('broken') * 5)))}>
          <Arrow x1={br.a[0]} y1={br.a[1]} x2={br.b[0]} y2={br.b[1]} w={2.5} dash="7 5" c="var(--warning)" />
          <line x1={br.f[0] - 26} y1={br.f[1] - 26} x2={br.f[0] + 26} y2={br.f[1] + 26} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
          <HalfFile x={br.f[0]} y={br.f[1]} />
        </g>
      )}
      {aidO > 0.001 && (
        <g opacity={aidO} data-obj="memory aid">
          {aidGlow > 0.001 && <rect x={aidXY[0] - aidW / 2 - 6} y={aidXY[1] - 26} width={aidW + 12} height="50" rx="25" fill="var(--warning)" opacity={0.35 * aidGlow} />}
          <rect x={aidXY[0] - aidW / 2} y={aidXY[1] - 20} width={aidW} height="38" rx="19" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={aidXY[0]} y={aidXY[1] + 7} s={21} w={800}>{aidText}</Txt>
        </g>
      )}
      {bootO > 0.001 && (
        <g opacity={bootO} data-obj="booting device">
          <Device type="pc" x={bootXY[0]} y={bootXY[1]} s={0.55} />
          <PowerIcon x={bootXY[0]} y={bootXY[1] - 3} s={0.75} />
          <Txt x={bootXY[0] + 26} y={bootXY[1] + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)">booting…</Txt>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// P1-10 · ping-fail — ICMP, and the ping that lies
// ====================================================================================================================
// "a company's" firewall as a brick gate: open = the two halves stand apart (traffic passes), closed = shut
function Gate({ x, y, open = 0, o = 1, sh = 0 }) {
  if (o <= 0.001) return null
  const g = 12 * clamp(open)
  const half = (dy, k) => (
    <g key={k} transform={`translate(${sh} ${dy})`}>
      <rect x={x - 34} y={k ? y + 1 : y - 23} width="68" height="22" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      {(k ? [x - 12, x + 12] : [x - 22, x, x + 22]).map(xx => <line key={xx} x1={xx} y1={k ? y + 1 : y - 23} x2={xx} y2={k ? y + 23 : y - 1} stroke="var(--text-secondary)" strokeWidth="2" />)}
    </g>
  )
  return <g opacity={o} data-obj="firewall">{half(-g, 0)}{half(g, 1)}</g>
}
function TermIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <rect x="-20" y="-15" width="40" height="30" rx="4" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M -12 -5 L -6 0 L -12 5 M -3 6 L 8 6" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
function Magnifier({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="magnifier">
      <circle r="16" fill={tint('var(--text-secondary)', 12)} fillOpacity="0.5" stroke="var(--text-primary)" strokeWidth="3" />
      <line x1="11" y1="11" x2="24" y2="24" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

function PingFail({ A, P, scene }) {
  const V = scene.visual
  const b = A.b, t = A.t
  const D = P
    ? { lap: [430, 600], net: [430, 470], fw: [430, 340], srv: [430, 200] }
    : { lap: [110, 340], net: [318, 340], fw: [580, 340], srv: [830, 340] }
  const path = [D.lap, D.net, D.fw, D.srv]
  const toFw = [D.lap, D.net, [D.fw[0] - (P ? 0 : 48), D.fw[1] + (P ? 44 : 0)]]
  // device row / column: dims (desktop) or fades (phone) at b4
  const devO = 1 - (P ? 1 : 0.75) * A.p('#4', 0.5)
  // the firewall: open in b0–b1, closes on «puzzle»
  const close = A.p('puzzle', 0.5, 0.2)
  const fwShake = b === 2 ? shake(A.since('puzzle') - 0.7, 5, 0.45) : 0
  const labelsAt = P
    ? [[D.lap, 'end'], [D.net, 'end'], [D.fw, 'end'], [D.srv, 'end']].map(([d, a]) => [378, d[1] + 7, a])
    : [D.lap, D.net, D.fw, D.srv].map(d => [d[0], 398, 'middle'])
  const devices = (
    <g opacity={devO}>
      {[[D.lap, D.net], [D.net, D.fw], [D.fw, D.srv]].map(([a, c], i) => <line key={i} x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.5" />)}
      <Device type="pc" x={D.lap[0]} y={D.lap[1]} s={P ? 0.7 : 0.85} />
      <Device type="cloud" x={D.net[0]} y={D.net[1]} s={P ? 0.75 : 1.0} />
      <Gate x={D.fw[0]} y={D.fw[1]} open={1 - close} sh={fwShake} />
      <Device type="server" x={D.srv[0]} y={D.srv[1]} s={P ? 0.65 : 0.8} t={t} reduced={A.reduced} />
      {V.devices.map((n, i) => <Txt key={n} x={labelsAt[i][0]} y={labelsAt[i][1]} s={19} w={700} anchor={labelsAt[i][2]} fill="var(--text-secondary)">{n}</Txt>)}
    </g>
  )

  // ---------- b0: ICMP rides straight inside IP ----------
  const b0O = until(A, 1, 0.3) * (1 - A.p('messages', 0.5))
  const chipHome = P ? [250, 560] : [132, 272]
  const dataHome = P ? [96, 560] : [280, 272]
  const bar = P ? { x: 30, y: 70, h: 60, w: [110, 190, 180] } : { x: 140, y: 112, h: 64, w: [220, 220, 240] }
  const barO = A.p('ip', 0.4) * b0O
  const slotX = bar.x + bar.w[0], icX = bar.x + bar.w[0] + bar.w[1]
  const land = [icX + bar.w[2] / 2, bar.y + bar.h / 2]
  const fly = A.p('ip', 0.9, 0.2, easeInOut)
  // the chip goes round the "Layer 4" slot (never over its label): along under the bar, then straight up into its own slot
  const icXY = P ? along([chipHome, [250, 150], [land[0], 150], land], fly) : along([chipHome, [land[0], chipHome[1]], land], fly)
  const rep = A.p('reports', 0.4)
  const icmpChip = A.p('icmp', 0.4) * b0O > 0.001 && (
    <g opacity={A.p('icmp', 0.4) * b0O} transform={`translate(${icXY[0]} ${icXY[1]})`} data-obj="icmp chip">
      <rect x={mix(-46, -90, rep)} y="-20" width={mix(92, 180, rep)} height="40" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 5" />
      {rep > 0.001 && <g opacity={rep} transform="translate(-68 0) scale(0.5)"><Envelope x={0} y={0} seal={0} /></g>}
      <Txt x={mix(0, 14, rep)} y={7} s={19} w={800}>{rep > 0.5 ? 'ICMP report' : 'ICMP'}</Txt>
    </g>
  )
  const dataO = A.p('data', 0.4) * (1 - A.p('ip', 0.4)) * b0O
  const b0Items = (
    <g>
      {barO > 0.001 && (
        <g opacity={barO}>
          <PacketBar P={P} vertical={false} x={bar.x} y={bar.y} h={bar.h} blocks={[{ label: P ? 'IP' : 'IP header', w: bar.w[0], kind: 'hdr' }, { label: '', w: bar.w[1], kind: 'enc', scr: 0 }, { label: '', w: bar.w[2], kind: 'data', o: 0.0001 }]} t={t} reduced={A.reduced} />
          <Txt x={slotX + bar.w[1] / 2} y={bar.y + bar.h / 2 + 7} s={19} w={700} fill="var(--text-secondary)" o={1 - A.p('ports', 0.3)}>{P ? 'layer 4' : 'Layer 4'}</Txt>
          <Txt x={slotX + bar.w[1] / 2} y={bar.y + bar.h / 2 + 7} s={19} w={800} o={A.p('ports', 0.4)}>{P ? V.noPorts : `Layer 4: ${V.noPorts}`}</Txt>
        </g>
      )}
      {dataO > 0.001 && <PChip x={dataHome[0]} y={dataHome[1]} text="data" w={84} o={dataO} strike={A.p('data', 0.4, 0.3)} dim={A.p('data', 0.4, 0.3)} />}
      {icmpChip}
    </g>
  )

  // ---------- message cards ----------
  const cardsO = until(A, 2, 0.01) * (1 - A.p('puzzle', 0.45))
  const outlineO = A.p('messages', 0.5)
  const cardFill = [A.p('echo', 0.45), A.p('time', 0.45), A.p('destination', 0.45)]
  const pics = (i, cx, cy, w) => {
    // cx, cy = the picture's centre; w = its width
    if (i === 0) {
      const a = cx - w / 2 + 34, z = cx + w / 2 - 34
      return (
        <g>
          <Device type="pc" x={a} y={cy} s={0.6} />
          <Device type="server" x={z} y={cy} s={0.55} t={t} reduced={A.reduced} />
          <Arrow x1={a + 30} y1={cy - 10} x2={z - 24} y2={cy - 10} p={A.p('echo', 0.6, 0.2)} w={2.5} />
          <Arrow x1={z - 24} y1={cy + 12} x2={a + 30} y2={cy + 12} p={A.p('yes', 0.6)} w={2.5} dash="6 4" />
        </g>
      )
    }
    if (i === 1) {
      const xs = [cx - w / 2 + 50, cx, cx + w / 2 - 50]
      const go = A.p('dropped', 2.4, 0, lin)
      const hop = Math.min(3, Math.floor(go * 3.2))
      const px = go < 0.94 ? mix(xs[0] - 40, xs[2], go / 0.94) : xs[2]
      const fall = A.p('dropped', 0.6, 2.4)
      const mapped = A.p('traceroute', 0.5)
      return (
        <g>
          <line x1={xs[0] - 40} y1={cy} x2={xs[2] + 30} y2={cy} stroke="var(--text-secondary)" strokeWidth="2.5" strokeOpacity="0.5" strokeDasharray={mapped > 0.5 ? undefined : '5 5'} />
          {xs.map((x, k) => (
            <g key={k}>
              <Device type="router" x={x} y={cy} s={0.55} />
              <Txt x={x} y={cy + 33} s={19} w={800} o={A.p('traceroute', 0.35, k * 0.3)}>{`hop ${k + 1}`}</Txt>
            </g>
          ))}
          {go > 0.001 && fall < 1 && (
            <g opacity={1 - fall} transform={`translate(${px} ${cy - 30 + fall * 34})`}>
              <rect x="-30" y="-13" width="60" height="26" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
              <Txt x={0} y={6} s={19} w={800} mono>{`TTL ${3 - hop}`}</Txt>
            </g>
          )}
        </g>
      )
    }
    const rx = cx - w / 2 + 70, hx = cx + w / 2 - 70
    return (
      <g>
        <Device type="router" x={rx} y={cy - 8} s={0.6} />
        <XBadge x={rx + 28} y={cy - 30} s={0.55} o={A.p('route', 0.4)} tone="neutral" />
        <Txt x={rx} y={cy + 30} s={19} w={800} o={A.p('route', 0.4)}>{V.cards[2].noRoute}</Txt>
        <Device type="pc" x={hx} y={cy - 8} s={0.6} o={A.p('host', 0.4)} />
        <Txt x={hx} y={cy + 30} s={19} w={800} o={A.p('host', 0.4)}>{V.cards[2].host}</Txt>
      </g>
    )
  }
  let cards = null
  if (cardsO > 0.001) {
    if (!P) {
      cards = (
        <g opacity={cardsO}>
          {V.cards.map((c, i) => {
            const x = 40 + i * 300, y = 50, w = 280, h = 170
            const f = cardFill[i]
            const [main, verdict] = c.title.split(' → ')
            return (
              <g key={i} opacity={outlineO} data-obj={`card ${i + 1}`}>
                <rect x={x} y={y} width={w} height={h} rx="12" fill={f > 0.001 ? tint('var(--text-secondary)', Math.round(10 * f)) : 'none'} stroke={f > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2" strokeDasharray={f > 0.5 ? undefined : '7 6'} />
                <g opacity={f}>
                  <Txt x={x + 16} y={y + 30} s={19} w={800} anchor="start">{main}</Txt>
                  {verdict && <Txt x={x + w - 16} y={y + 30} s={19} w={900} anchor="end">{''}</Txt>}
                  {verdict && <Txt x={x + 16} y={y + 54} s={19} w={900} anchor="start">{`→ ${verdict}`}</Txt>}
                  {pics(i, x + w / 2, y + 116, w)}
                </g>
              </g>
            )
          })}
        </g>
      )
    } else {
      const cur = stateAt(A, [['echo', 0, 0.45], ['time', 1, 0.45], ['destination', 2, 0.45]], -1)
      const one = (i, o) => i >= 0 && o > 0.001 && (
        <g key={i} opacity={o} data-obj={`card ${i + 1}`}>
          <rect x={24} y={40} width={492} height={130} rx="14" fill={tint('var(--text-secondary)', 10)} stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={44} y={70} s={19} w={800} anchor="start">{V.cards[i].title}</Txt>
          {pics(i, 270, 122, 440)}
        </g>
      )
      cards = (
        <g opacity={cardsO}>
          {cur.cur < 0 && [0, 1, 2].map(i => <rect key={i} x={24 + i * 170} y={44} width={152} height={122} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" opacity={outlineO} />)}
          {one(cur.cur, cur.k)}
          {cur.k < 1 && one(cur.prev, 1 - cur.k)}
        </g>
      )
    }
  }

  // ---------- chips on the device row ----------
  const travel = (pts, p) => along(pts, clamp(p))
  const chips = []
  if (b === 1) {
    const go = A.p('are', 1.3, 0, easeInOut), back = A.p('yes', 1.1, 0, easeInOut)
    if (go > 0.001 && go < 1) { const [x, y] = travel(path, go); chips.push(<PChip key="req" x={x} y={y - (P ? 0 : 0)} text="echo" shape="icmp" w={78} h={30} />) }
    if (back > 0.001) { const [x, y] = travel([...path].reverse(), back); chips.push(<PChip key="rep" x={x} y={y} text="reply" shape="icmp" w={78} h={30} o={1 - A.p('yes', 0.4, 2.2)} />) }
    chips.push(<Check key="ok" x={D.lap[0] + (P ? 52 : 0)} y={D.lap[1] - (P ? 0 : 50)} s={0.85} o={A.p('yes', 0.3, 1.1) * (1 - A.p('yes', 0.4, 2.2))} />)
  }
  const stops = k => (P ? [D.fw[0], D.fw[1] + 40 + k * 26] : [D.fw[0] - 64 - k * 60, D.fw[1]])
  if (b === 2 || b === 3) {
    const o23 = b === 3 ? 1 - A.p('#3', 0.4) : 1
    // one echo at a time: each stops at the firewall, gets its ✕, and fades before the next one arrives (the last one stays)
    ;[0, 1, 2].forEach(k => {
      const p = A.p('ping', 1.2, k * 1.0, easeInOut)
      const gone = k < 2 ? A.p('ping', 0.35, k * 1.0 + 1.55) : 0
      const o = o23 * (1 - gone)
      if (p <= 0.001 || o <= 0.001) return
      const [x, y] = travel([D.lap, D.net, stops(0)], p)
      chips.push(<PChip key={`p${k}`} x={x} y={y} text="echo" shape="icmp" w={P ? 70 : 64} h={P ? 24 : 30} o={o} />)
      chips.push(<XBadge key={`x${k}`} x={x + (P ? -48 : 0)} y={y - (P ? 0 : 30)} s={0.6} o={A.p('ping', 0.25, k * 1.0 + 1.2) * o} tone="neutral" />)
    })
  }
  if (b === 3) {
    const tp = A.p('browser', 2.0, 0.2, easeInOut)
    if (tp > 0.001) {
      const [x, y] = travel(path, tp)
      chips.push(<PChip key="tcp" x={x} y={y} text={V.chips.tcp} shape="tcp" w={P ? 100 : 104} h={30} o={tp < 1 ? 1 : 1 - A.p('browser', 0.4, 2.6)} />)
      chips.push(<Check key="tcpok" x={D.srv[0] + (P ? 54 : 0)} y={D.srv[1] - (P ? 0 : 56)} s={0.8} o={A.p('browser', 0.3, 2.2) * (1 - A.p('browser', 0.4, 4))} />)
    }
    const ip = A.p('icmp3', 2.2, 0, easeInOut)
    if (ip > 0.001) {
      // phone: the chip waits clear of the firewall icon, then merges into the one «deny ICMP (protocol 1)» pill on «block»
      const [x, y] = travel([D.lap, D.net, P ? [D.fw[0], D.fw[1] + 52] : [D.fw[0] - 92, D.fw[1]]], ip)
      const merge = P ? A.p('block', 0.4) : 0
      chips.push(<PChip key="icmp" x={x} y={y} text={V.chips.icmp} shape="icmp" w={116} h={30} o={1 - merge} />)
      if (!P) chips.push(<XBadge key="ix" x={x} y={y - 32} s={0.65} o={A.p('block', 0.3)} tone="neutral" />)
    }
  }

  // ---------- b2–b3 overlays ----------
  const ovO = until(A, 4, 0.4)
  const puzzleO = span(A, 'puzzle', '#3', 0.4, 0.4)
  const termO = A.p('times', 0.4) * ovO
  const termR = P ? { x: 24, y: 440, w: 236, h: 110 } : { x: 40, y: 60, w: 290, h: 140 }
  const lines = [0, 1, 2].map(k => typed(V.terminal, A.p('times', 0.5, 0.2 + k * 0.45, lin)))
  const brO = A.p('website', 0.4) * ovO
  const brR = P ? { x: 24, y: 560, w: 236, h: 80 } : { x: 350, y: 60, w: 260, h: 140 }
  const load = A.p('website', 1.0, 0.2, lin)
  const qO = span(A, 'down', 'no', 0.35, 0.15) * ovO
  const okO = A.p('no', 0.3, 0.15) * ovO
  const led = b === 2 && A.on('no') && !A.reduced ? 0.4 + 0.6 * Math.abs(Math.sin(A.since('no') * 6)) : 1
  const allowO = A.p('browser', 0.4) * ovO, denyO = A.p('block', 0.4) * ovO
  const allowXY = P ? [24, 300, 'start'] : [580, 268, 'middle']
  const denyXY = P ? [24, 384, 'start'] : [580, 232, 'middle']
  const gridO = A.p('map', 0.4) * ovO
  const grid = P ? { x: 44, y: 206, cols: 8, rows: 3, dx: 26, dy: 26 } : { x: 690, y: 80, cols: 8, rows: 4, dx: 28, dy: 30 }
  const sweep = A.p('map', 1.8, 0.1, easeInOut)
  const magXY = [grid.x + sweep * (grid.cols - 1) * grid.dx, grid.y + grid.dy * (grid.rows - 1) / 2 + Math.sin(sweep * Math.PI * 2) * grid.dy * 0.8]
  const pillO = A.p('failed', 0.45) * ovO
  const moreO = A.p('nothing', 0.4) * ovO
  const overlays = (
    <g>
      {puzzleO > 0.001 && <Pill x={P ? 270 : 780} y={P ? 104 : 110} text="A puzzle" s={21} c="var(--text-primary)" o={puzzleO} />}
      <Win {...termR} title={P ? 'ping server' : 'Terminal'} o={termO}>
        {!P && <Mono x={termR.x + 14} y={termR.y + 50} s={19} w={700} fill="var(--text-secondary)">{'> ping the server'}</Mono>}
        {lines.map((l, k) => l && <Mono key={k} x={termR.x + 14} y={termR.y + (P ? 50 : 76) + k * (P ? 22 : 24)} s={19} w={700}>{l}</Mono>)}
      </Win>
      <Win {...brR} title={P ? 'Browser' : 'Browser'} o={brO}>
        <rect x={brR.x + 14} y={brR.y + 36} width={(brR.w - 28) * load} height="8" rx="4" fill="var(--text-secondary)" opacity="0.6" />
        {!P && [0, 1, 2].map(k => <rect key={k} x={brR.x + 14} y={brR.y + 58 + k * 20} width={[200, 150, 180][k]} height="10" rx="5" fill="var(--text-secondary)" opacity={0.35 * clamp(load * 3 - k)} />)}
        <Check x={brR.x + brR.w - 26} y={brR.y + brR.h - 24} s={0.85} o={A.p('website', 0.3, 1.2)} />
        <Txt x={brR.x + 14} y={brR.y + brR.h - 16} s={19} w={800} anchor="start" o={A.p('website', 0.3, 1.2)}>page loads</Txt>
      </Win>
      <Qmark x={D.srv[0] + (P ? 54 : 0)} y={D.srv[1] - (P ? 0 : 62)} s={0.85} o={qO} />
      {okO > 0.001 && (
        <g opacity={okO}>
          <circle cx={D.srv[0] + (P ? 15 : 18)} cy={D.srv[1] + (P ? 26 : 32)} r="5" fill="var(--success)" opacity={led} />
          <Check x={D.srv[0] + (P ? 54 : 0)} y={D.srv[1] - (P ? 0 : 62)} s={0.85} />
        </g>
      )}
      {allowO > 0.001 && <Pill x={allowXY[0]} y={allowXY[1]} text={V.rules.allow} s={19} anchor={allowXY[2]} c="var(--text-primary)" o={allowO} />}
      {denyO > 0.001 && <Pill x={denyXY[0]} y={denyXY[1]} text={P ? V.rules.denyP : V.rules.deny} s={19} anchor={denyXY[2]} c="var(--text-primary)" o={denyO} />}
      {P && denyO > 0.001 && <XBadge x={denyXY[0] + V.rules.denyP.length * 19 * 0.56 + 28 + 18} y={denyXY[1] - 3} s={0.65} o={denyO} tone="neutral" />}
      {gridO > 0.001 && (
        <g opacity={gridO} data-obj="address grid">
          {Array.from({ length: grid.cols * grid.rows }, (_, i) => {
            const cx = grid.x + (i % grid.cols) * grid.dx, cy = grid.y + Math.floor(i / grid.cols) * grid.dy
            const lit = Math.abs(cx - magXY[0]) < grid.dx * 0.8 && Math.abs(cy - magXY[1]) < grid.dy * 1.2
            return <circle key={i} cx={cx} cy={cy} r={lit ? 6 : 4.5} fill={lit ? 'var(--text-primary)' : 'var(--text-secondary)'} opacity={lit ? 1 : 0.6} />
          })}
          <Magnifier x={magXY[0]} y={magXY[1]} />
        </g>
      )}
      {pillO > 0.001 && (P
        ? (
          <g opacity={pillO} data-obj="pill">
            <rect x={24} y={44} width={492} height={86} rx="20" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <Txt x={270} y={80} s={22} w={800}>A failed ping =</Txt>
            <Txt x={270} y={112} s={22} w={800}>ICMP didn’t get through</Txt>
          </g>
        )
        : <Pill x={400} y={470} text={V.pill} s={21} c="var(--text-primary)" o={pillO} />)}
      {moreO > 0.001 && <Pill x={P ? 270 : 790} y={P ? 152 : 470} text={V.nothing} s={19} c="var(--warning)" o={moreO} />}
    </g>
  )

  // ---------- b4: Lab 11, then the services preview ----------
  const labO = A.p('eleven', 0.45) * (1 - A.p('foundations', 0.5))
  const labY = P ? 600 : 452
  const envO = A.p('ping4', 0.4)
  const envOpen = A.p('ping4', 0.6, 0.4)
  const mb = P ? { x: 30, y: 300, w: [150, 160, 170] } : { x: 180, y: 150, w: [200, 200, 200] }
  const mbO = A.p('header', 0.4) * (1 - A.p('foundations', 0.5))
  // the heading arrives on «foundations», as the Lab 11 strip and the bar leave, so the frame is never empty
  const svcO = A.p('foundations', 0.45, 0.3)
  const svcY = P ? [300, 400] : [150, 250]
  const icons = [['terminal', 'remote access'], ['folder', 'files'], ['envelope', 'email']]
  return (
    <g>
      {devices}
      {b0Items}
      {cards}
      {chips}
      {overlays}
      {labO > 0.001 && (
        <g opacity={labO}>
          <LabStrip P={P} y={labY} h={P ? 50 : 56} lab={V.lab.lab} text={V.lab.text} p={A.p('eleven', 1.0, 0, lin)} />
          <Envelope x={P ? 482 : 880} y={labY + (P ? 25 : 28)} s={0.62} o={envO} open={envOpen} seal={0} />
        </g>
      )}
      {mbO > 0.001 && (
        <g opacity={mbO}>
          <PacketBar P={P} vertical={false} x={mb.x} y={mb.y} h={56} blocks={[
            { label: V.lab.bar, w: mb.w[0], kind: 'hdr' },
            { label: V.lab.field, w: mb.w[1], kind: 'hdr', o: A.p('p1b', 0.4), hi: bump(A.since('p1b'), 1.0) },
            { label: V.lab.l4, w: mb.w[2], kind: 'enc', scr: 0, o: A.p('port', 0.4) },
          ]} t={t} reduced={A.reduced} />
        </g>
      )}
      {svcO > 0.001 && <Txt x={P ? 270 : 480} y={svcY[0]} s={P ? 24 : 26} w={900} o={svcO}>{`Next: the ${V.services.heading}`}</Txt>}
      {/* «foundations»: what Part 1 has covered so far, ticked, until the services arrive on «job» */}
      {svcO > 0.001 && <Txt x={P ? 270 : 480} y={svcY[0] + (P ? 56 : 52)} s={P ? 21 : 22} w={700} fill="var(--text-secondary)" o={svcO * (1 - A.p('job', 0.4))}>{'✓ ports · ✓ TCP and UDP · ✓ ICMP'}</Txt>}
      {icons.map(([k, lab], i) => {
        const p = A.p('job', 0.6, i * 0.3, backOut)
        if (p <= 0.001) return null
        const x = (P ? 140 : 330) + i * (P ? 130 : 150), y = svcY[1]
        return (
          <g key={k} opacity={clamp(p)} transform={`translate(${(1 - clamp(p)) * 60} 0)`}>
            <circle cx={x} cy={y} r="36" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
            {k === 'terminal' && <TermIcon x={x} y={y} />}
            {k === 'folder' && <g transform={`translate(${x} ${y}) scale(1.1)`}><Glyph kind="folder" c="var(--text-primary)" /></g>}
            {k === 'envelope' && <Envelope x={x} y={y} s={0.7} seal={0} />}
            <Txt x={x} y={y + 64} s={19} w={700} fill="var(--text-secondary)">{lab}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// P1-11 · remote-access — Remote access: 22, 23, 3389
// ====================================================================================================================
function Postcard({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="postcard">
      <rect x="-46" y="-30" width="92" height="60" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x="20" y="-22" width="18" height="20" rx="2" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="4" y1="-24" x2="4" y2="24" stroke="var(--text-secondary)" strokeWidth="1.5" />
      {[-14, -4, 6, 16].map(dy => <line key={dy} x1="-38" y1={dy} x2="-4" y2={dy} stroke="var(--text-secondary)" strokeWidth="2" />)}
      {[6, 16].map(dy => <line key={dy} x1="10" y1={dy} x2="38" y2={dy} stroke="var(--text-secondary)" strokeWidth="2" />)}
    </g>
  )
}
function MiniDesktop({ x, y, w, h, o = 1, title }) {
  if (o <= 0.001) return null
  return (
    <Win x={x} y={y} w={w} h={h} title={title} o={o}>
      <rect x={x + 8} y={y + 32} width={w - 16} height={h - 40} rx="4" fill={tint('var(--accent-blue)', 30)} />
      {[0, 1, 2].map(k => <rect key={k} x={x + 16} y={y + 40 + k * 18} width="14" height="12" rx="2" fill="var(--surface)" opacity="0.85" />)}
      <rect x={x + w * 0.45} y={y + 42} width={w * 0.42} height={Math.max(20, h - 78)} rx="3" fill="var(--surface)" opacity="0.9" />
      <rect x={x + 8} y={y + h - 18} width={w - 16} height="10" fill="var(--text-secondary)" opacity="0.55" />
    </Win>
  )
}
function Headset({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="headset" fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round">
      <path d="M -16 4 L -16 -2 A 16 16 0 0 1 16 -2 L 16 4" />
      <rect x="-20" y="0" width="8" height="14" rx="3" fill="var(--surface)" />
      <rect x="12" y="0" width="8" height="14" rx="3" fill="var(--surface)" />
      <path d="M 16 14 Q 14 22 4 22" />
    </g>
  )
}
function KeyChip({ x, y, label, lo = 1, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const w = label && lo > 0.001 ? 44 + label.length * 19 * 0.56 + 10 : 44
  return (
    <g opacity={o} data-obj={`key ${label}`}>
      {glow > 0.001 && <rect x={x - w / 2 - 6} y={y - 24} width={w + 12} height="48" rx="20" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x - w / 2} y={y - 18} width={w} height="36" rx="18" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <KeyIcon x={x - w / 2 + 24} y={y} c="var(--text-primary)" />
      {label && lo > 0.001 && <Txt x={x - w / 2 + 44} y={y + 7} s={19} w={800} anchor="start" o={lo}>{label}</Txt>}
    </g>
  )
}
const DoorGeoFor = (P, top, [x0, x1]) => doorGeo(P, { y_top: top, x0, x1 })

function RemoteDoors({ A, P, scene }) {
  const V = scene.visual
  const b = A.b, t = A.t
  // ---------- geometry ----------
  const G = P
    ? { pc: [80, 600], sw: [180, 430], bx: [310, 506], top: 290, closet: [298, 262, 220, 272], closetLbl: [304, 252],
        park: [225, 382], term: { x: 24, y: 480, w: 226, h: 90 }, thumb: { x: 24, y: 470, w: 196, h: 92 } }
    : { pc: [110, 300], sw: [430, 300], bx: [700, 900], top: 209, closet: [680, 180, 240, 300], closetLbl: [692, 470],
        park: [430, 245], term: { x: 30, y: 110, w: 250, h: 110 }, thumb: { x: 40, y: 120, w: 220, h: 112 } }
  const DG = doorGeo(P, { y_top: G.top, x0: G.bx[0], x1: G.bx[1] })
  const d1 = DG.door(0), d2 = DG.door(1)
  const lane = P ? [G.sw[0], 390] : [G.sw[0], 272]
  const toSw = P ? [[80, 466], [80, 390], lane] : [[150, 272], lane]
  const tubePts = P ? [[80, 576], [80, 430], [DG.x0, 430]] : [[150, 300], [650, 300], [650, d2.cy], [DG.x0, d2.cy]]
  const linkPts = P ? [[80, 576], [80, 430], [DG.x0, 430]] : [[150, 300], [DG.x0, 300]]
  const linkRec = P ? [[80, 576], [80, d1.cy], [DG.x0, d1.cy]] : [[150, 300], [DG.x0, 300]]

  // ---------- the set and its swaps ----------
  const swap = A.p('rdp', 0.6)            // b5: R1's closet → the Windows server Records
  // b7: the diagram stays; the closet widens, R1 comes back beside Records, and each rule is applied on its phrase
  const m7 = A.p('policy', 0.7, 0, easeInOut)
  const stage = 1
  const r1O = (1 - swap) * stage
  const recO = swap * stage
  const swO = (1 - swap) * stage
  const netP = mix(0.3, 1, A.p('network', 0.8, 0, lin))
  const closetP = A.p('closets', 0.7)
  const deskGlow = b === 0 ? A.p('desk', 0.4) * (1 - A.p('desk', 0.6, 2.5)) : 0
  const r1Glow = b === 3 ? A.p('checks', 0.4) * (1 - A.p('checks', 0.6, 2.4)) : 0
  // impostor (b3)
  const imp = b === 3 ? A.p('pretends', 0.7, 0, easeInOut) * (1 - A.p('seal', 0.6, 0, easeInOut)) : 0
  // doors
  const tnO = A.p('telnet', 0.4)
  const sshO = A.p('ssh', 0.4)
  const r1Doors = [
    { id: 'telnet', port: 23, tr: 'TCP', name: 'Telnet', state: 'shut', o: tnO, plate: typed('TCP 23', A.p('twentythree', 0.6, 0, lin)) },
    { id: 'ssh', port: 22, tr: 'TCP', name: `SSH${typed(' + SFTP', A.p('tt4', 0.6, 0, lin))}`, state: 'shut', o: sshO, plate: typed('TCP 22', A.p('twentytwo', 0.6, 0, lin)), glow: b === 4 ? bump(A.since('tt4'), 1.2) : 0 },
  ]
  const vncK = A.p('vnc', 0.5) * (1 - m7)
  const recDoors = [
    { id: 'rdp', port: 3389, tr: 'TCP', name: 'RDP', state: 'shut', o: A.p('rdp', 0.4, 0.3), plate: typed('TCP 3389', A.p('thirtythree', 0.7, 0, lin)) },
    { id: 'vnc', port: 5900, tr: 'TCP', name: V.vnc.name, state: 'shut', o: 0.6 * vncK, plate: typed('TCP 5900', A.p('vnc', 0.7, 0.2, lin)) },
  ]
  const closetO = closetP * stage
  // b7 geometry: the closet widens to hold R1 (left) and Records (right, where it already stands)
  const C7 = P
    ? { closet: [28, 250, 484, 284], lbl: [500, 524, 'end'], r1: [44, 270], link: [[80, 576], [80, 290 + 166]], cloud: [270, 182], wallY: 237, wall: [28, 512],
        probes: { n22: 168, n23: 92, n3389: 430 }, home: [440, 588], fence: [408, 438] }
    : { closet: [444, 180, 476, 300], lbl: [908, 470, 'end'], r1: [458, 670], link: [[150, 300], [458, 300]], cloud: [690, 80], wallY: 149, wall: [444, 920],
        probes: { n22: 580, n23: 500, n3389: 830 }, home: [300, 440], fence: [800, 356] }
  const cl = G.closet.map((v, i) => mix(v, C7.closet[i], m7))
  const set = (
    <g>
      {/* links */}
      <g opacity={stage * (1 - m7)}>
        <polyline points={(swap < 1 ? linkPts : linkRec).map(q => q.join(',')).join(' ')} fill="none" stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity={0.55 * netP} strokeDasharray={netP < 0.99 ? '8 7' : undefined} />
      </g>
      {m7 > 0.001 && <polyline points={C7.link.map(q => q.join(',')).join(' ')} fill="none" stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity={0.55 * m7} />}
      {/* the closet */}
      {closetO > 0.001 && (
        <g opacity={closetO} data-obj="closet">
          <rect x={cl[0]} y={cl[1]} width={cl[2]} height={cl[3]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />
          <Txt x={G.closetLbl[0]} y={G.closetLbl[1]} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={1 - m7}>Closet</Txt>
          <Txt x={C7.lbl[0]} y={C7.lbl[1]} s={19} w={800} anchor={C7.lbl[2]} fill="var(--text-secondary)" o={m7}>Closet</Txt>
        </g>
      )}
      <g opacity={mix(0.35, 1, closetP)}>
        {r1Glow > 0.001 && <rect x={DG.x0 - 8} y={G.top - 8} width={DG.x1 - DG.x0 + 16} height={DG.height(2) + 16} rx="20" fill="var(--warning)" opacity={0.3 * r1Glow * r1O} />}
        <DoorBuilding P={P} y_top={G.top} x0={G.bx[0]} x1={G.bx[1]} rows={2} doors={r1Doors} name="R1" o={r1O * (1 - 0.85 * clamp(imp * 1.4))} />
        <DoorBuilding P={P} y_top={G.top} x0={G.bx[0]} x1={G.bx[1]} rows={1 + vncK} doors={recDoors} name="Records" o={recO} roofTag={{ text: 'Windows server', o: A.p('windows5', 0.4) * (1 - m7) }} />
        {recO > 0.001 && (
          <g opacity={recO * A.p('rdp', 0.4, 0.3)}>
            <rect x={DG.x1 - (P ? 40 : 46)} y={G.top + (P ? 18 : 16)} width="28" height="20" rx="3" fill={tint('var(--accent-blue)', 30)} stroke="var(--text-secondary)" strokeWidth="2" />
          </g>
        )}
        <LockBadge x={P ? 488 : 880} y={d1.plateY - 7} s={0.9} o={A.p('enc5', 0.4) * recO} />
      </g>
      {/* the impostor slides into R1's place */}
      {imp > 0.001 && (
        <g transform={`translate(${(1 - imp) * (P ? 260 : 300)} 0)`} opacity={clamp(imp * 1.5)} data-obj="impostor">
          <rect x={DG.x0 + 6} y={G.top + 6} width={DG.x1 - DG.x0 - 12} height={DG.height(2) - 12} rx="14" fill="var(--surface)" stroke="var(--warning)" strokeWidth="3" strokeDasharray="9 6" />
          <Device type="router" x={(DG.x0 + DG.x1) / 2} y={G.top + (P ? 54 : 66)} s={P ? 0.7 : 0.8} />
          <Txt x={(DG.x0 + DG.x1) / 2} y={G.top + (P ? 108 : 124)} s={21} w={900}>R1</Txt>
          <Txt x={(DG.x0 + DG.x1) / 2} y={G.top + (P ? 136 : 154)} s={19} w={700} fill="var(--text-secondary)">(an impostor)</Txt>
        </g>
      )}
      {/* Dana's PC + the switch */}
      <g opacity={stage}>
        {deskGlow > 0.001 && <circle cx={G.pc[0]} cy={G.pc[1] - 4} r="42" fill="var(--warning)" opacity={0.3 * deskGlow} />}
        <Device type="pc" x={G.pc[0]} y={G.pc[1]} s={P ? 0.7 : 0.9} />
        <Txt x={G.pc[0]} y={P ? 646 : 352} s={19} w={800}>{V.desk}</Txt>
        <g opacity={swO}>
          <Device type="switch" x={G.sw[0]} y={G.sw[1]} s={P ? 0.42 : 0.5} t={t} reduced={A.reduced} />
          {!P && <Txt x={G.sw[0]} y={G.sw[1] + 38} s={19} w={700} fill="var(--text-secondary)">Switch</Txt>}
        </g>
      </g>
    </g>
  )

  // ---------- b0: the terminal and the desktop ----------
  const termO = A.p('command', 0.4) * (1 - swap) * stage * (P ? until(A, 3) : (1 - (b === 3 ? A.p('summary', 0.5) : 0)) * (b === 4 ? A.p('#4', 0.4) : 1))
  const tLine1 = b === 4 ? `sftp>${typed(' put notes.txt', A.p('file', 0.7, 0, lin))}` : `R1>${typed(' show clock', A.p('prints', 0.7, 0, lin))}`
  const tLine2 = b === 4 ? typed('notes.txt  100%', A.p('file', 0.5, 1.6, lin)) : typed('09:05:12 Mon', A.p('prints', 0.5, 0.8, lin))
  const term = termO > 0.001 && (
    <Win {...G.term} title="Terminal" o={termO}>
      <Mono x={G.term.x + 14} y={G.term.y + 54} s={19} w={800}>{tLine1}</Mono>
      {tLine2 && <Mono x={G.term.x + 14} y={G.term.y + 80} s={19} w={700} fill="var(--text-secondary)">{tLine2}</Mono>}
    </Win>
  )
  const thumb0 = span(A, 'desktop', '#1', 0.4, 0.4)
  const thumb5 = A.p('desk5', 0.5) * stage * (1 - m7)
  const thumbs = (
    <g>
      {thumb0 > 0.001 && <MiniDesktop x={P ? 266 : 296} y={P ? 500 : 130} w={P ? 0 : 110} h={P ? 0 : 84} o={P ? 0 : thumb0} />}
      {P && thumb0 > 0.001 && <MiniDesktop x={140} y={520} w={110} h={70} o={0} />}
      <MiniDesktop {...G.thumb} title="Records" o={thumb5} />
      <Headset x={P ? 252 : 294} y={P ? 520 : 180} o={A.p('help', 0.4) * until(A, 6)} />
    </g>
  )

  // ---------- b1: Telnet's plain-text password ----------
  const tnGo = A.p('plain', 1.6, 0, easeInOut)
  const tnUp = A.p('plain', 0.4, 1.6, easeInOut)
  const sharp = A.p('password', 0.5)
  const morph = A.p('postcard', 0.5)
  const chipXY = tnUp > 0 ? [mix(lane[0], G.park[0], tnUp), mix(lane[1], G.park[1], tnUp)] : along(toSw, tnGo)
  const chipO = A.p('plain', 0.3) * (1 - morph) * stage
  const pw = P ? null : V.password
  const telnetChip = chipO > 0.001 && (
    <g opacity={chipO} transform={`translate(${chipXY[0]} ${chipXY[1]})`} data-obj="telnet chip">
      <rect x={P ? -66 : -126} y={P ? -28 : -18} width={P ? 132 : 252} height={P ? 56 : 36} rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {P
        ? <><Mono x={-54} y={-5} s={19} w={800} o={mix(0.45, 1, sharp)}>Password:</Mono><Mono x={-54} y={19} s={19} w={800} o={mix(0.45, 1, sharp)}>Spring2026</Mono></>
        : <Mono x={-114} y={7} s={19} w={800} o={mix(0.45, 1, sharp)}>{pw}</Mono>}
    </g>
  )
  const card = A.p('postcard', 0.5) * (1 - A.p('#3', 0.4))
  const pcXY = P ? [170, 382] : G.park
  const envXY = P ? [262, 382] : [590, 245]
  const envO = A.p('sealed', 0.45) * (1 - swap) * stage
  const glint = b === 3 ? bump(A.since('seal'), 1.0) : 0
  // eavesdropper
  const evO = A.p('capturing', 0.45) * until(A, 3)
  const capR = P ? { x: 84, y: 262, w: 196, h: 88 } : { x: 330, y: 380, w: 270, h: 76 }
  const evXY = P ? [50, 308] : [294, 418]
  const capText = A.p('screen', 0.4)
  const scr = A.p('everything', 0.5)
  const scramble = '#%&*@$?!§¤+=~^'
  const scrambled = str => str.split('').map((c, i) => (c === ' ' ? ' ' : scramble[(i * 7 + 3) % scramble.length])).join('')
  const eyeP = b === 2 ? bump(A.since('read'), 1.2) : 0
  const capLines = P ? ['Password:', 'Spring2026'] : [V.password]
  const eaves = evO > 0.001 && (
    <g opacity={evO}>
      <line x1={P ? 140 : G.sw[0]} y1={P ? 420 : 312} x2={P ? 140 : G.sw[0]} y2={P ? capR.y + capR.h : capR.y} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="5 5" />
      <Person x={evXY[0]} y={evXY[1]} />
      {eyeP > 0.001 && <g transform={`translate(${evXY[0]} ${evXY[1] - 36}) scale(${0.7 + 0.25 * eyeP})`} opacity={eyeP}><Glyph kind="eye" c="var(--text-primary)" /></g>}
      <Win {...capR} title="capture">
        {capLines.map((l, k) => <Mono key={k} x={capR.x + 14} y={capR.y + (P ? 52 : 56) + k * 24} s={19} w={800} fill={scr > 0.5 ? 'var(--text-primary)' : 'var(--error-text)'} o={capText}>{scr > 0.5 ? scrambled(l) : l}</Mono>)}
      </Win>
    </g>
  )

  // ---------- b2: the SSH tube ----------
  const tubeP = A.p('encrypted', 1.0, 0, easeInOut)
  const tubeO = (1 - swap) * stage
  const loginP = A.p('log', 1.6, 0, easeInOut)
  const loginXY = along(tubePts, loginP)
  const loginO = A.p('log', 0.3) * (1 - A.p('log', 0.3, 1.6)) * (b === 2 ? 1 : 0)
  const fileP = A.p('file', 1.6, 0, easeInOut)
  const fileHome = P ? [150, 600] : [200, 338]
  const fileXY = A.on('file') ? along([fileHome, ...tubePts.slice(P ? 1 : 0)], fileP) : fileHome
  const fileO = b === 4 ? A.p('file0', 0.4) * (1 - A.p('file', 0.3, 1.6)) : 0
  const connP = b === 3 ? A.p('connect', 0.9, 0, easeInOut) * (1 - A.p('connect', 0.5, 4)) : 0

  // ---------- b3: keys, fingerprint ----------
  const k3 = until(A, 4)
  const keyO = A.p('key', 0.4) * (1 - swap) * stage
  const keysY = P ? 498 : 430
  const privXY = P ? [372, keysY] : [760, keysY]
  const pubSlide = A.p('public', 0.8, 0, easeInOut)
  const pubXY = P ? [mix(470, 190, pubSlide), keysY] : [mix(866, 560, pubSlide), keysY]
  const hashP = A.p('summary', 1.2, 0, easeInOut)
  const fpR = P ? { x: 24, y: 40, w: 492, h: 78 } : { x: 30, y: 100, w: 260, h: 100 }
  // desktop: the terminal fades as the summary leaves, so the chip lands on the empty spot of the card's fingerprint line
  const hashTo = P ? [270, 80] : [170, 166]
  const hashXY = [mix(pubXY[0], hashTo[0], hashP), mix(pubXY[1] - 30, hashTo[1], hashP)]
  const hashO = b === 3 ? A.p('summary', 0.3) * (1 - A.p('fingerprint', 0.3)) : 0
  const fpO = A.p('fingerprint', 0.4) * k3 * (P ? 1 - A.p('warning', 0.3) : 1)
  const savedO = A.p('remembers', 0.4) * (1 - swap) * stage
  const warnO = A.p('warning', 0.4) * k3 * (P ? 1 - A.p('seal', 0.4, 0.6) : 1)
  const fp = fpO > 0.001 && (
    <g opacity={fpO} data-obj="fingerprint card">
      <rect x={fpR.x} y={fpR.y} width={fpR.w} height={fpR.h} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <g transform={`translate(${fpR.x + 30} ${fpR.y + fpR.h / 2})`}><Glyph kind="fingerprint" c="var(--text-primary)" /></g>
      <Txt x={fpR.x + 58} y={fpR.y + (P ? 32 : 40)} s={19} w={700} anchor="start" fill="var(--text-secondary)">R1’s fingerprint</Txt>
      <Mono x={fpR.x + 58} y={fpR.y + (P ? 60 : 72)} s={19} w={800}>{V.fingerprint}</Mono>
    </g>
  )

  // ---------- b4: SFTP ----------
  const sftpO = A.p('sftp', 0.4) * (1 - swap)
  const nextO = A.p('next', 0.4) * (1 - swap)

  // ---------- b5: RDP, scanners, the rule, the VPN ----------
  const b5O = stage * (b === 5 ? 1 : b === 6 ? 1 - A.p('vnc', 0.4) : 0)
  const cloudO = A.p('attacked', 0.5) * b5O
  const cloudXY = P ? [270, 80] : [500, 86]
  const ruleO = A.p('never', 0.4) * b5O
  const ruleXY = P ? [24, 172, 'start'] : [720, 160, 'middle']
  const scanPath = P ? [[290, 112], [290, 362], [DG.x0, d1.cy]] : [[540, 112], [DG.x0 - 4, d1.cy]]
  const stopAt = P ? 0.14 : 0.18
  const dots = []
  if (cloudO > 0.001 && A.on('attackers')) {
    const blocked = A.on('never')
    for (let k = 0; k < 5; k++) {
      const base = A.reduced ? (k + 1) / 6 : ((A.since('attackers') * 0.45 + k / 5) % 1)
      let q = base
      if (blocked) q = Math.min(base, stopAt)
      const [x, y] = along(scanPath, q * 0.92)
      dots.push(<circle key={k} cx={x} cy={y} r="6" fill="var(--text-primary)" opacity={0.85} />)
    }
  }
  const guessO = b === 5 && A.on('guess') ? 1 - A.p('never', 0.3) : 0
  const guesses = guessO > 0.001 && [0, 1, 2].map(k => {
    const s = A.reduced ? 0.3 : ((A.since('guess') * 1.1 + k / 3) % 1)
    // guesses stay off Dana's PC link (which enters the door at d1.cy) and off the scanners' dot path
    const [x, y] = P ? [DG.x0 - 72 - Math.sin(s * Math.PI) * 30, d1.cy + [-32, 32, 64][k]] : [DG.x0 - 56 - Math.sin(s * Math.PI) * 34, d1.cy + 30 + k * 32]
    return <PChip key={k} x={x} y={y} w={56} h={24} text="***" mono fs={19} o={guessO * (1 - s * 0.6)} />
  })
  const stopXY = along(scanPath, stopAt * 0.92)
  const homeO = A.p('vpn', 0.4) * b5O
  const homeXY = P ? [80, 250] : [450, 455]
  const vpnPts = P ? [[112, 250], [250, 250], [250, d1.cy], [DG.x0, d1.cy]] : [[490, 455], [640, 455], [640, d1.cy], [DG.x0, d1.cy]]
  const vpnP = A.p('vpn', 0.4, 0.1, easeInOut)
  const rdpP = A.p('vpn', 0.6, 0.35, easeInOut)
  const rdpXY = along(vpnPts, rdpP)

  // ---------- b6: VNC ----------
  const b6O = stage * (b === 6 ? 1 : 0)
  const osO = A.p('any', 0.4) * b6O
  const os = ['Windows', 'macOS', 'Linux']
  // desktop: a row above Dana's PC (clear of the closet); phone: the empty band at the top
  const osX = P ? [160, 270, 372] : [91, 199, 291]
  const osY = P ? 96 : 257
  const vncTube = P ? [[104, 600], [250, 600], [250, d2.cy], [DG.x0, d2.cy]] : [[150, 300], [650, 300], [650, d2.cy], [DG.x0, d2.cy]]
  const recBottom = G.top + DG.height(2)
  const weakXY = P ? [408, recBottom + 42] : [800, recBottom + 38]

  // ---------- b7: the policy, applied rule by rule on the diagram ----------
  const labO = A.p('twelve', 0.45)
  // R1 is back: «SSH only» lights 22, «Telnet turned off» shuts 23 with ✕; the lab line reopens 23 on «Telnet», shuts it on «SSH»
  const tel7 = A.p('tel7', 0.35) * (1 - A.p('ssh7', 0.35))
  const x23 = A.p('off', 0.35) * (1 - tel7)
  const lit22 = A.p('only', 0.4) * (1 - tel7)
  const r1b = DoorGeoFor(P, G.top, C7.r1)
  const r1bDoors = [
    { id: 'telnet7', port: 23, tr: 'TCP', name: 'Telnet', state: 'shut', plateO: 1 - 0.45 * x23, nameO: 1 - 0.45 * x23, lit: tel7, swing: tel7, glow: tel7 },
    { id: 'ssh7', port: 22, tr: 'TCP', name: 'SSH', state: 'shut', lit: lit22, swing: lit22, glow: b === 7 ? bump(A.since('only'), 1.2) + bump(A.since('ssh7'), 1.2) : 0 },
  ]
  // Records' 3389 door: a «clinic» fence, then the VPN tube from home re-lights on «VPN»
  const fenceO = A.p('clinic7', 0.45)
  const rec7Glow = b === 7 ? bump(A.since('windows'), 1.4) : 0
  const home7O = A.p('vpn7', 0.4) * (1 - A.p('twelve', 0.4))
  const vpn7Pts = P ? [[404, C7.home[1]], [290, C7.home[1]], [290, d1.cy], [DG.x0, d1.cy]] : [[340, C7.home[1]], [685, C7.home[1]], [685, d1.cy], [DG.x0, d1.cy]]
  const vpn7P = A.p('vpn7', 0.6, 0.1, easeInOut)
  const rdp7P = A.p('vpn7', 0.9, 0.6, easeInOut)
  const rdp7XY = along(vpn7Pts, rdp7P)
  // «at the edge»: a wall between the Internet and the closet; a probe bounces off it on each number word
  const cloud7O = m7
  const wallP = A.p('edge', 0.7, 0, easeInOut)
  const probes = [['n22', '22'], ['n23', '23'], ['n3389', '3389']]
  // the corner legend: three short lines, each typed on its rule
  const L = P ? { x: 24, y: 40, w: 492, h: 112, title: 64, rows: [90, 114, 138] } : { x: 40, y: 40, w: 370, h: 118, title: 66, rows: [94, 118, 142] }
  const legO = m7 * (P ? 1 - A.p('twelve', 0.4) : 1)
  const legRows = V.policy.rows
  // each row is [[text, cueKey], …]: every part is typed on its own spoken phrase
  const legText = row => row.map(([tx, k]) => typed(tx, A.p(k, 0.6, 0, lin))).join('')
  return (
    <g>
      {tubeO > 0.001 && <Tube pts={tubePts} p={tubeP} o={tubeO} w={P ? 30 : 34} />}
      {set}
      {thumbs}
      {connP > 0.001 && (() => {
        const pts = partial(tubePts, connP), e = pts[pts.length - 1], q = pts[pts.length - 2]
        return <g><polyline points={pts.slice(0, -1).map(v => v.join(',')).join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" /><Arrow x1={q[0]} y1={q[1]} x2={e[0]} y2={e[1]} w={2.5} dash="6 5" /></g>
      })()}
      {loginO > 0.001 && <PChip x={loginXY[0]} y={loginXY[1]} text="login" shape="tcp" w={78} h={26} o={loginO} />}
      {fileO > 0.001 && <PChip x={fileXY[0]} y={fileXY[1]} text="file" shape="tcp" w={60} h={26} o={fileO} />}
      {term}
      {/* Telnet → postcard; the sealed letter */}
      {telnetChip}
      <Postcard x={pcXY[0]} y={pcXY[1]} s={P ? 0.85 : 1} o={card * stage} />
      <Envelope x={envXY[0]} y={envXY[1]} s={P ? 0.9 : 1.1} o={envO} glint={glint} />
      {eaves}
      {/* keys + fingerprint */}
      <KeyChip x={privXY[0]} y={privXY[1]} label={V.keys[0]} lo={A.p('private', 0.4)} o={keyO} glow={b === 3 ? bump(A.since('private'), 1) : 0} />
      <KeyChip x={pubXY[0]} y={pubXY[1]} label={V.keys[1]} lo={A.p('public', 0.4, 0.7)} o={keyO} />
      {hashO > 0.001 && <PChip x={hashXY[0]} y={hashXY[1]} text="4f…c1" mono w={86} h={28} o={hashO} />}
      {fp}
      {savedO > 0.001 && <Pill x={P ? 172 : 110} y={P ? 552 : 396} text={`Saved: ${V.saved}`} s={19} c="var(--text-primary)" o={savedO} />}
      {warnO > 0.001 && <Pill x={P ? 270 : 160} y={P ? 80 : 232} text={`⚠ ${V.warning}`} s={19} c="var(--warning)" o={warnO} />}
      {/* SFTP */}
      {sftpO > 0.001 && <Pill x={P ? 270 : 470} y={P ? 70 : 64} text={V.sftp} s={P ? 19 : 21} c="var(--text-primary)" o={sftpO} />}
      {nextO > 0.001 && <Pill x={P ? 270 : 690} y={P ? 116 : 64} text={V.nextTag} s={19} anchor={P ? 'middle' : 'start'} c="var(--text-secondary)" o={nextO} />}
      {/* RDP: the internet, the scanners, the rule, the VPN */}
      {cloudO > 0.001 && (
        <g opacity={cloudO} data-obj="internet">
          <Device type="cloud" x={cloudXY[0]} y={cloudXY[1]} s={P ? 0.85 : 1.05} />
          <Txt x={cloudXY[0]} y={cloudXY[1] + 7} s={19} w={800} fill="var(--text-secondary)">Internet</Txt>
        </g>
      )}
      {dots}
      {guesses}
      {ruleO > 0.001 && (
        <g>
          <Pill x={ruleXY[0]} y={ruleXY[1]} text={V.rule} s={19} anchor={ruleXY[2]} c="var(--text-primary)" o={ruleO} />
          <XBadge x={stopXY[0] + (P ? 30 : -30)} y={stopXY[1] - (P ? 0 : 6)} s={0.65} o={ruleO} tone="neutral" />
        </g>
      )}
      {homeO > 0.001 && (
        <g opacity={homeO}>
          <Tube pts={vpnPts} p={vpnP} w={26} />
          <Device type="pc" x={homeXY[0]} y={homeXY[1]} s={0.7} />
          <Txt x={homeXY[0]} y={homeXY[1] + 44} s={19} w={800}>{V.home}</Txt>
          {rdpP > 0.001 && rdpP < 1 && <PChip x={rdpXY[0]} y={rdpXY[1]} text="RDP" shape="tcp" w={58} h={22} />}
          <Check x={DG.x0 - (P ? 24 : 26)} y={d1.cy - (P ? 30 : 32)} s={0.75} o={A.p('vpn', 0.3, 0.9)} />
        </g>
      )}
      {/* VNC */}
      {b6O > 0.001 && (
        <g opacity={b6O}>
          {/* «SSH or a VPN»: the tube grows along the link into the 5900 door */}
          <Tube pts={vncTube} p={A.p('ssh6', 1.0, 0, easeInOut)} w={P ? 26 : 30} />
          {/* "weak" is pinned to the 5900 door (under the building, with a pin line) */}
          {A.p('weak', 0.4) > 0.001 && (
            <g opacity={A.p('weak', 0.4)} data-obj="weak pin">
              <line x1={weakXY[0]} y1={recBottom} x2={weakXY[0]} y2={weakXY[1] - 18} stroke="var(--warning)" strokeWidth="2.5" />
              <Pill x={weakXY[0]} y={weakXY[1]} text={V.vnc.tag} s={19} c="var(--warning)" />
            </g>
          )}
          {os.map((n, i) => <Pill key={n} x={osX[i]} y={osY} text={n} s={19} c="var(--text-secondary)" o={osO * A.p('any', 0.3, i * 0.25)} />)}
        </g>
      )}
      {/* ---------- b7: the policy on the diagram ---------- */}
      {m7 > 0.001 && (
        <g data-obj="policy">
          {/* R1 back in the closet, beside Records */}
          <DoorBuilding P={P} y_top={G.top} x0={C7.r1[0]} x1={C7.r1[1]} rows={2} doors={r1bDoors} name="R1" o={m7} />
          <XBadge x={r1b.door(0).gx} y={r1b.door(0).cy} s={0.6} o={x23 * m7} tone="neutral" />
          {rec7Glow > 0.001 && <rect x={DG.x0 - 6} y={G.top - 6} width={DG.x1 - DG.x0 + 12} height={DG.height(1) + 12} rx="20" fill="var(--warning)" opacity={0.25 * rec7Glow} />}
          {/* the 3389 fence: a dashed outline round the door row + its rule */}
          {fenceO > 0.001 && (
            <g opacity={fenceO} data-obj="fence">
              <rect x={DG.x0 + 4} y={d1.y0 + 2} width={DG.x1 - DG.x0 - 8} height={DG.pitch - 4} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" />
              <line x1={C7.fence[0]} y1={d1.y1} x2={C7.fence[0]} y2={C7.fence[1] - 18} stroke="var(--text-primary)" strokeWidth="2.5" />
              <Pill x={C7.fence[0]} y={C7.fence[1]} text={V.policy.fence} s={19} c="var(--text-primary)" />
            </g>
          )}
          {home7O > 0.001 && (
            <g opacity={home7O}>
              <Tube pts={vpn7Pts} p={vpn7P} w={P ? 24 : 26} />
              <Device type="pc" x={C7.home[0]} y={C7.home[1]} s={0.7} />
              <Txt x={C7.home[0]} y={C7.home[1] + 44} s={19} w={800}>{V.home}</Txt>
              {rdp7P > 0.001 && rdp7P < 1 && <PChip x={rdp7XY[0]} y={rdp7XY[1]} text="RDP" shape="tcp" w={58} h={22} />}
              {/* RDP over the VPN arrives: ✓ inside Records' fenced 3389 row, beside "RDP" (clear of R1 and the borders) */}
              <Check x={DG.x0 + (P ? 112 : 122)} y={d1.cy + 13} s={0.65} o={A.p('vpn7', 0.3, 1.5)} />
            </g>
          )}
          {/* the Internet, the edge wall, and three probes that bounce off it */}
          {cloud7O > 0.001 && (
            <g opacity={cloud7O} data-obj="internet">
              <Device type="cloud" x={C7.cloud[0]} y={C7.cloud[1]} s={P ? 0.8 : 1.0} />
              <Txt x={C7.cloud[0]} y={C7.cloud[1] + 7} s={19} w={800} fill="var(--text-secondary)">Internet</Txt>
            </g>
          )}
          {wallP > 0.001 && (
            <g data-obj="edge wall">
              <rect x={C7.wall[0]} y={C7.wallY - 8} width={(C7.wall[1] - C7.wall[0]) * wallP} height="16" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
              {Array.from({ length: Math.floor(((C7.wall[1] - C7.wall[0]) * wallP) / 36) }, (_, k) => <line key={k} x1={C7.wall[0] + 36 * (k + 1)} y1={C7.wallY - 8} x2={C7.wall[0] + 36 * (k + 1)} y2={C7.wallY + 8} stroke="var(--text-secondary)" strokeWidth="2" />)}
            </g>
          )}
          {probes.map(([k, port]) => {
            const go = A.p(k, 0.5, 0, easeInOut)
            if (go <= 0.001) return null
            const tx = C7.probes[k], hitY = C7.wallY - 8 - 13
            const back = A.p(k, 0.35, 0.5)
            const from = [C7.cloud[0] + (tx < C7.cloud[0] ? -40 : 40), C7.cloud[1] + 10]
            const x = mix(from[0], tx, go), y = mix(from[1], hitY, go) - 14 * back
            const w = port.length * 19 * 0.6 + 22
            return (
              <g key={k} data-obj={`probe ${port}`}>
                <PChip x={x} y={y} text={port} shape="tcp" mono w={w} h={26} />
                <XBadge x={x + w / 2 + 14} y={y} s={0.55} o={A.p(k, 0.25, 0.45)} tone="neutral" />
              </g>
            )
          })}
          {/* the corner legend */}
          {legO > 0.001 && (
            <g opacity={legO} data-obj="policy legend">
              <rect x={L.x} y={L.y} width={L.w} height={L.h} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
              <Txt x={L.x + 14} y={L.title} s={19} w={900} anchor="start">{V.policy.title}</Txt>
              {legRows.map((r, i) => A.p(r[0][1], 0.3) > 0.001 && (
                <g key={i}>
                  <Txt x={L.x + 14} y={L.rows[i]} s={19} w={900} anchor="start" fill="var(--text-secondary)">{`${i + 1}`}</Txt>
                  <Txt x={L.x + 34} y={L.rows[i]} s={19} w={700} anchor="start">{legText(r)}</Txt>
                </g>
              ))}
            </g>
          )}
        </g>
      )}
      {labO > 0.001 && (
        <g opacity={labO}>
          <LabStrip P={P} x={P ? 24 : 40} y={P ? 44 : 444} w={P ? 492 : 396} h={P ? 50 : 52} lab={V.lab.lab} text={V.lab.text} p={A.p('twelve', 1.0, 0, lin)} />
        </g>
      )}
    </g>
  )
}

registerAnims({
  'remote-doors': RemoteDoors,
  'ping-fail': PingFail,
  'proto-field': ProtoField,
  'tcp-udp-pick': TcpUdpPick,
})
