import type { Lead, LeadStage } from '@/types'

interface PipelineBarProps {
  leads: Lead[]
}

const STAGES: { key: LeadStage; label: string; color: string; glow: string }[] = [
  { key: 'Novo Lead',   label: 'Novo Lead',   color: '#8B80F9', glow: 'rgba(139,128,249,0.2)' },
  { key: 'Em Contato',  label: 'Em Contato',  color: '#7A9AC9', glow: 'rgba(122,154,201,0.2)' },
  { key: 'Agendado',    label: 'Agendado',    color: '#C9956A', glow: 'rgba(201,149,106,0.2)' },
  { key: 'Atendido',    label: 'Atendido',    color: '#E8847A', glow: 'rgba(232,132,122,0.2)' },
  { key: 'Convertido',  label: 'Convertido',  color: '#7EB89A', glow: 'rgba(126,184,154,0.2)' },
  { key: 'Perdido',     label: 'Perdido',     color: '#6B5750', glow: 'rgba(107,87,80,0.2)'   },
]

export default function PipelineBar({ leads }: PipelineBarProps) {
  const counts = STAGES.reduce((acc, s) => {
    acc[s.key] = leads.filter(l => l.etapa_lead === s.key).length
    return acc
  }, {} as Record<LeadStage, number>)

  const total = leads.length || 1

  return (
    <div className="card animate-fade-up delay-2" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 18, color: 'var(--text-1)', marginBottom: 4 }}>Pipeline de Leads</h3>
          <div className="gold-line" />
        </div>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 28,
          fontWeight: 500,
          color: 'var(--gold)',
          lineHeight: 1,
        }}>{total}</span>
      </div>

      {/* Barra segmentada */}
      <div style={{
        display: 'flex',
        height: 8,
        borderRadius: 99,
        overflow: 'hidden',
        gap: 2,
        background: 'var(--bg-elevated)',
      }}>
        {STAGES.map(s => {
          const pct = (counts[s.key] / total) * 100
          if (pct === 0) return null
          return (
            <div key={s.key} style={{
              flex: `0 0 ${pct}%`,
              background: s.color,
              opacity: 0.85,
              transition: 'flex 0.6s cubic-bezier(0.4,0,0.2,1)',
            }} title={`${s.label}: ${counts[s.key]}`} />
          )
        })}
      </div>

      {/* Stage cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {STAGES.map((s, i) => (
          <div key={s.key}
            className="animate-fade-up"
            style={{
              animationDelay: `${i * 60 + 200}ms`,
              padding: '12px 14px',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--r-sm)',
              border: `1px solid rgba(255,255,255,0.04)`,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              transition: 'border-color 0.2s',
            }}
          >
            <div style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: s.color,
              boxShadow: `0 0 8px ${s.glow}`,
              flexShrink: 0,
            }} />
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 22,
                fontWeight: 500,
                color: 'var(--text-1)',
                lineHeight: 1,
              }}>{counts[s.key]}</div>
              <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500, marginTop: 2, letterSpacing: '0.03em' }}>
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
