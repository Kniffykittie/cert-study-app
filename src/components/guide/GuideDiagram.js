'use client'
import { useState } from 'react'

const OSI = [
  { n: 7, name: 'Application', pdu: 'Data', ex: 'HTTP, DNS, DHCP, SSH', color: 'var(--purple-text)' },
  { n: 6, name: 'Presentation', pdu: 'Data', ex: 'Encoding, compression, encryption', color: 'var(--purple-text)' },
  { n: 5, name: 'Session', pdu: 'Data', ex: 'RPC, NetBIOS session', color: 'var(--purple-text)' },
  { n: 4, name: 'Transport', pdu: 'Segment / datagram', ex: 'TCP, UDP, port numbers', color: 'var(--accent-blue)' },
  { n: 3, name: 'Network', pdu: 'Packet', ex: 'IP, ICMP, routers', color: 'var(--success)' },
  { n: 2, name: 'Data link', pdu: 'Frame', ex: 'MAC, switches, 802.1Q', color: 'var(--warning)' },
  { n: 1, name: 'Physical', pdu: 'Bits', ex: 'Cables, signals, hubs', color: 'var(--error-text)' },
]

function OsiStack() {
  return (
    <div role="img" aria-label="The seven OSI layers from Application (7) at the top to Physical (1) at the bottom, with the data unit and examples for each" style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '8px 0 16px' }}>
      {OSI.map(l => (
        <div key={l.n} className="m-wrap" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderLeft: `4px solid ${l.color}` }}>
          <span style={{ color: l.color, fontWeight: '800', fontSize: '18px', minWidth: '22px' }}>{l.n}</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: '700', fontSize: '15px', minWidth: '110px' }}>{l.name}</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', minWidth: '130px' }}>{l.pdu}</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', flex: 1, minWidth: '160px' }}>{l.ex}</span>
        </div>
      ))}
    </div>
  )
}

const ENCAP = [
  { label: 'Data', parts: [['Data', 'var(--accent-purple)']] },
  { label: 'Segment', parts: [['TCP/UDP header', 'var(--accent-blue)'], ['Data', 'var(--accent-purple)']] },
  { label: 'Packet', parts: [['IP header', 'var(--success)'], ['TCP/UDP header', 'var(--accent-blue)'], ['Data', 'var(--accent-purple)']] },
  { label: 'Frame', parts: [['Frame header', 'var(--warning)'], ['IP header', 'var(--success)'], ['TCP/UDP header', 'var(--accent-blue)'], ['Data', 'var(--accent-purple)'], ['FCS', 'var(--warning)']] },
]

function Encapsulation() {
  return (
    <div role="img" aria-label="Encapsulation: data gains a TCP or UDP header to become a segment, an IP header to become a packet, and a frame header plus FCS trailer to become a frame" style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '8px 0 16px', overflowX: 'auto' }}>
      {ENCAP.map(row => (
        <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', width: '70px', flexShrink: 0 }}>{row.label}</span>
          <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap', minWidth: 0 }}>
            {row.parts.map(([p, c], i) => (
              <span key={i} style={{ fontSize: '12px', fontWeight: '600', color: c, border: `1px solid ${c}`, borderRadius: '5px', padding: '5px 8px', backgroundColor: 'var(--background)', whiteSpace: 'nowrap' }}>{p}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const HANDSHAKE = [
  { dir: 'right', label: 'SYN', detail: 'seq = x' },
  { dir: 'left', label: 'SYN-ACK', detail: 'seq = y, ack = x + 1' },
  { dir: 'right', label: 'ACK', detail: 'ack = y + 1' },
]

function TcpHandshake() {
  const end = { color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', width: '64px', flexShrink: 0, textAlign: 'center' }
  return (
    <div role="img" aria-label="TCP three-way handshake: the client sends SYN, the server replies SYN-ACK, the client replies ACK" style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '10px', padding: '14px 12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={end}>Client</span><span style={end}>Server</span>
      </div>
      {HANDSHAKE.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
          <span style={{ width: '64px', flexShrink: 0, textAlign: 'center', color: 'var(--text-secondary)', fontSize: '13px' }}>{i + 1}</span>
          <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
            <div style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: '700' }}>{s.dir === 'right' ? `${s.label} →` : `← ${s.label}`}</div>
            <div style={{ height: '2px', backgroundColor: 'var(--accent-blue)', margin: '4px 0', opacity: 0.6 }} />
            <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{s.detail}</div>
          </div>
          <span style={{ width: '64px', flexShrink: 0 }} />
        </div>
      ))}
    </div>
  )
}

const DEMUX = [
  { pdu: 'Frame', field: 'EtherType 0x0800', to: 'IPv4', color: 'var(--warning)' },
  { pdu: 'Packet', field: 'Protocol 6', to: 'TCP', color: 'var(--success)' },
  { pdu: 'Segment', field: 'Destination port 443', to: 'Web server (HTTPS)', color: 'var(--accent-blue)' },
]

function Demux() {
  return (
    <div role="img" aria-label="On the receiver, each header points to the next protocol: EtherType 0x0800 means IPv4, IP protocol 6 means TCP, destination port 443 means the HTTPS web server" style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '8px 0 16px' }}>
      {DEMUX.map((r, i) => (
        <div key={i} className="m-wrap" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderLeft: `4px solid ${r.color}` }}>
          <span style={{ color: r.color, fontWeight: '700', fontSize: '14px', minWidth: '72px' }}>{r.pdu}</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', flex: 1, minWidth: '150px' }}>reads <strong style={{ color: 'var(--text-primary)' }}>{r.field}</strong></span>
          <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600' }}>→ {r.to}</span>
        </div>
      ))}
    </div>
  )
}

const STEPS = [
  { layer: 'Layers 7–5', unit: 'Data', add: null, text: 'The browser creates an HTTP GET request, encrypted by TLS. It has no network addresses yet, just the message.' },
  { layer: 'Layer 4', unit: 'Segment', add: 'TCP header', color: 'var(--accent-blue)', text: 'TCP adds a header: source port 51544 (ephemeral) and destination port 443, plus sequence and acknowledgment numbers.' },
  { layer: 'Layer 3', unit: 'Packet', add: 'IP header', color: 'var(--success)', text: 'IP adds a header: source 192.168.1.10, destination 203.0.113.50, a TTL, and protocol 6 ("TCP is inside").' },
  { layer: 'Layer 2', unit: 'Frame', add: 'Ethernet header + FCS', color: 'var(--warning)', text: 'Ethernet adds a header (destination MAC = the default gateway, source MAC = the laptop, EtherType 0x0800) and an FCS trailer at the end.' },
  { layer: 'Layer 1', unit: 'Bits', add: null, text: 'The NIC sends the whole frame as a stream of bits: voltage on copper, light on fiber, or radio waves on Wi-Fi.' },
]

function EncapStepper() {
  const [i, setI] = useState(0)
  const s = STEPS[i]
  const chip = (label, color, key) => <span key={key} style={{ fontSize: '12px', fontWeight: '700', color, border: `1px solid ${color}`, borderRadius: '5px', padding: '6px 9px', backgroundColor: 'var(--surface)', whiteSpace: 'nowrap' }}>{label}</span>
  const parts = []
  if (i >= 3) parts.push(chip('Ethernet header', 'var(--warning)', 'eh'))
  if (i >= 2) parts.push(chip('IP header', 'var(--success)', 'ip'))
  if (i >= 1) parts.push(chip('TCP header', 'var(--accent-blue)', 'tcp'))
  parts.push(chip('Data (HTTP)', 'var(--purple-text)', 'data'))
  if (i >= 3) parts.push(chip('FCS', 'var(--warning)', 'fcs'))
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700' }}>{s.layer}: <span style={{ color: 'var(--purple-text)' }}>{s.unit}</span></span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Step {i + 1} of {STEPS.length}</span>
      </div>
      <div aria-live="polite" style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '12px', minHeight: '32px', opacity: i === 4 ? 0.85 : 1 }}>
        {i === 4 ? <span style={{ fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '14px', color: 'var(--text-primary)', letterSpacing: '2px', wordBreak: 'break-all' }}>0110100101001011 0100110101100010 …</span> : parts}
      </div>
      <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>{s.add && <strong style={{ color: s.color }}>+ {s.add}. </strong>}{s.text}</p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={() => setI(n => n - 1)} disabled={i === 0} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.5 : 1 }}>← Back</button>
        {i < STEPS.length - 1
          ? <button onClick={() => setI(n => n + 1)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Next layer down ↓</button>
          : <button onClick={() => setI(0)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>↺ Start over</button>}
      </div>
    </div>
  )
}

const PATH = [
  { at: 'Your laptop', job: 'Builds the request for shop.example and sends it over Wi-Fi.', color: 'var(--text-secondary)' },
  { at: 'Access point', job: 'Bridges the Wi-Fi frame onto the wired office network (layer 2).', color: 'var(--warning)' },
  { at: 'Switch', job: 'Forwards the frame toward the router by MAC address (layer 2).', color: 'var(--warning)' },
  { at: 'Router + firewall', job: 'Routes the packet out to the internet; the firewall checks it against the office rules on the way out.', color: 'var(--success)' },
  { at: 'CDN edge server', job: 'Near you. Hands back cached images and videos itself, and passes the rest of the request on to the shop\'s own servers.', color: 'var(--accent-blue)' },
  { at: 'Firewall + IPS', job: 'At the shop. The firewall allows only web traffic in; the IPS drops anything that looks like an attack.', color: 'var(--error-text)' },
  { at: 'Load balancer', job: 'Picks one healthy web server out of the pool for this request.', color: 'var(--purple-text)' },
  { at: 'Web server → SAN', job: 'Builds the page; the order database lives on storage the server reaches over its storage network.', color: 'var(--purple-text)' },
]

function RequestPath() {
  return (
    <div role="img" aria-label="One web request passing through common appliances in order: laptop, access point, switch, router and firewall, CDN edge server, the shop's firewall and IPS, load balancer, then the web server and its SAN storage" style={{ display: 'flex', flexDirection: 'column', gap: '4px', margin: '8px 0 16px' }}>
      {PATH.map((r, i) => (
        <div key={i}>
          <div className="m-wrap" style={{ display: 'flex', alignItems: 'baseline', gap: '6px 12px', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderLeft: `4px solid ${r.color}` }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: '700', fontSize: '14px', minWidth: '140px' }}>{i + 1}. {r.at}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px', flex: 1, minWidth: '180px', lineHeight: 1.5 }}>{r.job}</span>
          </div>
          {i < PATH.length - 1 && <div aria-hidden="true" style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '22px', lineHeight: 1.2 }}>↓</div>}
        </div>
      ))}
    </div>
  )
}

function IdsIps() {
  const node = (label, color) => <span style={{ fontSize: '13px', fontWeight: '700', color, border: `1px solid ${color}`, borderRadius: '6px', padding: '6px 10px', backgroundColor: 'var(--surface)', whiteSpace: 'nowrap' }}>{label}</span>
  const arrow = t => <span aria-hidden="true" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{t}</span>
  const card = (title, color, flow, note) => (
    <div style={{ flex: '1 1 260px', minWidth: 0, backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderTop: `4px solid ${color}`, borderRadius: '10px', padding: '14px' }}>
      <div style={{ color, fontSize: '15px', fontWeight: '800', marginBottom: '10px' }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>{flow}</div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>{note}</div>
    </div>
  )
  return (
    <div role="img" aria-label="IDS versus IPS placement. An IDS sits to the side and receives a copy of the traffic from a mirrored switch port or tap, so it can only alert. An IPS sits inline, so every packet passes through it and it can drop attacks." style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '8px 0 16px' }}>
      {card('IDS — watches a copy', 'var(--warning)',
        <>{node('Internet', 'var(--text-secondary)')}{arrow('→')}{node('Switch', 'var(--accent-blue)')}{arrow('→')}{node('Servers', 'var(--text-secondary)')}<span style={{ flexBasis: '100%' }} />{arrow('copy ↘')}{node('IDS → alert', 'var(--warning)')}</>,
        'Gets a copy from a mirrored switch port (SPAN) or a tap. The real traffic never waits for it, so it can\'t stop an attack, only report it.')}
      {card('IPS — stands in the path', 'var(--error-text)',
        <>{node('Internet', 'var(--text-secondary)')}{arrow('→')}{node('IPS', 'var(--error-text)')}{arrow('→')}{node('Switch', 'var(--accent-blue)')}{arrow('→')}{node('Servers', 'var(--text-secondary)')}</>,
        'Every packet passes through it, so it can drop an attack before it arrives. The price: if it fails or misjudges, it can block good traffic too.')}
    </div>
  )
}

const TRACE = [
  { ttl: 1, text: 'Probe 1 leaves the laptop with TTL 1. Router A lowers it to 0, drops the packet, and sends back an ICMP "time exceeded" message from its own address. Now the laptop knows hop 1 is Router A.', dies: 0 },
  { ttl: 2, text: 'Probe 2 leaves with TTL 2. Router A lowers it to 1 and forwards it. Router B lowers it to 0, drops it, and sends back "time exceeded". Hop 2 is Router B.', dies: 1 },
  { ttl: 3, text: 'Probe 3 leaves with TTL 3. Router A → 2, Router B → 1, Router C → 0: dropped at C, which replies. Hop 3 is Router C.', dies: 2 },
  { ttl: 4, text: 'Probe 4 leaves with TTL 4 and arrives at the server with TTL 1 left. The server answers the probe itself, so traceroute knows it has reached the destination and stops.', dies: 3 },
]

function TtlTrace() {
  const [i, setI] = useState(0)
  const s = TRACE[i]
  const hops = ['Router A', 'Router B', 'Router C', 'Server']
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700' }}>traceroute: probe sent with <span style={{ color: 'var(--purple-text)' }}>TTL {s.ttl}</span></span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Step {i + 1} of {TRACE.length}</span>
      </div>
      <div aria-live="polite" style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 10px' }}>Laptop</span>
        {hops.map((h, j) => {
          const reached = j <= s.dies
          const isEnd = j === s.dies
          const left = s.ttl - j - 1
          const color = isEnd ? (j === 3 ? 'var(--success)' : 'var(--error-text)') : reached ? 'var(--accent-blue)' : 'var(--border)'
          return (
            <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span aria-hidden="true" style={{ color: reached ? 'var(--text-secondary)' : 'var(--border)' }}>→</span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: reached ? 'var(--text-primary)' : 'var(--text-secondary)', border: `1px solid ${color}`, borderRadius: '6px', padding: '6px 10px', opacity: reached ? 1 : 0.5 }}>
                {h}{reached && j < 3 && <span style={{ color, fontWeight: '800' }}> · TTL {Math.max(left, 0)}{isEnd ? ' ✕' : ''}</span>}{isEnd && j === 3 && <span style={{ color, fontWeight: '800' }}> · arrived ✓</span>}
              </span>
            </span>
          )
        })}
      </div>
      <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>{s.text}</p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={() => setI(n => n - 1)} disabled={i === 0} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.5 : 1 }}>← Back</button>
        {i < TRACE.length - 1
          ? <button onClick={() => setI(n => n + 1)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Next probe →</button>
          : <button onClick={() => setI(0)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>↺ Start over</button>}
      </div>
    </div>
  )
}

function VpcLayout() {
  const chip = (label, sub, color) => (
    <div style={{ border: `1px solid ${color}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)', minWidth: 0 }}>
      <div style={{ color, fontSize: '13px', fontWeight: '700' }}>{label}</div>
      {sub && <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.45, marginTop: '2px' }}>{sub}</div>}
    </div>
  )
  const subnet = (title, range, color, children, note) => (
    <div style={{ flex: '1 1 220px', minWidth: 0, border: `1px solid ${color}`, borderRadius: '10px', padding: '10px', backgroundColor: 'var(--background)' }}>
      <div style={{ color, fontSize: '13px', fontWeight: '800', marginBottom: '2px' }}>{title}</div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>{range}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>{children}</div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.45, marginTop: '8px' }}>{note}</div>
    </div>
  )
  const arrow = text => <div aria-hidden="true" style={{ color: 'var(--text-secondary)', fontSize: '12px', textAlign: 'center', padding: '4px 0' }}>{text}</div>
  return (
    <div role="img" aria-label="A VPC with address range 10.20.0.0/16 inside a cloud provider. An internet gateway connects it to the internet. The public subnet 10.20.1.0/24 holds a load balancer, two web servers, and the NAT gateway. The private subnet 10.20.2.0/24 holds the database, which reaches the internet only outbound, through the NAT gateway. The clinic connects to the VPC through a VPN tunnel to a VPN gateway." style={{ margin: '8px 0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>{chip('🌐 Internet', 'Customers booking appointments', 'var(--text-primary)')}</div>
      {arrow('↕ both directions')}
      <div style={{ display: 'flex', justifyContent: 'center' }}>{chip('Internet gateway', 'The VPC\'s door to the internet', 'var(--accent-blue)')}</div>
      {arrow('↕')}
      <div style={{ border: '2px dashed var(--accent-purple)', borderRadius: '12px', padding: '12px' }}>
        <div style={{ color: 'var(--purple-text)', fontSize: '13px', fontWeight: '800', marginBottom: '10px' }}>{'VPC 10.20.0.0/16 — Brightwater\'s private network inside the cloud'}</div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {subnet('Public subnet', '10.20.1.0/24 · default route → internet gateway', 'var(--success)',
            <>{chip('Load balancer + 2 web servers', 'Reachable from the internet', 'var(--success)')}{chip('NAT gateway', 'Lets private servers reach out', 'var(--warning)')}</>,
            'Reachable from the internet when a server (or its load balancer) has a public IP and the security rules allow it.')}
          {subnet('Private subnet', '10.20.2.0/24 · default route → NAT gateway', 'var(--warning)',
            <>{chip('Booking database', 'Not reachable from the internet', 'var(--warning)')}</>,
            'Outbound only: updates go out through the NAT gateway; nothing outside can start a connection in.')}
        </div>
        <div style={{ marginTop: '10px' }}>{chip('VPN gateway', 'The cloud end of the tunnel from the clinic', 'var(--accent-blue)')}</div>
      </div>
      {arrow('↕ encrypted VPN tunnel over the internet (or a Direct Connect private line)')}
      <div style={{ display: 'flex', justifyContent: 'center' }}>{chip('🏥 Clinic network', '192.168.10.0/24 · on-premises', 'var(--text-primary)')}</div>
    </div>
  )
}

function PortPair() {
  const end = (title, addr, port, portNote) => (
    <div style={{ flex: '1 1 0%', minWidth: 0, border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</div>
      <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', marginTop: '2px', overflowWrap: 'anywhere' }}>{addr}<span style={{ color: 'var(--purple-text)' }}>:{port}</span></div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>{portNote}</div>
    </div>
  )
  const row = (label, color, a, b) => (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ color, fontSize: '13px', fontWeight: '800', marginBottom: '6px' }}>{label}</div>
      <div className="m-col" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {a}
        <span aria-hidden="true" className="m-hide" style={{ color, fontSize: '18px', fontWeight: '800' }}>→</span>
        <span aria-hidden="true" className="m-only" style={{ color, fontSize: '18px', fontWeight: '800', textAlign: 'center', lineHeight: 1 }}>↓</span>
        {b}
      </div>
    </div>
  )
  return (
    <div role="img" aria-label="Request: from FrontDesk 192.168.10.11 port 51544, an ephemeral port, to the booking server 10.20.1.10 port 443, HTTPS. Reply: from 10.20.1.10 port 443 back to 192.168.10.11 port 51544. The reply swaps the source and destination." style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      {row('1. Request (TCP)', 'var(--accent-blue)',
        end('Source: FrontDesk', '192.168.10.11', '51544', 'Ephemeral: picked for this one connection'),
        end('Destination: booking server', '10.20.1.10', '443', 'Well-known: HTTPS listens here'))}
      {row('2. Reply (TCP)', 'var(--success)',
        end('Source: booking server', '10.20.1.10', '443', 'Replies come from the service port'),
        end('Destination: FrontDesk', '192.168.10.11', '51544', 'Back to the same ephemeral port'))}
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>The reply swaps source and destination. The ephemeral port is how FrontDesk knows which of its connections the reply belongs to.</div>
    </div>
  )
}

const TUNNELS = [
  { name: 'Original packet', note: 'What Records sends', parts: [['IP header', '192.168.10.10 → 10.20.2.10'], ['TCP', 'port 1433'], ['Data', 'patient record']] },
  { name: 'GRE (protocol 47)', note: 'Wrapped, but anyone can read it', parts: [['New IP header', '203.0.113.1 → 203.0.113.6 · protocol 47', 'outer'], ['GRE', ''], ['IP header', '192.168.10.10 → 10.20.2.10'], ['TCP', 'port 1433'], ['Data', 'patient record']] },
  { name: 'IPsec AH (protocol 51)', note: 'Signed against changes, still readable', parts: [['New IP header', '203.0.113.1 → 203.0.113.6 · protocol 51', 'outer'], ['AH', 'integrity check'], ['IP header', '192.168.10.10 → 10.20.2.10'], ['TCP', 'port 1433'], ['Data', 'patient record']] },
  { name: 'IPsec ESP (protocol 50)', note: 'Encrypted and checked: the original packet is hidden', parts: [['New IP header', '203.0.113.1 → 203.0.113.6 · protocol 50', 'outer'], ['ESP header', ''], ['IP header', 'hidden', 'lock'], ['TCP', 'hidden', 'lock'], ['Data', 'hidden', 'lock'], ['ESP trailer', 'hidden', 'lock'], ['Integrity check', '']] },
]

function TunnelPackets() {
  const seg = ([label, sub, kind], i) => {
    const outer = kind === 'outer'
    const lock = kind === 'lock'
    return (
      <div key={i} style={{ flex: outer ? '2 1 160px' : '1 1 80px', minWidth: 0, border: lock ? '1.5px dashed var(--accent-purple)' : `1px solid ${outer ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '6px', padding: '6px 8px', backgroundColor: lock ? 'var(--background)' : 'var(--surface)' }}>
        <div style={{ color: lock ? 'var(--purple-text)' : outer ? 'var(--accent-blue)' : 'var(--text-primary)', fontSize: '13px', fontWeight: '700' }}>{lock ? '🔒 ' : ''}{label}</div>
        {sub && <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.4, overflowWrap: 'anywhere' }}>{sub}</div>}
      </div>
    )
  }
  return (
    <div role="img" aria-label="Four packet layouts. The original packet: IP header from 192.168.10.10 to 10.20.2.10, TCP, data. GRE adds a new outer IP header between the tunnel ends with protocol 47 and a GRE header, and everything inside stays readable. AH adds an outer header with protocol 51 and an authentication header; the inside is protected against changes but still readable. ESP adds an outer header with protocol 50 and an ESP header, encrypts the original IP header, TCP, data, and ESP trailer, and adds an integrity check at the end." style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      {TUNNELS.map(t => (
        <div key={t.name} style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '800' }}>{t.name}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{t.note}</span>
          </div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>{t.parts.map(seg)}</div>
        </div>
      ))}
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{'Blue = the outer header that routers on the internet read. 🔒 = encrypted. None of the tunnel headers has a port: the outer header\'s protocol field says what\'s inside.'}</div>
    </div>
  )
}

const TRAFFIC = {
  unicast: {
    label: 'Unicast', sender: 'FrontDesk',
    text: 'FrontDesk sends one packet to one address, the Records server. The switch delivers it out just Records\' port; nobody else even sees it.',
    to: [['Records server', 'yes', 'the destination'], ['ExamRoom PC', 'no', 'not sent here'], ['VetLaptop', 'no', 'not sent here'], ['Router R1', 'no', 'not sent here'], ['Networks beyond R1', 'no', 'not sent here']],
  },
  broadcast: {
    label: 'Broadcast', sender: 'FrontDesk',
    text: 'An ARP request ("who has 192.168.10.1?") goes to FF-FF-FF-FF-FF-FF. The switch floods it to every device on the local network, and each one has to look at it. R1 receives it too, but routers never forward broadcasts.',
    to: [['Records server', 'yes', 'receives and checks it'], ['ExamRoom PC', 'yes', 'receives and checks it'], ['VetLaptop', 'yes', 'receives and checks it'], ['Router R1', 'yes', 'receives it (it owns .1, so it answers)'], ['Networks beyond R1', 'stop', 'stopped at the router']],
  },
  multicast: {
    label: 'Multicast', sender: 'Training server',
    text: 'A training video goes to the group address 239.1.1.1. Only devices that joined the group (with IGMP) get it; with IGMP snooping, the switch sends it only to their ports. The server sends each packet once, however many viewers there are.',
    to: [['ExamRoom PC', 'yes', 'joined the group'], ['VetLaptop', 'yes', 'joined the group'], ['Records server', 'no', 'didn\'t join, so not sent'], ['FrontDesk', 'no', 'didn\'t join, so not sent'], ['Other networks', 'no', 'only if routers are set up to forward the group']],
  },
  anycast: {
    label: 'Anycast', sender: 'Laptop in Chicago',
    text: 'The public DNS address 1.1.1.1 is announced from many cities at once. Routers deliver the laptop\'s query along the shortest path, so the nearest copy answers. If Chicago went offline, the same query would simply reach the next nearest site.',
    to: [['1.1.1.1 in Chicago', 'yes', 'nearest, so it answers'], ['1.1.1.1 in London', 'no', 'same address, farther away'], ['1.1.1.1 in Tokyo', 'no', 'same address, farther away']],
  },
}

