import { supabase } from '@/lib/supabase'
import { formatDate, formatPhone } from '@/lib/utils'
import { Clock, Phone, HeadphonesIcon, CalendarDays } from 'lucide-react'
import type { Lead } from '@/types'

export const revalidate = 0

async function getAppointments(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads').select('*')
    .not('data_agendamento', 'is', null)
    .order('data_agendamento', { ascending: true })
    .order('hora_agendamento', { ascending: true })
  if (error) { console.error(error); return [] }
  return data as Lead[]
}

function groupByDate(leads: Lead[]): Record<string, Lead[]> {
  return leads.reduce((acc, l) => {
    const k = l.data_agendamento ?? 'Sem data'
    if (!acc[k]) acc[k] = []
    acc[k].push(l)
    return acc
  }, {} as Record<string, Lead[]>)
}

const AVATAR_COLORS = ['#C9956A','#E8847A','#D4849C','#8B80F9','#7EB89A']

export default async function AgendamentosPage() {
  const appointments = await getAppointments()
  const grouped = groupByDate(appointments)
  const dateKeys = Object.keys(grouped)
  const today = new Date().toISOString().split('T')[0]
  const todayCount = grouped[today]?.length ?? 0

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '40px 36px 32px',
        borderBottom: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: 0,
          width: 250, height: 250, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,149,106,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="animate-fade-up" style={{
          fontSize: 11, fontWeight: 600, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8,
        }}>
          Agenda
        </div>
        <h1 className="animate-fade-up delay-1 font-display" style={{
          fontSize: 36, fontWeight: 500, color: 'var(--text-1)', marginBottom: 6,
        }}>
          Agendamentos
        </h1>
        <p className="animate-fade-up delay-2" style={{ fontSize: 13, color: 'var(--text-2)' }}>
          {appointments.length} agendamento{appointments.length !== 1 ? 's' : ''}
          {todayCount > 0 && <span style={{ color: 'var(--gold)', marginLeft: 8 }}>· {todayCount} hoje ✦</span>}
        </p>
      </div>

      <div style={{ padding: '32px 36px', maxWidth: 860 }}>
        {appointments.length === 0 ? (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: '80px 0', gap: 12,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CalendarDays size={24} color="var(--text-3)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)', fontFamily: 'Cormorant Garamond, serif' }}>
              Nenhum agendamento
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
              Os agendamentos do Baserow aparecerão aqui
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {dateKeys.map((dateKey, di) => {
              const isToday = dateKey === today
              const dayLeads = grouped[dateKey]

              return (
                <div key={dateKey} className="animate-fade-up" style={{ animationDelay: `${di * 80}ms` }}>
                  {/* Date header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16,
                  }}>
                    <div style={{
                      padding: '4px 14px',
                      borderRadius: 99,
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      background: isToday
                        ? 'linear-gradient(135deg, var(--gold), var(--rose))'
                        : 'var(--bg-card)',
                      color: isToday ? 'var(--bg-base)' : 'var(--text-2)',
                      border: isToday ? 'none' : '1px solid var(--border)',
                      boxShadow: isToday ? '0 4px 16px var(--gold-glow)' : 'none',
                    }}>
                      {isToday ? '✦ Hoje' : formatDate(dateKey === 'Sem data' ? null : dateKey)}
                    </div>
                    <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                    <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>
                      {dayLeads.length}
                    </span>
                  </div>

                  {/* Cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {dayLeads.map((lead, i) => {
                      const avatarColor = AVATAR_COLORS[i % AVATAR_COLORS.length]
                      return (
                        <div key={lead.id} style={{
                          display: 'flex', alignItems: 'center', gap: 16,
                          padding: '14px 18px',
                          background: 'var(--bg-card)',
                          borderRadius: 'var(--r-md)',
                          border: `1px solid ${isToday ? 'rgba(201,149,106,0.2)' : 'var(--border)'}`,
                          borderLeft: `3px solid ${isToday ? 'var(--gold)' : 'var(--bg-elevated)'}`,
                          transition: 'transform 0.2s, border-color 0.2s',
                        }}>
                          {/* Horário */}
                          <div style={{ minWidth: 52, textAlign: 'center' }}>
                            {lead.hora_agendamento ? (
                              <div style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontSize: 18,
                                fontWeight: 600,
                                color: isToday ? 'var(--gold)' : 'var(--text-2)',
                                lineHeight: 1,
                              }}>
                                {lead.hora_agendamento}
                              </div>
                            ) : (
                              <Clock size={14} color="var(--text-3)" />
                            )}
                          </div>

                          <div style={{ width: 1, height: 44, background: 'var(--border)' }} />

                          {/* Avatar */}
                          <div style={{
                            width: 38, height: 38, borderRadius: '50%',
                            background: `${avatarColor}33`,
                            border: `1.5px solid ${avatarColor}55`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 14, fontWeight: 700,
                            color: avatarColor,
                            flexShrink: 0,
                            fontFamily: 'Cormorant Garamond, serif',
                          }}>
                            {lead.nome?.[0]?.toUpperCase() ?? '?'}
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)', marginBottom: 3 }}>
                              {lead.nome ?? 'Sem nome'}
                            </div>
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                              {lead.tipo_evento && (
                                <span style={{ fontSize: 11, color: 'var(--text-2)', fontWeight: 500 }}>
                                  {lead.tipo_evento}
                                </span>
                              )}
                              {lead.numero && (
                                <span style={{
                                  display: 'flex', alignItems: 'center', gap: 4,
                                  fontSize: 11, color: 'var(--text-3)',
                                }}>
                                  <Phone size={10} />
                                  {formatPhone(lead.numero)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Tags */}
                          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                            {lead.suporte_humano && (
                              <span style={{
                                display: 'flex', alignItems: 'center', gap: 4,
                                fontSize: 10, fontWeight: 600,
                                color: 'var(--rose)',
                                background: 'rgba(232,132,122,0.1)',
                                padding: '3px 9px', borderRadius: 99,
                                border: '1px solid rgba(232,132,122,0.2)',
                              }}>
                                <HeadphonesIcon size={9} />
                                Suporte
                              </span>
                            )}
                            {lead.id_agendamento && (
                              <span style={{
                                fontSize: 10, color: 'var(--text-3)',
                                background: 'var(--bg-surface)',
                                padding: '3px 9px', borderRadius: 99,
                                border: '1px solid var(--border)',
                              }}>
                                #{lead.id_agendamento}
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
