'use client'
import { useState } from 'react'

const OSI = [
  { n: 7, name: 'Application', pdu: 'Data', ex: 'HTTP, DNS, DHCP, SSH', color: 'var(--accent-purple)' },
  { n: 6, name: 'Presentation', pdu: 'Data', ex: 'Encoding, compression, encryption', color: 'var(--accent-purple)' },
  { n: 5, name: 'Session', pdu: 'Data', ex: 'RPC, NetBIOS session', color: 'var(--accent-purple)' },
  { n: 4, name: 'Transport', pdu: 'Segment / datagram', ex: 'TCP, UDP, port numbers', color: 'var(--accent-blue)' },
  { n: 3, name: 'Network', pdu: 'Packet', ex: 'IP, ICMP, routers', color: 'var(--success)' },
  { n: 2, name: 'Data link', pdu: 'Frame', ex: 'MAC, switches, 802.1Q', color: 'var(--warning)' },
  { n: 1, name: 'Physical', pdu: 'Bits', ex: 'Cables, signals, hubs', color: 'var(--error)' },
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
  parts.push(chip('Data (HTTP)', 'var(--accent-purple)', 'data'))
  if (i >= 3) parts.push(chip('FCS', 'var(--warning)', 'fcs'))
  return (
    <div style={{ margin: '8px 0 18px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: '700' }}>{s.layer}: <span style={{ color: 'var(--accent-purple)' }}>{s.unit}</span></span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Step {i + 1} of {STEPS.length}</span>
      </div>
      <div aria-live="polite" style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '12px', minHeight: '32px', opacity: i === 4 ? 0.85 : 1 }}>
        {i === 4 ? <span style={{ fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontSize: '14px', color: 'var(--text-primary)', letterSpacing: '2px', wordBreak: 'break-all' }}>0110100101001011 0100110101100010 …</span> : parts}
      </div>
      <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px' }}>{s.add && <strong style={{ color: s.color }}>+ {s.add}. </strong>}{s.text}</p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={() => setI(n => n - 1)} disabled={i === 0} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: '8px', padding: '9px 14px', fontSize: '14px', fontWeight: '600', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.5 : 1 }}>← Back</button>
        {i < STEPS.length - 1
          ? <button onClick={() => setI(n => n + 1)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: '#E8E8E8', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Next layer down ↓</button>
          : <button onClick={() => setI(0)} style={{ backgroundColor: 'var(--accent-blue)', border: 'none', color: '#E8E8E8', borderRadius: '8px', padding: '9px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>↺ Start over</button>}
      </div>
    </div>
  )
}

const DIAGRAMS = { 'osi-stack': OsiStack, encapsulation: Encapsulation, 'encap-stepper': EncapStepper, 'tcp-handshake': TcpHandshake, demux: Demux }

export default function GuideDiagram({ name }) {
  const D = DIAGRAMS[name]
  return D ? <D /> : null
}