function TrafficTypes() {
  const [type, setType] = useState('unicast')
  const t = TRAFFIC[type]
  const mark = { yes: ['✓', 'var(--success)'], no: ['–', 'var(--text-secondary)'], stop: ['✕', 'var(--error)'] }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div role="group" aria-label="Traffic type" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {Object.entries(TRAFFIC).map(([key, v]) => (
          <button key={key} onClick={() => setType(key)} aria-pressed={type === key}
            style={{ backgroundColor: type === key ? 'var(--accent-blue)' : 'transparent', color: type === key ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${type === key ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            {v.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', marginBottom: '8px' }}>Sender: {t.sender}</div>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '6px' }}>
          {t.to.map(([name, state, note]) => (
            <li key={name} style={{ border: `1px solid ${state === 'yes' ? 'var(--success)' : state === 'stop' ? 'var(--error)' : 'var(--border)'}`, borderRadius: '8px', padding: '7px 10px', backgroundColor: 'var(--surface)', opacity: state === 'no' ? 0.7 : 1 }}>
              <span aria-hidden="true" style={{ color: mark[state][1], fontWeight: '800', marginRight: '6px' }}>{mark[state][0]}</span>
              <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600' }}>{name}</span>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>{note}</div>
            </li>
          ))}
        </ul>
        <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>{t.text}</p>
      </div>
    </div>
  )
}

const CONNECTORS = [
  { group: 'Copper', items: [
    { name: 'RJ45', shape: 'rj45', medium: 'Twisted pair (Ethernet)', latch: 'Plastic latch clip', tell: '8 contacts, wider' },
    { name: 'RJ11', shape: 'rj11', medium: 'Phone line, DSL', latch: 'Plastic latch clip', tell: '2–4 contacts, narrower' },
    { name: 'F-type', shape: 'ftype', medium: 'Coax (cable modem, TV)', latch: 'Screws on', tell: 'Threaded; center wire is the pin' },
    { name: 'BNC', shape: 'bnc', medium: 'Coax (cameras, test gear)', latch: 'Push and quarter twist', tell: 'Rotating collar locks onto two studs' },
  ] },
  { group: 'Fiber', items: [
    { name: 'SC', shape: 'sc', medium: 'Fiber, one strand per plug', latch: 'Push in, click; pull out', tell: 'Square, larger' },
    { name: 'LC', shape: 'lc', medium: 'Fiber, usually a clipped pair', latch: 'Latch like RJ45', tell: 'Small; fits SFPs' },
    { name: 'ST', shape: 'st', medium: 'Fiber, older campuses', latch: 'Push and quarter twist', tell: 'Round with a key' },
    { name: 'MPO', shape: 'mpo', medium: 'Fiber, 12 or 24 strands', latch: 'Push on, click', tell: 'Wide; a row of fibers between two guide pins' },
  ] },
]

function ConnectorShape({ shape }) {
  const line = 'var(--text-secondary)'
  const box = { border: `2px solid ${line}`, backgroundColor: 'var(--background)', position: 'relative' }
  const pins = (n, w) => <div style={{ position: 'absolute', top: '4px', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '3px' }}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ width: w, height: '10px', backgroundColor: 'var(--warning)', borderRadius: '1px' }} />)}</div>
  const shapes = {
    rj45: <div style={{ ...box, width: '46px', height: '34px', borderRadius: '4px' }}>{pins(8, '2px')}</div>,
    rj11: <div style={{ ...box, width: '32px', height: '30px', borderRadius: '4px' }}>{pins(4, '2px')}</div>,
    ftype: <div style={{ ...box, width: '38px', height: '38px', borderRadius: '50%', borderStyle: 'double', borderWidth: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--warning)' }} /></div>,
    bnc: <div style={{ position: 'relative', width: '46px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ position: 'absolute', left: '0', top: '15px', width: '8px', height: '8px', backgroundColor: line, borderRadius: '2px' }} /><span style={{ position: 'absolute', right: '0', top: '15px', width: '8px', height: '8px', backgroundColor: line, borderRadius: '2px' }} /><div style={{ ...box, width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--warning)' }} /></div></div>,
    sc: <div style={{ ...box, width: '34px', height: '34px', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} /></div>,
    lc: <div style={{ display: 'flex', gap: '3px' }}>{[0, 1].map(i => <div key={i} style={{ ...box, width: '18px', height: '22px', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} /><span style={{ position: 'absolute', top: '-8px', left: '5px', width: '5px', height: '6px', backgroundColor: line, borderRadius: '1px' }} /></div>)}</div>,
    st: <div style={{ ...box, width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ position: 'absolute', top: '-7px', left: '13px', width: '5px', height: '7px', backgroundColor: line }} /><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} /></div>,
    mpo: <div style={{ ...box, width: '72px', height: '24px', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}><span style={{ width: '4px', height: '4px', backgroundColor: line, marginRight: '3px' }} />{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} />)}<span style={{ width: '4px', height: '4px', backgroundColor: line, marginLeft: '3px' }} /></div>,
  }
  return <div aria-hidden="true" style={{ height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px' }}>{shapes[shape]}</div>
}

function ConnectorGallery() {
  return (
    <div style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      {CONNECTORS.map(g => (
        <div key={g.group} style={{ marginBottom: '10px' }}>
          <div style={{ color: g.group === 'Fiber' ? 'var(--accent-blue)' : 'var(--warning)', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>{g.group} connectors</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '8px' }}>
            {g.items.map(c => (
              <li key={c.name} style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '10px', backgroundColor: 'var(--surface)' }}>
                <ConnectorShape shape={c.shape} />
                <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '800', textAlign: 'center' }}>{c.name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.45, textAlign: 'center', marginTop: '4px' }}>{c.medium}<br />{c.latch}<br /><span style={{ color: 'var(--text-primary)' }}>{c.tell}</span></div>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>Simplified end-on sketches to help you tell them apart, not to scale.</div>
    </div>
  )
}

function FiberModes() {
  const cable = (title, sub, core, path, color) => (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
        <span style={{ color, fontSize: '14px', fontWeight: '800' }}>{title}</span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{sub}</span>
      </div>
      <svg viewBox="0 0 300 60" width="100%" height="60" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block' }}>
        <rect x="0" y="4" width="300" height="52" rx="6" style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
        <rect x="0" y={30 - core / 2} width="300" height={core} style={{ fill: 'var(--background)', stroke: 'var(--border)' }} />
        <polyline points={path} style={{ fill: 'none', stroke: color, strokeWidth: 2 }} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
  const zig = Array.from({ length: 11 }, (_, i) => `${i * 30},${i % 2 ? 46 : 14}`).join(' ')
  return (
    <div role="img" aria-label="Single-mode fiber has a narrow core, so the light travels in one straight path down the center. Multimode fiber has a wide core, so light rays bounce along many paths of different lengths, which spreads each pulse out over distance." style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      {cable('Single-mode', 'narrow core (~9 µm): one straight path', 10, '0,30 300,30', 'var(--warning)')}
      {cable('Multimode', 'wide core (50 or 62.5 µm): many paths', 40, `0,30 ${zig}`, 'var(--accent-blue)')}
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{'The outer band is the cladding; the inner band is the core. In multimode, the bouncing rays travel farther than a ray straight down the middle, so a pulse spreads out (modal dispersion). Not to scale.'}</div>
    </div>
  )
}

const ring = (n, cx, cy, r, start = -90) => Array.from({ length: n }, (_, i) => {
  const a = (start + (360 / n) * i) * Math.PI / 180
  return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]
})
const allPairs = n => { const e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); return e }

const TOPOLOGY_MODES = (() => {
  const starPts = ring(6, 160, 105, 75)
  const meshPts = ring(5, 160, 108, 78)
  return {
    star: {
      label: 'Star', nodes: [{ x: 160, y: 105, t: 'Switch', hub: true }, ...starPts.map(([x, y], i) => ({ x, y, t: ['PC', 'PC', 'Printer', 'AP', 'PC', 'Server'][i] }))],
      edges: starPts.map((_, i) => [0, i + 1]),
      text: 'Every device has one cable to the central switch. Adding a device is one cable; a bad cable affects one device; if the switch fails, everything on it is cut off.',
    },
    'hub-spoke': {
      label: 'Hub and spoke', nodes: [{ x: 160, y: 105, t: 'Head office', hub: true }, ...ring(4, 160, 105, 80, -45).map(([x, y], i) => ({ x, y, t: `Branch ${i + 1}` }))],
      edges: [[0, 1], [0, 2], [0, 3], [0, 4]], path: [1, 0, 3],
      text: 'Each branch links only to head office. The highlighted path shows Branch 1 reaching Branch 3: up to the hub and back out (hairpinning). Head office is a single point of failure for the whole company.',
    },
    p2p: {
      label: 'Point to point', nodes: [{ x: 70, y: 105, t: 'Clinic' }, { x: 250, y: 105, t: 'Annex' }],
      edges: [[0, 1]],
      text: 'One link, exactly two endpoints, nothing else sharing it. WAN links, router-to-router links, and tunnels are point to point.',
    },
    'full-mesh': {
      label: 'Full mesh', nodes: meshPts.map(([x, y], i) => ({ x, y, t: `Site ${i + 1}` })),
      edges: allPairs(5),
      text: 'Every site links directly to every other: 5 × 4 ÷ 2 = 10 links. Any link can fail and every site is still reachable, but the number of links grows very fast.',
    },
    'partial-mesh': {
      label: 'Partial mesh', nodes: meshPts.map(([x, y], i) => ({ x, y, t: i < 2 ? `Main ${i + 1}` : `Branch ${i - 1}` })),
      edges: [[0, 1], [0, 2], [1, 2], [0, 3], [1, 4], [1, 3]],
      text: 'The main sites are interlinked and some branches have two links; others have just one. Extra links only where they matter: the usual real-world compromise.',
    },
    hybrid: {
      label: 'Hybrid', nodes: [
        { x: 85, y: 85, t: 'SW1', hub: true }, { x: 25, y: 40, t: 'PC' }, { x: 25, y: 130, t: 'PC' }, { x: 85, y: 165, t: 'Server' },
        { x: 235, y: 85, t: 'AnnexSW', hub: true }, { x: 295, y: 50, t: 'PC' }, { x: 295, y: 130, t: 'PC' },
        { x: 160, y: 25, t: 'Router' }, { x: 235, y: 25, t: 'ISP' },
      ],
      edges: [[0, 1], [0, 2], [0, 3], [4, 5], [4, 6], [0, 4], [0, 7], [7, 8]],
      text: 'Two stars (around SW1 and AnnexSW) joined by a point-to-point fiber link, plus a point-to-point WAN link from the router to the ISP. Several shapes in one network: a hybrid.',
    },
  }
})()

const ARCH_MODES = (() => {
  const row = (n, y, x0 = 40, x1 = 280) => Array.from({ length: n }, (_, i) => [Math.round(x0 + ((x1 - x0) * i) / Math.max(n - 1, 1)), y])
  const core = row(2, 30, 110, 210), dist = row(4, 105), acc = row(4, 180)
  return {
    'three-tier': {
      label: 'Three-tier', layers: [['Core', 30], ['Distribution', 105], ['Access', 180]],
      nodes: [...core.map(([x, y]) => ({ x, y, t: 'Core', hub: true })), ...dist.map(([x, y]) => ({ x, y, t: 'Dist' })), ...acc.map(([x, y]) => ({ x, y, t: 'Access', small: true }))],
      edges: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [4, 5], [6, 2], [6, 3], [7, 2], [7, 3], [8, 4], [8, 5], [9, 4], [9, 5]],
      text: 'Access switches connect devices and each has two uplinks to a distribution pair. Distribution applies policy and routes between VLANs. The core pair moves traffic between distribution blocks as fast as possible.',
    },
    collapsed: {
      label: 'Collapsed core', layers: [['Core + distribution', 50], ['Access', 170]],
      nodes: [...row(2, 50, 110, 210).map(([x, y]) => ({ x, y, t: 'Core/Dist', hub: true })), ...row(4, 170).map(([x, y]) => ({ x, y, t: 'Access', small: true }))],
      edges: [[0, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]],
      text: 'Core and distribution are merged into one redundant pair of multilayer switches. Every access switch has an uplink to each. A two-tier design for one building or a small campus.',
    },
    'spine-leaf': {
      label: 'Spine and leaf', layers: [['Spine', 50], ['Leaf (ToR)', 170]],
      nodes: [...row(2, 50, 100, 220).map(([x, y]) => ({ x, y, t: 'Spine', hub: true })), ...row(4, 170).map(([x, y]) => ({ x, y, t: 'Leaf', small: true }))],
      edges: [[2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]], path: [2, 0, 5],
      text: 'Every leaf links to every spine; leaves never link to leaves and spines never link to spines. The highlighted path shows a server on the first leaf reaching one on the last: leaf → spine → leaf, always the same length. Traffic uses both spines at once (ECMP).',
    },
  }
})()

function ShapePicker({ modes, groupLabel }) {
  const keys = Object.keys(modes)
  const [k, setK] = useState(keys[0])
  const m = modes[k]
  const onPath = (a, b) => m.path && m.path.some((n, i) => i < m.path.length - 1 && ((m.path[i] === a && m.path[i + 1] === b) || (m.path[i] === b && m.path[i + 1] === a)))
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div role="group" aria-label={groupLabel} style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {keys.map(key => (
          <button key={key} onClick={() => setK(key)} aria-pressed={k === key}
            style={{ backgroundColor: k === key ? 'var(--accent-blue)' : 'transparent', color: k === key ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${k === key ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            {modes[key].label}
          </button>
        ))}
      </div>
      <svg viewBox="-10 0 340 210" width="100%" role="img" aria-label={`${m.label}: ${m.text}`} style={{ display: 'block', maxWidth: '520px', margin: '0 auto 10px' }}>
        {(m.layers || []).map(([name, y]) => <text key={name} x="-6" y={y - 22} style={{ fill: 'var(--text-secondary)', fontSize: '12px', fontWeight: 700 }}>{name}</text>)}
        {m.edges.map(([a, b], i) => {
          const hot = onPath(a, b)
          return <line key={i} x1={m.nodes[a].x} y1={m.nodes[a].y} x2={m.nodes[b].x} y2={m.nodes[b].y} style={{ stroke: hot ? 'var(--warning)' : 'var(--text-secondary)', strokeWidth: hot ? 3 : 1.5, opacity: hot ? 1 : 0.7 }} />
        })}
        {m.nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.hub ? 13 : n.small ? 9 : 10} style={{ fill: 'var(--surface)', stroke: n.hub ? 'var(--accent-purple)' : 'var(--accent-blue)', strokeWidth: 2 }} />
            <text x={n.x} y={n.y + (n.hub ? 28 : 24)} textAnchor="middle" style={{ fill: 'var(--text-primary)', fontSize: '12px', fontWeight: 600 }}>{n.t}</text>
          </g>
        ))}
      </svg>
      <p aria-live="polite" style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>{m.text}</p>
    </div>
  )
}

const TopologyPicker = () => <ShapePicker modes={TOPOLOGY_MODES} groupLabel="Topology" />
const ArchitecturePicker = () => <ShapePicker modes={ARCH_MODES} groupLabel="Architecture" />

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1]

function BinaryOctet() {
  const [value, setValue] = useState(192)
  const btn = (active) => ({ minWidth: '44px', padding: '8px 4px', borderRadius: '8px', border: `1px solid ${active ? 'var(--accent-blue)' : 'var(--border)'}`, backgroundColor: active ? 'var(--accent-blue)' : 'var(--surface)', color: active ? 'var(--on-accent)' : 'var(--text-primary)', cursor: 'pointer', fontWeight: '700', fontSize: '15px' })
  const on = PLACES.filter(p => value & p)
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div role="group" aria-label="Bits of one octet" style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '4px', marginBottom: '6px' }}>
        {PLACES.map(p => (
          <button key={p} onClick={() => setValue(v => v ^ p)} aria-pressed={!!(value & p)} aria-label={`Bit worth ${p}`} style={btn(value & p)}>
            {value & p ? 1 : 0}
          </button>
        ))}
      </div>
      <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '4px', marginBottom: '12px' }}>
        {PLACES.map(p => <span key={p} style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '12px' }}>{p}</span>)}
      </div>
      <p aria-live="polite" style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>
        <span style={{ fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontWeight: '700' }}>{value.toString(2).padStart(8, '0')}</span>
        {' = '}{on.length ? on.join(' + ') : '0'}{on.length > 1 ? ` = ${value}` : ''}
        {' '}<strong style={{ color: 'var(--purple-text)' }}>({value})</strong>
      </p>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Examples:</span>
        {[192, 168, 10, 37, 255, 224, 0].map(n => (
          <button key={n} onClick={() => setValue(n)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '6px 10px', fontSize: '14px', cursor: 'pointer' }}>{n}</button>
        ))}
      </div>
    </div>
  )
}

const ipToInt = o => ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3]
const intToIp = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.')

function describeAddress(o) {
  const [a, b] = o
  if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) return 'Private (RFC1918)'
  if (a === 169 && b === 254) return 'APIPA (link-local: DHCP failed)'
  if (a === 127) return 'Loopback'
  if (a >= 224 && a <= 239) return 'Multicast (class D)'
  if (o.every(x => x === 255)) return 'Limited broadcast (everyone on this network)'
  if (a >= 240) return 'Experimental (class E)'
  if (a === 100 && b >= 64 && b <= 127) return 'Carrier-grade NAT shared space'
  const s = o.slice(0, 3).join('.')
  if (s === '192.0.2' || s === '198.51.100' || s === '203.0.113') return 'Documentation range'
  if (a === 0) return 'Reserved ("this network")'
  return 'Public'
}

function classOf(a) {
  if (a === 0 || a === 127) return 'Reserved (class A range)'
  if (a < 128) return 'A (default /8)'
  if (a < 192) return 'B (default /16)'
  if (a < 224) return 'C (default /24)'
  if (a < 240) return 'D (multicast)'
  return 'E (experimental)'
}

export function subnetInfo(text) {
  const m = String(text).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*\/\s*(\d{1,2})$/)
  if (!m) return { error: 'Type an address with its prefix, like 192.168.10.77/27.' }
  const o = m.slice(1, 5).map(Number)
  const p = Number(m[5])
  if (o.some(x => x > 255)) return { error: 'Each octet must be 0–255.' }
  if (p > 32) return { error: 'The prefix must be /0 to /32.' }
  const ip = ipToInt(o)
  const mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0
  const net = (ip & mask) >>> 0
  const bc = (net | (~mask >>> 0)) >>> 0
  const usable = p === 32 ? 1 : p === 31 ? 2 : 2 ** (32 - p) - 2
  const first = p >= 31 ? net : net + 1
  const last = p >= 31 ? bc : bc - 1
  const maskOctets = [mask >>> 24, (mask >>> 16) & 255, (mask >>> 8) & 255, mask & 255]
  const interesting = maskOctets.findIndex(x => x !== 255 && x !== 0)
  return {
    ip: intToIp(ip), prefix: p, mask: intToIp(mask), network: intToIp(net), broadcast: intToIp(bc),
    first: intToIp(first), last: intToIp(last), usable, total: 2 ** (32 - p),
    block: interesting >= 0 ? `${256 - maskOctets[interesting]} (in octet ${interesting + 1})`
      : p > 0 && p < 32 ? `1 (in octet ${p / 8}: the mask ends on an octet boundary)` : '—',
    kind: describeAddress(o), cls: classOf(o[0]),
    bits: o.map(x => x.toString(2).padStart(8, '0')),
  }
}

function SubnetCalculator() {
  const [text, setText] = useState('192.168.10.77/27')
  const r = subnetInfo(text)
  const row = (k, v) => (
    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '6px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
      <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{k}</span>
      <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', overflowWrap: 'anywhere' }}>{v}</span>
    </div>
  )
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <label htmlFor="subnet-calc-input" style={{ display: 'block', color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', marginBottom: '6px' }}>Address / prefix</label>
      <input id="subnet-calc-input" value={text} onChange={e => setText(e.target.value)} inputMode="decimal" autoComplete="off" spellCheck={false}
        style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', fontSize: '16px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', marginBottom: '8px' }} />
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {['192.168.10.77/27', '172.16.45.200/20', '10.1.2.9/22', '169.254.37.12/16'].map(x => (
          <button key={x} onClick={() => setText(x)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' }}>{x}</button>
        ))}
      </div>
      <div aria-live="polite">
        {r.error ? <p style={{ color: 'var(--warning)', fontSize: '14px', margin: 0 }}>{r.error}</p> : (
          <>
            <div aria-hidden="true" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '14px' }}>
              {r.bits.map((b, i) => (
                <span key={i}>{b.split('').map((c, j) => <span key={j} style={{ color: i * 8 + j < r.prefix ? 'var(--accent-blue)' : 'var(--purple-text)', fontWeight: '700' }}>{c}</span>)}</span>
              ))}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '8px' }}>Blue = network bits ({r.prefix}), purple = host bits ({32 - r.prefix}).</div>
            {row('Mask', r.mask)}
            {row('Block size', r.block)}
            {row('Network address', r.network)}
            {row('Broadcast address', r.prefix >= 31 ? `${r.broadcast} (none on /31–/32)` : r.broadcast)}
            {row('Usable range', `${r.first} – ${r.last}`)}
            {row('Usable hosts', r.usable.toLocaleString())}
            {row('Address type', r.kind)}
            {row('Class (first octet)', r.cls)}
          </>
        )}
      </div>
    </div>
  )
}

const VXLAN_ROWS = [
  { name: 'What VM-A sends', note: 'An ordinary Ethernet frame', parts: [['Ethernet header', 'VM-A MAC → VM-B MAC'], ['IP header', '10.50.10.21 → 10.50.10.47'], ['TCP + data', 'the application\'s bytes']] },
  { name: 'On the underlay (Leaf1 → Leaf4)', note: 'Wrapped by the VTEP: about 50 bytes added', parts: [['Outer Ethernet', 'Leaf1 → next hop (a spine)', 'outer'], ['Outer IP', '10.255.0.1 → 10.255.0.4', 'outer'], ['UDP', 'destination port 4789', 'outer'], ['VXLAN header', 'VNI 5010', 'vni'], ['Original frame', 'untouched inside', 'inner']] },
  { name: 'What VM-B receives', note: 'Leaf4 strips the outer headers', parts: [['Ethernet header', 'VM-A MAC → VM-B MAC'], ['IP header', '10.50.10.21 → 10.50.10.47'], ['TCP + data', 'the application\'s bytes']] },
]

function VxlanPacket() {
  const seg = ([label, sub, kind], i) => {
    const outer = kind === 'outer'
    const vni = kind === 'vni'
    const inner = kind === 'inner'
    return (
      <div key={i} style={{ flex: inner ? '2 1 140px' : '1 1 100px', minWidth: 0, border: inner ? '1.5px dashed var(--accent-purple)' : `1px solid ${outer ? 'var(--accent-blue)' : vni ? 'var(--success)' : 'var(--border)'}`, borderRadius: '6px', padding: '6px 8px', backgroundColor: inner ? 'var(--background)' : 'var(--surface)' }}>
        <div style={{ color: inner ? 'var(--purple-text)' : outer ? 'var(--accent-blue)' : vni ? 'var(--success)' : 'var(--text-primary)', fontSize: '13px', fontWeight: '700' }}>{label}</div>
        {sub && <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.4, overflowWrap: 'anywhere' }}>{sub}</div>}
      </div>
    )
  }
  return (
    <div role="img" aria-label="VXLAN packet layout. VM-A sends an ordinary Ethernet frame to VM-B. On the underlay, Leaf1 wraps it: an outer Ethernet header to the next hop, an outer IP header from 10.255.0.1 to 10.255.0.4, a UDP header with destination port 4789, and a VXLAN header carrying VNI 5010, followed by the original frame untouched. Leaf4 strips the outer headers and VM-B receives the original frame." style={{ margin: '8px 0 16px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      {VXLAN_ROWS.map(t => (
        <div key={t.name} style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '800' }}>{t.name}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{t.note}</span>
          </div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>{t.parts.map(seg)}</div>
        </div>
      ))}
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{'Blue = the outer headers the underlay uses: spines route on the outer IP and spread flows across both spines by hashing the UDP source port (ECMP). Green = the segment number (VNI). Dashed = the original frame, carried unchanged; the spines never look inside it.'}</div>
    </div>
  )
}

