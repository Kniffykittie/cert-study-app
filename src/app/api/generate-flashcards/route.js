import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'

const client = new Anthropic()

export const maxDuration = 120

const CERT_LABELS = { ccna: 'CCNA', 'network-plus': 'CompTIA Network+', 'security-plus': 'CompTIA Security+' }

const CARD_TOPICS = {
  // CCNA 200-301 v2.0 blueprint (src/data/examVersions.js) — the app's default CCNA target
  ccna: `Network Infrastructure and Connectivity (cabling/interface troubleshooting, IPv4/IPv6 addressing and subnetting, virtualization, wired/wireless client and DHCPv4 troubleshooting), Switching and Network Access (VLANs, 802.1Q trunks, EtherChannel, Rapid PVST+, CDP/LLDP, wireless architectures), IP Routing (routing table, static routes, OSPFv2/OSPFv3, HSRP/VRRP), Network Services and Security (AAA with TACACS+/RADIUS, NAT, ACLs, port security, DHCP snooping, DAI, NTP, SSH), AI and Network Operations and Management (agentic AI, generative AI prompts, SNMP, syslog, Ansible)`,
  'network-plus': `Networking Concepts (OSI model, protocols, ports), Network Implementation (VLANs, wireless, routing protocols), Network Operations (monitoring, documentation, policies), Network Security (firewalls, IDS/IPS, attacks, hardening), Network Troubleshooting (methodology, tools, common issues)`,
  'security-plus': `General Security Concepts (controls, cryptography basics, PKI), Threats, Vulnerabilities, and Attacks (malware, attacks, threat intelligence, AI security risks), Security Architecture (network segmentation, cloud security, zero trust), Security Operations (IAM, endpoint security, incident response, SIEM), Security Program Management (risk management, compliance, frameworks, data privacy)`,
}

const OWNER_EMAIL = 'sethproper40@yahoo.com'

export async function POST(request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  if (user.email.toLowerCase() !== OWNER_EMAIL) {
    return Response.json({ error: 'Flashcard generation is managed by the app owner.' }, { status: 403 })
  }

  const { cert } = await request.json()
  if (!CARD_TOPICS[cert]) return Response.json({ error: 'Invalid cert' }, { status: 400 })

  const certLabel = CERT_LABELS[cert]

  // Fetch existing card fronts so we never duplicate (shared deck — no user_id filter)
  const { data: existing } = await supabase.from('flashcards').select('front').eq('cert', cert)
  const existingFronts = (existing ?? []).map(c => c.front)
  const isFirstGeneration = existingFronts.length === 0
  const generateCount = isFirstGeneration ? 60 : 40

  const existingNote = existingFronts.length > 0
    ? `\n\nThe following cards already exist in this deck — do NOT create duplicates or near-duplicates of these:\n${existingFronts.map(f => `- ${f}`).join('\n')}`
    : ''

  const prompt = `You are an expert ${certLabel} flashcard creator. Generate exactly ${generateCount} NEW flashcards covering topics for the ${certLabel} exam.

Topics to cover: ${CARD_TOPICS[cert]}${existingNote}

Each flashcard must have:
- front: A term, acronym, concept, protocol, or command that appears on the ${certLabel} exam
- back: A clear, accurate definition or explanation (2-4 sentences max)
- example: A concrete real-world example showing exactly how/when this is used. Use specific details like IP addresses, command syntax, scenario descriptions. Start with the term name.

Return ONLY a valid JSON array, no other text:
[
  {
    "front": "Term or concept",
    "back": "Definition or explanation",
    "example": "Real-world usage example with specific details"
  }
]

Rules:
- Cover all major exam topics proportionally
- Front should be concise (1-6 words typically)
- Back should be clear enough to understand without context
- Example must be practical and specific — not generic
- No duplicates of existing cards listed above
- All technical details must be accurate`

  let text
  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 16000,
      messages: [{ role: 'user', content: prompt }]
    })
    text = (message.content[0]?.text ?? '').trim()
  } catch (e) {
    return Response.json({ error: `AI request failed: ${e.message ?? 'unknown error'}` }, { status: 502 })
  }
  text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim()

  let cards
  try {
    cards = JSON.parse(text)
  } catch {
    try {
      // Truncated response: keep every complete card up to the last closing brace
      const lastBrace = text.lastIndexOf('}')
      cards = JSON.parse(text.slice(0, lastBrace + 1) + ']')
    } catch {
      return Response.json({ error: 'AI returned malformed cards — try again' }, { status: 502 })
    }
  }
  if (!Array.isArray(cards)) return Response.json({ error: 'AI returned an unexpected format — try again' }, { status: 502 })

  // Insert new cards into the shared deck (user_id = owner for traceability)
  const rows = cards.map(c => ({
    user_id: user.id,
    cert,
    front: c.front,
    back: c.back,
    example: c.example,
    source: 'ai'
  }))

  const { error } = await supabase.from('flashcards').insert(rows)
  if (error) return Response.json({ error: error.message }, { status: 500 })

  return Response.json({ count: rows.length, total: existingFronts.length + rows.length })
}
