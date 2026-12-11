'use client'
// Chapter 1.2 video scenes, part 2: IDS/IPS, load balancer, proxies, NAS/SAN, access points, CDN, VPN, QoS, two TTLs.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Appl, Glyph, Pkt, Lbl } from '@/components/guide/lessonAnims/np-1-2'

const { Txt, Device, DevShape, Pill, Check, Arrow, Chip, Burst, XBadge, Qmark, Firewall, tint, clamp, mix, bump, shake, along } = KIT

const ln = (a, c, o = 0.55, w = 4, dash) => <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--text-secondary)" strokeWidth={w} strokeOpacity={o} strokeDasharray={dash} />
const fmt = n => Math.round(n).toLocaleString('en-US')

// a stream of small dots moving along a path (repeating), for "lots of traffic"
export function Stream({ pts, t, n = 5, speed = 0.6, o = 1, r = 5, c = 'var(--warning)', reduced, stopAt = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {Array.from({ length: n }, (_, i) => {
        const p = reduced ? (i + 0.5) / n : ((t * speed + i / n) % 1)
        if (p > stopAt) return null
        const [x, y] = along(pts, p)
        return <circle key={i} cx={x} cy={y} r={r} fill={c} />
      })}
    </g>
  )
}

// ---------- IDS vs IPS ----------