export function ipv6Info(text) {
  let s = String(text).trim().toLowerCase()
  let prefix = null
  const pm = s.match(/\/(\d{1,3})$/)
  if (pm) { prefix = Number(pm[1]); s = s.slice(0, pm.index); if (prefix > 128) return { error: 'The prefix must be /0 to /128.' } }
  if (!s) return { error: 'Type an IPv6 address, like 2001:db8:10:1::11.' }
  const v4 = s.match(/^(.*:)(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (v4) {
    const o = v4.slice(2, 6).map(Number)
    if (o.some(x => x > 255)) return { error: 'The IPv4 part must use octets 0–255.' }
    s = v4[1] + ((o[0] << 8) | o[1]).toString(16) + ':' + ((o[2] << 8) | o[3]).toString(16)
  }
  if (!/^[0-9a-f:]+$/.test(s)) return { error: 'IPv6 uses only 0–9, a–f, and colons.' }
  if ((s.match(/::/g) || []).length > 1) return { error: '"::" can appear only once: with two, nobody can tell how many zero groups each one stands for.' }
  if (/:::/.test(s)) return { error: 'Too many colons in a row.' }
  let groups
  if (s.includes('::')) {
    const [h, t] = s.split('::')
    const hg = h ? h.split(':') : []
    const tg = t ? t.split(':') : []
    const missing = 8 - hg.length - tg.length
    if (missing < 1) return { error: 'With "::" there must be fewer than eight groups written out.' }
    groups = [...hg, ...Array(missing).fill('0'), ...tg]
  } else {
    groups = s.split(':')
    if (groups.length !== 8) return { error: `That's ${groups.length} groups; a full IPv6 address has 8 (or use "::" for a run of zero groups).` }
  }
  if (groups.some(g => !/^[0-9a-f]{1,4}$/.test(g))) return { error: 'Each group must be 1 to 4 hex digits.' }
  const full = groups.map(g => g.padStart(4, '0'))
  const short = groups.map(g => parseInt(g, 16).toString(16))
  let best = -1, bestLen = 1
  for (let i = 0; i < 8;) {
    if (short[i] !== '0') { i++; continue }
    let j = i
    while (j < 8 && short[j] === '0') j++
    if (j - i > bestLen) { best = i; bestLen = j - i }
    i = j
  }
  const compressed = best < 0 ? short.join(':') : `${short.slice(0, best).join(':')}::${short.slice(best + bestLen).join(':')}`
  const v = full.map(g => parseInt(g, 16))
  let kind
  if (v.every(x => x === 0)) kind = 'Unspecified (::): "no address yet"'
  else if (v.slice(0, 7).every(x => x === 0) && v[7] === 1) kind = 'Loopback (::1): the device itself'
  else if ((v[0] & 0xffc0) === 0xfe80) kind = 'Link-local (fe80::/10): this link only'
  else if ((v[0] & 0xfe00) === 0xfc00) kind = 'Unique local (fc00::/7): private, like RFC1918'
  else if ((v[0] & 0xff00) === 0xff00) kind = 'Multicast (ff00::/8)'
  else if (v[0] === 0x64 && v[1] === 0xff9b && v.slice(2, 6).every(x => x === 0)) kind = `NAT64 prefix (64:ff9b::/96): stands for IPv4 ${v[6] >> 8}.${v[6] & 255}.${v[7] >> 8}.${v[7] & 255}`
  else if (v[0] === 0x2001 && v[1] === 0xdb8) kind = 'Documentation (2001:db8::/32), inside the global unicast range'
  else if ((v[0] & 0xe000) === 0x2000) kind = 'Global unicast (2000::/3): public, routable'
  else kind = 'Reserved or other'
  return { full: full.join(':'), compressed, prefix, network: full.slice(0, 4).join(':'), iface: full.slice(4).join(':'), kind }
}

function Ipv6Compress() {
  const [text, setText] = useState('2001:0db8:0010:0001:0000:0000:0000:0011')
  const r = ipv6Info(text)
  const row = (k, v) => (
    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '6px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
      <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{k}</span>
      <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', overflowWrap: 'anywhere', minWidth: 0 }}>{v}</span>
    </div>
  )
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <label htmlFor="ipv6-input" style={{ display: 'block', color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', marginBottom: '6px' }}>IPv6 address (full or shortened)</label>
      <input id="ipv6-input" value={text} onChange={e => setText(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}
        style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', fontSize: '16px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', marginBottom: '8px' }} />
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {['2001:0db8:0010:0001:0000:0000:0000:0011', 'fe80::201:42ff:fe3a:7b1c', '2001:db8:0:0:1:0:0:1', 'ff02::2', '64:ff9b::198.51.100.10', '::1'].map(x => (
          <button key={x} onClick={() => setText(x)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer', overflowWrap: 'anywhere', textAlign: 'left' }}>{x}</button>
        ))}
      </div>
      <div aria-live="polite">
        {r.error ? <p style={{ color: 'var(--warning)', fontSize: '14px', margin: 0 }}>{r.error}</p> : (
          <>
            {row('Full form', r.full)}
            {row('Shortest form', r.compressed)}
            {row('Network prefix (first 64 bits)', r.network)}
            {row('Interface ID (last 64 bits)', r.iface)}
            {row('Address type', r.kind)}
            {r.prefix !== null && r.prefix !== 64 && row('Note', `Prefix /${r.prefix}: LANs normally use /64`)}
          </>
        )}
      </div>
    </div>
  )
}

const LOOKUP_ROUTES = [
  { code: 'C', prefix: '172.16.1.0/30', ad: 0, metric: 0, via: 'directly connected, G0/0' },
  { code: 'C', prefix: '172.16.2.0/30', ad: 0, metric: 0, via: 'directly connected, G0/1' },
  { code: 'S', prefix: '10.1.0.0/22', ad: 1, metric: 0, via: 'via 172.16.1.2' },
  { code: 'D', prefix: '10.1.0.0/22', ad: 90, metric: 130816, via: 'via 172.16.1.2' },
  { code: 'O', prefix: '10.1.2.0/24', ad: 110, metric: 2, via: 'via 172.16.1.2' },
  { code: 'D', prefix: '10.2.0.0/24', ad: 90, metric: 130816, via: 'via 172.16.2.2' },
  { code: 'O', prefix: '10.2.0.0/24', ad: 110, metric: 2, via: 'via 172.16.2.2' },
  { code: 'O', prefix: '10.3.0.0/24', ad: 110, metric: 3, via: 'via 172.16.1.2' },
  { code: 'O', prefix: '10.3.0.0/24', ad: 110, metric: 2, via: 'via 172.16.2.2' },
  { code: 'O', prefix: '10.4.0.0/24', ad: 110, metric: 2, via: 'via 172.16.1.2' },
  { code: 'O', prefix: '10.4.0.0/24', ad: 110, metric: 2, via: 'via 172.16.2.2' },
  { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: 'directly connected, Se0/0/0' },
  { code: 'S', prefix: '0.0.0.0/0', ad: 250, metric: 0, via: 'via 192.0.2.1 (floating backup)' },
]

export function routeLookup(text) {
  const m = String(text).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (!m) return { error: 'Type a destination IPv4 address, like 10.1.2.5.' }
  const o = m.slice(1, 5).map(Number)
  if (o.some(x => x > 255)) return { error: 'Each octet must be 0–255.' }
  const ip = ipToInt(o)
  const rows = LOOKUP_ROUTES.map(r => {
    const [net, len] = r.prefix.split('/')
    const p = Number(len)
    const mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0
    return { ...r, len: p, match: ((ip & mask) >>> 0) === ipToInt(net.split('.').map(Number)) }
  })
  const matches = rows.filter(r => r.match)
  const bestLen = Math.max(...matches.map(r => r.len))
  const byLen = matches.filter(r => r.len === bestLen)
  const minAd = Math.min(...byLen.map(r => r.ad))
  const byAd = byLen.filter(r => r.ad === minAd)
  const minMetric = Math.min(...byAd.map(r => r.metric))
  const winners = byAd.filter(r => r.metric === minMetric)
  const out = rows.map(r => {
    let status
    if (!r.match) status = { kind: 'none', text: 'Doesn\'t contain this address' }
    else if (r.len < bestLen) status = { kind: 'lose', text: `Loses on prefix length: /${r.len} is less specific than /${bestLen}` }
    else if (r.ad > minAd) status = { kind: 'lose', text: `Loses on administrative distance: ${r.ad} vs ${minAd}` }
    else if (r.metric > minMetric) status = { kind: 'lose', text: `Loses on metric: ${r.metric} vs ${minMetric}` }
    else status = { kind: 'win', text: winners.length > 1 ? 'Used: equal-cost path, traffic is shared' : 'Used' }
    return { ...r, status }
  })
  let decided
  if (matches.length === 1) decided = 'Only one route contains this address, so it\'s used.'
  else if (winners.length > 1) decided = `Rule 3 tie: ${winners.length} paths have the same metric, so the router shares traffic across them (ECMP).`
  else if (byLen.length === 1) decided = `Rule 1 decides: the longest matching prefix, /${bestLen}, wins.`
  else if (byAd.length === 1) decided = `Rule 2 decides: several routes to the same /${bestLen} prefix, and the lowest administrative distance (${minAd}) wins.`
  else decided = `Rule 3 decides: same prefix and same source, so the lowest metric (${minMetric}) wins.`
  return { ip: o.join('.'), rows: out, decided }
}

function RouteLookup() {
  const [text, setText] = useState('10.1.2.5')
  const r = routeLookup(text)
  const badge = k => ({ win: { color: 'var(--success)', border: 'var(--success)' }, lose: { color: 'var(--warning)', border: 'var(--border)' }, none: { color: 'var(--text-secondary)', border: 'var(--border)' } }[k])
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <label htmlFor="route-lookup-input" style={{ display: 'block', color: 'var(--text-primary)', fontSize: '14px', fontWeight: '700', marginBottom: '6px' }}>Destination address</label>
      <input id="route-lookup-input" value={text} onChange={e => setText(e.target.value)} inputMode="decimal" autoComplete="off" spellCheck={false}
        style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', fontSize: '16px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', marginBottom: '8px' }} />
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {['10.1.2.5', '10.1.3.9', '10.2.0.7', '10.3.0.20', '10.4.0.9', '198.51.100.10', '172.16.1.2'].map(x => (
          <button key={x} onClick={() => setText(x)} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' }}>{x}</button>
        ))}
      </div>
      <div aria-live="polite">
        {r.error ? <p style={{ color: 'var(--warning)', fontSize: '14px', margin: 0 }}>{r.error}</p> : (
          <>
            <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.55, margin: '0 0 10px', fontWeight: '600' }}>{r.decided}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {r.rows.map((row, i) => {
                const b = badge(row.status.kind)
                return (
                  <div key={i} style={{ border: `1px solid ${b.border}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: row.status.kind === 'win' ? 'var(--surface)' : 'transparent', opacity: row.status.kind === 'none' ? 0.6 : 1 }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'baseline', fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '14px', color: 'var(--text-primary)' }}>
                      <strong style={{ minWidth: '22px' }}>{row.code}</strong>
                      <span style={{ fontWeight: '700' }}>{row.prefix}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>[{row.ad}/{row.metric}]</span>
                      <span style={{ color: 'var(--text-secondary)', overflowWrap: 'anywhere' }}>{row.via}</span>
                    </div>
                    <div style={{ color: b.color, fontSize: '13px', marginTop: '2px' }}>{row.status.kind === 'win' ? '✓ ' : ''}{row.status.text}</div>
                  </div>
                )
              })}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, margin: '10px 0 0' }}>{'Codes: C connected, S static, S* static default, O OSPF, D EIGRP. [AD/metric]. A real router would list only the winning source for each prefix; the losing candidates are shown here so you can see why they lost.'}</p>
          </>
        )}
      </div>
    </div>
  )
}

const STP_SWITCHES = [
  { id: 'SW1', mac: '0000.0c11.1111', x: 210, y: 46 },
  { id: 'SW2', mac: '0000.0c22.2222', x: 70, y: 220 },
  { id: 'SW3', mac: '0000.0c33.3333', x: 350, y: 220 },
]
const STP_LINKS = [
  { a: 'SW1', pa: 'G0/1', b: 'SW2', pb: 'G0/1' },
  { a: 'SW1', pa: 'G0/2', b: 'SW3', pb: 'G0/1' },
  { a: 'SW2', pa: 'G0/2', b: 'SW3', pb: 'G0/2' },
]

export function stpElect(rootId, slowLink) {
  const prio = id => (id === rootId ? 4096 : 32768) + 1
  const bid = id => [prio(id), STP_SWITCHES.find(s => s.id === id).mac]
  const cmp = (x, y) => (x[0] - y[0]) || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0)
  const links = STP_LINKS.map((l, i) => ({ ...l, cost: i === slowLink ? 19 : 4 }))
  const root = STP_SWITCHES.map(s => s.id).sort((p, q) => cmp(bid(p), bid(q)))[0]
  const dist = { [root]: 0 }
  for (let k = 0; k < 3; k++) for (const l of links) for (const [u, v] of [[l.a, l.b], [l.b, l.a]]) if (dist[u] !== undefined && (dist[v] === undefined || dist[u] + l.cost < dist[v])) dist[v] = dist[u] + l.cost
  const rootPort = {}
  for (const sw of STP_SWITCHES.map(s => s.id).filter(id => id !== root)) {
    const cands = links.filter(l => l.a === sw || l.b === sw).map(l => {
      const nb = l.a === sw ? l.b : l.a
      return { l, nb, total: l.cost + dist[nb], nbPort: l.a === sw ? l.pb : l.pa, myPort: l.a === sw ? l.pa : l.pb }
    }).sort((p, q) => (p.total - q.total) || cmp(bid(p.nb), bid(q.nb)) || (p.nbPort < q.nbPort ? -1 : 1))
    rootPort[sw] = cands[0]
  }
  const roles = {}
  for (const l of links) {
    const des = dist[l.a] < dist[l.b] ? l.a : dist[l.b] < dist[l.a] ? l.b : (cmp(bid(l.a), bid(l.b)) < 0 ? l.a : l.b)
    for (const [sw, port] of [[l.a, l.pa], [l.b, l.pb]]) {
      const key = `${sw} ${port}`
      if (rootPort[sw] && rootPort[sw].myPort === port) roles[key] = 'root'
      else if (sw === des) roles[key] = 'designated'
      else roles[key] = 'blocked'
    }
  }
  const blocked = Object.entries(roles).filter(([, r]) => r === 'blocked').map(([k]) => k)
  return { root, dist, rootPort, roles, blocked, links, bid }
}

function StpElection() {
  const [root, setRoot] = useState('SW1')
  const [slow, setSlow] = useState(-1)
  const r = stpElect(root, slow)
  const pos = id => STP_SWITCHES.find(s => s.id === id)
  const roleStyle = { root: { t: 'RP', c: 'var(--accent-blue)' }, designated: { t: 'DP', c: 'var(--success)' }, blocked: { t: 'BLK', c: 'var(--error)' } }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const label = `Spanning tree on three switches in a triangle. Root bridge ${r.root}. ` + r.links.map(l => `Link ${l.a} ${l.pa} to ${l.b} ${l.pb}, cost ${l.cost}: ${l.a} side ${r.roles[`${l.a} ${l.pa}`]}, ${l.b} side ${r.roles[`${l.b} ${l.pb}`]}.`).join(' ')
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Choose the root bridge" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Priority 4096 (root) on:</span>
        {STP_SWITCHES.map(s => <button key={s.id} onClick={() => setRoot(s.id)} aria-pressed={root === s.id} style={btn(root === s.id)}>{s.id}</button>)}
      </div>
      <div role="group" aria-label="Slow one link to 100 Mbps" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>100 Mbps link (cost 19):</span>
        <button onClick={() => setSlow(-1)} aria-pressed={slow === -1} style={btn(slow === -1)}>None</button>
        {STP_LINKS.map((l, i) => <button key={i} onClick={() => setSlow(i)} aria-pressed={slow === i} style={btn(slow === i)}>{l.a}–{l.b}</button>)}
      </div>
      <svg viewBox="0 0 420 270" role="img" aria-label={label} style={{ width: '100%', maxWidth: '460px', display: 'block', margin: '0 auto' }}>
        {r.links.map((l, i) => {
          const A = pos(l.a), B = pos(l.b)
          const isBlocked = r.roles[`${l.a} ${l.pa}`] === 'blocked' || r.roles[`${l.b} ${l.pb}`] === 'blocked'
          const mid = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }
          const tag = (sw, port, P, Q) => {
            const rs = roleStyle[r.roles[`${sw} ${port}`]]
            const x = P.x + (Q.x - P.x) * 0.27, y = P.y + (Q.y - P.y) * 0.27
            return (
              <g key={sw + port}>
                <rect x={x - 22} y={y - 11} width="44" height="22" rx="6" fill="var(--surface)" stroke={rs.c} />
                <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={rs.c}>{rs.t}</text>
              </g>
            )
          }
          return (
            <g key={i}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={isBlocked ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth={l.cost === 19 ? 2 : 4} strokeDasharray={isBlocked ? '6 6' : undefined} />
              <text x={mid.x} y={mid.y + (i === 2 ? 22 : -8)} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">cost {l.cost}</text>
              {tag(l.a, l.pa, A, B)}
              {tag(l.b, l.pb, B, A)}
            </g>
          )
        })}
        {STP_SWITCHES.map(s => (
          <g key={s.id}>
            <rect x={s.x - 34} y={s.y - 20} width="68" height="40" rx="8" fill={s.id === r.root ? 'var(--accent-purple)' : 'var(--surface)'} stroke="var(--border)" />
            <text x={s.x} y={s.y - 2} textAnchor="middle" fontSize="14" fontWeight="800" fill={s.id === r.root ? '#111' : 'var(--text-primary)'}>{s.id}</text>
            <text x={s.x} y={s.y + 13} textAnchor="middle" fontSize="12" fill={s.id === r.root ? '#111' : 'var(--text-secondary)'}>{s.id === r.root ? 'ROOT' : `cost ${r.dist[s.id]}`}</text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" style={{ marginTop: '8px' }}>
        {STP_SWITCHES.map(s => {
          const [p, mac] = r.bid(s.id)
          const rp = r.rootPort[s.id]
          return (
            <div key={s.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-primary)' }}>
              <strong style={{ minWidth: '40px' }}>{s.id}</strong>
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'ui-monospace, Menlo, Consolas, monospace' }}>bridge ID {p}.{mac}</span>
              <span>{s.id === r.root ? 'Root bridge: lowest bridge ID' : `Root port ${rp.myPort} (path cost ${rp.total} via ${rp.nb})`}</span>
            </div>
          )
        })}
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, margin: '8px 0 0' }}>{`RP = root port, DP = designated port (forwarding), BLK = alternate port, blocking. Blocked: ${r.blocked.join(', ')}. Priorities are shown with the VLAN number (1) added, as Cisco switches do.`}</p>
      </div>
    </div>
  )
}

export function channelOverlap(chs) {
  const pairs = []
  for (let i = 0; i < chs.length; i++) for (let j = i + 1; j < chs.length; j++) {
    const gap = Math.abs(chs[i] - chs[j])
    pairs.push({ i, j, gap, kind: gap === 0 ? 'co' : gap < 5 ? 'adjacent' : 'clear' })
  }
  const worst = pairs.some(p => p.kind === 'adjacent') ? 'adjacent' : pairs.some(p => p.kind === 'co') ? 'co' : 'clear'
  return { pairs, worst }
}

const CH_PRESETS = [[1, 6, 11], [1, 3, 6], [6, 6, 6], [1, 5, 9], [2, 7, 11]]

function ChannelOverlap() {
  const [chs, setChs] = useState([1, 6, 11])
  const r = channelOverlap(chs)
  const colors = ['var(--accent-blue)', 'var(--accent-purple)', 'var(--success)']
  const kindText = { co: 'same channel: they take turns (co-channel interference)', adjacent: 'overlapping: their signals interfere (adjacent-channel interference)', clear: 'no overlap' }
  const kindColor = { co: 'var(--warning)', adjacent: 'var(--error)', clear: 'var(--success)' }
  const verdict = { clear: 'Clean plan: all three APs can transmit at the same time.', co: 'Workable but slower: APs on the same channel share its airtime.', adjacent: 'Poor plan: overlapping channels corrupt frames and force retries for every AP involved.' }
  const W = 420, H = 170, x0 = 20, x1 = 400
  const fx = mhz => x0 + ((mhz - 2401) / (2473 - 2401)) * (x1 - x0)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const same = p => p.every((c, k) => c === chs[k])
  const label = `2.4 GHz spectrum with three access points on channels ${chs.join(', ')}. ` + r.pairs.map(p => `AP ${p.i + 1} and AP ${p.j + 1}: ${kindText[p.kind]}.`).join(' ')
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '8px' }}>
        {chs.map((c, k) => (
          <label key={k} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '14px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: colors[k] }} aria-hidden="true" />
            AP {k + 1} channel
            <select value={c} onChange={e => setChs(chs.map((v, m) => m === k ? Number(e.target.value) : v))} style={{ background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '4px 6px', fontSize: '14px' }}>
              {Array.from({ length: 11 }, (_, n) => n + 1).map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div role="group" aria-label="Try a channel plan" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {CH_PRESETS.map(p => <button key={p.join()} onClick={() => setChs(p)} aria-pressed={same(p)} style={btn(same(p))}>{p.join(', ')}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ width: '100%', maxWidth: '520px', display: 'block', margin: '0 auto' }}>
        <line x1={x0} y1={130} x2={x1} y2={130} stroke="var(--border)" strokeWidth="2" />
        {Array.from({ length: 11 }, (_, n) => n + 1).map(n => {
          const x = fx(2412 + 5 * (n - 1))
          return (
            <g key={n}>
              <line x1={x} y1={130} x2={x} y2={136} stroke="var(--text-secondary)" />
              <text x={x} y={152} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">{n}</text>
            </g>
          )
        })}
        <text x={W / 2} y={168} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">channel (centres 5 MHz apart, each signal about 20 MHz wide)</text>
        {chs.map((c, k) => {
          const mid = 2412 + 5 * (c - 1)
          const a = fx(mid - 10), b = fx(mid + 10), top = 40 + k * 22
          return <path key={k} d={`M ${a} 130 C ${a + 6} ${top}, ${b - 6} ${top}, ${b} 130`} fill={colors[k]} fillOpacity="0.25" stroke={colors[k]} strokeWidth="2" />
        })}
        {chs.map((c, k) => <text key={k} x={fx(2412 + 5 * (c - 1))} y={36 + k * 22} textAnchor="middle" fontSize="12" fontWeight="700" fill={colors[k]}>AP {k + 1}</text>)}
      </svg>
      <div aria-live="polite" style={{ marginTop: '8px' }}>
        {r.pairs.map(p => (
          <div key={`${p.i}${p.j}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-primary)' }}>
            <strong style={{ minWidth: '120px' }}>AP {p.i + 1} ({chs[p.i]}) – AP {p.j + 1} ({chs[p.j]})</strong>
            <span style={{ color: kindColor[p.kind] }}>{kindText[p.kind]}</span>
          </div>
        ))}
        <p style={{ color: kindColor[r.worst], fontSize: '14px', fontWeight: 600, lineHeight: 1.5, margin: '8px 0 0' }}>{verdict[r.worst]}</p>
      </div>
    </div>
  )
}

export function airflowCheck(portsFace, model) {
  const portSideIsIntake = model === 'intake'
  const intakeAisle = portSideIsIntake ? portsFace : (portsFace === 'cold' ? 'hot' : 'cold')
  return { ok: intakeAisle === 'cold', intakeAisle, exhaustAisle: intakeAisle === 'cold' ? 'hot' : 'cold' }
}

function AirflowCheck() {
  const [face, setFace] = useState('hot')
  const [model, setModel] = useState('exhaust')
  const r = airflowCheck(face, model)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const portsX = face === 'cold' ? 150 : 270
  const psuX = face === 'cold' ? 270 : 150
  const inX = r.intakeAisle === 'cold' ? 60 : 360
  const outX = r.intakeAisle === 'cold' ? 360 : 60
  const label = `Rack with the cold aisle on the left and the hot aisle on the right. The switch's ports face the ${face} aisle and it is a port-side ${model} model, so it takes air in from the ${r.intakeAisle} aisle and blows it into the ${r.exhaustAisle} aisle. ${r.ok ? 'Correct airflow.' : 'Wrong airflow: it breathes hot exhaust.'}`
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Which aisle do the switch ports face?" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Ports face the:</span>
        <button onClick={() => setFace('cold')} aria-pressed={face === 'cold'} style={btn(face === 'cold')}>Cold aisle</button>
        <button onClick={() => setFace('hot')} aria-pressed={face === 'hot'} style={btn(face === 'hot')}>Hot aisle</button>
      </div>
      <div role="group" aria-label="Which switch model?" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Model:</span>
        <button onClick={() => setModel('intake')} aria-pressed={model === 'intake'} style={btn(model === 'intake')}>Port-side intake</button>
        <button onClick={() => setModel('exhaust')} aria-pressed={model === 'exhaust'} style={btn(model === 'exhaust')}>Port-side exhaust</button>
      </div>
      <svg viewBox="0 0 420 200" role="img" aria-label={label} style={{ width: '100%', maxWidth: '520px', display: 'block', margin: '0 auto' }}>
        <rect x="10" y="20" width="110" height="160" rx="8" fill="var(--accent-blue)" fillOpacity="0.15" />
        <rect x="300" y="20" width="110" height="160" rx="8" fill="var(--error)" fillOpacity="0.15" />
        <text x="65" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-blue)">Cold aisle</text>
        <text x="355" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--error)">Hot aisle</text>
        <rect x="140" y="80" width="140" height="44" rx="6" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <text x="210" y="106" textAnchor="middle" fontSize="12" fill="var(--text-primary)">switch</text>
        <text x={portsX} y="142" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">ports</text>
        <text x={psuX} y="142" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">fans/PSU</text>
        <line x1={inX} y1="102" x2={inX < 210 ? 136 : 284} y2="102" stroke={r.intakeAisle === 'cold' ? 'var(--accent-blue)' : 'var(--error)'} strokeWidth="4" markerEnd="url(#af-arrow)" />
        <line x1={outX < 210 ? 136 : 284} y1="102" x2={outX} y2="102" stroke="var(--warning)" strokeWidth="4" markerEnd="url(#af-arrow)" />
        <text x={inX} y="72" textAnchor="middle" fontSize="12" fill="var(--text-primary)">air in</text>
        <text x={outX} y="72" textAnchor="middle" fontSize="12" fill="var(--text-primary)">air out</text>
        <defs><marker id="af-arrow" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="var(--text-primary)" /></marker></defs>
      </svg>
      <p aria-live="polite" style={{ color: r.ok ? 'var(--success)' : 'var(--error-text)', fontSize: '14px', fontWeight: 600, lineHeight: 1.5, margin: '8px 0 0' }}>
        {r.ok ? `Correct: it breathes in from the cold aisle and exhausts into the hot aisle.` : `Wrong: it breathes in from the hot aisle, so it pulls in other equipment's exhaust and runs hot.`}
      </p>
    </div>
  )
}

export function powerLoad(watts, volts, breaker) {
  const w = Number(watts), v = Number(volts), b = Number(breaker)
  if (!(w > 0) || !(v > 0) || !(b > 0)) return null
  const amps = w / v
  const limit = b * 0.8
  const pct = (amps / limit) * 100
  return { amps, limit, pct, btu: w * 3.412, status: pct > 100 ? 'over' : pct > 90 ? 'near' : 'ok' }
}

const LOAD_EXAMPLES = [[2400, 120, 20], [2400, 208, 20], [1560, 120, 15], [420, 120, 15]]

function PowerLoad() {
  const [watts, setWatts] = useState('2400')
  const [volts, setVolts] = useState(120)
  const [breaker, setBreaker] = useState(20)
  const r = powerLoad(watts, volts, breaker)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const field = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px' }
  const same = ex => Number(watts) === ex[0] && volts === ex[1] && breaker === ex[2]
  const color = r ? { ok: 'var(--success)', near: 'var(--warning)', over: 'var(--error-text)' }[r.status] : 'var(--text-secondary)'
  const verdict = r ? { ok: 'Fits within the continuous limit.', near: 'Close to the limit: little room to add equipment.', over: 'Over the continuous limit: split the load across circuits or use a higher voltage.' }[r.status] : 'Enter the total watts.'
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div className="m-col" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '8px' }}>
        <label htmlFor="power-watts" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '14px' }}>Total load (W)
          <input id="power-watts" inputMode="numeric" value={watts} onChange={e => setWatts(e.target.value.replace(/[^0-9.]/g, ''))} style={{ ...field, width: '90px' }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '14px' }}>Voltage
          <select value={volts} onChange={e => setVolts(Number(e.target.value))} style={field}>{[120, 208, 230].map(v => <option key={v} value={v}>{v} V</option>)}</select>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '14px' }}>Breaker
          <select value={breaker} onChange={e => setBreaker(Number(e.target.value))} style={field}>{[15, 20, 30].map(b => <option key={b} value={b}>{b} A</option>)}</select>
        </label>
      </div>
      <div role="group" aria-label="Try an example" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {LOAD_EXAMPLES.map(ex => <button key={ex.join()} onClick={() => { setWatts(String(ex[0])); setVolts(ex[1]); setBreaker(ex[2]) }} aria-pressed={same(ex)} style={btn(same(ex))}>{`${ex[0]} W · ${ex[1]} V · ${ex[2]} A`}</button>)}
      </div>
      <div aria-live="polite">
        {r && (
          <>
            <div style={{ height: '14px', borderRadius: '7px', background: 'var(--surface)', border: '1px solid var(--border)', overflow: 'hidden' }} aria-hidden="true">
              <div style={{ width: `${Math.min(r.pct, 100)}%`, height: '100%', background: color }} />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: '8px', fontSize: '14px', color: 'var(--text-primary)' }}>
              <span>Current: <strong>{r.amps.toFixed(1)} A</strong></span>
              <span>Continuous limit (80%): <strong>{r.limit.toFixed(0)} A</strong></span>
              <span>Used: <strong style={{ color }}>{r.pct.toFixed(0)}%</strong></span>
              <span>Heat: <strong>{Math.round(r.btu).toLocaleString('en-US')} BTU/h</strong></span>
            </div>
          </>
        )}
        <p style={{ color, fontSize: '14px', fontWeight: 600, lineHeight: 1.5, margin: '8px 0 0' }}>{verdict}</p>
      </div>
    </div>
  )
}

