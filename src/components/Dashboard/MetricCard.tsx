import { type LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  accent: 'pink' | 'lavender' | 'peach' | 'mint'
  delay?: number
}

const accents = {
  pink:     { icon: 'var(--pink)',     bg: 'var(--pink-soft)',   border: 'var(--pink-pale)',   shadow: 'rgba(232,112,154,0.15)' },
  lavender: { icon: 'var(--lavender)', bg: 'var(--lavender-bg)', border: '#E4D9F5',            shadow: 'rgba(179,157,219,0.15)' },
  peach:    { icon: 'var(--peach)',    bg: 'var(--peach-bg)',    border: '#F8CEBA',            shadow: 'rgba(244,148,106,0.15)' },
  mint:     { icon: 'var(--mint)',     bg: 'var(--mint-bg)',     border: '#B8E8D8',            shadow: 'rgba(93,191,160,0.15)'  },
}

export default function MetricCard({ title, value, subtitle, icon: Icon, accent, delay = 0 }: MetricCardProps) {
  const a = accents[accent]

  return (
    <div className="animate-fade-up" style={{
      animationDelay: `${delay}ms`,
      background: 'var(--surface)',
      border: `1px solid ${a.border}`,
      borderRadius: 'var(--r-lg)',
      padding: '22px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      position: 'relative',
      overflow: 'hidden',
      boxShadow: `0 4px 20px ${a.shadow}`,
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}>
      {/* Blob de fundo */}
      <div style={{
        position: 'absolute',
        top: -30,
        right: -30,
        width: 110,
        height: 110,
        borderRadius: '50%',
        background: a.bg,
        opacity: 0.7,
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-2)', letterSpacing: '0.03em' }}>
          {title}
        </span>
        <div style={{
          width: 38, height: 38, borderRadius: 11,
          background: a.bg,
          border: `1px solid ${a.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={17} color={a.icon} strokeWidth={2} />
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 44,
          fontWeight: 600,
          color: 'var(--text-1)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 5, fontWeight: 500 }}>
            {subtitle}
          </div>
        )}
        <div style={{
          marginTop: 14, height: 3, width: 28,
          background: `linear-gradient(90deg, ${a.icon}, transparent)`,
          borderRadius: 99,
        }} />
      </div>
    </div>
  )
}
