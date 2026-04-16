import { Clock, CalendarDays, Phone } from 'lucide-react'
import { formatPhone } from '@/lib/utils'
import type { Lead } from '@/types'
import Link from 'next/link'

interface Props { appointments: Lead[] }

const AVATAR_GRADIENTS = [
  ['#F4A7C3','#E8709A'],['#B39DDB','#9B80D4'],
  ['#6AABF4','#4A8FD4'],['#5DBFA0','#3DA080'],['#F4946A','#D4744A'],
]

export default function TodayAppointments({ appointments }: Props) {
  return (
    <div className="card animate-fade-up delay-5" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 16, color: 'var(--text-1)' }}>Hoje</h3>
          <div className="pink-line" />
        </div>
        <Link href="/agendamentos" style={{
          fontSize: 11, color: 'var(--pink)', fontWeight: 600,
          textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>Ver todos →</Link>
      </div>

      {appointments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'var(--pink-soft)', border: '1px solid var(--pink-pale)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CalendarDays size={20} color="var(--pink-light)" strokeWidth={1.5} />
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Sem agendamentos hoje</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {appointments.map((lead, i) => {
            const [c1, c2] = AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
            return (
              <div key={lead.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 13px',
                background: 'var(--surface-2)',
                borderRadius: 10,
                border: '1px solid var(--border)',
                transition: 'border-color 0.15s',
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${c1}, ${c2})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: 'white', flexShrink: 0,
                  boxShadow: `0 3px 8px ${c2}55`,
                }}>
                  {lead.nome?.[0]?.toUpperCase() ?? '?'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {lead.nome ?? 'Sem nome'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, display: 'flex', gap: 6 }}>
                    {lead.tipo_evento && <span>{lead.tipo_evento}</span>}
                    {lead.numero && <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Phone size={9} />{formatPhone(lead.numero)}</span>}
                  </div>
                </div>

                {lead.hora_agendamento && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: 'var(--pink)', flexShrink: 0 }}>
                    <Clock size={11} />{lead.hora_agendamento}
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