export function uptimeDowntime(pct) {
  if (pct === '' || pct == null) return null
  const p = Number(pct)
  if (!(p >= 0 && p <= 100)) return null
  const down = 1 - p / 100
  return { year: down * 365 * 86400, month: down * 30 * 86400, week: down * 7 * 86400 }
}

export function fmtDuration(sec) {
  if (sec < 1) return `${(sec * 1000).toFixed(0)} ms`
  if (sec < 60) return `${sec.toFixed(sec < 10 ? 1 : 0)} s`
  const m = sec / 60
  if (m < 60) return `${m.toFixed(m < 10 ? 1 : 0)} min`
  const h = m / 60
  if (h < 48) return `${h.toFixed(h < 10 ? 2 : 1)} h`
  return `${(h / 24).toFixed(2)} days`
}

function UptimeCalc() {
  const [text, setText] = useState('99.9')
  const r = uptimeDowntime(text)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <label htmlFor="uptime-input" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', color: 'var(--text-primary)', fontSize: '14px', marginBottom: '8px' }}>
        Availability (%)
        <input id="uptime-input" inputMode="decimal" value={text} onChange={e => setText(e.target.value.replace(/[^0-9.]/g, ''))} style={{ background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px', width: '100px' }} />
      </label>
      <div role="group" aria-label="Try an availability" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {['99', '99.9', '99.95', '99.99', '99.999'].map(v => <button key={v} onClick={() => setText(v)} aria-pressed={text === v} style={btn(text === v)}>{v}%</button>)}
      </div>
      <div aria-live="polite" style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
        {r ? (
          <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
            {[['Per year', r.year], ['Per 30-day month', r.month], ['Per week', r.week]].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 10px' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{k}</div>
                <div style={{ fontWeight: 700, fontSize: '16px' }}>{fmtDuration(v)}</div>
              </div>
            ))}
          </div>
        ) : <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Enter a percentage between 0 and 100.</p>}
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, margin: '8px 0 0' }}>Allowed downtime = (100% − availability) × the period. Each extra nine allows ten times less.</p>
      </div>
    </div>
  )
}

export const LAYER_VIEWS = {
  l1: {
    label: 'Layer 1',
    blurb: 'Devices, ports, media, and speeds. No VLANs or addresses.',
    nodes: [
      { id: 'CoreSW', x: 235, y: 40, sub: '3560-24PS' }, { id: 'IDF2SW', x: 390, y: 110, sub: '2960' },
      { id: 'StaffPC2', x: 75, y: 180, sub: 'Fa0/1 · Cat 6 · 100M' }, { id: 'ExamPC2', x: 235, y: 180, sub: 'Fa0/2 · Cat 6 · 100M' }, { id: 'Floor2PC', x: 390, y: 195, sub: 'Fa0/1 · Cat 6 · 100M' },
    ],
    links: [
      { a: 'CoreSW', b: 'StaffPC2', label: '' }, { a: 'CoreSW', b: 'ExamPC2', label: '' },
      { a: 'CoreSW', b: 'IDF2SW', label: 'Gi0/2–Gi0/1 · fiber 1G' }, { a: 'IDF2SW', b: 'Floor2PC', label: '' },
    ],
  },
  l2: {
    label: 'Layer 2',
    blurb: 'VLANs, access ports, and trunks. No cable types or addresses.',
    nodes: [
      { id: 'CoreSW', x: 235, y: 40, sub: 'VLANs 10, 20, 50' }, { id: 'IDF2SW', x: 390, y: 110, sub: 'VLANs 10, 20, 50' },
      { id: 'StaffPC2', x: 75, y: 180, sub: 'access VLAN 10' }, { id: 'ExamPC2', x: 235, y: 180, sub: 'access VLAN 20' }, { id: 'Floor2PC', x: 390, y: 195, sub: 'VLAN 10 + voice 50' },
    ],
    links: [
      { a: 'CoreSW', b: 'StaffPC2', label: '', color: 'var(--accent-blue)' }, { a: 'CoreSW', b: 'ExamPC2', label: '', color: 'var(--success)' },
      { a: 'CoreSW', b: 'IDF2SW', label: 'trunk 10,20,50', color: 'var(--purple-text)', wide: true }, { a: 'IDF2SW', b: 'Floor2PC', label: '', color: 'var(--accent-blue)' },
    ],
  },
  l3: {
    label: 'Layer 3',
    blurb: 'Subnets, addresses, and the gateway that routes between them. Switch ports and IDF2SW drop out: it doesn\'t route, so it adds no subnet (its management address is just a host entry in IPAM). The voice subnet 10.61.50.0/24 is left off to keep the view small.',
    groups: [
      { x: 5, y: 120, w: 310, h: 95, label: '10.61.10.0/24 (VLAN 10)', color: 'var(--accent-blue)' },
      { x: 318, y: 120, w: 148, h: 95, label: '10.61.20.0/24', color: 'var(--success)' },
    ],
    nodes: [
      { id: 'CoreSW', x: 235, y: 40, sub: 'gateway .10.1 and .20.1' },
      { id: 'StaffPC2', x: 80, y: 180, sub: '10.61.10.10' }, { id: 'Floor2PC', x: 230, y: 180, sub: '10.61.10.21' }, { id: 'ExamPC2', x: 392, y: 180, sub: '10.61.20.10' },
    ],
    links: [
      { a: 'CoreSW', b: 'StaffPC2', label: '', color: 'var(--accent-blue)' }, { a: 'CoreSW', b: 'Floor2PC', label: '', color: 'var(--accent-blue)' },
      { a: 'CoreSW', b: 'ExamPC2', label: '', color: 'var(--success)' },
    ],
  },
}

function LayerViews() {
  const [k, setK] = useState('l1')
  const v = LAYER_VIEWS[k]
  const pos = id => v.nodes.find(n => n.id === id)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '13px', cursor: 'pointer' })
  const aria = `${v.label} view of the headquarters network. ${v.blurb} ` + v.nodes.map(n => `${n.id}: ${n.sub}.`).join(' ') + ' ' + v.links.filter(l => l.label).map(l => `${l.a} to ${l.b}: ${l.label}.`).join(' ')
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Choose a layer" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {Object.entries(LAYER_VIEWS).map(([key, val]) => <button key={key} onClick={() => setK(key)} aria-pressed={k === key} style={btn(k === key)}>{val.label}</button>)}
      </div>
      <svg viewBox="0 0 470 235" role="img" aria-label={aria} style={{ width: '100%', maxWidth: '560px', display: 'block', margin: '0 auto' }}>
        {(v.groups || []).map(g => (
          <g key={g.label}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="14" fill={g.color} fillOpacity="0.1" stroke={g.color} strokeDasharray="5 4" />
            <text x={g.x + 10} y={g.y + 16} fontSize="12" fontWeight="700" fill={g.color}>{g.label}</text>
          </g>
        ))}
        {v.links.map(l => {
          const A = pos(l.a), B = pos(l.b)
          const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2
          return (
            <g key={l.a + l.b}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={l.color || 'var(--text-secondary)'} strokeWidth={l.wide ? 5 : 2.5} />
              {l.label && <text x={mx + (B.x >= A.x ? 6 : -6)} y={my - 4} textAnchor={B.x >= A.x ? 'start' : 'end'} fontSize="12" fill="var(--text-primary)">{l.label}</text>}
            </g>
          )
        })}
        {v.nodes.map(n => (
          <g key={n.id}>
            <rect x={n.x - 68} y={n.y - 16} width="136" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <text x={n.x} y={n.y - 1} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">{n.id}</text>
            <text x={n.x} y={n.y + 12} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">{n.sub.length > 22 ? '' : n.sub}</text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.5 }}>
        <p style={{ margin: '0 0 6px' }}><strong>{v.label}:</strong> {v.blurb}</p>
        <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)' }}>
          {v.nodes.filter(n => n.sub.length > 22).map(n => <li key={n.id}>{n.id}: {n.sub}</li>)}
        </ul>
      </div>
    </div>
  )
}

export function snmpUtilization(first, second, seconds, speedMbps, bits = 32) {
  const a = Number(first), b = Number(second), t = Number(seconds), sp = Number(speedMbps)
  if (![a, b, t, sp].every(n => Number.isFinite(n)) || a < 0 || b < 0 || t <= 0 || sp <= 0) return null
  const wrapped = b < a
  const delta = wrapped ? b + 2 ** bits - a : b - a
  const bps = (delta * 8) / t
  return { delta, bps, pct: (bps / (sp * 1e6)) * 100, wrapped }
}

const fmtBps = bps => bps >= 1e9 ? `${(bps / 1e9).toFixed(2)} Gbps` : bps >= 1e6 ? `${(bps / 1e6).toFixed(2)} Mbps` : bps >= 1e3 ? `${(bps / 1e3).toFixed(1)} kbps` : `${bps.toFixed(0)} bps`

const SNMP_EXAMPLES = [
  { label: 'Backbone, 5 minutes', v: ['1200000000', '1275000000', '300', 100, 32] },
  { label: 'Counter wrapped', v: ['4200000000', '105032704', '300', 100, 32] },
]

function SnmpUtilization() {
  const [v, setV] = useState(SNMP_EXAMPLES[0].v)
  const [first, second, secs, speed, bits] = v
  const r = snmpUtilization(first, second, secs, speed, bits)
  const set = (i, x) => setV(v.map((o, k) => k === i ? x : o))
  const field = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px' }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const lab = { display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-primary)', fontSize: '14px', minWidth: 0 }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
        <label htmlFor="snmp-first" style={lab}>First ifInOctets<input id="snmp-first" inputMode="numeric" value={first} onChange={e => set(0, e.target.value.replace(/[^0-9]/g, ''))} style={field} /></label>
        <label htmlFor="snmp-second" style={lab}>Second ifInOctets<input id="snmp-second" inputMode="numeric" value={second} onChange={e => set(1, e.target.value.replace(/[^0-9]/g, ''))} style={field} /></label>
        <label htmlFor="snmp-seconds" style={lab}>Seconds between<input id="snmp-seconds" inputMode="numeric" value={secs} onChange={e => set(2, e.target.value.replace(/[^0-9]/g, ''))} style={field} /></label>
        <label style={lab}>Link speed<select value={speed} onChange={e => set(3, Number(e.target.value))} style={field}>{[100, 1000, 10000].map(x => <option key={x} value={x}>{x >= 1000 ? `${x / 1000} Gbps` : `${x} Mbps`}</option>)}</select></label>
        <label style={lab}>Counter size<select value={bits} onChange={e => set(4, Number(e.target.value))} style={field}><option value={32}>32-bit (ifInOctets)</option><option value={64}>64-bit (ifHCInOctets)</option></select></label>
      </div>
      <div role="group" aria-label="Try an example" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {SNMP_EXAMPLES.map(ex => { const on = ex.v.every((x, i) => x === v[i]); return <button key={ex.label} onClick={() => setV(ex.v)} aria-pressed={on} style={btn(on)}>{ex.label}</button> })}
      </div>
      <div aria-live="polite" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
        {r ? (
          <>
            <div>Change: <strong>{r.delta.toLocaleString('en-US')} bytes</strong>{r.wrapped ? ` (the counter wrapped past ${(Number(bits) === 64 ? '18,446,744,073,709,551,616' : '4,294,967,296')} and restarted)` : ''}</div>
            <div>Rate: <strong>{fmtBps(r.bps)}</strong> = {r.delta.toLocaleString('en-US')} × 8 ÷ {Number(secs).toLocaleString('en-US')} s</div>
            <div>Utilisation: <strong style={{ color: r.pct > 90 ? 'var(--error-text)' : r.pct > 70 ? 'var(--warning)' : 'var(--success)' }}>{r.pct < 0.1 ? r.pct.toFixed(3) : r.pct.toFixed(1)}%</strong> of {speed >= 1000 ? `${speed / 1000} Gbps` : `${speed} Mbps`}</div>
            {r.pct > 100 && <div style={{ color: 'var(--error-text)' }}>Over 100% is impossible: the readings, interval, or link speed are wrong, or the counter wrapped more than once.</div>}
          </>
        ) : <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Enter two counter readings and the seconds between them.</p>}
      </div>
    </div>
  )
}

export const BASELINE_DATA = {
  mean: [5, 5, 5, 5, 5, 5, 8, 20, 45, 60, 64, 66, 62, 64, 66, 63, 55, 40, 20, 12, 10, 8, 6, 5],
  sd: [2, 2, 2, 2, 2, 2, 3, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5, 4, 3, 3, 2, 2, 2],
  today: [6, 4, 5, 35, 5, 6, 9, 22, 48, 63, 70, 74, 60, 68, 92, 65, 58, 38, 22, 13, 10, 9, 7, 5],
}

export function baselineAlerts(mode, value) {
  const { mean, sd, today } = BASELINE_DATA
  const limit = h => mode === 'static' ? value : mean[h] + value * sd[h]
  return today.map((t, h) => (t > limit(h) ? h : -1)).filter(h => h >= 0)
}

