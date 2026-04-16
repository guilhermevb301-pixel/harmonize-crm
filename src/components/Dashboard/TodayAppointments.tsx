import { Clock, CalendarDays, Phone } from 'lucide-react'
import { formatPhone } from '@/lib/utils'
import type { Lead } from '@/types'
import Link from 'next/link'

interface TodayAppointmentsProps {
  appointments: Lead[]
}

const AVATAR_COLORS = [
  ['#C9956A', '#E8C5A8'],
  ['#E8847A', '#F5B8B4'],
  ['#D4849C', '#EAB8CA'],
  ['#8B80F9', '#C4BFFF'],
  ['#7EB89A', '#B8E0CE'],
]

export default function TodayAppointments({ appointments }: TodayAppointmentsProps) {
  return (
    <div className="card animate-fade-up delay-4" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 18, color: 'var(--text-1)', marginBottom: 4 }}>Hoje</h3>
          <div className="gold-line" />
        </div>
        <Link href="/agendamentos" style={{
          fontSize: 11,
          color: 'var(--gold)',
          fontWeight: 600,
          textDecoration: 'none',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          Ver todos →
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}>
          <CalendarDays size={28} color="var(--text-3)" strokeWidth={1.5} />
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Sem agendamentos hoje</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {appointments.map((lead, i) => {
            const [c1, c2] = AVATAR_COLORS[i % AVATAR_COLORS.length]
            return (
              <div key={lead.id}
                className="animate-fade-up"
                style={{
                  animationDelay: `${i * 80 + 400}ms`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 14px',
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--border)',
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${c1}, ${c2})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--bg-base)',
                  flexShrink: 0,
                  fontFamily: 'DM Sans, sans-serif',
                }}>
                  {lead.nome?.[0]?.toUpperCase() ?? '?'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {lead.nome ?? 'Sem nome'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, display: 'flex', gap: 8 }}>
                    {lead.tipo_evento && <span>{lead.tipo_evento}</span>}
                    {lead.numero && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Phone size={9} />
                        {formatPhone(lead.numero)}
                      </span>
                    )}
                  </div>
                </div>

                {lead.hora_agendamento && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--gold)',
                    flexShrink: 0,
                    fontVariantNumeric: 'tabular-nums',
                  }}>
                    <Clock size={11} />
                    {lead.hora_agendamento}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