function IdsIps({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { at: [100, 100], fw: [100, 215], sw: [100, 330], ips: [100, 440], srv: [100, 565], ids: [360, 410], side: 'right', alert: { x: 250, y: 150, w: 262 }, clock: [400, 100], cnt: [300, 572], ipsPill: [150, 482] }
    : { at: [90, 180], fw: [245, 180], sw: [400, 180], ips: [560, 180], srv: [760, 180], ids: [400, 375], side: 'below', alert: { x: 470, y: 330, w: 300 }, clock: [90, 92], cnt: [760, 84], ipsPill: [560, 268] }
  const cards = b === 5 ? A.p('sig', 0.45) : 0
  const pathO = 1 - cards
  const ipsO = b === 3 ? A.p('ips', 0.45, 0, backOut) : b > 3 ? 1 : 0
  const idsO = b === 2 ? A.p('ids', 0.45, 0, backOut) : b > 2 ? 1 : 0
  const blocked = b === 3 ? A.on('blocks') : b > 3
  const count = b === 1 ? 4000 * clamp(A.since('pw') / 4) : b === 2 ? 4000 : 0
  const streamO = b === 1 ? A.p('sign', 0.4) : b === 2 ? 1 : b >= 3 ? 1 : 0
  const pts = [L.at, L.fw, L.sw, L.ips, L.srv]
  const stop = blocked ? 0.74 : 1
  const timeTxt = b >= 3 && A.on(b === 3 ? 't301' : '#4') ? '3:01 a.m.' : '3:00 a.m.'
  const alertO = b === 2 ? A.p('alert', 0.45, 0, backOut) : b === 3 ? 0.9 - 0.55 * A.p('ips', 0.4) : b === 4 ? 0.35 : 0
  const ah = P ? 124 : 96
  return (
    <g>
      <g opacity={pathO}>
        {ln(L.at, L.fw)}{ln(L.fw, L.sw)}{ln(L.sw, L.ips)}{ln(L.ips, L.srv)}
        <Device type="pc" x={L.at[0]} y={L.at[1]} s={0.8} />
        <Lbl x={L.at[0]} y={L.at[1]} text="One address" side={L.side} hh={26} hw={30} s={P ? 19 : 20} />
        <Firewall x={L.fw[0]} y={L.fw[1]} label="" />
        <Lbl x={L.fw[0]} y={L.fw[1]} text="Firewall" side={L.side} hh={24} hw={34} s={P ? 19 : 20} />
        {(b === 1 && A.on('lets')) || b === 2 ? <Check x={L.fw[0] + (P ? -52 : 0)} y={L.fw[1] - (P ? 0 : 52)} o={b === 1 ? A.p('lets', 0.3) : 1} /> : null}
        <Device type="switch" x={L.sw[0]} y={L.sw[1]} s={0.7} t={t} reduced={A.reduced} />
        <Lbl x={L.sw[0]} y={L.sw[1]} text="Switch" side={P ? 'right' : 'above'} hh={14} hw={38} s={P ? 19 : 20} />
        <Device type="server" x={L.srv[0]} y={L.srv[1]} s={0.7} t={t} reduced={A.reduced} />
        <Lbl x={L.srv[0]} y={L.srv[1]} text="Sign-in service" side={L.side} hh={24} hw={18} s={P ? 19 : 20} />
        {ipsO > 0 && (
          <g opacity={Math.min(1, ipsO)}>
            <Appl x={L.ips[0]} y={L.ips[1]} kind="stop" glow={b === 3 ? bump(A.since('blocks'), 1.2) : 0} />
            <Lbl x={L.ips[0]} y={L.ips[1]} text="IPS (inline)" side={L.side} hh={26} hw={38} s={P ? 19 : 20} />
          </g>
        )}
        <Stream pts={pts} t={t} n={7} speed={0.5} o={streamO} reduced={A.reduced} stopAt={stop} />
        {blocked && <XBadge x={P ? L.ips[0] : L.ips[0] + 60} y={P ? L.ips[1] + 50 : L.ips[1]} o={b === 3 ? A.p('blocks', 0.3) : 1} />}
        {blocked && <Pill x={L.ipsPill[0]} y={L.ipsPill[1] + (P ? 30 : 34)} text="Blocked after try 20" s={P ? 19 : 19} anchor={P ? 'start' : 'middle'} o={b === 3 ? A.p('blocks', 0.4, 0.3) : 1} c="var(--text-primary)" />}
        {b >= 1 && <Pill x={L.clock[0]} y={L.clock[1]} text={timeTxt} s={P ? 19 : 20} o={b === 1 ? A.p('am', 0.4) : 1} c="var(--text-primary)" />}
        {(b === 1 || b === 2) && <Pill x={L.cnt[0]} y={L.cnt[1]} text={`${fmt(count)} passwords`} s={P ? 19 : 20} anchor={P ? 'start' : 'middle'} o={b === 1 ? A.p('pw', 0.3) : 1} c="var(--warning)" />}
        {idsO > 0 && (
          <g opacity={Math.min(1, idsO)}>
            <line x1={L.sw[0]} y1={L.sw[1] + 14} x2={L.ids[0]} y2={L.ids[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="8 7" />
            <Stream pts={[[L.sw[0], L.sw[1] + 14], L.ids]} t={t} n={3} speed={0.8} o={b === 2 ? A.p('copy', 0.4) : 0.7} r={4} c="var(--text-secondary)" reduced={A.reduced} />
            <Appl x={L.ids[0]} y={L.ids[1]} kind="eye" glow={b === 2 ? bump(A.since('spot'), 1.2) : 0} />
            <Lbl x={L.ids[0]} y={L.ids[1]} text="IDS (gets a copy)" side={P ? 'above' : 'left'} hh={26} hw={38} s={P ? 19 : 20} />
          </g>
        )}
        {/* the tap: a small box spliced into the cable, copying everything that passes to the IDS */}
        {(b === 2 ? A.on('tapc') : b === 3 || b === 4) && (() => {
          const tp = along([L.fw, L.sw], 0.5)
          const o = b === 2 ? A.p('tapc', 0.4, 0, backOut) : 1
          return (
            <g opacity={Math.min(1, o)}>
              <line x1={tp[0]} y1={tp[1]} x2={L.ids[0] - (P ? 30 : 0)} y2={L.ids[1] - (P ? 0 : 30)} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="4 6" />
              <rect x={tp[0] - 15} y={tp[1] - 11} width="30" height="22" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              <Txt x={P ? tp[0] + 26 : tp[0]} y={P ? tp[1] + 7 : tp[1] - 22} s={19} w={800} anchor={P ? 'start' : 'middle'}>Tap</Txt>
            </g>
          )
        })()}
        {/* an IPS that guesses wrong blocks a real customer (b4, on "guesses"); it stays blocked into b5's first line and
            comes back on "Remember that blocked customer?" */}
        {((b === 4 && A.on('cust')) || b === 5) && (() => {
          const cp = b === 4 ? A.p('cust', 1.0, 0, easeInOut) : 1
          const o = b === 4 ? 1 : Math.max(1 - A.p('#5', 0.4, 2.4), A.on('rem') ? A.p('rem', 0.35) * (1 - A.p('fp', 0.4, 1.2)) : 0)
          if (o <= 0.001) return null
          const pos = along([L.at, L.fw, L.sw, L.ips], 0.88 * cp)
          return (
            <g opacity={o}>
              <Pkt x={pos[0]} y={pos[1] - (P ? 0 : 58)} t="Real customer" c="var(--success)" />
              {cp >= 1 && <XBadge x={pos[0] + (P ? 92 : 0)} y={pos[1] - (P ? 0 : 98)} o={b === 4 ? A.p('cust', 0.3, 1.0) : 1} />}
            </g>
          )
        })()}
        {alertO > 0 && (
          <g opacity={Math.min(1, alertO)}>
            <rect x={L.alert.x} y={L.alert.y} width={L.alert.w} height={ah} rx="12" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
            {P
              ? <><Txt x={L.alert.x + 16} y={L.alert.y + 32} s={19} w={900} anchor="start">⚠ IDS alert</Txt><Txt x={L.alert.x + 16} y={L.alert.y + 62} s={19} w={700} anchor="start">4,000 sign-in tries</Txt><Txt x={L.alert.x + 16} y={L.alert.y + 96} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={b === 2 ? A.p('bf', 0.4) : 1}>Read at 7:30 a.m.</Txt></>
              : <><Txt x={L.alert.x + 16} y={L.alert.y + 34} s={20} w={900} anchor="start">⚠ IDS alone: 4,000 sign-in tries</Txt><Txt x={L.alert.x + 16} y={L.alert.y + 68} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={b === 2 ? A.p('bf', 0.4) : 1}>Dana reads it at 7:30 a.m.</Txt></>}
          </g>
        )}
      </g>
      {b === 4 && <Pill x={P ? 270 : 470} y={P ? 620 : 482} text="“Without affecting traffic” = IDS" s={P ? 19 : 20} o={A.p('without', 0.45)} c="var(--text-primary)" />}
      {cards > 0 && (
        <g opacity={cards}>
          {[
            { k: 'sig', title: 'Signatures', sub: 'Match known attacks', note: 'like antivirus', note2: 'misses new ones: false negative', cue3: 'fn', cue2: 'known' },
            { k: 'anom', title: 'Anomaly detection', sub: 'Flags anything unusual', note: 'more false alarms', note2: 'false alarm = false positive', cue3: 'fp', cue2: 'false' },
          ].map((c, i) => {
            const x = P ? 40 : 60 + i * 440, y = P ? 80 + i * 290 : 110, w = P ? 460 : 400, h = P ? 260 : 320
            const o = A.p(c.k, 0.45, 0, backOut)
            return (
              <g key={c.k} opacity={Math.min(1, o)}>
                <rect x={x} y={y} width={w} height={h} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={x + 22} y={y + 42} s={P ? 22 : 24} w={900} anchor="start">{c.title}</Txt>
                <Txt x={x + 22} y={y + 76} s={P ? 19 : 20} w={600} anchor="start" fill="var(--text-secondary)">{c.sub}</Txt>
                {i === 0
                  ? (() => {
                      const pat = [3, 1, 4, 1, 5, 2, 3]
                      const gy = y + (P ? 120 : 140)
                      return <g>{pat.map((v, k) => <rect key={k} x={x + 30 + k * 26} y={gy + 60 - v * 12} width="18" height={v * 12} rx="3" fill="var(--text-secondary)" opacity="0.6" />)}
                        {pat.map((v, k) => <rect key={'m' + k} x={x + (P ? 240 : 230) + k * 20} y={gy + 60 - v * 12} width="14" height={v * 12} rx="3" fill="var(--warning)" opacity={A.p('known', 0.4, 0.2 + k * 0.05)} />)}
                        <Txt x={x + (P ? 200 : 200)} y={gy + 44} s={22} w={900} o={A.p('known', 0.3)}>=</Txt></g>
                    })()
                  : (() => {
                      const vals = [5, 6, 5, 7, 6, 5, 6, 18, 6, 5]
                      const gx = x + 30, gw = w - 60, gy = y + (P ? 220 : 260), gh = P ? 90 : 130
                      const pts = vals.map((v, k) => [gx + (k / (vals.length - 1)) * gw, gy - (v / 20) * gh])
                      const show = A.p('normal', 1.2, 0, x2 => x2)
                      return <g>
                        <rect x={gx} y={gy - (7.5 / 20) * gh} width={gw} height={(4 / 20) * gh} rx="4" fill="var(--text-secondary)" opacity={0.18 * A.p('normal', 0.4)} />
                        <polyline points={pts.slice(0, Math.max(2, Math.ceil(show * vals.length))).map(p => p.join(',')).join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="3" />
                        {show >= 0.8 && <circle cx={pts[7][0]} cy={pts[7][1]} r="11" fill="none" stroke="var(--warning)" strokeWidth="3" />}
                      </g>
                    })()}
                <Txt x={x + w - 22} y={y + h - 20} s={P ? 19 : 19} w={700} anchor="end" fill="var(--text-secondary)" o={A.p(c.cue2, 0.4)}>{c.cue3 && A.on(c.cue3) ? c.note2 : c.note}</Txt>
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}

// ---------- load balancer ----------

function LoadBalance({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { v: [[130, 100], [270, 100], [410, 100]], lb: [270, 290], w1: [150, 470], w2: [390, 470], addr: [330, 290, 'start'], algo: [270, 610], clock: [70, 290], lb2: [270, 390] }
    : { v: [[100, 150], [100, 280], [100, 410]], lb: [430, 280], w1: [740, 170], w2: [740, 390], addr: [430, 196, 'middle'], algo: [430, 380], clock: [430, 92], lb2: [430, 440] }
  const lbO = b === 0 ? A.p('lb', 0.45, 0, backOut) : 1
  const srvO = b === 0 ? A.p('two', 0.4) : 1
  const crashed = (b === 3 && A.on('crash')) || (b === 4 && !A.on('rejoin'))
  const outP = b === 4 ? A.p('out', 0.5) * (1 - A.p('rejoin', 0.5)) : 0
  const w2Dim = crashed ? 0.4 : 1
  // round robin visitors (beat 1), least connections next
  const vis = []
  if (b === 1) {
    const order = [['turn', 0, 'w1', 0], ['turn', 1, 'w2', 0.9], ['turn', 2, 'w1', 1.8]]
    order.forEach(([cue, vi, w, d]) => vis.push({ pos: along([L.v[vi], L.lb, L[w]], A.p(cue, 1.1, d, easeInOut)), o: A.p(cue, 0.3, d) * (1 - A.p(cue, 0.3, d + 1.3)) }))
    if (A.on('least')) vis.push({ pos: along([L.v[1], L.lb, L.w2], A.p('lc', 1.1, 0, easeInOut)), o: A.p('lc', 0.3) })
  }
  if (b === 4 && A.on('nothing')) [0, 1, 2].forEach(i => vis.push({ pos: along([L.v[i], L.lb, L.w1], A.p('nothing', 1.1, i * 0.4, easeInOut)), o: A.p('nothing', 0.3, i * 0.4) * (1 - A.p('nothing', 0.3, i * 0.4 + 1.3)) }))
  if (b === 5) [0, 1].forEach(i => vis.push({ pos: along([L.v[0], L.lb, L.w1], A.p(i ? 'pers' : 'stay', 1.0, 0, easeInOut)), o: A.p(i ? 'pers' : 'stay', 0.3) * (1 - A.p(i ? 'pers' : 'stay', 0.3, 1.2)), t: i ? 'Step 2' : 'Step 1' }))
  const algo = b === 1 ? (A.on('least') ? 'Least connections' : A.on('rr') ? 'Round robin' : '') : ''
  const algoO = b === 1 ? (A.on('least') ? A.p('least', 0.4) : A.p('rr', 0.4)) : 0
  const conns = b === 1 && A.on('least') ? A.p('least', 0.4) : 0
  const hcO = b === 2 ? A.p('hc', 0.4) : b === 3 ? 1 : b === 4 ? 1 : 0
  const pingP = b === 2 ? ((A.since('chk') * 0.8) % 1) : -1
  const w2Bad = (b === 4 && A.on('no')) && !A.on('rejoin')
  const stickyO = b === 5 ? A.p('sticky', 0.4) : 0
  const lb2O = b === 6 ? A.p('pairs', 0.5) : b > 6 ? 1 : 0
  return (
    <g>
      {L.v.map(([x, y], i) => <g key={i}>{ln([x, y], L.lb, 0.35, 3)}<Device type="pc" x={x} y={y} s={0.7} /></g>)}
      <Txt x={P ? 40 : 100} y={P ? 52 : 486} s={P ? 19 : 20} w={700} anchor={P ? 'start' : 'middle'} fill="var(--text-secondary)">Visitors</Txt>
      <g opacity={lbO}>
        {ln(L.lb, L.w1)}
        <line x1={L.lb[0]} y1={L.lb[1]} x2={L.w2[0]} y2={L.w2[1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity="0.55" strokeDasharray={outP > 0.5 ? '6 10' : undefined} />
        <Appl x={L.lb[0]} y={L.lb[1]} kind="fork" glow={b === 0 ? bump(A.since('lb'), 1.2) : 0} />
        <Lbl x={L.lb[0]} y={L.lb[1]} text="Load balancer" side="below" hh={26} s={P ? 19 : 20} />
      </g>
      <Pill x={L.addr[0]} y={L.addr[1]} text="One address" s={P ? 19 : 20} anchor={L.addr[2]} o={b === 0 ? A.p('one', 0.4) : 1} c="var(--text-primary)" />
      <g opacity={srvO}>
        <Device type="server" x={L.w1[0]} y={L.w1[1]} s={0.8} t={t} reduced={A.reduced} label="Web 1" fs={P ? 19 : 20} />
        <g opacity={w2Dim} transform={`translate(${shake(A.since('crash'), 6, 0.6)} ${20 * outP})`}>
          <Device type="server" x={L.w2[0]} y={L.w2[1]} s={0.8} t={t} reduced={A.reduced || crashed} label="Web 2" fs={P ? 19 : 20} glow={b === 4 ? bump(A.since('rejoin'), 1.2) : 0} glowColor="var(--success)" />
        </g>
        {crashed && <XBadge x={L.w2[0] + 34} y={L.w2[1] - 30 + 20 * outP} o={b === 3 ? A.p('crash', 0.3) : 1} />}
      </g>
      {b === 3 && <Pill x={L.clock[0]} y={L.clock[1]} text="9:00 a.m." s={P ? 19 : 20} anchor={P ? 'start' : 'middle'} o={A.p('nine', 0.4)} c="var(--text-primary)" />}
      {pingP >= 0 && [L.w1, L.w2].map((w, i) => { const [x, y] = along([L.lb, w], pingP); return <circle key={i} cx={x} cy={y} r="6" fill="var(--success)" opacity={A.reduced ? 0 : 1 - pingP} /> })}
      {hcO > 0 && [['w1', true], ['w2', !w2Bad && !crashed]].map(([k, ok]) => {
        const [x, y] = L[k]
        const isW2 = k === 'w2'
        const label = ok ? '✓ healthy' : (b === 4 && A.on('out') ? 'out of the pool' : '✕ no answer')
        if (isW2 && b === 3 && crashed) return null
        return <Txt key={k} x={P ? x : x + 40} y={P ? y + 82 : y + 6} s={P ? 19 : 20} w={800} anchor={P ? 'middle' : 'start'} fill={ok ? 'var(--text-primary)' : 'var(--error-text)'} o={hcO * (isW2 && outP > 0 ? 1 : 1)}>{isW2 && outP > 0 ? '' : label}</Txt>
      })}
      {outP > 0 && <Txt x={P ? L.w2[0] : L.w2[0] + 40} y={P ? L.w2[1] + 112 : L.w2[1] + 6} s={P ? 19 : 20} w={800} anchor={P ? 'middle' : 'start'} fill="var(--error-text)" o={outP}>out of the pool</Txt>}
      {algoO > 0 && <Pill x={L.algo[0]} y={L.algo[1]} text={algo} s={P ? 19 : 20} o={algoO} c="var(--text-primary)" />}
      {conns > 0 && [['w1', '3 open'], ['w2', '1 open']].map(([k, s]) => <Txt key={k} x={P ? L[k][0] : L[k][0] + 40} y={P ? L[k][1] + 82 : L[k][1] + 6} s={P ? 19 : 20} w={800} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={conns}>{s}</Txt>)}
      {vis.map((v, i) => <Pkt key={i} x={v.pos[0]} y={v.pos[1] - 30} t={v.t || 'Visitor'} o={v.o} c="var(--accent-blue)" />)}
      {stickyO > 0 && <Pill x={L.algo[0]} y={L.algo[1]} text="Sticky: stays on Web 1" s={P ? 19 : 20} o={stickyO} c="var(--text-primary)" />}
      {lb2O > 0 && (
        <g opacity={lb2O}>
          {[L.w1, L.w2].map((w, i) => <line key={i} x1={L.lb2[0]} y1={L.lb2[1]} x2={w[0]} y2={w[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 8" opacity="0.7" />)}
          <line x1={L.lb[0]} y1={L.lb[1] + 26} x2={L.lb2[0]} y2={L.lb2[1] - 21} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 8" opacity="0.7" />
          <Appl x={L.lb2[0]} y={L.lb2[1]} kind="fork" s={0.8} stroke="var(--text-secondary)" />
          <Txt x={L.lb2[0]} y={L.lb2[1] + 46} s={P ? 19 : 19} w={800} fill="var(--text-secondary)">Its pair, on standby</Txt>
        </g>
      )}
    </g>
  )
}

// ---------- proxies ----------

function Proxies({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { pc: [80, 150], px: [225, 150], net: [355, 150], site: [470, 150], cu: [80, 470], rp: [250, 470], w1: [440, 410], w2: [440, 540], lblY: 96, revY: 386, card: { x: 30, y: 236, w: 480 } }
    : { pc: [90, 170], px: [320, 170], net: [550, 170], site: [800, 170], cu: [90, 410], rp: [420, 410], w1: [700, 350], w2: [700, 470], lblY: 92, revY: 352, card: { x: 40, y: 236, w: 520 } }
  const fwdO = 1
  const revO = b === 2 ? A.p('rev', 0.45) : b > 2 ? 1 : 0
  const neverO = b === 0 ? A.p('never', 0.4) : b === 1 ? 1 - A.p('#1', 0.4) : 0
  const fwdLbl = b === 0 ? A.p('proxy', 0.4) : 1
  const malP = b === 1 ? A.p('block', 0.9, -0.3, easeInOut) : 0
  const malPos = along([L.pc, [L.px[0] - (P ? 62 : 80), L.px[1]]], malP)
  const logO = b === 1 ? A.p('log', 0.4) : b === 2 ? 0.9 : 0
  const cacheP = b === 1 ? A.p('cache', 1.4, 0, easeInOut) : 0
  const cachedO = b === 1 ? A.p('once', 0.4) : b === 2 ? 0.9 : 0
  const explO = b === 3 ? A.p('exp', 0.4) * (1 - A.p('trans', 0.4)) : 0
  const transO = b === 3 ? A.p('trans', 0.4) : 0
  const hideO = b === 2 ? A.p('hide', 0.4) : b > 2 ? 1 : 0
  const custP = b === 2 ? A.p('cust', 1.0, 0, easeInOut) : 0
  const sz = P ? 19 : 20
  return (
    <g>
      {ln(L.pc, L.px)}{ln(L.px, L.net)}{ln(L.net, L.site)}
      <Device type="pc" x={L.pc[0]} y={L.pc[1]} s={0.75} label="Staff" fs={sz} />
      <Appl x={L.px[0]} y={L.px[1]} kind="swap" glow={b === 0 ? bump(A.since('proxy'), 1.2) : 0} />
      <Txt x={L.px[0]} y={L.px[1] + 50} s={sz} w={800} o={fwdLbl}>{b === 0 ? 'Proxy' : 'Forward proxy'}</Txt>
      <Device type="cloud" x={L.net[0]} y={L.net[1]} s={P ? 0.6 : 0.8} label="Internet" fs={sz} />
      <Device type="server" x={L.site[0]} y={L.site[1]} s={0.65} label="Website" fs={sz} t={t} reduced={A.reduced} />
      {neverO > 0 && (
        <g opacity={neverO}>
          <path d={`M ${L.pc[0]} ${L.pc[1] - 40} Q ${(L.pc[0] + L.site[0]) / 2} ${L.lblY - 26} ${L.site[0]} ${L.site[1] - 40}`} fill="none" stroke="var(--error)" strokeWidth="3" strokeDasharray="8 8" />
          <XBadge x={(L.pc[0] + L.site[0]) / 2} y={(L.lblY - 26 + L.pc[1] - 40) / 2 + 4} />
        </g>
      )}
      {b === 1 && malP > 0 && (
        <g>
          <Pkt x={malPos[0]} y={malPos[1]} t="Malware site" o={A.p('block', 0.3, -0.3) * (1 - A.p('block', 0.4, 1.0))} c="var(--error)" />
          {A.on('block', 0.5) && <XBadge x={L.px[0]} y={L.px[1] - 52} o={1 - A.p('block', 0.4, 1.2)} />}
        </g>
      )}
      {logO > 0 && <Pill x={L.px[0]} y={L.px[1] + (P ? 92 : 100)} text="Log" s={sz} o={logO} />}
      {b === 1 && cacheP > 0 && cacheP < 1 && <Pkt x={along([L.site, L.net, L.px], cacheP)[0]} y={along([L.site, L.net, L.px], cacheP)[1] - 38} t="Update" c="var(--success)" />}
      {cachedO > 0 && <Pill x={L.px[0] + (P ? 0 : 0)} y={L.px[1] - (P ? 56 : 62)} text="Cached: crossed once" s={sz} o={cachedO} c="var(--text-primary)" />}
      {explO > 0 && (
        <g opacity={explO}>
          <rect x={L.card.x} y={L.card.y} width={L.card.w} height="76" rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={L.card.x + 18} y={L.card.y + 32} s={sz} w={900} anchor="start">Explicit: set in the browser</Txt>
          <Txt x={L.card.x + 18} y={L.card.y + 60} s={sz} w={600} anchor="start" fill="var(--text-secondary)" mono>Proxy: 192.168.10.30 : 8080</Txt>
        </g>
      )}
      {transO > 0 && (
        <g opacity={transO}>
          <rect x={L.card.x} y={L.card.y} width={L.card.w} height="76" rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={L.card.x + 18} y={L.card.y + 32} s={sz} w={900} anchor="start">Transparent: catches it on the way</Txt>
          <Txt x={L.card.x + 18} y={L.card.y + 60} s={sz} w={600} anchor="start" fill="var(--text-secondary)" o={A.b === 3 ? A.p('nothing', 0.4) : 1}>Nothing set on the computer</Txt>
          {/* where a transparent proxy lives: in the path, on the firewall or gateway */}
          {(A.b > 3 || A.on('fwq')) && (() => {
            const m = along([L.pc, L.px], 0.5)
            const o = A.b === 3 ? A.p('fwq', 0.4, 0, backOut) : 1
            return (
              <g opacity={Math.min(1, o)}>
                <g transform={`translate(${m[0]} ${m[1]}) scale(0.5) translate(${-m[0]} ${-m[1]})`}><Firewall x={m[0]} y={m[1]} label="" /></g>
                <Txt x={m[0]} y={m[1] - 30} s={19} w={800}>Firewall / gateway</Txt>
              </g>
            )
          })()}
        </g>
      )}
      {revO > 0 && (
        <g opacity={revO * (b === 3 ? 0.35 : 1)}>
          {ln(L.cu, L.rp)}{ln(L.rp, L.w1)}{ln(L.rp, L.w2)}
          <Device type="pc" x={L.cu[0]} y={L.cu[1]} s={0.75} label="Customer" fs={sz} />
          <Appl x={L.rp[0]} y={L.rp[1]} kind="swap" />
          <Txt x={L.rp[0]} y={L.rp[1] + 50} s={sz} w={800}>Reverse proxy</Txt>
          <Txt x={L.rp[0]} y={L.rp[1] + 76} s={sz} w={700} fill="var(--text-secondary)" o={b === 2 ? A.p('lbal', 0.4) : 1}>(the load balancer)</Txt>
          {[L.w1, L.w2].map((w, i) => <g key={i}><Device type="server" x={w[0]} y={w[1]} s={0.62} t={t} reduced={A.reduced} /><Txt x={P ? w[0] : w[0] + 30} y={P ? w[1] + 46 : w[1] + 7} s={sz} w={700} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={hideO}>{P ? '?.?.?.?' : 'address hidden'}</Txt></g>)}
          {b === 2 && custP > 0 && <Pkt x={along([L.cu, L.rp], custP)[0]} y={along([L.cu, L.rp], custP)[1] - 38} t="Book" c="var(--accent-blue)" o={1 - A.p('cust', 0.3, 1.2)} />}
          <Txt x={P ? 40 : 90} y={L.revY} s={sz} w={700} anchor="start" fill="var(--text-secondary)">Sees only the proxy</Txt>
        </g>
      )}
    </g>
  )
}

// ---------- NAS vs SAN ----------

function NasSan({ A, P }) {
  const b = A.b, t = A.t
  const H = P
    ? { L: { x: 40, y: 64 }, R: { x: 40, y: 368 }, div: [[30, 336], [510, 336]] }
    : { L: { x: 40, y: 80 }, R: { x: 520, y: 80 }, div: [[480, 64], [480, 500]] }
  const nasO = b === 1 ? A.p('nas', 0.5) : b > 1 ? 1 : 0
  const sanO = b === 2 ? A.p('san', 0.5) : b > 2 ? 1 : 0
  const fileO = (b === 0 ? 0.3 + 0.7 * A.p('file', 0.4) : 1) * (1 - nasO)
  const blockO = (b === 0 ? 0.3 + 0.7 * A.p('block', 0.4) : 1) * (1 - sanO)
  const N = P
    ? { pcs: [[90, 120], [90, 250]], sw: [250, 185], nas: [420, 185], proto: [270, 300], files: [140, 130], grid: { x: 150, y: 440 } }
    : { pcs: [[110, 180], [240, 160], [370, 180]], sw: [240, 290], nas: [170, 410], proto: [236, 392], files: [240, 170], grid: { x: 610, y: 150 } }
  const S = P
    ? { srv: [[100, 440], [100, 580]], sw: [280, 510], arr: [430, 510], box: { x: 200, y: 440, w: 310, h: 150 }, fc: [355, 625], disk: [150, 440] }
    : { srv: [[600, 180], [840, 180]], sw: [720, 300], arr: [720, 405], box: { x: 560, y: 250, w: 320, h: 190 }, fc: [720, 500], disk: [600, 116] }
  const fmtP = b === 0 ? A.p('fmt', 0.6) : 1
  const sz = P ? 19 : 20
  return (
    <g>
      {!P && <line x1={H.div[0][0]} y1={H.div[0][1]} x2={H.div[1][0]} y2={H.div[1][1]} stroke="var(--border)" strokeWidth="2" strokeDasharray="6 8" />}
      {P && <line x1={H.div[0][0]} y1={H.div[0][1]} x2={H.div[1][0]} y2={H.div[1][1]} stroke="var(--border)" strokeWidth="2" strokeDasharray="6 8" />}
      <Txt x={H.L.x} y={H.L.y} s={P ? 21 : 22} w={900} anchor="start" o={b === 0 ? 0.35 + 0.65 * A.p('file', 0.4) : 1}>{nasO > 0.5 ? 'NAS · file-level' : 'File-level'}</Txt>
      <Txt x={H.R.x} y={H.R.y} s={P ? 21 : 22} w={900} anchor="start" o={b === 0 ? 0.35 + 0.65 * A.p('block', 0.4) : 1}>{sanO > 0.5 ? 'SAN · block-level' : 'Block-level'}</Txt>
      {fileO > 0 && ['xray-0412.jpg', 'invoice.pdf', 'notes.docx'].map((f, i) => (
        <Pill key={f} x={P ? 270 : N.files[0]} y={(P ? 130 : N.files[1]) + i * (P ? 52 : 60)} text={`📄 ${f}`} s={sz} o={fileO * (b === 0 ? 0.4 + 0.6 * A.p('named', 0.35, i * 0.15) : 1)} />
      ))}
      {blockO > 0 && (
        <g opacity={blockO}>
          {Array.from({ length: 24 }, (_, i) => {
            const gx = (P ? N.grid.x + 20 : N.grid.x) + (i % 8) * 30, gy = (P ? N.grid.y : N.grid.y) + Math.floor(i / 8) * 30
            return <rect key={i} x={gx} y={gy} width="24" height="24" rx="3" fill={tint('var(--accent-blue)', fmtP > (i / 24) ? 60 : 18)} stroke="var(--border)" strokeWidth="1.2" opacity={b === 0 ? 0.4 + 0.6 * A.p('raw', 0.3, (i % 8) * 0.04) : 1} />
          })}
          <Txt x={(P ? N.grid.x + 20 : N.grid.x) + 120} y={(P ? N.grid.y : N.grid.y) + 120} s={sz} w={700} fill="var(--text-secondary)" o={A.p('fmt', 0.4)}>The server formats them</Txt>
        </g>
      )}
      {nasO > 0 && (
        <g opacity={nasO}>
          {N.pcs.map(([x, y], i) => <g key={i}>{ln([x, y], N.sw, 0.5, 3)}<Device type="pc" x={x} y={y} s={0.7} /></g>)}
          {ln(N.sw, N.nas)}
          <Device type="switch" x={N.sw[0]} y={N.sw[1]} s={0.8} t={t} reduced={A.reduced} />
          <Txt x={P ? N.sw[0] : N.sw[0] + 66} y={P ? N.sw[1] - 28 : N.sw[1] + 7} s={sz} w={700} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={b === 1 ? A.p('office', 0.4) : 1}>Office network</Txt>
          <Appl x={N.nas[0]} y={N.nas[1]} kind="disks" glow={b === 1 ? bump(A.since('nas'), 1.2) : 0} />
          <Lbl x={N.nas[0]} y={N.nas[1]} text="NAS" side="below" hh={26} s={sz} />
          <Pill x={P ? N.proto[0] : N.proto[0] + 10} y={N.proto[1]} text="SMB · Windows" s={sz} anchor={P ? 'end' : 'start'} o={b === 1 ? A.p('smb', 0.4) : 1} />
          <Pill x={P ? N.proto[0] + 10 : N.proto[0] + 10} y={N.proto[1] + (P ? 0 : 46)} text="NFS · Linux" s={sz} anchor="start" o={b === 1 ? A.p('nfs', 0.4) : 1} />
          {b === 1 && <Pkt x={along([N.nas, N.sw, N.pcs[0]], A.p('office', 1.2, 0.2, easeInOut))[0]} y={along([N.nas, N.sw, N.pcs[0]], A.p('office', 1.2, 0.2, easeInOut))[1]} t="📄 xray" c="var(--success)" o={A.p('office', 0.3, 0.2) * (1 - A.p('office', 0.3, 1.6))} />}
        </g>
      )}
      {sanO > 0 && (
        <g opacity={sanO}>
          <rect x={S.box.x} y={S.box.y} width={S.box.w} height={S.box.h} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 7" opacity={b === 2 ? A.p('sep', 0.4) : 1} />
          <Txt x={P ? S.box.x + 14 : S.box.x + S.box.w / 2} y={P ? S.box.y + S.box.h - 14 : S.box.y + S.box.h + 24} s={P ? 19 : 19} w={700} anchor={P ? 'start' : 'middle'} fill="var(--text-secondary)" o={b === 2 ? A.p('sep', 0.4) : 1}>Storage network</Txt>
          {S.srv.map(([x, y], i) => <g key={i}>{ln([x, y], S.sw)}<Device type="server" x={x} y={y} s={0.65} t={t} reduced={A.reduced} /></g>)}
          {ln(S.sw, S.arr)}
          <Device type="switch" x={S.sw[0]} y={S.sw[1]} s={0.7} t={t} reduced={A.reduced} />
          <Appl x={S.arr[0]} y={S.arr[1]} kind="disks" glow={b === 2 ? bump(A.since('san'), 1.2) : 0} />
          <Lbl x={S.arr[0]} y={S.arr[1]} text="SAN storage" side={P ? 'below' : 'right'} hh={26} hw={38} s={sz} />
          <Pill x={S.fc[0]} y={S.fc[1]} text="Fibre Channel or iSCSI" s={sz} o={b === 2 ? A.p('fc', 0.4) : 1} />
          <Pill x={P ? 118 : S.disk[0]} y={P ? 512 : S.disk[1]} text={P ? 'Like a local disk' : 'Looks like a local disk'} s={sz} anchor={P ? 'middle' : 'middle'} o={b === 2 ? A.p('disk', 0.4) : 1} c="var(--text-primary)" />
        </g>
      )}
    </g>
  )
}

// ---------- access points: bridge, roam, controller ----------

function ApRoam({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { pcs: [[110, 90], [430, 90]], sw: [270, 90], aps: [[110, 255], [270, 255], [430, 255]], rooms: [0, 1, 2, 3, 4, 5].map(i => ({ x: 30 + (i % 3) * 163, y: 330 + Math.floor(i / 3) * 128, w: 153, h: 118 })), lap: [270, 380], wlc: [450, 178], ssid: [270, 622] }
    : { pcs: [[150, 90], [650, 90]], sw: [400, 90], aps: [[200, 250], [480, 250], [760, 250]], rooms: [0, 1, 2, 3, 4, 5].map(i => ({ x: 70 + i * 140, y: 330, w: 130, h: 130 })), lap: [480, 395], wlc: [850, 90], ssid: [480, 500] }
  const sz = P ? 19 : 20
  const roomsO = b === 2 ? A.p('six', 0.45) : b > 2 ? 1 : 0
  const ap3 = b === 2 ? A.p('three', 0.45, 0, backOut) : b > 2 ? 1 : 0
  const ap1O = b === 0 ? A.p('ap', 0.45, 0, backOut) : 1
  // the laptop (beats 0–1) / tablet roaming (beat 2+)
  const roomC = i => [L.rooms[i].x + L.rooms[i].w / 2, L.rooms[i].y + L.rooms[i].h / 2 + 8]
  const route = [0, 1, 2, 3, 4, 5].map(roomC)
  const roamP = b === 2 ? A.p('roam', 3.2, 0, x => x) : b > 2 ? 1 : 0
  const dev = b < 2 ? L.lap : along(route, roamP)
  const nearest = L.aps.reduce((best, a, i) => (Math.hypot(a[0] - dev[0], a[1] - dev[1]) < Math.hypot(L.aps[best][0] - dev[0], L.aps[best][1] - dev[1]) ? i : best), 0)
  const apUsed = b < 2 ? 1 : nearest
  const sameO = b === 1 ? A.p('same', 0.4) : 0
  const wlcO = b === 3 ? A.p('wlc', 0.45, 0, backOut) : b > 3 ? 1 : 0
  const chans = ['Ch 1', 'Ch 6', 'Ch 11']
  // two neighbours on the same channel take turns until the controller gives them different ones
  const fixed = b > 3 || (b === 3 && A.on('diff'))
  const taking = b === 3 && A.on('turns') && !A.on('diff')
  const turnOn = taking ? Math.floor(A.since('turns') * 2) % 2 : -1
  const devO = b === 0 ? A.p('join', 0.4) : b === 2 ? (A.on('roam') ? 1 : A.p('six', 0.4)) : 1
  return (
    <g>
      {roomsO > 0 && L.rooms.map((r, i) => (
        <g key={i} opacity={roomsO}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="10" fill="none" stroke="var(--border)" strokeWidth="2" />
          <Txt x={r.x + r.w / 2} y={r.y + r.h - 12} s={sz} w={700} fill="var(--text-secondary)">{`Exam ${i + 1}`}</Txt>
        </g>
      ))}
      {L.pcs.map(([x, y], i) => <g key={i}>{ln([x, y], L.sw, 0.5, 3)}<Device type="pc" x={x} y={y} s={0.7} /></g>)}
      <Device type="switch" x={L.sw[0]} y={L.sw[1]} s={0.8} t={t} reduced={A.reduced} />
      {L.aps.map(([x, y], i) => {
        const o = i === 1 ? ap1O : ap3
        if (o <= 0.001) return null
        return (
          <g key={i} opacity={Math.min(1, o)}>
            {ln(L.sw, [x, y], 0.45, 3)}
            {wlcO > 0 && <line x1={L.wlc[0]} y1={L.wlc[1]} x2={x} y2={y} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 8" strokeDashoffset={A.reduced ? 0 : -t * 30} opacity={wlcO * (b === 3 ? A.p('conf', 0.4) : 0.6)} />}
            {(b >= 3 || (b === 2 && A.on('roam'))) && !A.reduced && <circle cx={x} cy={y} r={50 + 30 * ((t * 0.7 + i / 3) % 1)} fill="none" stroke={taking && i < 2 ? 'var(--warning)' : 'var(--text-secondary)'} strokeWidth="2" opacity={(taking && i < 2 ? (turnOn === i ? 0.9 : 0.05) : b === 3 && A.on('air') ? 0.7 : 0.25) * (1 - ((t * 0.7 + i / 3) % 1))} />}
            <Appl x={x} y={y} kind="wifi" s={0.8} glow={i === apUsed && b !== 3 ? 0.6 : 0} />
            {b >= 3 && <Txt x={x} y={y + 44} s={sz} w={800} fill={!fixed && i < 2 ? 'var(--warning)' : 'var(--text-primary)'} o={b === 3 ? A.p('chan', 0.4, i * 0.2) : 1}>{fixed ? chans[i] : ['Ch 6', 'Ch 6', 'Ch 11'][i]}</Txt>}
            {b >= 3 && !P && <Txt x={x} y={y + 68} s={19} w={700} fill="var(--text-secondary)" o={b === 3 ? A.p('auto', 0.4) : 1}>{b > 3 || A.on('light') ? 'Lightweight' : 'Autonomous'}</Txt>}
          </g>
        )
      })}
      {b <= 1 && <Txt x={L.aps[1][0] + 46} y={L.aps[1][1] + 7} s={sz} w={800} anchor="start" o={ap1O}>Access point</Txt>}
      <g opacity={devO}>
        <line x1={dev[0]} y1={dev[1] - 20} x2={L.aps[apUsed][0]} y2={L.aps[apUsed][1] + 20} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="4 6" />
        <Device type="pc" x={dev[0]} y={dev[1]} s={0.6} />
        {b < 2 && <Txt x={dev[0]} y={dev[1] + (P ? 40 : 42)} s={sz} w={800}>{"Vet's laptop"}</Txt>}
      </g>
      {b === 0 && <Qmark x={dev[0] + 54} y={dev[1] - 30} s={0.7 * A.p('which', 0.4, 0, backOut)} o={A.p('which', 0.3)} />}
      {sameO > 0 && (
        <g opacity={sameO}>
          {[...L.pcs, dev].map(([x, y], i) => <Pill key={i} x={x} y={y + (i < 2 ? (P ? 50 : 52) : (P ? 74 : 78))} text="Staff network" s={P ? 19 : 19} c="var(--text-primary)" />)}
          <Txt x={L.aps[1][0] + (P ? 46 : 140)} y={L.aps[1][1] + (P ? 40 : 46)} s={sz} w={800} anchor="start" o={A.p('bridge', 0.4)}>Bridges</Txt>
          <Txt x={L.aps[1][0] + (P ? 46 : 140)} y={L.aps[1][1] + (P ? 66 : 72)} s={sz} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('route', 0.4)}>{"Doesn't route"}</Txt>
        </g>
      )}
      {/* phone has no room for a second label under each AP, so the AP type is said once in the bottom pill */}
      {b >= 2 && <Pill x={L.ssid[0]} y={L.ssid[1]} text={P && b >= 3 && A.on('auto') ? `All 3 APs: ${b > 3 || A.on('light') ? 'Lightweight' : 'Autonomous'}` : 'SSID: Brightwater-Staff'} s={sz} o={b === 2 ? A.p('ssid', 0.4) : 1} c="var(--text-primary)" />}
      {b === 2 && A.on('roam', 3.2) && <Check x={dev[0] + 40} y={dev[1] - 34} o={A.p('roam', 0.3, 3.2)} />}
      {wlcO > 0 && (
        <g opacity={Math.min(1, wlcO)}>
          <rect x={L.wlc[0] - 56} y={L.wlc[1] - 20} width="112" height="40" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
          <g transform={`translate(${L.wlc[0] - 30} ${L.wlc[1] + 2}) scale(0.75)`}><Glyph kind="wifi" c="var(--text-primary)" /></g>
          {[0, 1, 2].map(i => <rect key={i} x={L.wlc[0] + 2 + i * 16} y={L.wlc[1] - 4} width="10" height="8" rx="2" fill="var(--success)" opacity={A.reduced ? 0.8 : 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}
          <Txt x={L.wlc[0]} y={L.wlc[1] + (P ? -32 : 46)} s={sz} w={900}>Controller</Txt>
        </g>
      )}
    </g>
  )
}

// ---------- CDN ----------

function CdnEdge({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { org: [110, 110], vis: [430, 580], edges: [[420, 170], [120, 420], [330, 470]], near: 2, ocean: 300 }
    : { org: [110, 250], vis: [860, 250], edges: [[360, 120], [420, 410], [720, 150]], near: 2, ocean: 480 }
  const sz = P ? 19 : 20
  const edgeO = b === 1 ? A.p('edge', 0.45, 0, backOut) : b > 1 ? 1 : 0
  const nearE = L.edges[L.near]
  const longP = b === 0 ? ((A.t * 0.18) % 1) : -1
  const hit = b === 2 ? A.p('hit', 0.7, 0, easeInOut) : 0
  const miss = b === 2 ? A.p('fetch', 1.6, 0, easeInOut) : 0
  const ttlO = b === 2 ? A.p('ttl', 0.4) : 0
  const persP = b === 3 ? A.p('personal', 1.8, 0, easeInOut) : 0
  const sameP = b === 3 ? A.p('same', 0.8, 0, easeInOut) : 0
  return (
    <g>
      {!P && <path d={`M 560 60 Q 545 170 560 280 T 560 500`} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="10 10" opacity="0.4" />}
      {P && <path d={`M 30 ${L.ocean} Q 160 ${L.ocean - 18} 270 ${L.ocean} T 510 ${L.ocean}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="10 10" opacity="0.4" />}
      <Txt x={P ? 500 : 576} y={P ? L.ocean + 26 : 80} s={sz} w={600} anchor={P ? 'end' : 'start'} fill="var(--text-secondary)" o={b === 0 ? A.p('ocean', 0.4) : 0.8}>ocean</Txt>
      <line x1={L.org[0]} y1={L.org[1]} x2={L.vis[0]} y2={L.vis[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="4 10" opacity={b <= 0 ? 0.6 : 0.3} />
      <Device type="server" x={L.org[0]} y={L.org[1]} s={0.8} t={t} reduced={A.reduced} glow={b === 1 ? bump(A.since('origin'), 1.2) : 0} glowColor="var(--success)" />
      <Lbl x={L.org[0]} y={L.org[1]} text={b >= 1 && A.on(b === 1 ? 'origin' : '#0') ? 'Origin' : 'Booking site'} side={P ? 'right' : 'below'} hh={28} hw={22} s={sz} />
      <Device type="pc" x={L.vis[0]} y={L.vis[1]} s={0.8} />
      <Lbl x={L.vis[0]} y={L.vis[1]} text="Visitor far away" side={P ? 'left' : 'below'} hh={28} hw={30} s={sz} o={b === 0 ? A.p('world', 0.4) : 1} />
      {longP >= 0 && A.on('world') && <Pkt x={mix(L.org[0], L.vis[0], longP)} y={mix(L.org[1], L.vis[1], longP) - 30} t="Image" c="var(--success)" />}
      {edgeO > 0 && L.edges.map(([x, y], i) => (
        <g key={i} opacity={Math.min(1, edgeO)}>
          {ln(L.org, [x, y], 0.25, 2, '6 8')}
          <Appl x={x} y={y} kind="globe" s={0.8} glow={i === L.near && b === 1 ? bump(A.since('close'), 1.2) : 0} />
          {i === L.near && <Lbl x={x} y={y} text="Edge server" side={P ? 'right' : 'above'} hh={21} hw={31} s={sz} />}
        </g>
      ))}
      {edgeO > 0 && <line x1={nearE[0]} y1={nearE[1]} x2={L.vis[0]} y2={L.vis[1]} stroke="var(--text-primary)" strokeWidth="3" opacity={b === 1 ? A.p('close', 0.4) : 1} />}
      {b === 2 && (
        <g>
          {hit > 0 && hit < 1 && <Pkt x={mix(nearE[0], L.vis[0], hit)} y={mix(nearE[1], L.vis[1], hit) - 30} t="photo" c="var(--success)" />}
          <Pill x={P ? nearE[0] - 100 : 660} y={P ? nearE[1] + 52 : 340} text={A.on('miss') ? 'Miss: fetch once' : 'Hit: served here'} s={sz} o={A.p('hit', 0.4) * (P ? 1 - ttlO : 1)} c="var(--text-primary)" />
          {miss > 0 && miss < 1 && <Pkt x={along([nearE, L.org, nearE], miss)[0]} y={along([nearE, L.org, nearE], miss)[1] - 30} t={miss < 0.5 ? 'Request' : 'price list'} c="var(--accent-blue)" />}
          {ttlO > 0 && <Pill x={P ? nearE[0] - 120 : 660} y={P ? nearE[1] + 46 : 388} text="Kept until its TTL runs out" s={sz} o={ttlO} />}
        </g>
      )}
      {b === 3 && (
        <g>
          {persP > 0 && persP < 1 && <Pkt x={mix(L.org[0], L.vis[0], persP)} y={mix(L.org[1], L.vis[1], persP) - 30} t="Your booking" c="var(--accent-blue)" />}
          {sameP > 0 && sameP < 1 && <Pkt x={mix(nearE[0], L.vis[0], sameP)} y={mix(nearE[1], L.vis[1], sameP) - 30} t="photos" c="var(--success)" />}
          {P ? <>
            <Pill x={270} y={572} text="Personal → from the origin" s={19} o={A.p('same', 0.4, 0.6)} c="var(--text-primary)" />
            <Pill x={270} y={616} text="Same for all → from the edge" s={19} o={A.p('same', 0.4, 0.9)} c="var(--text-primary)" />
          </> : <Pill x={480} y={500} text="Personal: from the origin · Same for all: from the edge" s={20} o={A.p('same', 0.4, 0.6)} c="var(--text-primary)" />}
        </g>
      )}
      {b === 4 && (() => {
        // don't mix them up: one place with many servers vs copies in many places
        const sp = A.p('mixed', 0.5)
        const W = P ? 540 : 960, H = P ? 675 : 540
        const cards = P ? [{ x: 30, y: 40, w: 480, h: 290 }, { x: 30, y: 350, w: 480, h: 290 }] : [{ x: 50, y: 70, w: 410, h: 400 }, { x: 500, y: 70, w: 410, h: 400 }]
        const [c1, c2] = cards
        const oneG = bump(A.since('one'), 1.2), manyG = A.on('many') ? A.p('many', 0.4) : 0
        return (
          <g opacity={sp}>
            <rect x="0" y="0" width={W} height={H} fill="var(--background)" opacity="0.97" />
            <rect x={c1.x} y={c1.y} width={c1.w} height={c1.h} rx="16" fill={tint('var(--text-primary)', 6 + 10 * oneG)} stroke="var(--text-primary)" strokeWidth={2 + 1.5 * oneG} strokeDasharray="9 7" />
            <Txt x={c1.x + c1.w / 2} y={c1.y + 40} s={P ? 20 : 22} w={900}>Load balancer</Txt>
            <Txt x={c1.x + c1.w / 2} y={c1.y + 68} s={19} w={700} fill="var(--text-secondary)">one place, many servers</Txt>
            <Appl x={c1.x + c1.w / 2} y={c1.y + (P ? 130 : 170)} kind="fork" s={0.8} />
            {[-1, 1].map(d => (
              <g key={d}>
                {ln([c1.x + c1.w / 2, c1.y + (P ? 130 : 170)], [c1.x + c1.w / 2 + d * (P ? 110 : 100), c1.y + (P ? 230 : 300)], 0.45, 3)}
                <Device type="server" x={c1.x + c1.w / 2 + d * (P ? 110 : 100)} y={c1.y + (P ? 230 : 300)} s={0.6} t={t} reduced={A.reduced} />
              </g>
            ))}
            <rect x={c2.x} y={c2.y} width={c2.w} height={c2.h} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={A.p('cdn2', 0.4)} />
            <g opacity={A.p('cdn2', 0.4)}>
              <Txt x={c2.x + c2.w / 2} y={c2.y + 40} s={P ? 20 : 22} w={900}>CDN</Txt>
              <Txt x={c2.x + c2.w / 2} y={c2.y + 68} s={19} w={700} fill="var(--text-secondary)">copies in many places, near the visitors</Txt>
              {(P ? [[110, 170], [270, 230], [430, 170]] : [[110, 180], [205, 300], [300, 180]]).map(([dx, dy], i) => (
                <g key={i} transform={`translate(${c2.x + dx} ${c2.y + dy}) scale(${1 + 0.15 * manyG * Math.abs(Math.sin(A.t * 3 + i))}) translate(${-(c2.x + dx)} ${-(c2.y + dy)})`}>
                  <Appl x={c2.x + dx} y={c2.y + dy} kind="globe" s={0.75} />
                </g>
              ))}
            </g>
          </g>
        )
      })()}
    </g>
  )
}

// ---------- VPN tunnel ----------

function VpnTunnel({ A, P }) {
  const b = A.b, t = A.t
  const two = b >= 2 ? (b === 2 ? A.p('s2s', 0.8, 0, easeInOut) : 1) : 0
  const L = P
    ? { home: [70, mix(330, 470, two)], net: [270, mix(330, 400, two)], gw: [470, mix(330, 470, two)], br: [70, 250], gw2: [470, 250], chips: 150 }
    : { home: [110, mix(290, 400, two)], net: [480, mix(290, 330, two)], gw: [840, mix(290, 400, two)], br: [110, 190], gw2: [840, 190], chips: 120 }
  const sz = P ? 19 : 20
  const privO = b === 0 ? A.p('act', 0.4) : b === 1 ? 1 : 0
  const encP = b === 1 ? A.p('enc', 0.4) : 0
  const wrapP = b === 1 ? A.p('wrap', 0.5, 0, backOut) : 0
  const travel = b === 1 ? (A.on('mid') ? 0.5 + 0.5 * A.p('mid', 1.0, 2.2, easeInOut) : 0.5 * A.p('ends', 1.1, 0, easeInOut)) : 0
  const tun = (a, c, o) => (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--text-secondary)" strokeWidth="26" strokeLinecap="round" opacity="0.18" />
      <line x1={a[0]} y1={a[1] - 13} x2={c[0]} y2={c[1] - 13} stroke="var(--text-primary)" strokeWidth="2" opacity="0.7" />
      <line x1={a[0]} y1={a[1] + 13} x2={c[0]} y2={c[1] + 13} stroke="var(--text-primary)" strokeWidth="2" opacity="0.7" />
    </g>
  )
  const tunO = b === 0 ? A.p('vpn', 0.5) : 1
  const chipX = P ? 270 : 480
  const s2sO = two
  const c2sLbl = b >= 2 ? (b === 2 ? A.p('c2s', 0.4) : 1) : 0
  return (
    <g>
      <g opacity={1 - two}><Device type="cloud" x={L.net[0]} y={L.net[1]} s={P ? 1.2 : 1.8} /></g>
      {two > 0 && <g opacity={two}><rect x={P ? 140 : 250} y={P ? 190 : 110} width={P ? 260 : 460} height={P ? 380 : 360} rx="40" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="10 10" /><Txt x={P ? 270 : 480} y={P ? 556 : 456} s={sz} w={700} fill="var(--text-secondary)">Public internet</Txt></g>}
      <Txt x={L.net[0]} y={L.net[1] - (P ? 60 : 84)} s={sz} w={700} fill="var(--text-secondary)" o={b === 0 ? A.p('pub', 0.4) * (1 - two) : 1 - two}>Public internet</Txt>
      {tun(L.home, L.gw, tunO)}
      {privO > 0 && <rect x={L.home[0] - (P ? 50 : 80)} y={L.home[1] - (P ? 62 : 70)} width={L.gw[0] - L.home[0] + (P ? 100 : 140)} height={P ? 140 : 150} rx="24" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="10 8" opacity={0.7 * privO} />}
      <Device type="pc" x={L.home[0]} y={L.home[1]} s={0.75} />
      <Lbl x={L.home[0]} y={L.home[1]} text={P ? 'Dana' : 'Dana at home'} side="below" hh={28} s={sz} />
      <Firewall x={L.gw[0]} y={L.gw[1]} label="" />
      <Lbl x={L.gw[0]} y={L.gw[1]} text="Clinic" side="below" hh={26} s={sz} />
      {privO > 0 && <Txt x={(L.home[0] + L.gw[0]) / 2} y={L.home[1] + (P ? 104 : 108)} s={sz} w={800} o={privO * (1 - encP)}>{"Acts as if it's inside"}</Txt>}
      {b === 1 && (
        <g>
          {travel <= 0 && (
            <g>
              <Chip x={chipX} y={L.chips} parts={[{ t: encP > 0.5 ? '🔒 ••••••' : 'To: Records', w: P ? 150 : 160, c: encP > 0.5 ? 'var(--text-secondary)' : 'var(--accent-purple)' }, { t: encP > 0.5 ? '🔒 ••••••' : 'Data', w: P ? 120 : 130, c: encP > 0.5 ? 'var(--text-secondary)' : 'var(--warning)' }]} o={A.p('orig', 0.4)} />
              {wrapP > 0 && <g opacity={Math.min(1, wrapP)}><rect x={chipX - (P ? 248 : 268)} y={L.chips - 30} width={P ? 496 : 536} height="60" rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" /><Txt x={chipX - (P ? 236 : 256)} y={L.chips - 38} s={P ? 19 : 19} w={800} anchor="start">New packet: home → clinic</Txt></g>}
            </g>
          )}
          {travel > 0 && (() => {
            const [x, y] = along([L.home, L.gw], travel)
            return <g><Pkt x={x} y={y} t="🔒 home → clinic" w={P ? 176 : 186} c="var(--text-primary)" o={1 - clamp((travel - 0.92) / 0.08)} /></g>
          })()}
          {A.on('mid') && <g opacity={A.p('mid', 0.4)}>
            <g transform={`translate(${L.net[0]} ${L.net[1] + (P ? 106 : 116)})`}><circle cx="0" cy="-12" r="10" fill="none" stroke="var(--text-primary)" strokeWidth="3" /><path d="M -18 18 Q -18 2 0 2 Q 18 2 18 18" fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" /></g>
            <Txt x={L.net[0]} y={L.net[1] + (P ? 158 : 172)} s={sz} w={800}>Sees only: home → clinic</Txt>
          </g>}
        </g>
      )}
      {s2sO > 0 && (
        <g opacity={s2sO}>
          {tun(L.br, L.gw2, 1)}
          <Device type="router" x={L.br[0]} y={L.br[1]} s={0.8} />
          <Lbl x={L.br[0]} y={L.br[1]} text="Branch" side="below" hh={26} s={sz} />
          <Firewall x={L.gw2[0]} y={L.gw2[1]} label="" />
          <Lbl x={L.gw2[0]} y={L.gw2[1]} text="Clinic" side="below" hh={26} s={sz} />
          <Pill x={(L.br[0] + L.gw2[0]) / 2} y={L.br[1] - (P ? 46 : 46)} text="Site-to-site: two networks" s={sz} c="var(--text-primary)" />
          <Pill x={(L.br[0] + L.gw2[0]) / 2} y={L.br[1] + 40} text="IPsec" s={sz} o={b === 2 ? A.p('ipsecS', 0.4) : 1} c="var(--accent-purple)" />
        </g>
      )}
      {c2sLbl > 0 && <Pill x={(L.home[0] + L.gw[0]) / 2} y={L.home[1] - (P ? 46 : 46)} text="Client-to-site: one device" s={sz} o={c2sLbl} c="var(--text-primary)" />}
      {b >= 2 && <Pill x={(L.home[0] + L.gw[0]) / 2} y={L.home[1] - 90} text={b === 2 && !A.on('p443') ? 'SSL/TLS VPN' : 'SSL/TLS · TCP 443'} s={sz} o={b === 2 ? A.p('tlsS', 0.4) : 1} c="var(--accent-purple)" />}
      {b === 2 && A.on('sweb') && <Pill x={(L.home[0] + L.gw[0]) / 2} y={L.home[1] - (P ? 132 : 136)} text="= secure web's port (HTTPS)" s={sz} o={A.p('sweb', 0.4)} c="var(--text-primary)" />}
    </g>
  )
}

// ---------- QoS ----------

function QosQueue({ A, P }) {
  const b = A.b, t = A.t
  const L = P
    ? { ph: [90, 110], bk: [270, 110], rt: [90, 300], q: { x: 150, y: 278, w: 230, h: 44 }, pq: { x: 150, y: 214, w: 230, h: 40 }, net: [462, 300], info: 430 }
    : { ph: [110, 150], bk: [110, 400], rt: [300, 280], q: { x: 360, y: 256, w: 360, h: 48 }, pq: { x: 360, y: 186, w: 360, h: 44 }, net: [830, 280], info: 400 }
  const sz = P ? 19 : 20
  const Q = L.q, PQ = L.pq
  const backupOn = (b === 1 && A.on('backup')) || (b >= 2)
  const fill = b === 1 ? A.p('fills', 0.8) : b === 2 ? 1 : b >= 3 ? 1 - 0.4 * (b === 3 ? A.p('shape', 0.6) : 1) : 0
  const pqO = b === 2 ? A.p('queue', 0.4) : b > 2 ? 1 : 0
  const markO = b === 2 ? A.p('mark', 0.4) : b > 2 ? 1 : 0
  const clsO = b === 2 ? A.p('classify', 0.4) : b > 2 ? 1 : 0
  const jump = b === 2 ? A.p('front', 0.6, 0, easeInOut) : b > 2 ? 1 : 0
  const choppy = b === 0 ? A.p('robot', 0.4) : b === 1 ? 1 : b === 2 ? 1 - jump : 0
  // backup blocks in the main queue
  const nB = Math.round(7 * fill)
  const slotW = Q.w / 8
  // voice packets: stuck at the back of the queue (no QoS) or flowing through the priority lane
  const vT = (t * 0.6) % 1
  // voice packets carry their DSCP mark from the word "expedited" on, and stay amber in the priority queue
  const efOn = (b === 2 && A.on('ef')) || b > 2
  // phone: just "EF" on a narrower chip, so three fit the short priority queue without overlapping
  const efT = P ? 'EF' : '📞 EF', efW = P ? 44 : 62, efGap = P ? 50 : 66
  // policing drops the extra instead of holding it: blocks fall from the queue into a bin
  const binO = b === 3 ? A.p('police', 0.4) : 0
  const bin = [Q.x + Q.w - 30, Q.y + Q.h + (P ? 52 : 50)]
  return (
    <g>
      {ln(L.ph, L.rt)}{ln(L.bk, L.rt, backupOn ? 0.55 : 0.25)}{ln([Q.x + Q.w, L.net[1]], L.net)}
      <Device type="pc" x={L.ph[0]} y={L.ph[1]} s={0.75} label="Phones" fs={sz} />
      <Device type="server" x={L.bk[0]} y={L.bk[1]} s={0.65} t={t} reduced={A.reduced} label="Records backup" fs={sz} o={b === 0 ? 0.6 : 1} />
      <Device type="router" x={L.rt[0]} y={L.rt[1]} s={0.85} />
      <Txt x={L.rt[0]} y={L.rt[1] + (P ? 52 : 56)} s={sz} w={800}>Router</Txt>
      <Device type="cloud" x={L.net[0]} y={L.net[1]} s={P ? 0.7 : 0.9} />
      <Txt x={P ? 508 : L.net[0]} y={P ? L.net[1] + 52 : L.net[1] + 58} s={sz} w={700} anchor={P ? 'end' : 'middle'} fill="var(--text-secondary)">Internet line</Txt>
      {/* main queue */}
      <rect x={Q.x} y={Q.y} width={Q.w} height={Q.h} rx="8" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <Txt x={Q.x + 8} y={Q.y + Q.h + 24} s={sz} w={700} anchor="start" fill="var(--text-secondary)">Queue</Txt>
      {Array.from({ length: nB }, (_, i) => <rect key={i} x={Q.x + Q.w - (i + 1) * slotW + 3} y={Q.y + 6} width={slotW - 6} height={Q.h - 12} rx="4" fill={tint('var(--accent-purple)', 55)} stroke="var(--accent-purple)" strokeWidth="1.5" />)}
      {nB > 0 && <Txt x={Q.x + Q.w - (nB * slotW) / 2} y={Q.y + Q.h / 2 + 7} s={P ? 19 : 19} w={900}>Backup</Txt>}
      {/* voice */}
      {b <= 1 && !backupOn && <Pkt x={mix(Q.x + 20, Q.x + Q.w - 20, vT)} y={Q.y + Q.h / 2} t="📞" w={40} />}
      {backupOn && jump < 1 && [0, 1].map(i => <g key={i} opacity={1 - jump}><Pkt x={Q.x + Q.w - (nB * slotW) - 24 - i * (efOn ? efGap : 44)} y={Q.y + Q.h / 2} t={efOn ? efT : '📞'} w={efOn ? efW : 40} />{clsO > 0 && <Txt x={Q.x + Q.w - (nB * slotW) - 24 - i * (efOn ? efGap : 44)} y={Q.y - 10} s={P ? 19 : 19} w={900} o={clsO * (i === 0 ? 1 : 0)}>Voice</Txt>}</g>)}
      {pqO > 0 && (
        <g opacity={pqO}>
          {ln(L.rt, [PQ.x, PQ.y + PQ.h / 2], 0.55, 3)}{ln([PQ.x + PQ.w, PQ.y + PQ.h / 2], L.net, 0.55, 3)}
          <rect x={PQ.x} y={PQ.y} width={PQ.w} height={PQ.h} rx="8" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={PQ.x + 8} y={PQ.y - 10} s={sz} w={800} anchor="start">Priority queue</Txt>
          {jump > 0 && [0, 1, 2].map(i => { const p = A.reduced ? (i + 1) / 4 : (vT + i / 3) % 1; return <g key={i} opacity={jump}><Pkt x={mix(PQ.x + efW / 2 + 4, PQ.x + PQ.w - efW / 2 - 4, p)} y={PQ.y + PQ.h / 2} t={efT} w={efW} />{markO > 0 && <Txt x={mix(PQ.x, PQ.x + PQ.w, p)} y={PQ.y + PQ.h / 2 + 6} s={P ? 19 : 19} w={900}>{' '}</Txt>}</g> })}
        </g>
      )}
      {b <= 2 && choppy > 0 && (
        <g opacity={choppy}>
          <path d={`M ${L.ph[0] + 46} ${L.ph[1] - 10} l 10 -14 l 8 22 l 8 -26 l 8 18 l 8 -8`} fill="none" stroke="var(--error)" strokeWidth="3" strokeLinejoin="round" />
          <Txt x={L.ph[0] + 46} y={L.ph[1] + 22} s={sz} w={800} anchor="start" fill="var(--error-text)">robotic</Txt>
        </g>
      )}
      {binO > 0 && (
        <g opacity={binO}>
          {[0, 1].map(i => {
            const f = A.reduced ? 1 : ((A.since('police') * 0.9 + i * 0.5) % 1)
            return <rect key={i} x={bin[0] - 8} y={mix(Q.y + Q.h + 2, bin[1] - 8, f)} width="16" height="14" rx="3" fill={tint('var(--accent-purple)', 55)} stroke="var(--accent-purple)" strokeWidth="1.5" opacity={1 - 0.6 * f} />
          })}
          <path d={`M ${bin[0] - 16} ${bin[1] - 6} L ${bin[0] + 16} ${bin[1] - 6} L ${bin[0] + 12} ${bin[1] + 20} L ${bin[0] - 12} ${bin[1] + 20} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Txt x={bin[0] - 26} y={bin[1] + 14} s={sz} w={700} anchor="end" fill="var(--text-secondary)">Dropped</Txt>
        </g>
      )}
      {(b === 0 || b === 1) && <Pill x={P ? 270 : 520} y={L.info} text="12:30 p.m." s={sz} o={b === 0 ? A.p('noon', 0.4) : 1} c="var(--text-primary)" />}
      {b === 1 && <Pill x={P ? 270 : 520} y={L.info + 52} text="Voice can't wait" s={sz} o={A.p('wait', 0.4)} />}
      {b === 1 && <Pill x={P ? 270 : 520} y={L.info + 104} text="Backup fills the line" s={sz} o={A.p('fills', 0.4)} c="var(--warning)" />}
      {b === 2 && [['classify', 'Classify: voice'], ['mark', A.on('ef') ? 'Mark: DSCP EF for voice' : 'Mark: DSCP priority tag'], ['queue', 'Queue: voice first']].map(([k, s], i) => <Pill key={k} x={P ? 270 : 520} y={L.info + i * 52} text={s} s={sz} o={A.p(k, 0.4)} c="var(--text-primary)" />)}
      {b >= 3 && (
        <g>
          <Txt x={P ? 270 : 520} y={L.info - 6} s={sz} w={800}>Backup shaped to 60% of the line</Txt>
          <rect x={P ? 90 : 340} y={L.info + 14} width={P ? 360 : 360} height="26" rx="6" fill="var(--background)" stroke="var(--border)" strokeWidth="2" />
          <rect x={P ? 92 : 342} y={L.info + 16} width={356 * (b === 3 ? mix(1, 0.6, A.p('sixty', 0.8)) : 0.6)} height="22" rx="5" fill={tint('var(--accent-purple)', 55)} />
          <Txt x={P ? 270 : 520} y={L.info + 76} s={sz} w={700} fill="var(--text-secondary)" o={b >= 4 ? (b === 4 ? A.p('faster', 0.4) : 1) : 0}>The line is still the same speed</Txt>
          {b === 3 && <Txt x={P ? 270 : 520} y={L.info + 76} s={sz} w={700} fill="var(--text-secondary)" o={A.p('holds', 0.4)}>{A.on('police') ? 'Policing would drop the extra' : 'The extra waits in a queue'}</Txt>}
        </g>
      )}
    </g>
  )
}

// ---------- two TTLs ----------

function TwoTtls({ A, P }) {
  const b = A.b, t = A.t
  const xs = P ? [60, 165, 270, 375, 480] : [90, 270, 450, 630, 810]
  const slide = b === 3 ? A.p('dns', 0.6, 0, easeInOut) : b > 3 ? 1 : 0
  const y = mix(P ? 250 : 230, 150, slide)
  const nodes = [['pc', 'PC'], ['router', 'R1'], ['router', 'R2'], ['router', 'R3'], ['server', 'Server']]
  const sz = P ? 19 : 20
  const topO = b <= 2 ? 1 : b === 3 ? 0.35 : b >= 4 ? 0.35 : 1
  // beat 1: one packet with TTL 3, lowered at each router, dropped at R3
  let pkt = null
  if (b === 1) {
    // the count is the point: the chip leaves on "hops", loses one at each router, and only reaches 0 (red, ✕) at R3
    const p = A.p('hops', 2.5, 0.2, x => x)
    const pos = along([[xs[0] + (P ? 34 : 0), y], [xs[3], y]], p)
    const passed = xs.slice(1, 4).filter(x => pos[0] >= x - 2).length
    const ttl = 3 - passed
    const pop = Math.max(0, ...xs.slice(1, 4).map(x => 1 - Math.abs(pos[0] - x) / 30))
    pkt = { pos, ttl, pop, dead: passed === 3 && A.on('zero') }
  }
  // beat 2: traceroute probes TTL 1, 2, 3
  const probes = b === 2 ? [['t1', 1], ['t2', 2], ['t3', 3]] : []
  const revealed = k => (b === 2 ? A.on(k, 0.9) : b > 2)
  const dnsO = b === 3 ? A.p('dns', 0.45) : b > 3 ? (b === 4 ? 1 - A.p('ping', 0.4) : 0) : 0
  const pingO = b === 4 ? A.p('ping', 0.45) : b === 5 ? 1 : 0
  const card = P ? { x: 30, y: 330, w: 480, h: 150 } : { x: 120, y: 300, w: 720, h: 160 }
  const lowered = b === 3 && A.on('lower')
  const secs = b === 3 ? (lowered ? 300 : Math.max(0, 3600 - Math.floor(A.since('sec') * 40))) : 3600
  return (
    <g>
      <Txt x={P ? 30 : 90} y={y - (P ? 96 : 94)} s={P ? 20 : 22} w={900} anchor="start" o={b === 0 ? A.p('ttl', 0.4) : 1}>IP TTL: counts hops</Txt>
      <g opacity={topO}>
        {xs.slice(0, -1).map((x, i) => <line key={i} x1={x} y1={y} x2={xs[i + 1]} y2={y} stroke="var(--text-secondary)" strokeWidth="4" opacity="0.5" />)}
        {nodes.map(([type, name], i) => (
          <g key={name}>
            <Device type={type} x={xs[i]} y={y} s={P ? 0.6 : 0.75} t={t} reduced={A.reduced} />
            <Txt x={xs[i]} y={y + (P ? 46 : 52)} s={sz} w={800}>{name}</Txt>
            {i >= 1 && i <= 3 && revealed(['t1', 't2', 't3'][i - 1]) && <Pill x={xs[i]} y={y + (P ? 84 : 92)} text={`Hop ${i}`} s={sz} c="var(--text-primary)" o={b === 2 ? A.p(['t1', 't2', 't3'][i - 1], 0.3, 0.9) : 1} />}
          </g>
        ))}
        {b === 1 && A.on('loop') && <path d={`M ${xs[2]} ${y - 34} C ${xs[2]} ${y - 90}, ${xs[3]} ${y - 90}, ${xs[3]} ${y - 34}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="6 6" opacity={A.p('loop', 0.4)} />}
      </g>
      {pkt && (
        <g transform={`translate(${shake(A.since('zero'))} 0)`}>
          <Chip x={pkt.pos[0]} y={y - (P ? 54 : 60)} s={1 + 0.22 * pkt.pop} parts={[{ t: `TTL ${Math.max(0, pkt.ttl)}`, w: P ? 86 : 92, c: pkt.ttl <= 0 ? 'var(--error)' : 'var(--accent-blue)', mono: true }]} o={pkt.dead ? 1 - clamp((A.since('zero') - 1.6) / 0.5) : 1} />
          {pkt.dead && <XBadge x={xs[3] + (P ? 52 : 60)} y={y - (P ? 54 : 60)} o={1} />}
        </g>
      )}
      {b === 1 && A.on('exc') && <Arrow x1={xs[3] - 10} y1={y + (P ? 104 : 116)} x2={xs[0] + 10} y2={y + (P ? 104 : 116)} p={A.p('exc', 0.9, 0, easeInOut)} c="var(--text-primary)" label="Time exceeded" ls={sz} />}
      {probes.map(([k, n]) => {
        const p = A.p(k, 0.7, 0, easeInOut)
        if (p <= 0) return null
        if (A.on(k, 0.75)) return A.on(k, 1.6) ? null : <Arrow key={k} x1={xs[n] - 14} y1={y + (P ? 128 : 140)} x2={xs[0] + 14} y2={y + (P ? 128 : 140)} p={A.p(k, 0.6, 0.75, easeInOut)} c="var(--text-secondary)" w={2.5} />
        return <Chip key={k} x={mix(xs[0] + (P ? 34 : 0), xs[n], p)} y={y - (P ? 54 : 60)} parts={[{ t: `TTL ${n}`, w: P ? 86 : 92, c: 'var(--accent-blue)', mono: true }]} />
      })}
      {b === 2 && <Txt x={P ? 270 : 480} y={y + (P ? 176 : 190)} s={sz} w={800} o={A.p('tr', 0.4)}>traceroute: TTL 1, 2, 3…</Txt>}
      {dnsO > 0 && (
        <g opacity={dnsO}>
          <Txt x={card.x} y={card.y - 16} s={P ? 20 : 22} w={900} anchor="start">DNS TTL: counts seconds</Txt>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={card.x + 20} y={card.y + 40} s={sz} w={700} anchor="start" fill="var(--text-secondary)">Cached answer</Txt>
          <Txt x={card.x + 20} y={card.y + 76} s={sz} w={800} anchor="start" mono>{P ? 'booking → 203.0.113.50' : 'booking.brightwater.example → 203.0.113.50'}</Txt>
          <Txt x={card.x + 20} y={card.y + 116} s={P ? 21 : 22} w={900} anchor="start" mono o={b === 3 ? A.p('sec', 0.4) : 1}>{`TTL ${fmt(secs)} s`}</Txt>
          {lowered && <Txt x={card.x + card.w - 20} y={card.y + 116} s={sz} w={800} anchor="end" fill="var(--purple-text)" o={A.p('lower', 0.4)}>lowered before the move</Txt>}
        </g>
      )}
      {pingO > 0 && (
        <g opacity={pingO}>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="12" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={card.x + 20} y={card.y + 44} s={P ? 19 : 20} w={700} anchor="start" mono>{P ? 'Reply from 192.0.2.80:' : 'Reply from 192.0.2.80: time=24ms'}</Txt>
          <Txt x={card.x + 20} y={card.y + 86} s={P ? 22 : 24} w={900} anchor="start" mono o={A.p('n118', 0.3)}>TTL=118</Txt>
          {!P && <Txt x={card.x + 268} y={card.y + 86} s={sz} w={700} anchor="start" fill="var(--text-secondary)" o={b === 5 ? 1 : A.p('s64', 0.3)}>Usual starts:</Txt>}
          {[['s64', '64'], ['s128', '128'], ['s255', '255']].map(([k, t], i) => {
            const o = b === 5 ? 1 : A.p(k, 0.3)
            const hot = b === 5 || A.on('prob')
            return <Pill key={k} x={(P ? 250 : card.x + 460) + i * (P ? 82 : 84)} y={card.y + 86} s={P ? 19 : 20} w={P ? 66 : 70} text={t}
              o={o * (hot && t !== '128' ? 0.4 : 1)} c={hot && t === '128' ? 'var(--accent-blue)' : 'var(--text-secondary)'} fill={hot && t === '128' ? tint('var(--accent-blue)', 22) : 'var(--surface)'} />
          })}
          {(b === 5 || A.on('crossed')) && <Txt x={card.x + 20} y={card.y + 126} s={sz} w={800} anchor="start" fill="var(--purple-text)" o={b === 5 ? 1 : A.p('crossed', 0.4)}>{P ? '128 − 118 = about 10 hops' : 'Started at 128? 128 − 118 = about 10 hops'}</Txt>}
        </g>
      )}
    </g>
  )
}

registerAnims({
  'ids-ips': IdsIps,
  'load-balance': LoadBalance,
  proxies: Proxies,
  'nas-san': NasSan,
  'ap-roam': ApRoam,
  'cdn-edge': CdnEdge,
  'vpn-tunnel': VpnTunnel,
  'qos-queue': QosQueue,
  'two-ttls': TwoTtls,
})