function BaselineAlert() {
  const [mode, setMode] = useState('static')
  const [staticV, setStaticV] = useState(70)
  const [k, setK] = useState(3)
  const value = mode === 'static' ? staticV : k
  const hits = baselineAlerts(mode, value)
  const { mean, sd, today } = BASELINE_DATA
  const W = 480, H = 200, x0 = 30, y0 = 170, bw = (W - x0 - 10) / 24
  const y = p => y0 - (p / 100) * 150
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const hh = h => `${String(h).padStart(2, '0')}:00`
  const limitPath = mode === 'static' ? `M ${x0} ${y(staticV)} L ${W - 10} ${y(staticV)}` : mean.map((m, h) => `${h ? 'L' : 'M'} ${x0 + h * bw + bw / 2} ${y(Math.min(100, m + k * sd[h]))}`).join(' ')
  const band = mean.map((m, h) => `${x0 + h * bw + bw / 2},${y(m + sd[h])}`).join(' ') + ' ' + [...mean].map((m, h) => [m, h]).reverse().map(([m, h]) => `${x0 + h * bw + bw / 2},${y(Math.max(0, m - sd[h]))}`).join(' ')
  const missed3 = !hits.includes(3)
  const summary = hits.length === 0 ? 'No alerts.' : `Alerts at ${hits.map(hh).join(', ')} (${hits.length}).`
  const note = mode === 'static'
    ? (missed3 ? ' The 3 a.m. jump to 35% (normally 5%) is missed, because 35% is below the fixed line.' : '') + (hits.length > 4 ? ' So many alerts on ordinary busy hours would cause alert fatigue.' : '')
    : (hits.includes(3) ? ' The 3 a.m. jump is caught because it is far above that hour\'s normal.' : '') + (hits.length > 4 ? ' A low multiplier flags ordinary variation too.' : '')
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Threshold type" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
        <button onClick={() => setMode('static')} aria-pressed={mode === 'static'} style={btn(mode === 'static')}>Static threshold</button>
        <button onClick={() => setMode('dynamic')} aria-pressed={mode === 'dynamic'} style={btn(mode === 'dynamic')}>Dynamic (baseline)</button>
      </div>
      {mode === 'static'
        ? <label htmlFor="baseline-static" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', color: 'var(--text-primary)', fontSize: '14px', marginBottom: '8px' }}>Alert above {staticV}% utilisation<input id="baseline-static" type="range" min="20" max="95" step="5" value={staticV} onChange={e => setStaticV(Number(e.target.value))} style={{ flex: '1 1 160px' }} /></label>
        : <label htmlFor="baseline-k" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', color: 'var(--text-primary)', fontSize: '14px', marginBottom: '8px' }}>Alert above normal + {k} × standard deviation<input id="baseline-k" type="range" min="1" max="4" step="0.5" value={k} onChange={e => setK(Number(e.target.value))} style={{ flex: '1 1 160px' }} /></label>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Today's hourly utilisation against the baseline. ${summary}`} style={{ width: '100%', maxWidth: '600px', display: 'block', margin: '0 auto' }}>
        <polygon points={band} fill="var(--accent-blue)" fillOpacity="0.15" />
        {today.map((t, h) => <rect key={h} x={x0 + h * bw + 2} y={y(t)} width={bw - 4} height={y0 - y(t)} fill={hits.includes(h) ? 'var(--error)' : 'var(--text-secondary)'} fillOpacity={hits.includes(h) ? 0.9 : 0.5} />)}
        <path d={limitPath} fill="none" stroke="var(--warning)" strokeWidth="2" strokeDasharray="5 4" />
        <line x1={x0} y1={y0} x2={W - 10} y2={y0} stroke="var(--border)" />
        {[0, 50, 100].map(p => <text key={p} x={x0 - 4} y={y(p) + 4} textAnchor="end" fontSize="12" fill="var(--text-secondary)">{p}</text>)}
        {[0, 6, 12, 18].map(h => <text key={h} x={x0 + h * bw + bw / 2} y={y0 + 16} textAnchor="middle" fontSize="12" fill="var(--text-secondary)">{hh(h)}</text>)}
      </svg>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '6px 0 0' }}>Bars: today&apos;s utilisation (%). Shaded band: normal for each hour (average ± 1 standard deviation). Dashed line: the alert threshold. Red bars alert.</p>
      <p aria-live="polite" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600, lineHeight: 1.5, margin: '8px 0 0' }}>{summary}{note}</p>
    </div>
  )
}

export function drCheck(intervalH, restoreH, rpoH, rtoH) {
  const [i, r, p, t] = [intervalH, restoreH, rpoH, rtoH].map(Number)
  if (![i, r, p, t].every(n => Number.isFinite(n) && n >= 0) || i <= 0) return null
  return { worstLoss: i, meetsRpo: i <= p, meetsRto: r <= t }
}

const fmtHours = h => {
  const n = Number(h)
  if (n < 1) return `${Math.round(n * 60)} min`
  if (n >= 48 && n % 24 === 0) return `${n / 24} days`
  return `${Number.isInteger(n) ? n : n.toFixed(1)} h`
}

const DR_EXAMPLES = [
  { label: 'Records: nightly backup', v: ['24', '6', '1', '8'] },
  { label: 'Records: hourly replication', v: ['1', '6', '1', '8'] },
  { label: 'Booking: weekly backup, slow restore', v: ['168', '30', '0.25', '4'] },
]

function RpoRtoCheck() {
  const [v, setV] = useState(DR_EXAMPLES[0].v)
  const [interval, restore, rpo, rto] = v
  const r = drCheck(interval, restore, rpo, rto)
  const set = (k, x) => setV(v.map((o, j) => j === k ? x.replace(/[^0-9.]/g, '') : o))
  const field = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px' }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const lab = { display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-primary)', fontSize: '14px', minWidth: 0 }
  const W = 480, H = 130, mid = W / 2
  const span = r ? Math.max(Number(interval), Number(rpo), Number(restore), Number(rto), 1) : 1
  const sx = h => (h / span) * (mid - 30)
  const ok = good => good ? 'var(--success)' : 'var(--error)'
  const label = r ? `Timeline: last backup ${fmtHours(interval)} before the disaster against an RPO of ${fmtHours(rpo)}; service restored ${fmtHours(restore)} after it against an RTO of ${fmtHours(rto)}. RPO ${r.meetsRpo ? 'met' : 'missed'}, RTO ${r.meetsRto ? 'met' : 'missed'}.` : 'Enter the four values to draw the timeline.'
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div className="m-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
        <label htmlFor="dr-interval" style={lab}>Hours between backups<input id="dr-interval" inputMode="decimal" value={interval} onChange={e => set(0, e.target.value)} style={field} /></label>
        <label htmlFor="dr-restore" style={lab}>Hours to restore<input id="dr-restore" inputMode="decimal" value={restore} onChange={e => set(1, e.target.value)} style={field} /></label>
        <label htmlFor="dr-rpo" style={lab}>RPO target (hours)<input id="dr-rpo" inputMode="decimal" value={rpo} onChange={e => set(2, e.target.value)} style={field} /></label>
        <label htmlFor="dr-rto" style={lab}>RTO target (hours)<input id="dr-rto" inputMode="decimal" value={rto} onChange={e => set(3, e.target.value)} style={field} /></label>
      </div>
      <div role="group" aria-label="Try a system" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {DR_EXAMPLES.map(ex => { const on = ex.v.every((x, j) => x === v[j]); return <button key={ex.label} onClick={() => setV(ex.v)} aria-pressed={on} style={btn(on)}>{ex.label}</button> })}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ width: '100%', maxWidth: '600px', display: 'block', margin: '0 auto' }}>
        <line x1="10" y1="60" x2={W - 10} y2="60" stroke="var(--border)" strokeWidth="2" />
        {r && <>
          <rect x={mid - sx(Number(interval))} y="48" width={sx(Number(interval))} height="24" fill={ok(r.meetsRpo)} fillOpacity="0.35" />
          <rect x={mid} y="48" width={sx(Number(restore))} height="24" fill={ok(r.meetsRto)} fillOpacity="0.35" />
          <line x1={mid - sx(Number(rpo))} y1="38" x2={mid - sx(Number(rpo))} y2="82" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4 3" />
          <line x1={mid + sx(Number(rto))} y1="38" x2={mid + sx(Number(rto))} y2="82" stroke="var(--warning)" strokeWidth="2" strokeDasharray="4 3" />
          <text x={mid - sx(Number(rpo))} y="32" textAnchor="middle" fontSize="12" fill="var(--warning)">RPO</text>
          <text x={mid + sx(Number(rto))} y="32" textAnchor="middle" fontSize="12" fill="var(--warning)">RTO</text>
          <text x={Math.max(40, mid - sx(Number(interval)))} y="100" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">last backup</text>
          <text x={Math.min(W - 40, mid + sx(Number(restore)))} y="100" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">restored</text>
        </>}
        <line x1={mid} y1="30" x2={mid} y2="90" stroke="var(--error)" strokeWidth="3" />
        <text x={mid} y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--error)">disaster</text>
      </svg>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '6px 0 0' }}>Left of the disaster: data lost back to the last backup. Right: time until service is restored. Dashed lines: the targets. Green fits the target; red misses it. Real recovery time also includes noticing the failure and declaring the disaster.</p>
      <div aria-live="polite" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6, marginTop: '8px' }}>
        {r ? (
          <>
            <div>Worst-case data loss: <strong>{fmtHours(r.worstLoss)}</strong> (a failure just before the next backup) against an RPO of {fmtHours(rpo)}: <strong style={{ color: ok(r.meetsRpo) }}>{r.meetsRpo ? 'RPO met' : 'RPO missed: back up or replicate more often'}</strong></div>
            <div>Time to restore: <strong>{fmtHours(restore)}</strong> against an RTO of {fmtHours(rto)}: <strong style={{ color: ok(r.meetsRto) }}>{r.meetsRto ? 'RTO met' : 'RTO missed: a faster method, a standby, or a hotter site is needed'}</strong></div>
          </>
        ) : <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Enter hours between backups (more than 0), restore time, and both targets.</p>}
      </div>
    </div>
  )
}

export function availabilityCalc(mtbf, mttr, units = 1) {
  const b = Number(mtbf), r = Number(mttr)
  if (!Number.isFinite(b) || !Number.isFinite(r) || b <= 0 || r < 0) return null
  const single = b / (b + r)
  const a = units === 2 ? 1 - (1 - single) ** 2 : single
  return { availability: a * 100, downtimeHours: (1 - a) * 8760, failuresPerYear: 8760 / b, single: single * 100 }
}

const fmtDowntime = h => h * 3600 < 1 ? 'under 1 second' : h >= 1 ? `${h.toFixed(1)} hours` : h * 60 >= 1 ? `${(h * 60).toFixed(0)} minutes` : `${(h * 3600).toFixed(0)} seconds`
const fmtPct = p => p >= 100 ? '100' : p >= 99.9999 ? '>99.9999' : p >= 99.99 ? p.toFixed(4) : p >= 99.9 ? p.toFixed(3) : p.toFixed(2)

const MTBF_EXAMPLES = [
  { label: 'Switch, next-day replacement', v: ['50000', '30'] },
  { label: 'Switch, spare on the shelf', v: ['50000', '2'] },
  { label: 'Ageing UPS battery', v: ['8760', '48'] },
]

function MtbfAvailability() {
  const [v, setV] = useState(MTBF_EXAMPLES[0].v)
  const [units, setUnits] = useState(1)
  const [mtbf, mttr] = v
  const r = availabilityCalc(mtbf, mttr, units)
  const field = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px' }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const lab = { display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-primary)', fontSize: '14px', minWidth: 0 }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
        <label htmlFor="mtbf-input" style={lab}>MTBF (hours)<input id="mtbf-input" inputMode="decimal" value={mtbf} onChange={e => setV([e.target.value.replace(/[^0-9.]/g, ''), mttr])} style={field} /></label>
        <label htmlFor="mttr-input" style={lab}>MTTR (hours)<input id="mttr-input" inputMode="decimal" value={mttr} onChange={e => setV([mtbf, e.target.value.replace(/[^0-9.]/g, '')])} style={field} /></label>
      </div>
      <div role="group" aria-label="Try an example" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Try:</span>
        {MTBF_EXAMPLES.map(ex => { const on = ex.v.every((x, j) => x === v[j]); return <button key={ex.label} onClick={() => setV(ex.v)} aria-pressed={on} style={btn(on)}>{ex.label}</button> })}
      </div>
      <div role="group" aria-label="How many units" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Units:</span>
        <button onClick={() => setUnits(1)} aria-pressed={units === 1} style={btn(units === 1)}>One device</button>
        <button onClick={() => setUnits(2)} aria-pressed={units === 2} style={btn(units === 2)}>Two in parallel</button>
      </div>
      <div aria-live="polite" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
        {r ? (
          <>
            <div>Availability: <strong>{fmtPct(r.availability)}%</strong>{units === 2 ? ` = 1 − (1 − ${fmtPct(r.single)}%)² for two independent units` : ` = ${Number(mtbf).toLocaleString('en-US')} ÷ (${Number(mtbf).toLocaleString('en-US')} + ${Number(mttr).toLocaleString('en-US')})`}</div>
            <div>Expected downtime: <strong>{fmtDowntime(r.downtimeHours)} a year</strong> on average</div>
            <div>Failures: about <strong>{r.failuresPerYear < 1 ? `one every ${(1 / r.failuresPerYear).toFixed(1)} years` : `${r.failuresPerYear.toFixed(1)} a year`}</strong> per device{units === 2 ? ', but the service only stops when both are down at once' : ''}</div>
          </>
        ) : <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Enter an MTBF above 0 and an MTTR of 0 or more.</p>}
      </div>
    </div>
  )
}

export function leaseTimers(hours) {
  const h = Number(hours)
  if (!Number.isFinite(h) || h <= 0) return null
  return { renew: h * 0.5, rebind: h * 0.875, expire: h }
}

const fmtLease = h => {
  if (h < 1) return `${Math.round(h * 60)} min`
  if (h >= 48) return `${+(h / 24).toFixed(h % 24 === 0 ? 0 : 1)} days`
  return `${+h.toFixed(h % 1 === 0 ? 0 : 1)} h`
}

const LEASE_EXAMPLES = [
  { label: 'Guest Wi-Fi: 2 hours', h: '2' },
  { label: 'Cisco IOS default: 1 day', h: '24' },
  { label: 'Windows Server default: 8 days', h: '192' },
]

function DhcpLease() {
  const [hours, setHours] = useState('24')
  const r = leaseTimers(hours)
  const field = { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 8px', fontSize: '15px', width: '120px' }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const W = 480
  const x = f => 20 + f * (W - 40)
  const label = r ? `Lease timeline for a ${fmtLease(r.expire)} lease: renew with the same server at ${fmtLease(r.renew)}, rebind with any server at ${fmtLease(r.rebind)}, address expires at ${fmtLease(r.expire)}.` : 'Enter a lease time in hours.'
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '10px' }}>
        <label htmlFor="lease-hours" style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-primary)', fontSize: '14px' }}>Lease time (hours)<input id="lease-hours" inputMode="decimal" value={hours} onChange={e => setHours(e.target.value.replace(/[^0-9.]/g, ''))} style={field} /></label>
        <div role="group" aria-label="Example lease times" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {LEASE_EXAMPLES.map(ex => <button key={ex.h} onClick={() => setHours(ex.h)} aria-pressed={hours === ex.h} style={btn(hours === ex.h)}>{ex.label}</button>)}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} 96`} role="img" aria-label={label} style={{ width: '100%', maxWidth: '600px', display: 'block', margin: '0 auto' }}>
        <rect x={x(0)} y="34" width={x(0.5) - x(0)} height="20" fill="var(--success)" fillOpacity="0.35" />
        <rect x={x(0.5)} y="34" width={x(0.875) - x(0.5)} height="20" fill="var(--warning)" fillOpacity="0.35" />
        <rect x={x(0.875)} y="34" width={x(1) - x(0.875)} height="20" fill="var(--error)" fillOpacity="0.35" />
        {[[0, 'lease granted'], [0.5, 'renew (T1)'], [0.875, 'rebind (T2)'], [1, 'expires']].map(([f, t], j) => (
          <g key={t}>
            <line x1={x(f)} y1="28" x2={x(f)} y2="60" stroke="var(--text-secondary)" strokeWidth="2" />
            <text x={x(f)} y={j % 2 ? 80 : 20} textAnchor={f === 0 ? 'start' : f === 1 ? 'end' : 'middle'} fontSize="12" fill="var(--text-primary)">{t}</text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6, marginTop: '6px' }}>
        {r ? (
          <>
            <div><strong style={{ color: 'var(--success)' }}>Renew at {fmtLease(r.renew)}</strong>: the client asks its own server directly (unicast). Normally the lease restarts here.</div>
            <div><strong style={{ color: 'var(--warning)' }}>Rebind at {fmtLease(r.rebind)}</strong>: still no answer, so it broadcasts to any DHCP server.</div>
            <div><strong style={{ color: 'var(--error-text)' }}>Expires at {fmtLease(r.expire)}</strong>: it must stop using the address and start again with Discover (then APIPA if nobody answers).</div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>So if the DHCP server dies just after a client renews, that client keeps working for about {fmtLease(r.expire)}; every client that has been renewing normally has at least half a lease ({fmtLease(r.renew)}) left.</div>
          </>
        ) : <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Enter a lease time greater than 0.</p>}
      </div>
    </div>
  )
}

const DNS_ACTORS = [
  { id: 'pc', name: 'Laptop', sub: 'stub resolver' },
  { id: 'res', name: 'Resolver', sub: 'recursive (CoreServices)' },
  { id: 'root', name: 'Root server', sub: '"."' },
  { id: 'tld', name: 'TLD server', sub: '.example' },
  { id: 'auth', name: 'Authoritative', sub: 'brightwater.example' },
]

export function dnsLookupSteps(cached) {
  const q = 'booking.brightwater.example A?'
  const first = [{ from: 'pc', to: 'res', kind: 'query', text: `The laptop checks its hosts file and its own cache, finds nothing, and sends a recursive query to its resolver: "${q} Please find the answer for me."` }]
  if (cached) {
    return [...first, { from: 'res', to: 'pc', kind: 'answer', text: 'The resolver already has the answer in its cache from an earlier lookup, and the TTL hasn\'t run out. It replies at once: 198.51.100.10. Because it came from a cache, it\'s a non-authoritative answer. No other server was asked.' }]
  }
  return [
    ...first,
    { from: 'res', to: 'root', kind: 'query', text: `Nothing in the resolver's cache, so it starts at the top, with an iterative query to a root server: "${q}"` },
    { from: 'root', to: 'res', kind: 'referral', text: 'The root doesn\'t know booking.brightwater.example, but it knows who runs .example. It replies with a referral: "ask the .example TLD servers" (their NS records and addresses).' },
    { from: 'res', to: 'tld', kind: 'query', text: 'The resolver asks a .example TLD server the same question.' },
    { from: 'tld', to: 'res', kind: 'referral', text: 'Another referral: "brightwater.example is run by ns1 and ns2.brightwater.example; ask them." These are the NS records for the delegation.' },
    { from: 'res', to: 'auth', kind: 'query', text: 'The resolver asks Brightwater\'s authoritative server.' },
    { from: 'auth', to: 'res', kind: 'answer', text: 'The authoritative server holds the zone, so it gives an authoritative answer: booking.brightwater.example A 198.51.100.10, TTL 300 seconds.' },
    { from: 'res', to: 'pc', kind: 'answer', text: 'The resolver caches the answer for 300 seconds (and the referrals for their own TTLs), then passes it to the laptop. To the laptop, it\'s a non-authoritative answer: it came from the resolver, not the zone owner. The laptop caches it too and connects to 198.51.100.10.' },
  ]
}

function DnsLookup() {
  const [cached, setCached] = useState(false)
  const [i, setI] = useState(0)
  const steps = dnsLookupSteps(cached)
  const s = steps[Math.min(i, steps.length - 1)]
  const idx = id => DNS_ACTORS.findIndex(a => a.id === id)
  const color = s.kind === 'answer' ? 'var(--success)' : s.kind === 'referral' ? 'var(--warning)' : 'var(--accent-blue)'
  const pick = c => { setCached(c); setI(0) }
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer' })
  const kindLabel = s.kind === 'answer' ? 'Answer' : s.kind === 'referral' ? 'Referral' : 'Query'
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Which lookup" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button onClick={() => pick(false)} aria-pressed={!cached} style={btn(!cached)}>First lookup (nothing cached)</button>
        <button onClick={() => pick(true)} aria-pressed={cached} style={btn(cached)}>Asked again within the TTL</button>
      </div>
      <div className="m-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '6px', marginBottom: '10px' }}>
        {DNS_ACTORS.map(a => {
          const isFrom = a.id === s.from, isTo = a.id === s.to
          return (
            <div key={a.id} style={{ border: `2px solid ${isFrom || isTo ? color : 'var(--border)'}`, borderRadius: '8px', padding: '8px', backgroundColor: isTo ? 'color-mix(in srgb, var(--surface) 70%, transparent)' : 'var(--surface)', minWidth: 0 }}>
              <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}>{a.name}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.4 }}>{a.sub}</div>
              {(isFrom || isTo) && <div style={{ color, fontSize: '12px', fontWeight: 800, marginTop: '4px' }}>{isFrom ? 'sends' : 'receives'}</div>}
            </div>
          )
        })}
      </div>
      <div aria-live="polite">
        <div style={{ color, fontSize: '13px', fontWeight: 800, marginBottom: '4px' }}>Step {Math.min(i, steps.length - 1) + 1} of {steps.length} · {kindLabel}: {DNS_ACTORS[idx(s.from)].name} → {DNS_ACTORS[idx(s.to)].name}</div>
        <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>{s.text}</p>
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={() => setI(n => Math.max(0, n - 1))} disabled={i === 0} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.5 : 1 }}>← Back</button>
        {i < steps.length - 1
          ? <button onClick={() => setI(n => n + 1)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Next step →</button>
          : <button onClick={() => setI(0)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: 'var(--on-accent)', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>↺ Start over</button>}
      </div>
    </div>
  )
}

const TUNNEL_DESTS = [
  { id: 'records', label: 'Records server', addr: '10.61.10.20', company: true },
  { id: 'north', label: 'North clinic PC', addr: '10.62.10.10', company: true },
  { id: 'news', label: 'A news website', addr: 'public internet', company: false },
  { id: 'video', label: 'Video-call service', addr: 'public internet', company: false },
]

export function tunnelRoute(mode, destId) {
  const d = TUNNEL_DESTS.find(x => x.id === destId)
  if (!d) return null
  const viaTunnel = mode === 'full' || d.company
  return { viaTunnel, inspected: viaTunnel, hops: viaTunnel ? (d.company ? ['Laptop', 'VPN tunnel', 'Clinic network', d.label] : ['Laptop', 'VPN tunnel', 'Clinic firewall', 'Internet', d.label]) : ['Laptop', 'Home router', 'Internet', d.label] }
}

function SplitTunnel() {
  const [mode, setMode] = useState('full')
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="VPN mode" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button onClick={() => setMode('full')} aria-pressed={mode === 'full'} style={btn(mode === 'full')}>Full tunnel</button>
        <button onClick={() => setMode('split')} aria-pressed={mode === 'split'} style={btn(mode === 'split')}>Split tunnel</button>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 10px' }}>{mode === 'full' ? 'Routes pushed to the laptop: a default route (0.0.0.0/0) into the tunnel. Everything goes to the clinic first.' : 'Routes pushed to the laptop: 10.61.0.0/16 and 10.62.0.0/16 into the tunnel. Everything else uses the home connection.'}</p>
      <div aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {TUNNEL_DESTS.map(d => {
          const r = tunnelRoute(mode, d.id)
          const color = r.viaTunnel ? 'var(--purple-text)' : 'var(--success)'
          return (
            <div key={d.id} style={{ border: '1px solid var(--border)', borderLeft: `4px solid ${color}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
              <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}>{d.label} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({d.addr})</span></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '13px', color: 'var(--text-primary)' }}>
                {r.hops.map((h, j) => <span key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>{j > 0 && <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>→</span>}<span style={{ border: `1px solid ${h === 'VPN tunnel' ? 'var(--accent-purple)' : 'var(--border)'}`, borderRadius: '6px', padding: '2px 6px' }}>{h}</span></span>)}
              </div>
              <div style={{ color, fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>{r.viaTunnel ? 'Through the tunnel · seen by the clinic\'s security tools' : 'Direct · faster, but the clinic doesn\'t see it'}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const MGMT_METHODS = [
  { id: 'ssh', label: 'SSH from the jump box', path: 'in-band' },
  { id: 'gui', label: 'Controller GUI over HTTPS', path: 'in-band' },
  { id: 'oob', label: 'Console server over cellular', path: 'out-of-band' },
  { id: 'local', label: 'Console cable, standing in the closet', path: 'local' },
]

export function mgmtReach(scenario, methodId) {
  const m = MGMT_METHODS.find(x => x.id === methodId)
  if (!m) return null
  if (scenario === 'normal') return { ok: true, note: m.path === 'local' ? 'Works, but someone has to be on site.' : 'Works.' }
  if (m.path === 'in-band') return { ok: false, note: 'Fails: it reaches CoreSW over the network, through the management address the bad change broke.' }
  if (m.path === 'out-of-band') return { ok: true, note: 'Works from anywhere: its own cellular link reaches the device\'s console.' }
  return { ok: true, note: 'Works, after the drive to the clinic.' }
}

function MgmtPaths() {
  const [scenario, setScenario] = useState('normal')
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Situation" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button onClick={() => setScenario('normal')} aria-pressed={scenario === 'normal'} style={btn(scenario === 'normal')}>Normal day</button>
        <button onClick={() => setScenario('down')} aria-pressed={scenario === 'down'} style={btn(scenario === 'down')}>Bad change: CoreSW unreachable</button>
      </div>
      <div aria-live="polite" className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
        {MGMT_METHODS.map(m => {
          const r = mgmtReach(scenario, m.id)
          const color = r.ok ? 'var(--success)' : 'var(--error-text)'
          return (
            <div key={m.id} style={{ border: `1px solid ${color}`, borderRadius: '8px', padding: '10px', backgroundColor: 'var(--surface)', minWidth: 0 }}>
              <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}><span aria-hidden="true" style={{ color }}>{r.ok ? '✓ ' : '✕ '}</span>{m.label}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{m.path}</div>
              <div style={{ color: 'var(--text-primary)', fontSize: '13px', marginTop: '4px', lineHeight: 1.5 }}><span className="sr-only">{r.ok ? 'Reachable. ' : 'Not reachable. '}</span>{r.note}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const CERT_SCENARIOS = [
  { id: 'public', label: 'Public website', site: 'booking.brightwater.example', subject: 'booking.brightwater.example', issuer: 'A public CA (intermediate)', expired: false, trusted: true, revoked: false },
  { id: 'internal', label: 'Internal CA, staff laptop', site: 'wlc1.brightwater.internal', subject: 'wlc1.brightwater.internal', issuer: 'Brightwater Internal CA', expired: false, trusted: true, revoked: false },
  { id: 'self', label: 'Self-signed', site: 'wlc1.brightwater.internal', subject: 'wlc1.brightwater.internal', issuer: 'Itself (self-signed)', expired: false, trusted: false, revoked: false },
  { id: 'expired', label: 'Expired', site: 'booking.brightwater.example', subject: 'booking.brightwater.example', issuer: 'A public CA (intermediate)', expired: true, trusted: true, revoked: false },
  { id: 'wrong-name', label: 'Wrong name', site: 'records.brightwater.example', subject: 'booking.brightwater.example', issuer: 'A public CA (intermediate)', expired: false, trusted: true, revoked: false },
  { id: 'revoked', label: 'Revoked', site: 'booking.brightwater.example', subject: 'booking.brightwater.example', issuer: 'A public CA (intermediate)', expired: false, trusted: true, revoked: true },
]

export function certCheck(scenarioId) {
  const s = CERT_SCENARIOS.find(x => x.id === scenarioId)
  if (!s) return null
  const checks = [
    { label: 'Name matches the address bar', ok: s.subject === s.site, note: s.subject === s.site ? `The certificate lists ${s.subject}.` : `The certificate is for ${s.subject}, but you asked for ${s.site}.` },
    { label: 'Today is inside the valid dates', ok: !s.expired, note: s.expired ? 'The valid-to date has passed.' : 'Issued recently and not yet expired.' },
    { label: 'Signature chain reaches a trusted root', ok: s.trusted, note: s.trusted ? `Signed by ${s.issuer}, which chains to a root this device trusts.` : 'Signed by its own key. No trusted authority vouches for it.' },
    { label: 'Not revoked', ok: !s.revoked && s.trusted, note: s.revoked ? 'The CA has revoked it, for example because its private key leaked.' : s.trusted ? 'The CA hasn\'t listed it as revoked.' : 'There is no CA to check revocation with.' },
  ]
  return { scenario: s, checks, trusted: checks.every(c => c.ok) }
}

function CertCheck() {
  const [id, setId] = useState('public')
  const r = certCheck(id)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Certificate to check" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {CERT_SCENARIOS.map(s => <button key={s.id} onClick={() => setId(s.id)} aria-pressed={id === s.id} style={btn(id === s.id)}>{s.label}</button>)}
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '10px', lineHeight: 1.5, overflowWrap: 'anywhere' }}>You browse to <strong style={{ color: 'var(--text-primary)' }}>https://{r.scenario.site}</strong>. The server presents a certificate for <strong style={{ color: 'var(--text-primary)' }}>{r.scenario.subject}</strong>, issued by {r.scenario.issuer}.</div>
      <ol aria-live="polite" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {r.checks.map((c, i) => (
          <li key={i} style={{ border: `1px solid ${c.ok ? 'var(--success)' : 'var(--error)'}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
            <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}><span aria-hidden="true" style={{ color: c.ok ? 'var(--success)' : 'var(--error-text)' }}>{c.ok ? '✓ ' : '✕ '}</span>{i + 1}. {c.label}<span className="sr-only">{c.ok ? ': passed' : ': failed'}</span></div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '2px', lineHeight: 1.5 }}>{c.note}</div>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: '10px', padding: '10px', borderRadius: '8px', border: `1px solid ${r.trusted ? 'var(--success)' : 'var(--warning)'}`, color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.5 }}>
        {r.trusted ? '🔒 Padlock: the browser trusts the certificate, and the server proves it holds the matching private key while they agree session keys.' : '⚠️ Warning page: "Your connection is not private." The traffic could still be encrypted, but the browser can\'t tell whether it\'s talking to the real server.'}
      </div>
    </div>
  )
}

