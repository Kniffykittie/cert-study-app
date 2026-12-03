const OSI = [
  { n: 7, name: 'Application', pdu: 'Data', ex: 'HTTP, DNS, DHCP, SSH', color: 'var(--accent-purple)' },
  { n: 6, name: 'Presentation', pdu: 'Data', ex: 'Encoding, compression, TLS', color: 'var(--accent-purple)' },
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

const DIAGRAMS = { 'osi-stack': OsiStack, encapsulation: Encapsulation }

export default function GuideDiagram({ name }) {
  const D = DIAGRAMS[name]
  return D ? <D /> : null
}
