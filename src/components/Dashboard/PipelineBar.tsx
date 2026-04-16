import type { Lead, LeadStage } from '@/types'

interface Props { leads: Lead[] }

const STAGES: { key: LeadStage; label: string; color: string; bg: string }[] = [
  { key: 'Novo Lead',   label: 'Novo Lead',   color: '#B39DDB', bg: '#F0EAFA' },
  { key: 'Em Contato',  label: 'Em Contato',  color: '#6AABF4', bg: '#E8F3FF' },
  { key: 'Agendado',    label: 'Agendado',    color: '#F4A7C3', bg: '#FFF0F6' },
  { key: 'Atendido',    label: 'Atendido',    color: '#E8709A', bg: '#FFE0EE' },
  { key: 'Convertido',  label: 'Convertido',  color: '#5DBFA0', bg: '#E8FAF4' },
  { key: 'Perdido',     label: 'Perdido',     color: '#CCAAB8', bg: '#F8F0F4' },
]

export default function PipelineBar({ leads }: Props) {
  const counts = STAGES.reduce((acc, s) => {
    acc[s.key] = leads.filter(l => l.etapa_lead === s.key).length
    return acc
  }, {} as Record<LeadStage, number>)

  const total = leads.length || 1

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Barra */}
      <div style={{
        display: 'flex', height: 10,
        borderRadius: 99, overflow: 'hidden', gap: 2,
      }}>
        {STAGES.map(s => {
          const pct = (counts[s.key] / total) * 100
          if (pct === 0) return null
          return (
            <div key={s.key} style={{
              flex: `0 0 ${pct}%`,
              background: s.color,
              transition: 'flex 0.6s cubic-bezier(0.4,0,0.2,1)',
              opacity: 0.9,
            }} title={`${s.label}: ${counts[s.key]}`} />
          )
        })}
        {leads.length === 0 && <div style={{ flex: 1, background: 'var(--border)' }} />}
      </div>

      {/* Stage cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 8,
      }}>
        {STAGES.map((s, i) => (
          <div key={s.key}
            className="animate-fade-up"
            style={{
              animationDelay: `${i * 50 + 200}ms`,
              padding: '10px 12px',
              background: counts[s.key] > 0 ? s.bg : 'var(--surface)',
              borderRadius: 10,
              border: `1px solid ${counts[s.key] > 0 ? s.color + '44' : 'var(--border)'}`,
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'all 0.2s',
            }}
          >
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: s.color, flexShrink: 0,
              boxShadow: counts[s.key] > 0 ? `0 0 6px ${s.color}88` : 'none',
            }} />
            <div>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 20, fontWeight: 600,
                color: 'var(--text-1)', lineHeight: 1,
              }}>{counts[s.key]}</div>
              <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500, marginTop: 1 }}>
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