const SEG_ZONES = [
  { id: 'staff', label: 'Staff PCs' },
  { id: 'servers', label: 'Servers (incl. video recorder)' },
  { id: 'guest', label: 'Guest Wi-Fi' },
  { id: 'byod', label: 'BYOD phones' },
  { id: 'iot', label: 'IoT cameras' },
  { id: 'internet', label: 'Internet' },
]

const SEG_RULES = {
  staff: { staff: ['allow', 'Same zone: normal office traffic.'], servers: ['allow', 'Staff need the records, booking, and file servers.'], guest: ['deny', 'No reason for staff PCs to reach visitors\' devices.'], byod: ['deny', 'Personal devices are kept apart from managed PCs.'], iot: ['deny', 'Only the video recorder manages the cameras.'], internet: ['allow', 'Web browsing, through the firewall and web filter.'] },
  servers: { staff: ['limited', 'Only specific management jobs such as software deployment; replies to staff requests are allowed by the stateful firewall.'], servers: ['allow', 'Servers talk to each other (database, backups).'], guest: ['deny', 'Servers never need guest devices.'], byod: ['deny', 'Servers don\'t start connections to personal devices.'], iot: ['limited', 'Only the video recorder, to manage and pull video from the cameras.'], internet: ['limited', 'Only update and backup destinations.'] },
  guest: { staff: ['deny', 'Visitors must never reach internal devices.'], servers: ['deny', 'Visitors must never reach internal servers.'], guest: ['deny', 'Client isolation: guests can\'t see each other.'], byod: ['deny', 'Guest and BYOD are separate zones.'], iot: ['deny', 'Cameras are invisible to guests.'], internet: ['allow', 'Internet only, after the captive portal.'] },
  byod: { staff: ['deny', 'Personal devices don\'t reach staff PCs.'], servers: ['limited', 'Only email and the booking app, through the portal.'], guest: ['deny', 'Separate zones.'], byod: ['deny', 'Client isolation between personal devices.'], iot: ['deny', 'No access to cameras.'], internet: ['allow', 'Internet access.'] },
  iot: { staff: ['deny', 'A compromised camera can\'t reach staff PCs.'], servers: ['limited', 'Only the video recorder, to send video.'], guest: ['deny', 'No reason to reach guests.'], byod: ['deny', 'No reason to reach personal devices.'], iot: ['deny', 'Cameras don\'t need to talk to each other.'], internet: ['limited', 'Only the maker\'s update server, if the cameras need it; otherwise none.'] },
  internet: { staff: ['deny', 'Unsolicited inbound connections are dropped (replies to staff requests are allowed by the stateful firewall).'], servers: ['limited', 'Only published services such as the booking website, ideally in a screened subnet (chapter 4.3).'], guest: ['deny', 'Unsolicited inbound connections are dropped.'], byod: ['deny', 'Unsolicited inbound connections are dropped.'], iot: ['deny', 'Cameras must never be reachable from the internet.'], internet: ['deny', 'Not Brightwater\'s traffic: it never passes through the clinic.'] },
}

export function segmentReach(from, to) {
  const r = SEG_RULES[from]?.[to]
  return r ? { verdict: r[0], why: r[1] } : null
}

function SegmentRules() {
  const [from, setFrom] = useState('iot')
  const [to, setTo] = useState('staff')
  const r = segmentReach(from, to)
  const color = v => v === 'allow' ? 'var(--success)' : v === 'limited' ? 'var(--warning)' : 'var(--error-text)'
  const word = v => v === 'allow' ? 'Allowed' : v === 'limited' ? 'Limited' : 'Denied'
  const sel = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', maxWidth: '100%' }
  const zoneLabel = id => SEG_ZONES.find(z => z.id === id).label
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <label htmlFor="seg-from" style={{ color: 'var(--text-secondary)', fontSize: '13px', width: '36px' }}>From</label>
          <select id="seg-from" value={from} onChange={e => setFrom(e.target.value)} style={sel}>{SEG_ZONES.map(z => <option key={z.id} value={z.id}>{z.label}</option>)}</select>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <label htmlFor="seg-to" style={{ color: 'var(--text-secondary)', fontSize: '13px', width: '36px' }}>To</label>
          <select id="seg-to" value={to} onChange={e => setTo(e.target.value)} style={sel}>{SEG_ZONES.map(z => <option key={z.id} value={z.id}>{z.label}</option>)}</select>
        </span>
      </div>
      <div aria-live="polite" style={{ border: `2px solid ${color(r.verdict)}`, borderRadius: '8px', padding: '10px', backgroundColor: 'var(--surface)' }}>
        <div style={{ color: color(r.verdict), fontSize: '15px', fontWeight: 700 }}>{word(r.verdict)}: {zoneLabel(from)} → {zoneLabel(to)}</div>
        <div style={{ color: 'var(--text-primary)', fontSize: '14px', marginTop: '4px', lineHeight: 1.5 }}>{r.why}</div>
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '12px 0 6px' }}>Everything {zoneLabel(from)} may start a connection to:</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {SEG_ZONES.map(z => {
          const v = segmentReach(from, z.id).verdict
          return <span key={z.id} style={{ border: `1px solid ${color(v)}`, color: 'var(--text-primary)', borderRadius: '999px', padding: '3px 10px', fontSize: '13px' }}><span aria-hidden="true" style={{ color: color(v) }}>{v === 'allow' ? '✓ ' : v === 'limited' ? '◐ ' : '✕ '}</span>{z.label}<span className="sr-only">: {word(v)}</span></span>
        })}
      </div>
    </div>
  )
}

const DDOS_PRESETS = [
  { id: 'direct', label: 'Direct flood', bots: 1000, mbps: 2, factor: 1 },
  { id: 'dns', label: 'DNS amplification', bots: 1000, mbps: 2, factor: 50 },
  { id: 'small', label: 'Small botnet, amplified', bots: 50, mbps: 2, factor: 50 },
]

export function ddosLoad(bots, mbpsPerBot, factor, linkMbps) {
  const b = Number(bots), m = Number(mbpsPerBot), f = Number(factor), l = Number(linkMbps)
  if (!(b > 0) || !(m > 0) || !(f >= 1) || !(l > 0)) return null
  const sent = b * m
  const arriving = sent * f
  return { sent, arriving, pct: (arriving / l) * 100, saturated: arriving >= l }
}

function fmtMbps(v) {
  return v >= 1000 ? `${(v / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 })} Gbps` : `${v.toLocaleString('en-US', { maximumFractionDigits: 1 })} Mbps`
}

function DdosAmplify() {
  const [bots, setBots] = useState(1000)
  const [mbps, setMbps] = useState(2)
  const [factor, setFactor] = useState(1)
  const [link, setLink] = useState(1000)
  const r = ddosLoad(bots, mbps, factor, link)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  const field = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', width: '100%', boxSizing: 'border-box' }
  const lab = { color: 'var(--text-secondary)', fontSize: '13px', display: 'block', marginBottom: '4px' }
  const active = DDOS_PRESETS.find(p => p.bots === bots && p.mbps === mbps && p.factor === factor)
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Examples" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {DDOS_PRESETS.map(p => <button key={p.id} onClick={() => { setBots(p.bots); setMbps(p.mbps); setFactor(p.factor) }} aria-pressed={active?.id === p.id} style={btn(active?.id === p.id)}>{p.label}</button>)}
      </div>
      <div className="m-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px', marginBottom: '12px' }}>
        <div style={{ minWidth: 0 }}><label htmlFor="ddos-bots" style={lab}>Bots</label><input id="ddos-bots" type="number" min="1" value={bots} onChange={e => setBots(Number(e.target.value))} style={field} /></div>
        <div style={{ minWidth: 0 }}><label htmlFor="ddos-mbps" style={lab}>Mbps per bot</label><input id="ddos-mbps" type="number" min="0.1" step="0.1" value={mbps} onChange={e => setMbps(Number(e.target.value))} style={field} /></div>
        <div style={{ minWidth: 0 }}><label htmlFor="ddos-factor" style={lab}>Amplification</label><select id="ddos-factor" value={factor} onChange={e => setFactor(Number(e.target.value))} style={field}><option value={1}>None (×1)</option><option value={50}>DNS (about ×50)</option><option value={500}>Old NTP servers (up to ×500)</option></select></div>
        <div style={{ minWidth: 0 }}><label htmlFor="ddos-link" style={lab}>{"Victim's link"}</label><select id="ddos-link" value={link} onChange={e => setLink(Number(e.target.value))} style={field}><option value={100}>100 Mbps</option><option value={1000}>1 Gbps</option><option value={10000}>10 Gbps</option></select></div>
      </div>
      <div aria-live="polite">
        {r ? (
          <>
            <div style={{ height: '14px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '999px', overflow: 'hidden' }} aria-hidden="true">
              <div style={{ width: `${Math.min(100, r.pct)}%`, height: '100%', backgroundColor: r.saturated ? 'var(--error)' : r.pct > 70 ? 'var(--warning)' : 'var(--success)' }} />
            </div>
            <div style={{ color: 'var(--text-primary)', fontSize: '14px', marginTop: '8px', lineHeight: 1.6 }}>
              The bots send <strong>{fmtMbps(r.sent)}</strong>{factor > 1 ? <>{" of small requests with the victim's address forged; the servers reflect "} <strong>{fmtMbps(r.arriving)}</strong> of replies at the victim</> : <> straight at the victim</>}. {"That's"} <strong style={{ color: r.saturated ? 'var(--error-text)' : 'var(--text-primary)' }}>{Math.round(r.pct).toLocaleString('en-US')}%</strong> of a {fmtMbps(link)} link.
            </div>
            <div style={{ color: r.saturated ? 'var(--error-text)' : 'var(--success)', fontSize: '13px', fontWeight: 700, marginTop: '4px' }}>
              {r.saturated ? 'Link saturated: real users can\'t get through, and the clinic\'s own firewall can\'t help because the link is already full.' : r.pct > 70 ? 'The link is close to full: real traffic is already slowing down.' : 'The link copes, though the extra traffic still costs capacity.'}
            </div>
          </>
        ) : <div style={{ color: 'var(--error-text)', fontSize: '14px' }}>Enter numbers above zero.</div>}
      </div>
    </div>
  )
}

const ARP_HOSTS = {
  pc: { name: 'StaffPC2', ip: '10.61.10.10', mac: '0050.0f10.0010' },
  gw: { name: 'Gateway (CoreSW)', ip: '10.61.10.1', mac: '00d0.ba10.0001' },
  att: { name: 'Attacker', ip: '10.61.10.66', mac: '00e0.f766.0066' },
}

export function arpState(mode) {
  const { pc, gw, att } = ARP_HOSTS
  if (mode === 'poisoned') return { pcEntry: { ip: gw.ip, mac: att.mac, bad: true }, gwEntry: { ip: pc.ip, mac: att.mac, bad: true }, path: [pc.name, att.name, gw.name], note: 'Both caches now point at the attacker. StaffPC2\'s traffic to the gateway goes to the attacker first, who reads it and forwards it, so nothing looks broken.' }
  if (mode === 'dai') return { pcEntry: { ip: gw.ip, mac: gw.mac, bad: false }, gwEntry: { ip: pc.ip, mac: pc.mac, bad: false }, path: [pc.name, gw.name], note: 'Dynamic ARP Inspection (with DHCP snooping enabled on the VLAN) compares each ARP message on an untrusted port with the DHCP snooping table. The attacker\'s replies don\'t match, so the switch drops them and the caches stay correct.' }
  if (mode === 'normal') return { pcEntry: { ip: gw.ip, mac: gw.mac, bad: false }, gwEntry: { ip: pc.ip, mac: pc.mac, bad: false }, path: [pc.name, gw.name], note: 'Each device has the other\'s real MAC address, so frames go straight between them.' }
  return null
}

function ArpPoison() {
  const [mode, setMode] = useState('normal')
  const s = arpState(mode)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  const card = (title, entry) => (
    <div style={{ border: `1px solid ${entry.bad ? 'var(--error)' : 'var(--border)'}`, borderRadius: '8px', padding: '10px', backgroundColor: 'var(--surface)', minWidth: 0 }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontFamily: 'monospace', fontSize: '14px', color: 'var(--text-primary)', overflowWrap: 'anywhere' }}>{entry.ip} → <span style={{ color: entry.bad ? 'var(--error-text)' : 'var(--success)', fontWeight: 700 }}>{entry.mac}</span>{entry.bad ? <span className="sr-only">{" (the attacker's MAC: poisoned)"}</span> : null}</div>
    </div>
  )
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Situation" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button onClick={() => setMode('normal')} aria-pressed={mode === 'normal'} style={btn(mode === 'normal')}>Normal</button>
        <button onClick={() => setMode('poisoned')} aria-pressed={mode === 'poisoned'} style={btn(mode === 'poisoned')}>After ARP spoofing</button>
        <button onClick={() => setMode('dai')} aria-pressed={mode === 'dai'} style={btn(mode === 'dai')}>Spoofing with DAI on</button>
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '8px', lineHeight: 1.5 }}>Real MACs: StaffPC2 {ARP_HOSTS.pc.mac} · gateway {ARP_HOSTS.gw.mac} · attacker {ARP_HOSTS.att.mac}</div>
      <div aria-live="polite">
        <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
          {card('StaffPC2\'s ARP cache: the gateway is at…', s.pcEntry)}
          {card('The gateway\'s ARP cache: StaffPC2 is at…', s.gwEntry)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginTop: '10px', fontSize: '14px', color: 'var(--text-primary)' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Path:</span>
          {s.path.map((h, i) => <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>{i > 0 && <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>→</span>}<span style={{ border: `1px solid ${h === 'Attacker' ? 'var(--error)' : 'var(--border)'}`, borderRadius: '6px', padding: '2px 8px' }}>{h}</span></span>)}
        </div>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '10px 0 0' }}>{s.note}</p>
      </div>
    </div>
  )
}

export const TOOL_QUESTIONS = [
  { id: 'reach', q: 'Can this PC reach the server at all?', tool: 'ping', cmd: 'ping 10.61.10.7', where: 'The PC (or any host or router)', layer: 'Layer 3 (ICMP)', why: 'A reply proves layers 1–3 work end to end; no reply narrows it down but doesn\'t prove much, because firewalls often drop ICMP.' },
  { id: 'path', q: 'Where along the path do packets stop?', tool: 'traceroute / tracert', cmd: 'tracert 198.51.100.10', where: 'The PC or a router', layer: 'Layer 3 (TTL)', why: 'Each router that answers is a hop that works; the last one that answers shows where to look next.' },
  { id: 'config', q: 'What address, mask, gateway, and DNS server does this PC have?', tool: 'ipconfig / ip / ifconfig', cmd: 'ipconfig /all   (Linux: ip addr and ip route)', where: 'The PC itself', layer: 'Layer 3 settings', why: 'Most "can\'t reach anything" tickets are a wrong or missing setting: APIPA, a wrong gateway, a wrong DNS server.' },
  { id: 'arp', q: 'Which MAC address does this PC have for its gateway?', tool: 'arp', cmd: 'arp -a', where: 'The PC (show ip arp on a router)', layer: 'Layer 2 to 3 mapping', why: 'Shows whether ARP worked, and spots a duplicate IP or a spoofed gateway (the MAC changes).' },
  { id: 'dns', q: 'Does the name resolve, and to what?', tool: 'nslookup / dig', cmd: 'nslookup booking.brightwater.internal   (dig on Linux/macOS)', where: 'The PC', layer: 'Layer 7 (DNS)', why: 'Separates a name problem from a network problem: if the IP works and the name doesn\'t, it\'s DNS.' },
  { id: 'ports', q: 'Is the server listening on port 443, and who is connected?', tool: 'netstat (ss on Linux)', cmd: 'netstat -an   (Linux: ss -tln)', where: 'The server itself', layer: 'Layer 4 (ports and connection states)', why: 'If nothing is LISTENING on the port, no amount of network fixing will help.' },
  { id: 'inside', q: 'What exactly is inside the traffic?', tool: 'Protocol analyzer (Wireshark) / tcpdump', cmd: 'tcpdump -i eth0 -n host 10.61.10.7 and port 53', where: 'A host in the conversation, a SPAN port, or a tap', layer: 'Every layer, decoded', why: 'Shows the real packets: resets, retransmissions, wrong answers, and who said what.' },
  { id: 'scan', q: 'Which hosts and open ports are on this subnet?', tool: 'Nmap (with written permission)', cmd: 'nmap -sn 10.61.10.0/24   then   nmap 10.61.10.7', where: 'An admin PC or the jump box', layer: 'Layers 3–4 (and 7 with -sV)', why: 'Finds unknown devices and services that shouldn\'t be open, from the network\'s point of view.' },
  { id: 'neighbor', q: 'What device and port is on the other end of this cable?', tool: 'CDP / LLDP', cmd: 'show cdp neighbors detail   (or show lldp neighbors)', where: 'The switch or router', layer: 'Layer 2', why: 'Names the neighbour, its model, its port, and often its IP address: the fastest way to map links.' },
  { id: 'speed', q: 'How much throughput does the path really deliver?', tool: 'Speed tester / iPerf', cmd: 'iperf3 -c 10.61.10.7   (with iperf3 -s on the far end)', where: 'Two hosts, one at each end of the path', layer: 'Layer 4 throughput', why: 'Measures what applications actually get, not the link rate on the label.' },
  { id: 'port', q: 'Which switch port is this PC plugged into?', tool: 'show mac address-table (with show arp)', cmd: 'show mac address-table address 0060.5c3a.11b2', where: 'Each switch along the way', layer: 'Layer 2', why: 'Follow the MAC from switch to switch until it is learned on an access port instead of an uplink.' },
  { id: 'toner', q: 'Which wall jack goes to which patch panel port?', tool: 'Toner and probe', cmd: '(hardware) toner on the jack, probe at the patch panel', where: 'Both ends of the cable', layer: 'Layer 1', why: 'Finds one unlabelled cable among hundreds without a single command.' },
  { id: 'cable', q: 'Is this copper cable wired correctly, and how long is it?', tool: 'Cable tester', cmd: '(hardware) main unit on one end, remote on the other', where: 'Both ends of the cable, unplugged from equipment', layer: 'Layer 1', why: 'Shows opens, shorts, crossed or split pairs, and the length to a fault.' },
  { id: 'vfl', q: 'Where is this fiber broken or bent too tightly?', tool: 'Visual fault locator (VFL)', cmd: '(hardware) red laser into one end; look for the glow along the run', where: 'One end of the fiber, with the run visible', layer: 'Layer 1', why: 'Red light leaks out at breaks, tight bends, and bad connectors, so you can see the fault.' },
  { id: 'wifi', q: 'Which channels are the nearby APs on, and how strong are they?', tool: 'Wi-Fi analyzer', cmd: '(app) a Wi-Fi analyzer on a laptop or phone', where: 'Where the users are', layer: 'Layer 1–2 (802.11)', why: 'Shows SSIDs, BSSIDs, channels, signal (RSSI), and overlap where people actually work.' },
  { id: 'power', q: 'Is this PoE device getting power?', tool: 'show power inline', cmd: 'show power inline FastEthernet0/3', where: 'The PoE switch', layer: 'Layer 1 (power)', why: 'Shows whether the port is delivering power, how many watts, and what is left in the budget.' },
]

export function pickTool(id) {
  return TOOL_QUESTIONS.find(t => t.id === id) || null
}

function ToolPicker() {
  const [id, setId] = useState('reach')
  const t = pickTool(id)
  const sel = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', maxWidth: '100%' }
  const row = (k, v, mono) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 110px) minmax(0, 1fr)', gap: '8px', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
      <dt style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{k}</dt>
      <dd style={{ margin: 0, color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.5, fontFamily: mono ? 'monospace' : 'inherit', overflowWrap: 'anywhere' }}>{v}</dd>
    </div>
  )
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <label htmlFor="tp-question" style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'block', marginBottom: '6px' }}>What do you need to know?</label>
      <select id="tp-question" value={id} onChange={e => setId(e.target.value)} style={{ ...sel, width: '100%' }}>
        {TOOL_QUESTIONS.map(q => <option key={q.id} value={q.id}>{q.q}</option>)}
      </select>
      <dl aria-live="polite" style={{ margin: '10px 0 0' }}>
        {row('Tool', <strong>{t.tool}</strong>)}
        {row('Try', t.cmd, true)}
        {row('Run it on', t.where)}
        {row('Layer', t.layer)}
        {row('Why', t.why)}
      </dl>
    </div>
  )
}

