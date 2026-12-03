'use client'
import { useRouter } from 'next/navigation'
import { LAB_SETS } from '@/data/labs/index'
import useLabProgress from '@/lib/useLabProgress'
import GuideLabPath from '@/components/labs/GuideLabPath'

const DIFF_COLOR = { beginner: 'var(--success)', intermediate: 'var(--warning)', advanced: 'var(--error)' }
const CERT_ORDER = ['network-plus', 'ccna', 'security-plus']
const CERT_LABEL = { 'network-plus': 'Network+', ccna: 'CCNA', 'security-plus': 'Security+' }
const SECTION_H = { color: 'var(--text-primary)', fontSize: '20px', fontWeight: '700', margin: '0 0 6px' }
const SECTION_P = { color: 'var(--text-secondary)', fontSize: '14px', margin: '0 0 16px', lineHeight: 1.6 }

export default function LabsPage() {
  const router = useRouter()
  const progress = useLabProgress()
  const guideSets = LAB_SETS.filter(set => set.guide)
  const practiceSets = LAB_SETS.filter(set => !set.guide)
  const certs = CERT_ORDER.filter(c => practiceSets.some(set => set.cert === c))

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: '700', margin: 0 }}>Packet Tracer Labs</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
          Hands-on Packet Tracer labs with topology diagrams, step-by-step instructions, and built-in hints. If you&apos;re using the Study Guide, start with its labs: they follow each chapter in order.
        </p>
      </div>

      {guideSets.map(set => (
        <section key={set.id} aria-label="Study Guide labs" style={{ marginBottom: '36px' }}>
          <h2 style={SECTION_H}>📖 Study Guide Labs — {CERT_LABEL[set.cert] ?? set.cert}</h2>
          <p style={SECTION_P}>
            {set.description} Read the chapter, then do its labs from top to bottom: each one builds on the last.
          </p>
          <GuideLabPath set={set} progress={progress} />
          <p style={{ ...SECTION_P, fontSize: '13px', margin: '14px 0 0' }}>More chapters&apos; labs are added as each Study Guide chapter is written.</p>
        </section>
      ))}

      <h2 style={SECTION_H}>🧪 Practice Lab Sets</h2>
      <p style={SECTION_P}>Standalone lab sets for extra hands-on practice, grouped by exam. Do them in any order once you know the basics.</p>

      {certs.map(cert => (
      <div key={cert} style={{ marginBottom: '24px' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px', margin: '0 0 10px' }}>{CERT_LABEL[cert]}</div>
      <div style={{ display: 'grid', gap: '16px' }}>
        {practiceSets.filter(set => set.cert === cert).map(set => {
          const difficulties = set.labs.reduce((acc, lab) => { acc[lab.difficulty] = (acc[lab.difficulty] ?? 0) + 1; return acc }, {})
          const totalMins = set.labs.reduce((sum, lab) => {
            const m = lab.duration.match(/(\d+)/)
            return sum + (m ? parseInt(m[1]) : 30)
          }, 0)
          const completedLabs = set.labs.filter(lab => {
            const done = progress[`${set.id}/${lab.id}`]
            return done && done.size >= lab.steps.length
          }).length

          return (
            <div
              key={set.id}
              className="m-pad"
              onClick={() => router.push(`/study-hub/labs/${set.id}`)}
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px', cursor: 'pointer', transition: 'border-color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = set.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{ backgroundColor: set.color + '22', color: set.color, border: `1px solid ${set.color}44`, borderRadius: '6px', padding: '2px 10px', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em' }}>
                      {set.cert.toUpperCase()}
                    </span>
                    <h2 style={{ color: 'var(--text-primary)', fontSize: '17px', fontWeight: '700', margin: 0 }}>{set.title}</h2>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '0 0 14px', lineHeight: '1.6' }}>{set.description}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {Object.entries(difficulties).map(([diff, count]) => (
                      <span key={diff} style={{ backgroundColor: DIFF_COLOR[diff] + '18', color: DIFF_COLOR[diff], border: `1px solid ${DIFF_COLOR[diff]}33`, borderRadius: '20px', padding: '2px 10px', fontSize: '11px', fontWeight: '600' }}>
                        {count} {diff}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '20px', flexShrink: 0 }}>
                  {[
                    { label: 'Labs', value: set.labs.length },
                    { label: 'Est. Time', value: `~${Math.round(totalMins / 60)}h` },
                  ].map(stat => (
                    <div key={stat.label} style={{ textAlign: 'center' }}>
                      <div style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: '700' }}>{stat.value}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {set.software && (
                <div style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '12px' }}>
                  🖥️ Software: <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{set.software}</span>
                </div>
              )}
              {set.tip && (
                <div style={{ marginTop: '14px', backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 14px', fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent-blue)', flexShrink: 0 }}>💡</span>
                  <span>{set.tip}</span>
                </div>
              )}
              <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>Progress:</span>
                {set.labs.map(lab => {
                  const done = progress[`${set.id}/${lab.id}`]
                  const stepsDone = done ? done.size : 0
                  const full = stepsDone >= lab.steps.length
                  const partial = stepsDone > 0 && !full
                  return (
                    <div key={lab.id} title={`${lab.title}: ${stepsDone}/${lab.steps.length} steps`}
                      style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: full ? 'var(--success)' : partial ? 'var(--warning)' : 'var(--border)', flexShrink: 0 }} />
                  )
                })}
                <span style={{ fontSize: '11px', color: completedLabs === set.labs.length ? 'var(--success)' : 'var(--text-secondary)' }}>
                  {completedLabs}/{set.labs.length} complete
                </span>
              </div>
            </div>
          )
        })}
      </div>
      </div>
      ))}

      {LAB_SETS.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
          No lab sets available yet.
        </div>
      )}
    </div>
  )
}
