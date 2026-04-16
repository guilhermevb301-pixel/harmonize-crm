import { type LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  accent: 'gold' | 'rose' | 'blush' | 'info'
  delay?: number
}

const accentMap = {
  gold:  { icon: 'var(--gold)',    bg: 'rgba(201,149,106,0.12)', glow: 'rgba(201,149,106,0.2)',  border: 'rgba(201,149,106,0.25)' },
  rose:  { icon: 'var(--rose)',    bg: 'rgba(232,132,122,0.12)', glow: 'rgba(232,132,122,0.18)', border: 'rgba(232,132,122,0.25)' },
  blush: { icon: 'var(--blush)',   bg: 'rgba(212,132,156,0.12)', glow: 'rgba(212,132,156,0.18)', border: 'rgba(212,132,156,0.25)' },
  info:  { icon: 'var(--success)', bg: 'rgba(126,184,154,0.12)', glow: 'rgba(126,184,154,0.18)', border: 'rgba(126,184,154,0.25)' },
}

export default function MetricCard({ title, value, subtitle, icon: Icon, accent, delay = 0 }: MetricCardProps) {
  const a = accentMap[accent]

  return (
    <div
      className="animate-fade-up"
      style={{
        animationDelay: `${delay}ms`,
        background: 'var(--bg-card)',
        border: `1px solid ${a.border}`,
        borderRadius: 'var(--r-lg)',
        padding: '22px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'default',
      }}
    >
      {/* Glow de fundo */}
      <div style={{
        position: 'absolute',
        top: -20,
        right: -20,
        width: 100,
        height: 100,
        borderRadius: '50%',
        background: a.glow,
        filter: 'blur(30px)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <span style={{
          fontSize: 12,
          fontWeight: 500,
          color: 'var(--text-2)',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          {title}
        </span>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: a.bg,
          border: `1px solid ${a.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Icon size={16} color={a.icon} strokeWidth={2} />
        </div>
      </div>

      {/* Value */}
      <div style={{ position: 'relative' }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 42,
          fontWeight: 600,
          color: 'var(--text-1)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6, fontWeight: 500 }}>
            {subtitle}
          </div>
        )}
        {/* Gold line */}
        <div style={{
          marginTop: 14,
          height: 2,
          width: 32,
          background: `linear-gradient(90deg, ${a.icon}, transparent)`,
          borderRadius: 99,
        }} />
      </div>
    </div>
  )
}