export const OUTPUT_SAMPLES = [
  { id: 'ping-timeout', tool: 'ping', label: 'ping: Request timed out', output: 'Pinging 10.61.40.10 with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nRequest timed out.\nRequest timed out.\n\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)', meaning: 'Nothing came back in time. The target may be off, a firewall or ACL may be dropping ICMP, or the reply can\'t find its way back (a missing return route).', next: 'Ping the gateway and other hosts to find where reachability stops; check the target\'s firewall and the route back.' },
  { id: 'ping-unreach', tool: 'ping', label: 'ping: Destination host unreachable', output: 'Pinging 10.61.10.150 with 32 bytes of data:\nReply from 10.61.10.101: Destination host unreachable.\nReply from 10.61.10.101: Destination host unreachable.\n\nPackets: Sent = 2, Received = 2, Lost = 0 (0% loss)', meaning: 'The "reply" comes from this PC\'s own address (10.61.10.101): the target is on the same subnet, the PC asked for its MAC address with ARP, and nothing answered. (When a router\'s address appears instead, that router couldn\'t deliver the packet.) "0% loss" is misleading, because Windows counts these error messages as received.', next: 'Check the target is powered on, plugged in, in the right VLAN, and using the address you think.' },
  { id: 'ping-ttl', tool: 'ping', label: 'ping: TTL expired in transit', output: 'Pinging 203.0.113.60 with 32 bytes of data:\nReply from 10.61.99.6: TTL expired in transit.\nReply from 10.61.99.6: TTL expired in transit.', meaning: 'The packet was passed around until its TTL reached zero: almost always a routing loop between two routers.', next: 'Run tracert to see the two routers repeating, then check their routes for the destination (chapter 5.3).' },
  { id: 'trace-gap', tool: 'tracert', label: 'tracert: one hop of stars', output: '  1    1 ms    1 ms    1 ms  10.61.10.1\n  2     *       *       *     Request timed out.\n  3    3 ms    2 ms    3 ms  198.51.100.10\n\nTrace complete.', meaning: 'Hop 2 forwarded the probes (hop 3 answered) but didn\'t send its own "time exceeded" replies: it is set not to, or it rate-limits them. The path works.', next: 'Nothing, if the destination answers. Stars in the middle of a working trace are normal.' },
  { id: 'trace-stop', tool: 'tracert', label: 'tracert: stars to the end', output: '  1    1 ms    1 ms    1 ms  10.61.10.1\n  2    2 ms    1 ms    2 ms  10.61.99.2\n  3     *       *       *     Request timed out.\n  4     *       *       *     Request timed out.\n ...\n 30     *       *       *     Request timed out.', meaning: 'Everything up to 10.61.99.2 works; after it, nothing answers. The next link, the next router, or a firewall that drops the probes is the place to look, or the destination simply doesn\'t answer tracert.', next: 'Log in to the last router that answered: check its route to the destination, its next interface, and any ACL.' },
  { id: 'ns-nx', tool: 'nslookup', label: 'nslookup: Non-existent domain', output: 'Server:  coreservices.brightwater.internal\nAddress:  10.61.10.7\n\n*** coreservices.brightwater.internal can\'t find bookng.brightwater.internal: Non-existent domain', meaning: 'The DNS server answered: there is no such name (an NXDOMAIN reply). The network and the DNS server are fine; the name is wrong (here a typo) or the record is missing.', next: 'Check the spelling, then the zone on the DNS server for the record.' },
  { id: 'ns-timeout', tool: 'nslookup', label: 'nslookup: DNS request timed out', output: 'DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  10.61.10.70\n\nDNS request timed out.\n    timeout was 2 seconds.', meaning: 'No DNS server answered at 10.61.10.70. The PC is using the wrong DNS server (here a typo for .7), the server is down, or UDP 53 is blocked. ("UnKnown" only means the server\'s own name couldn\'t be looked up.)', next: 'Check the DNS server address in ipconfig /all, then try nslookup name 10.61.10.7 to ask the right server directly.' },
  { id: 'ns-loopback', tool: 'netstat', label: 'netstat: listening on 127.0.0.1 only', output: '  Proto  Local Address          Foreign Address        State\n  TCP    0.0.0.0:22             0.0.0.0:0              LISTENING\n  TCP    127.0.0.1:8443         0.0.0.0:0              LISTENING', meaning: 'The service on port 8443 only listens on the loopback address, so only programs on this same server can connect. Port 22 listens on 0.0.0.0, which means every interface.', next: 'Change the service to listen on the server\'s real address or 0.0.0.0, then check the host firewall.' },
  { id: 'synsent', tool: 'netstat', label: 'netstat: stuck in SYN_SENT', output: '  Proto  Local Address          Foreign Address        State\n  TCP    10.61.10.101:50312     172.16.50.10:443       SYN_SENT', meaning: 'This PC sent the first step of the TCP handshake (SYN) to 172.16.50.10 on port 443 and got nothing back: a firewall or ACL is dropping it silently, or the server is down. (A refused port would answer with a reset instead.)', next: 'Check ACLs and firewalls on the path for TCP 443, then whether the server is up and listening.' },
  { id: 'nmap-states', tool: 'nmap', label: 'nmap: open, closed, and filtered', output: 'PORT    STATE    SERVICE\n22/tcp  closed   ssh\n80/tcp  open     http\n443/tcp filtered https', meaning: 'open: something is listening. closed: the host answered with a reset, so it is reachable but nothing listens there. filtered: no answer at all, so a firewall is most likely dropping the probes.', next: 'Compare with what should be open: here HTTPS is being filtered on the way, which is worth a look at the ACL.' },
]

export function decodeOutput(id) {
  return OUTPUT_SAMPLES.find(s => s.id === id) || null
}

