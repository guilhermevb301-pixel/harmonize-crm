import { STAGE_CONFIG, formatDate, formatPhone } from '@/lib/utils'
import type { Lead } from '@/types'
import Link from 'next/link'
import { HeadphonesIcon } from 'lucide-react'

interface Props { leads: Lead[] }

export default function RecentLeads({ leads }: Props) {
  return (
    <div className="card animate-fade-up delay-4" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 16, color: 'var(--text-1)' }}>Leads Recentes</h3>
          <div className="pink-line" />
        </div>
        <Link href="/leads" style={{
          fontSize: 11, color: 'var(--pink)', fontWeight: 600,
          textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>Ver todos →</Link>
      </div>

      {leads.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--text-3)', fontSize: 12 }}>
          Nenhum lead ainda
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {leads.map((lead, i) => {
            const stage = lead.etapa_lead ? STAGE_CONFIG[lead.etapa_lead] : null
            return (
              <div key={lead.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 0',
                borderBottom: i < leads.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--pink-pale), var(--pink-light))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: 'var(--pink-deep)', flexShrink: 0,
                }}>
                  {lead.nome?.[0]?.toUpperCase() ?? '?'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {lead.nome ?? '—'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>
                    {formatPhone(lead.numero)}
                  </div>
                </div>

                {stage && (
                  <span style={{
                    fontSize: 10, fontWeight: 600,
                    padding: '3px 9px', borderRadius: 99,
                    background: stage.bg, color: stage.color,
                    border: `1px solid ${stage.color}33`,
                    flexShrink: 0,
                  }}>{stage.label}</span>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  {lead.suporte_humano && <HeadphonesIcon size={12} color="var(--peach)" />}
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>
                    {formatDate(lead.data_cadastro)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