function OutputDecoder() {
  const [id, setId] = useState('ping-unreach')
  const s = decodeOutput(id)
  const sel = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', width: '100%', maxWidth: '100%' }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <label htmlFor="od-sample" style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Pick an output to read</label>
      <select id="od-sample" value={id} onChange={e => setId(e.target.value)} style={sel}>
        {OUTPUT_SAMPLES.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
      <div aria-live="polite" style={{ minWidth: 0 }}>
        <pre style={{ margin: '10px 0', padding: '10px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '13px', lineHeight: 1.5, overflowX: 'auto', whiteSpace: 'pre' }}>{s.output}</pre>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '0 0 6px' }}><strong>What it means:</strong> {s.meaning}</p>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}><strong>Next step:</strong> {s.next}</p>
      </div>
    </div>
  )
}

export const PATH_SEGMENTS = [
  { name: 'Laptop Wi-Fi (real throughput)', options: [50, 150, 300] },
  { name: 'Access switch to core', options: [100, 1000, 10000] },
  { name: 'Core switch to edge router', options: [100, 1000, 10000] },
  { name: 'Firewall inspection', options: [200, 500, 2000] },
  { name: 'Internet line', options: [100, 500, 1000] },
]

export function pathThroughput(caps, demand) {
  const d = Number(demand)
  if (!Array.isArray(caps) || !caps.length || caps.some(c => !(Number(c) > 0)) || !(d > 0)) return null
  const min = Math.min(...caps.map(Number))
  const bottlenecks = caps.map((c, i) => (Number(c) === min ? i : -1)).filter(i => i >= 0)
  const bottleneck = bottlenecks[0]
  const throughput = Math.min(d, min)
  const rows = caps.map((c, i) => ({ cap: Number(c), util: Math.round((throughput / Number(c)) * 100), queue: i === bottleneck && d > min }))
  return { throughput, bottleneck, bottlenecks, limited: d > min, rows }
}

const bnFmt = m => (m >= 1000 ? `${m / 1000} Gbps` : `${m} Mbps`)

function BottleneckPath() {
  const [caps, setCaps] = useState([150, 1000, 100, 500, 500])
  const [demand, setDemand] = useState(300)
  const r = pathThroughput(caps, demand)
  const sel = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '4px 6px', fontSize: '14px' }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
        <label htmlFor="bn-demand" style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>A file copy that could use</label>
        <select id="bn-demand" value={demand} onChange={e => setDemand(Number(e.target.value))} style={sel}>
          {[50, 100, 300, 1000].map(v => <option key={v} value={v}>{bnFmt(v)}</option>)}
        </select>
      </div>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
        {PATH_SEGMENTS.map((s, i) => {
          const row = r.rows[i]
          const isB = r.bottlenecks.includes(i)
          return (
            <li key={s.name} style={{ border: `1px solid ${isB ? 'var(--error)' : 'var(--border)'}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <label htmlFor={`bn-seg-${i}`} style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600 }}>{i + 1}. {s.name}</label>
                <select id={`bn-seg-${i}`} value={caps[i]} onChange={e => setCaps(c => c.map((x, j) => (j === i ? Number(e.target.value) : x)))} style={sel}>
                  {s.options.map(v => <option key={v} value={v}>{bnFmt(v)}</option>)}
                </select>
              </div>
              <div aria-hidden="true" style={{ height: '8px', borderRadius: '4px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', overflow: 'hidden', margin: '6px 0 2px' }}>
                <div style={{ width: `${Math.min(100, row.util)}%`, height: '100%', backgroundColor: row.util >= 95 ? 'var(--error)' : row.util >= 70 ? 'var(--warning)' : 'var(--success)' }} />
              </div>
              <div style={{ color: isB ? 'var(--error-text)' : 'var(--text-secondary)', fontSize: '13px' }}>{row.util}% used{isB ? (row.queue ? ' · bottleneck: the queue builds here (latency rises, then drops)' : ' · the slowest part of the path') : ''}</div>
            </li>
          )
        })}
      </ol>
      <p aria-live="polite" style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '10px 0 0' }}>
        The copy gets <strong>{bnFmt(r.throughput)}</strong>. {!r.limited ? 'The path has room to spare: the copy is limited by what it asks for, not by the network.' : r.bottlenecks.length > 1 ? `It's limited by steps ${r.bottlenecks.map(i => i + 1).join(' and ')}, which are equally slow: all of them must be upgraded before the copy gets faster.` : `It's limited by step ${r.bottleneck + 1} (${PATH_SEGMENTS[r.bottleneck].name.toLowerCase()}): upgrading anything else changes nothing.`}
      </p>
    </div>
  )
}

export const CALL_PRESETS = [
  { id: 'lan', label: 'Wired call inside the clinic', lat: 5, jit: 2, loss: 0 },
  { id: 'busy', label: 'During the backup, no QoS', lat: 60, jit: 45, loss: 2 },
  { id: 'sat', label: 'Over a GEO satellite link', lat: 300, jit: 10, loss: 0.5 },
  { id: 'vpnwifi', label: 'Home Wi-Fi through the VPN', lat: 120, jit: 35, loss: 1.5 },
]

export function callQuality(latency, jitter, loss) {
  const l = Number(latency), j = Number(jitter), p = Number(loss)
  if (![l, j, p].every(x => Number.isFinite(x) && x >= 0)) return null
  const grade = (v, good, fair) => (v <= good ? 'good' : v <= fair ? 'fair' : 'poor')
  const metrics = [
    { key: 'latency', label: 'One-way latency', value: `${l} ms`, target: '150 ms or less (up to about 300 ms is usable with care)', status: grade(l, 150, 300), fix: 'Shorten the path (local breakout, split tunnel), avoid satellite for calls, and stop queues building (QoS).' },
    { key: 'jitter', label: 'Jitter', value: `${j} ms`, target: '30 ms or less', status: grade(j, 30, 50), fix: 'Give voice a priority queue (QoS) so it never waits behind bulk traffic; fix Wi-Fi retries.' },
    { key: 'loss', label: 'Packet loss', value: `${p}%`, target: '1% or less', status: grade(p, 1, 3), fix: 'Find where packets drop: congested links, CRC errors, or weak Wi-Fi.' },
  ]
  const order = { good: 0, fair: 1, poor: 2 }
  const overall = metrics.reduce((w, m) => (order[m.status] > order[w] ? m.status : w), 'good')
  return { metrics, overall, worst: metrics.filter(m => m.status === overall && overall !== 'good').map(m => m.key) }
}

function CallQuality() {
  const [v, setV] = useState({ lat: 60, jit: 45, loss: 2 })
  const r = callQuality(v.lat, v.jit, v.loss)
  const color = { good: 'var(--success)', fair: 'var(--warning)', poor: 'var(--error)' }
  const verdict = { good: 'Clear call', fair: 'Noticeable problems', poor: 'Poor call' }
  const btn = { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 10px', fontSize: '14px', cursor: 'pointer' }
  const slider = (key, id, label, max, step, unit) => (
    <div key={key} style={{ minWidth: 0 }}>
      <label htmlFor={id} style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'block' }}>{label}: <strong style={{ color: 'var(--text-primary)' }}>{v[key]}{unit}</strong></label>
      <input id={id} type="range" min="0" max={max} step={step} value={v[key]} onChange={e => setV(s => ({ ...s, [key]: Number(e.target.value) }))} style={{ width: '100%' }} />
    </div>
  )
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Presets" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {CALL_PRESETS.map(p => <button key={p.id} onClick={() => setV({ lat: p.lat, jit: p.jit, loss: p.loss })} style={btn}>{p.label}</button>)}
      </div>
      <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: '10px' }}>
        {slider('lat', 'cq-latency', 'One-way latency', 400, 5, ' ms')}
        {slider('jit', 'cq-jitter', 'Jitter', 100, 1, ' ms')}
        {slider('loss', 'cq-loss', 'Packet loss', 10, 0.1, '%')}
      </div>
      <div aria-live="polite">
        <p style={{ color: color[r.overall], fontSize: '16px', fontWeight: 700, margin: '0 0 8px' }}>{verdict[r.overall]}</p>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
          {r.metrics.map(m => (
            <li key={m.key} style={{ border: `1px solid ${m.status === 'good' ? 'var(--border)' : color[m.status]}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', fontSize: '14px' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{m.label}: {m.value} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>(target {m.target})</span></span>
                <span style={{ color: color[m.status], fontWeight: 700 }}>{m.status === 'good' ? 'Good' : m.status === 'fair' ? 'Fair' : 'Poor'}</span>
              </div>
              {m.status !== 'good' && <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '2px' }}>{m.fix}</div>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const HC_VLAN_NET = '10.61.10.0'
const HC_ROUTER = '10.61.10.1'
const HC_TAKEN = { '10.61.10.1': 'CoreSW (the gateway)', '10.61.10.5': 'AuthServer', '10.61.10.6': 'MonitorServer', '10.61.10.7': 'CoreServices', '10.61.10.10': 'StaffPC2', '10.61.10.140': 'Floor2PC' }
export const HC_DESTS = [
  { name: 'CoreServices', addr: '10.61.10.7' },
  { name: 'Floor2PC', addr: '10.61.10.140' },
  { name: 'Printer2 (VLAN 70)', addr: '10.61.70.101' },
  { name: 'CloudApp (internet)', addr: '198.51.100.10' },
]
export const HC_PRESETS = [
  { id: 'ok', label: 'Correct', ip: '10.61.10.120', prefix: 24, gw: '10.61.10.1' },
  { id: 'gw', label: 'Wrong gateway', ip: '10.61.10.120', prefix: 24, gw: '10.61.10.254' },
  { id: 'subnet', label: 'IP in the wrong subnet', ip: '10.61.20.120', prefix: 24, gw: '10.61.10.1' },
  { id: 'dup', label: 'Duplicate IP', ip: '10.61.10.7', prefix: 24, gw: '10.61.10.1' },
  { id: 'big', label: 'Mask too big (/16)', ip: '10.61.10.120', prefix: 16, gw: '10.61.10.1' },
  { id: 'small', label: 'Mask too small (/25)', ip: '10.61.10.120', prefix: 25, gw: '10.61.10.1' },
]

function hcToInt(ip) {
  const p = String(ip).trim().split('.')
  if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || Number(x) > 255)) return null
  return p.reduce((n, x) => n * 256 + Number(x), 0)
}
const hcMask = prefix => prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0
const hcNet = (n, prefix) => (n & hcMask(prefix)) >>> 0

export function hostConfigCheck(ip, prefix, gw) {
  const pf = Number(prefix)
  const a = hcToInt(ip), g = hcToInt(gw)
  if (a === null || g === null || !(pf >= 8 && pf <= 30)) return null
  const vlanNet = hcToInt(HC_VLAN_NET), router = hcToInt(HC_ROUTER)
  const inVlan = x => hcNet(x, 24) === vlanNet
  const hostNet = hcNet(a, pf)
  const bcast = (hostNet | (~hcMask(pf) >>> 0)) >>> 0
  const notes = []
  const dupOf = HC_TAKEN[ip.trim()]
  if (a === hostNet || a === bcast) notes.push({ tone: 'fail', text: `${ip} is the ${a === hostNet ? 'network' : 'broadcast'} address of its own subnet, so it can't be used by a host.` })
  if (!inVlan(a)) notes.push({ tone: 'fail', text: `This host is plugged into VLAN 10 (10.61.10.0/24), but ${ip} isn't in that subnet. Neighbours and the gateway won't treat it as local.` })
  if (dupOf) notes.push({ tone: 'warn', text: `${ip} is already used by ${dupOf}: a duplicate IP address. Both devices will fail intermittently.` })
  const gwLocal = hcNet(g, pf) === hostNet
  if (!gwLocal) notes.push({ tone: 'fail', text: `The gateway ${gw} is outside this host's subnet (${hcFmt(hostNet)}/${pf}), so the host can't reach it.` })
  else if (g !== router) notes.push({ tone: 'fail', text: `Nothing answers at ${gw}: the VLAN's router is ${HC_ROUTER}.` })
  const broken = notes.some(n => n.tone === 'fail' && !n.text.startsWith('The gateway') && !n.text.startsWith('Nothing answers'))
  const rows = HC_DESTS.map(d => {
    const x = hcToInt(d.addr)
    if (d.addr === ip.trim()) return { ...d, verdict: 'fail', why: 'That\'s this PC\'s own address, so it talks to itself and can never reach the real device.' }
    if (broken) return { ...d, verdict: 'fail', why: 'The host\'s own address is unusable here, so nothing works reliably.' }
    if (dupOf) return { ...d, verdict: 'warn', why: 'Works sometimes: replies may go to the other device with the same address.' }
    const local = hcNet(x, pf) === hostNet
    if (local) {
      if (inVlan(x)) return { ...d, verdict: 'ok', why: 'Same subnet: sent directly after an ARP.' }
      return { ...d, verdict: 'fail', why: 'The mask makes it look local, so the host ARPs for it directly, but it\'s in another subnet and nothing answers (unless the router does proxy ARP).' }
    }
    if (!gwLocal || g !== router) return { ...d, verdict: 'fail', why: 'Needs the default gateway, which is wrong or unreachable.' }
    if (inVlan(x)) return { ...d, verdict: 'warn', why: 'The mask makes it look remote, so it goes via the gateway, which sends it back into the same VLAN: it works, inefficiently, and some devices drop it.' }
    return { ...d, verdict: 'ok', why: `Different subnet: sent to the gateway ${HC_ROUTER}, which routes it.` }
  })
  return { hostNet: `${hcFmt(hostNet)}/${pf}`, notes, rows }
}

function hcFmt(n) { return [24, 16, 8, 0].map(s => (n >>> s) & 255).join('.') }

function HostConfigCheck() {
  const [ip, setIp] = useState('10.61.10.120')
  const [prefix, setPrefix] = useState(24)
  const [gw, setGw] = useState('10.61.10.1')
  const r = hostConfigCheck(ip, prefix, gw)
  const inp = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '15px', width: '150px', maxWidth: '100%' }
  const lab = { color: 'var(--text-secondary)', fontSize: '13px', display: 'block', marginBottom: '2px' }
  const btn = { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 10px', fontSize: '14px', cursor: 'pointer' }
  const color = { ok: 'var(--success)', warn: 'var(--warning)', fail: 'var(--error)' }
  const word = { ok: 'Works', warn: 'Unreliable', fail: 'Fails' }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 10px' }}>A PC on a VLAN 10 desk port (subnet 10.61.10.0/24, router 10.61.10.1). Try a preset or type your own settings.</p>
      <div role="group" aria-label="Presets" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {HC_PRESETS.map(p => <button key={p.id} onClick={() => { setIp(p.ip); setPrefix(p.prefix); setGw(p.gw) }} style={btn}>{p.label}</button>)}
      </div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <span><label htmlFor="hc-ip" style={lab}>IP address</label><input id="hc-ip" value={ip} onChange={e => setIp(e.target.value)} style={inp} inputMode="decimal" /></span>
        <span><label htmlFor="hc-prefix" style={lab}>Subnet mask</label>
          <select id="hc-prefix" value={prefix} onChange={e => setPrefix(Number(e.target.value))} style={{ ...inp, width: 'auto' }}>
            {[[16, '255.255.0.0 (/16)'], [23, '255.255.254.0 (/23)'], [24, '255.255.255.0 (/24)'], [25, '255.255.255.128 (/25)'], [26, '255.255.255.192 (/26)']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select></span>
        <span><label htmlFor="hc-gw" style={lab}>Default gateway</label><input id="hc-gw" value={gw} onChange={e => setGw(e.target.value)} style={inp} inputMode="decimal" /></span>
      </div>
      <div aria-live="polite">
        {!r ? <p style={{ color: 'var(--warning)', fontSize: '14px', margin: 0 }}>Enter a valid IP address and gateway (four numbers from 0 to 255).</p> : (
          <>
            <p style={{ color: 'var(--text-primary)', fontSize: '14px', margin: '0 0 6px' }}>With this mask the host thinks its subnet is <strong>{r.hostNet}</strong>.</p>
            {r.notes.map(n => <p key={n.text} style={{ color: color[n.tone], fontSize: '14px', margin: '0 0 6px' }}>{n.text}</p>)}
            <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, display: 'grid', gap: '6px' }}>
              {r.rows.map(row => (
                <li key={row.addr} style={{ border: `1px solid ${row.verdict === 'ok' ? 'var(--border)' : color[row.verdict]}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600 }}>{row.name} · {row.addr}</span>
                    <span style={{ color: color[row.verdict], fontSize: '14px', fontWeight: 700 }}>{word[row.verdict]}</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '2px' }}>{row.why}</div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}

export const COUNTER_SCENARIOS = [
  { id: 'healthy', label: 'Healthy link', counters: [['Input errors', 12, 12], ['CRC', 12, 12], ['Runts', 0, 0], ['Giants', 0, 0], ['Output drops', 3, 3], ['Late collisions', 0, 0]], cause: 'Nothing is rising. The 12 old CRC errors happened some time before the first reading (perhaps when a cable was reseated) and aren\'t a current problem.', fix: 'No action needed. If users still complain, look above layer 1.' },
  { id: 'cable', label: 'Damaged cable or noise', counters: [['Input errors', 4210, 5874], ['CRC', 4210, 5874], ['Runts', 0, 0], ['Giants', 0, 0], ['Output drops', 0, 0], ['Late collisions', 0, 0]], cause: 'Only CRC errors are rising: frames arrive damaged. The link coming into this port is corrupting them: a bad cable or termination, interference, or a failing transceiver at the far end.', fix: 'Test or replace the cable and patch cords, look for nearby noise sources, check the far end\'s port or optic.' },
  { id: 'duplex', label: 'Duplex mismatch', counters: [['Input errors', 980, 2416], ['CRC', 871, 2150], ['Runts', 109, 266], ['Giants', 0, 0], ['Output drops', 0, 0], ['Late collisions', 0, 0]], cause: 'CRC errors and runts are rising together on this (full-duplex) side; the other end, running half duplex, would be logging late collisions. One side was hard-set while the other autonegotiated.', fix: 'Set both ends to auto (or both to the same fixed speed and duplex), then clear the counters and check again.' },
  { id: 'mtu', label: 'MTU mismatch', counters: [['Input errors', 0, 1530], ['CRC', 0, 0], ['Runts', 0, 0], ['Giants', 0, 1530], ['Output drops', 0, 0], ['Late collisions', 0, 0]], cause: 'Giants are rising: the device on this port is sending frames bigger than the port accepts, typically after jumbo frames were enabled on a server but not on the switch.', fix: 'Make the MTU match on every hop (enable jumbo frames end to end, or turn them off on the server).' },
  { id: 'congestion', label: 'Congested port', counters: [['Input errors', 0, 0], ['CRC', 0, 0], ['Runts', 0, 0], ['Giants', 0, 0], ['Output drops', 18200, 31750], ['Late collisions', 0, 0]], cause: 'Only output drops are rising, and there are no errors: the frames are fine, but more traffic is arriving for this port than it can send, so its queue overflows.', fix: 'Not a cable fault: upgrade the link, spread the traffic, or use QoS so important traffic is dropped last (chapter 5.4).' },
]

export function counterScenario(id) {
  const s = COUNTER_SCENARIOS.find(x => x.id === id)
  if (!s) return null
  const rows = s.counters.map(([name, first, second]) => ({ name, first, second, delta: second - first }))
  return { ...s, rows, rising: rows.filter(r => r.delta > 0).map(r => r.name) }
}

function CounterReader() {
  const [id, setId] = useState('cable')
  const r = counterScenario(id)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  const cell = { padding: '6px 8px', borderBottom: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-primary)', textAlign: 'right' }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Scenario" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {COUNTER_SCENARIOS.map(s => <button key={s.id} onClick={() => setId(s.id)} aria-pressed={id === s.id} style={btn(id === s.id)}>{s.label}</button>)}
      </div>
      <div aria-live="polite">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '300px' }}>
            <caption className="sr-only">Interface counters at two readings five minutes apart</caption>
            <thead><tr>{['Counter', 'First reading', '5 min later', 'Change'].map((h, i) => <th key={h} scope="col" style={{ ...cell, color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 600, textAlign: i === 0 ? 'left' : 'right' }}>{h}</th>)}</tr></thead>
            <tbody>
              {r.rows.map(row => (
                <tr key={row.name}>
                  <th scope="row" style={{ ...cell, textAlign: 'left', fontWeight: 600 }}>{row.name}</th>
                  <td style={cell}>{row.first.toLocaleString('en-US')}</td>
                  <td style={cell}>{row.second.toLocaleString('en-US')}</td>
                  <td style={{ ...cell, color: row.delta > 0 ? 'var(--error-text)' : 'var(--text-secondary)', fontWeight: row.delta > 0 ? 700 : 400 }}>{row.delta > 0 ? `+${row.delta.toLocaleString('en-US')}` : 'no change'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '10px 0 4px' }}><strong>Rising:</strong> {r.rising.length ? r.rising.join(', ') : 'nothing'}{r.rising.includes('Input errors') ? ' (input errors is the total of all receive errors, so it rises with them)' : ''}. {r.cause}</p>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}><strong>Next step:</strong> {r.fix}</p>
      </div>
    </div>
  )
}

export const POE_SWITCHES = [
  { id: 'af', label: '802.3af switch (370 W)', budget: 370, perPort: 15.4, std: '802.3af' },
  { id: 'at', label: 'PoE+ switch (370 W)', budget: 370, perPort: 30, std: '802.3at (PoE+)' },
  { id: 'bt', label: '802.3bt switch (1,440 W)', budget: 1440, perPort: 90, std: '802.3bt' },
]

export const POE_DEVICES = [
  { id: 'phone', label: 'Desk phone', need: 7, std: '802.3af class 2' },
  { id: 'camera', label: 'Fixed camera', need: 15.4, std: '802.3af class 3' },
  { id: 'ap', label: 'Wi-Fi AP', need: 30, std: '802.3at (PoE+)' },
  { id: 'ptz', label: 'PTZ camera', need: 60, std: '802.3bt Type 3' },
]

export function poeBudget(switchId, deviceIds) {
  const sw = POE_SWITCHES.find(s => s.id === switchId)
  if (!sw || !Array.isArray(deviceIds) || deviceIds.some(d => !POE_DEVICES.find(x => x.id === d))) return null
  let used = 0
  const items = deviceIds.map((d, i) => {
    const dev = POE_DEVICES.find(x => x.id === d)
    if (dev.need > sw.perPort) {
      if (used + sw.perPort > sw.budget) return { n: i + 1, ...dev, status: 'denied' }
      used += sw.perPort
      return { n: i + 1, ...dev, status: 'standard' }
    }
    if (used + dev.need > sw.budget) return { n: i + 1, ...dev, status: 'denied' }
    used += dev.need
    return { n: i + 1, ...dev, status: 'powered' }
  })
  return { sw, used: Math.round(used * 10) / 10, remaining: Math.round((sw.budget - used) * 10) / 10, items }
}

function PoeBudget() {
  const [sw, setSw] = useState('af')
  const [devs, setDevs] = useState(['phone', 'phone', 'camera', 'ap'])
  const r = poeBudget(sw, devs)
  const btn = { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 10px', fontSize: '14px', cursor: 'pointer' }
  const pct = Math.min(100, (r.used / r.sw.budget) * 100)
  const add = (id, n) => setDevs(d => [...d, ...Array(n).fill(id)].slice(0, 24))
  const statusText = { powered: 'Powered', denied: 'Denied: budget used up', standard: `Underpowered (incorrect standard): port gives only ${r.sw.perPort} W` }
  const statusColor = { powered: 'var(--success)', denied: 'var(--error)', standard: 'var(--warning)' }
  const shown = r.items.length > 12 ? r.items.slice(-12) : r.items
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <label htmlFor="poe-switch" style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Switch</label>
        <select id="poe-switch" value={sw} onChange={e => setSw(e.target.value)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', maxWidth: '100%' }}>
          {POE_SWITCHES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>
      <div role="group" aria-label="Plug in devices" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        {POE_DEVICES.map(d => <button key={d.id} onClick={() => add(d.id, 1)} disabled={devs.length >= 24} style={btn}>+ {d.label} ({d.need} W)</button>)}
        <button onClick={() => add('ap', 10)} disabled={devs.length >= 24} style={btn}>+ 10 Wi-Fi APs</button>
        <button onClick={() => setDevs(d => d.slice(0, -1))} disabled={!devs.length} style={btn}>− Unplug last</button>
        <button onClick={() => setDevs([])} style={btn}>Reset</button>
      </div>
      <div aria-live="polite">
        <div style={{ color: 'var(--text-primary)', fontSize: '14px', marginBottom: '4px' }}>{r.items.length}/24 ports in use · Budget used: <strong>{r.used} W</strong> of {r.sw.budget} W ({r.remaining} W left) · {r.sw.std}, up to {r.sw.perPort} W per port</div>
        <div aria-hidden="true" style={{ height: '12px', borderRadius: '6px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ width: `${pct}%`, height: '100%', backgroundColor: pct > 90 ? 'var(--error)' : pct > 70 ? 'var(--warning)' : 'var(--success)' }} />
        </div>
        {r.items.length === 0 ? <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>Nothing plugged in yet.</p> : (
          <>
            {r.items.length > 12 && <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 6px' }}>Showing the last 12 of {r.items.length} devices, in the order they were plugged in.</p>}
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '4px' }}>
              {shown.map(it => (
                <li key={it.n} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'baseline', fontSize: '14px', color: 'var(--text-primary)' }}>
                  <span style={{ color: 'var(--text-secondary)', minWidth: '28px' }}>#{it.n}</span>
                  <span style={{ flex: 1, minWidth: '140px' }}>{it.label} <span style={{ color: 'var(--text-secondary)' }}>({it.std}, {it.need} W)</span></span>
                  <span style={{ color: statusColor[it.status], fontWeight: 700 }}>{statusText[it.status]}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  )
}

export const FLOW_STEPS = [
  { n: 1, title: 'Identify the problem', ask: 'What exactly is wrong, for whom, since when, and what changed?', do: ['Gather information (tickets, monitoring, logs, documentation)', 'Question users and identify symptoms', 'Determine if anything has changed', 'Duplicate the problem, if possible', 'Approach multiple problems individually'], out: 'A problem statement and its scope', loop: null },
  { n: 2, title: 'Establish a theory of probable cause', ask: 'What is the most likely cause?', do: ['Question the obvious', 'Walk the OSI model top-to-bottom or bottom-to-top', 'Or divide and conquer from the middle (a ping)'], out: 'Ranked, testable theories', loop: null },
  { n: 3, title: 'Test the theory to determine the cause', ask: 'Is that really the cause?', do: ['Run tests that change as little as possible', 'Confirmed: determine the next steps to resolve it', 'Not confirmed: establish a new theory or escalate'], out: 'A confirmed cause', loop: 'Not confirmed? Back to step 2 with a new theory, or escalate.' },
  { n: 4, title: 'Establish a plan of action and identify potential effects', ask: 'How will we fix it, and what else could the fix affect?', do: ['Write the exact change, timing, and verification', 'List side effects (reloads, reconvergence, caches)', 'Prepare a backout plan; get change approval'], out: 'An approved plan with a way back', loop: null },
  { n: 5, title: 'Implement the solution or escalate as necessary', ask: 'Can we carry out the plan ourselves?', do: ['One change at a time, recorded as you go', 'Keep a way back in (console, reload in)', 'Escalate if it needs someone else\'s access or equipment'], out: 'The fix applied, or handed over', loop: 'Fix failed? Back it out and return to step 2.' },
  { n: 6, title: 'Verify full system functionality and implement preventive measures', ask: 'Does everything work, and how do we stop a repeat?', do: ['Test what the user actually does, from their side', 'Check anything else the fix touched', 'Fix the root cause so it doesn\'t return'], out: 'A confirmed, lasting fix', loop: 'Still not fully working? Back to step 1.' },
  { n: 7, title: 'Document findings, actions, outcomes, and lessons learned', ask: 'What should the next person know?', do: ['Write notes throughout, with timestamps', 'Record ruled-out theories too', 'Update the knowledge base, diagrams, and backups'], out: 'A complete record', loop: 'Happens throughout, not only at the end.' },
]

function TroubleshootFlow() {
  const [step, setStep] = useState(1)
  const s = FLOW_STEPS[step - 1]
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Troubleshooting step" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {FLOW_STEPS.map(f => (
          <button key={f.n} onClick={() => setStep(f.n)} aria-pressed={step === f.n} aria-label={`Step ${f.n}: ${f.title}`} style={{ minWidth: '40px', minHeight: '40px', borderRadius: '999px', border: `1px solid ${step === f.n ? 'var(--accent-blue)' : 'var(--border)'}`, background: step === f.n ? 'var(--accent-blue)' : 'transparent', color: step === f.n ? 'var(--on-accent)' : 'var(--text-primary)', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>{f.n}</button>
        ))}
      </div>
      <div aria-live="polite" style={{ border: '1px solid var(--border)', borderRadius: '10px', padding: '12px', backgroundColor: 'var(--surface)' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Step {s.n} of 7</div>
        <div style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 700, margin: '2px 0 6px' }}>{s.title}</div>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', margin: '0 0 6px' }}><strong>Asks:</strong> {s.ask}</p>
        <ul style={{ margin: '0 0 6px', paddingLeft: '20px', listStyle: 'disc', color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6 }}>
          {s.do.map(d => <li key={d}>{d}</li>)}
        </ul>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', margin: 0 }}><strong>Comes out with:</strong> {s.out}</p>
        {s.loop && <p style={{ color: 'var(--warning)', fontSize: '14px', margin: '8px 0 0' }}><span aria-hidden="true">↺ </span>{s.loop}</p>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginTop: '10px' }}>
        <button onClick={() => setStep(x => Math.max(1, x - 1))} disabled={step === 1} style={{ background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer', opacity: step === 1 ? 0.5 : 1 }}>← Previous step</button>
        <button onClick={() => setStep(x => Math.min(7, x + 1))} disabled={step === 7} style={{ background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer', opacity: step === 7 ? 0.5 : 1 }}>Next step →</button>
      </div>
    </div>
  )
}

export const OSI_TESTS = [
  { layer: 1, name: 'Physical', test: 'Link light on; show interfaces status says connected' },
  { layer: 2, name: 'Data link', test: 'The PC\'s MAC is in the switch\'s MAC table, in the right VLAN' },
  { layer: 3, name: 'Network', test: 'Ping the default gateway, then the server by IP address' },
  { layer: 4, name: 'Transport', test: 'Connect to the server\'s TCP 443 by IP address' },
  { layer: 7, name: 'Application', test: 'Open the site by name in a browser (DNS, then HTTPS)' },
]

export const OSI_FAULTS = [
  { id: 'cable', layer: 1, label: 'Unplugged patch cable' },
  { id: 'vlan', layer: 2, label: 'Switch port in the wrong VLAN' },
  { id: 'gateway', layer: 3, label: 'Wrong default gateway on the PC' },
  { id: 'filter', layer: 4, label: 'A firewall rule blocks TCP 443' },
  { id: 'dns', layer: 7, label: 'Wrong DNS server on the PC' },
]

export function osiApproach(faultId, approach) {
  const fault = OSI_FAULTS.find(f => f.id === faultId)
  if (!fault || !['bottom-up', 'top-down', 'divide'].includes(approach)) return null
  const steps = []
  const run = L => { const ok = L < fault.layer; steps.push({ ...OSI_TESTS.find(t => t.layer === L), ok }); return ok }
  let found = null
  if (approach === 'bottom-up') {
    for (const L of [1, 2, 3, 4, 7]) if (!run(L)) { found = L; break }
  } else if (approach === 'top-down') {
    let lowestFail = null
    for (const L of [7, 4, 3, 2, 1]) { if (run(L)) break; lowestFail = L }
    found = lowestFail
  } else {
    const up = run(3)
    for (const L of up ? [4, 7] : [1, 2]) if (!run(L)) { found = L; break }
    if (found === null) found = 3
  }
  return { fault, steps, found, count: steps.length, correct: found === fault.layer }
}

const APPROACHES = [
  { id: 'bottom-up', label: 'Bottom-to-top', blurb: 'Start at layer 1 and stop at the first test that fails.' },
  { id: 'top-down', label: 'Top-to-bottom', blurb: 'Start at the application and work down; the fault is the lowest layer that fails.' },
  { id: 'divide', label: 'Divide and conquer', blurb: 'Start with a ping (layer 3). If it works, test upwards; if it fails, check the lower layers from layer 1.' },
]

function OsiApproach() {
  const [fault, setFault] = useState('dns')
  const [approach, setApproach] = useState('divide')
  const r = osiApproach(fault, approach)
  const a = APPROACHES.find(x => x.id === approach)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <label htmlFor="osi-fault" style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Hidden fault</label>
        <select id="osi-fault" value={fault} onChange={e => setFault(e.target.value)} style={{ backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px', maxWidth: '100%' }}>
          {OSI_FAULTS.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
      </div>
      <div role="group" aria-label="Approach" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
        {APPROACHES.map(x => <button key={x.id} onClick={() => setApproach(x.id)} aria-pressed={approach === x.id} style={btn(approach === x.id)}>{x.label}</button>)}
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 10px' }}>{a.blurb} The symptom is the same every time: the user can&apos;t open the booking site.</p>
      <div aria-live="polite">
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
          {r.steps.map((s, i) => (
            <li key={s.layer} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', border: `1px solid ${s.ok ? 'var(--border)' : 'var(--error)'}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '13px', minWidth: '52px' }}>Test {i + 1}</span>
              <span style={{ flex: 1, minWidth: 0, color: 'var(--text-primary)', fontSize: '14px' }}><strong>Layer {s.layer} {s.name}:</strong> {s.test}</span>
              <span style={{ color: s.ok ? 'var(--success)' : 'var(--error-text)', fontSize: '14px', fontWeight: 700, whiteSpace: 'nowrap' }}>{s.ok ? 'Passed' : 'Failed'}</span>
            </li>
          ))}
        </ol>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '10px 0 0' }}>
          Fault located at <strong>layer {r.found}</strong> ({r.fault.label}) after <strong>{r.count} {r.count === 1 ? 'test' : 'tests'}</strong>. Try the same fault with the other approaches: each is fastest for different faults.
        </p>
      </div>
    </div>
  )
}

const PS_DEVICES = ['Desk PC', 'IP phone', 'Visitor laptop', 'Second laptop']

export function portSecurity(max, mode, count) {
  const m = Number(max), c = Number(count)
  if (!(m >= 1) || !(c >= 1) || !['protect', 'restrict', 'shutdown'].includes(mode)) return null
  const over = Math.max(0, c - m)
  const shut = mode === 'shutdown' && over > 0
  const devices = PS_DEVICES.slice(0, c).map((name, i) => ({ name, ok: !shut && i < m }))
  return {
    devices,
    portState: shut ? 'err-disabled' : 'up',
    violations: over === 0 ? '0' : mode === 'protect' ? '0' : mode === 'shutdown' ? '1' : 'Rising',
    logged: over > 0 && mode !== 'protect',
    note: over === 0 ? 'Every device is within the limit, so the port forwards normally.'
      : mode === 'protect' ? 'Frames from the extra devices are dropped silently. Nobody is told, so the violation may never be noticed.'
      : mode === 'restrict' ? 'Frames from the extra devices are dropped, the violation counter rises with every frame from an extra device, and a syslog message (and SNMP trap) tells IT. Allowed devices keep working.'
      : 'The port goes err-disabled: every device on it, including the allowed ones, is cut off until IT re-enables the port.',
  }
}

function PortSecuritySim() {
  const [max, setMax] = useState(2)
  const [mode, setMode] = useState('restrict')
  const [count, setCount] = useState(2)
  const r = portSecurity(max, mode, count)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  const sel = { backgroundColor: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '6px 8px', fontSize: '14px' }
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <label htmlFor="ps-max" style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Maximum MACs</label>
          <select id="ps-max" value={max} onChange={e => setMax(Number(e.target.value))} style={sel}><option value={1}>1</option><option value={2}>2</option><option value={3}>3</option></select>
        </span>
        <div role="group" aria-label="Violation mode" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['protect', 'restrict', 'shutdown'].map(m => <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} style={btn(mode === m)}>{m[0].toUpperCase() + m.slice(1)}</button>)}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
        <button onClick={() => setCount(c => Math.min(4, c + 1))} disabled={count >= 4} style={btn(false)}>+ Plug in another device</button>
        <button onClick={() => setCount(c => Math.max(1, c - 1))} disabled={count <= 1} style={btn(false)}>− Unplug one</button>
      </div>
      <div aria-live="polite">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
          {r.devices.map(d => <span key={d.name} style={{ border: `1px solid ${d.ok ? 'var(--success)' : 'var(--error)'}`, borderRadius: '999px', padding: '3px 10px', fontSize: '13px', color: 'var(--text-primary)' }}><span aria-hidden="true" style={{ color: d.ok ? 'var(--success)' : 'var(--error-text)' }}>{d.ok ? '✓ ' : '✕ '}</span>{d.name}<span className="sr-only">{d.ok ? ': forwarded' : ': blocked'}</span></span>)}
        </div>
        <div className="m-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
          {[['Port state', r.portState, r.portState === 'up' ? 'var(--success)' : 'var(--error)'], ['Violation counter', r.violations, 'var(--text-primary)'], ['Logged / alerted', r.logged ? 'Yes' : 'No', r.logged ? 'var(--success)' : 'var(--text-secondary)']].map(([k, v, c]) => (
            <div key={k} style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)', minWidth: 0 }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{k}</div>
              <div style={{ color: c, fontSize: '15px', fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
        <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: 1.6, margin: '10px 0 0' }}>{r.note}</p>
      </div>
    </div>
  )
}

const ACL_SERVER = '203.0.113.80'
const ACL_BASE = [
  { n: 'A', action: 'deny', proto: 'ip', src: '10.0.0.0/8', port: null, text: 'deny ip 10.0.0.0 0.255.255.255 any', why: 'Drops packets claiming a private (inside) source: they can\'t really come from the internet.' },
  { n: 'B', action: 'permit', proto: 'tcp', src: 'any', port: 443, text: `permit tcp any host ${ACL_SERVER} eq 443`, why: 'Customers may use the booking site over HTTPS.' },
  { n: 'C', action: 'permit', proto: 'tcp', src: 'any', port: 80, text: `permit tcp any host ${ACL_SERVER} eq 80`, why: 'Plain HTTP is allowed only so the site can redirect to HTTPS.' },
  { n: 'D', action: 'permit', proto: 'tcp', src: '192.0.2.25/32', port: 22, text: `permit tcp host 192.0.2.25 host ${ACL_SERVER} eq 22`, why: 'Only the hosting vendor\'s address may use SSH.' },
  { n: 'E', action: 'deny', proto: 'ip', src: 'any', port: null, text: 'deny ip any any log', why: 'Everything else is dropped, counted, and logged.' },
]

const ACL_PACKETS = [
  { id: 'customer', label: 'Customer, HTTPS', src: '198.51.100.77', proto: 'tcp', port: 443 },
  { id: 'vendor', label: 'Vendor, SSH', src: '192.0.2.25', proto: 'tcp', port: 22 },
  { id: 'stranger', label: 'Stranger, SSH', src: '198.51.100.99', proto: 'tcp', port: 22 },
  { id: 'spoofed', label: 'Spoofed inside source, HTTPS', src: '10.61.10.10', proto: 'tcp', port: 443 },
  { id: 'dns', label: 'DNS query', src: '198.51.100.77', proto: 'udp', port: 53 },
]

function aclIpToInt(ip) {
  const p = String(ip).trim().split('.')
  if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || Number(x) > 255)) return null
  return p.reduce((a, x) => a * 256 + Number(x), 0)
}

function srcMatches(spec, ip) {
  if (spec === 'any') return true
  const [net, len] = spec.split('/')
  const a = aclIpToInt(ip), b = aclIpToInt(net)
  if (a === null || b === null) return false
  const size = 2 ** (32 - Number(len))
  return Math.floor(a / size) === Math.floor(b / size)
}

export function aclEval(packet, order = 'good') {
  if (!packet || aclIpToInt(packet.src) === null) return null
  const lines = order === 'bad' ? [...ACL_BASE.slice(1, 4), ACL_BASE[0], ACL_BASE[4]] : ACL_BASE
  let hit = null
  const results = lines.map(l => {
    if (hit) return { ...l, status: 'skipped' }
    const ok = srcMatches(l.src, packet.src) && (l.proto === 'ip' || l.proto === packet.proto) && (l.port === null || l.port === Number(packet.port))
    if (ok) { hit = l; return { ...l, status: 'match' } }
    return { ...l, status: 'no-match' }
  })
  return { lines: results, action: hit ? hit.action : 'deny', line: hit ? hit.n : null }
}

function AclEval() {
  const [pid, setPid] = useState('customer')
  const [order, setOrder] = useState('good')
  const packet = ACL_PACKETS.find(p => p.id === pid)
  const r = aclEval(packet, order)
  const btn = on => ({ background: on ? 'var(--accent-blue)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--text-primary)', border: `1px solid ${on ? 'var(--accent-blue)' : 'var(--border)'}`, borderRadius: '8px', padding: '6px 12px', fontSize: '14px', cursor: 'pointer' })
  const col = s => s === 'match' ? 'var(--accent-blue)' : s === 'no-match' ? 'var(--border)' : 'var(--border)'
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
      <div role="group" aria-label="Packet arriving from the internet" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
        {ACL_PACKETS.map(p => <button key={p.id} onClick={() => setPid(p.id)} aria-pressed={pid === p.id} style={btn(pid === p.id)}>{p.label}</button>)}
      </div>
      <div role="group" aria-label="Rule order" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button onClick={() => setOrder('good')} aria-pressed={order === 'good'} style={btn(order === 'good')}>Correct order</button>
        <button onClick={() => setOrder('bad')} aria-pressed={order === 'bad'} style={btn(order === 'bad')}>Anti-spoof rule moved down</button>
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '8px', overflowWrap: 'anywhere' }}>Packet: {packet.proto.toUpperCase()} from {packet.src} to {ACL_SERVER} port {packet.port}. The ACL is applied inbound on an internet-facing link that serves only the booking server.</div>
      <ol aria-live="polite" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {r.lines.map(l => (
          <li key={l.n} style={{ border: `${l.status === 'match' ? 2 : 1}px solid ${col(l.status)}`, borderRadius: '8px', padding: '8px 10px', backgroundColor: 'var(--surface)', opacity: l.status === 'skipped' ? 0.55 : 1 }}>
            <div style={{ fontFamily: 'monospace', fontSize: '13px', color: l.action === 'permit' ? 'var(--success)' : 'var(--error-text)', overflowWrap: 'anywhere' }}>{l.text}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>{l.status === 'match' ? `Matches: ${l.action.toUpperCase()}. ${l.why}` : l.status === 'no-match' ? 'Checked: no match, try the next line.' : 'Not checked: an earlier line already matched.'}</div>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: '10px', fontSize: '14px', fontWeight: 700, color: r.action === 'permit' ? 'var(--success)' : 'var(--error-text)' }}>{r.action === 'permit' ? 'Permitted' : 'Denied'}{order === 'bad' && pid === 'spoofed' ? ': the HTTPS permit matched first, so the spoofed packet got in. Specific rules must sit above general ones.' : '.'}</div>
    </div>
  )
}

const DIAGRAMS = { 'tool-picker': ToolPicker, 'output-decoder': OutputDecoder, 'bottleneck-path': BottleneckPath, 'call-quality': CallQuality, 'host-config-check': HostConfigCheck, 'counter-reader': CounterReader, 'poe-budget': PoeBudget, 'troubleshoot-flow': TroubleshootFlow, 'osi-approach': OsiApproach, 'port-security': PortSecuritySim, 'acl-eval': AclEval, 'ddos-amplify': DdosAmplify, 'arp-poison': ArpPoison, 'cert-check': CertCheck, 'segment-rules': SegmentRules, 'split-tunnel': SplitTunnel, 'mgmt-paths': MgmtPaths, 'dhcp-lease': DhcpLease, 'dns-lookup': DnsLookup, 'rpo-rto-check': RpoRtoCheck, 'mtbf-availability': MtbfAvailability, 'snmp-utilization': SnmpUtilization, 'baseline-alert': BaselineAlert, 'uptime-calc': UptimeCalc, 'layer-views': LayerViews, 'airflow-check': AirflowCheck, 'power-load': PowerLoad, 'channel-overlap': ChannelOverlap, 'stp-election': StpElection, 'route-lookup': RouteLookup, 'vxlan-packet': VxlanPacket, 'ipv6-compress': Ipv6Compress, 'binary-octet': BinaryOctet, 'subnet-calculator': SubnetCalculator, 'topology-picker': TopologyPicker, 'architecture-picker': ArchitecturePicker, 'connector-gallery': ConnectorGallery, 'fiber-modes': FiberModes, 'port-pair': PortPair, 'tunnel-packets': TunnelPackets, 'traffic-types': TrafficTypes, 'vpc-layout': VpcLayout, 'osi-stack': OsiStack, encapsulation: Encapsulation, 'encap-stepper': EncapStepper, 'tcp-handshake': TcpHandshake, demux: Demux, 'request-path': RequestPath, 'ids-ips': IdsIps, 'ttl-trace': TtlTrace }

export default function GuideDiagram({ name }) {
  const D = DIAGRAMS[name]
  return D ? <div data-diagram={name} style={{ display: 'contents' }}><D /></div> : null
}
