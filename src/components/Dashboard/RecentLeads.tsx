import { STAGE_CONFIG, formatDate, formatPhone } from '@/lib/utils'
import type { Lead } from '@/types'
import Link from 'next/link'
import { HeadphonesIcon } from 'lucide-react'

interface RecentLeadsProps {
  leads: Lead[]
}

export default function RecentLeads({ leads }: RecentLeadsProps) {
  return (
    <div className="card animate-fade-up delay-3" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: 18, color: 'var(--text-1)', marginBottom: 4 }}>Leads Recentes</h3>
          <div className="gold-line" />
        </div>
        <Link href="/leads" style={{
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

      {leads.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-3)', fontSize: 12 }}>
          Nenhum lead ainda
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {leads.map((lead, i) => {
            const stage = lead.etapa_lead ? STAGE_CONFIG[lead.etapa_lead] : null
            return (
              <div key={lead.id}
                className="animate-fade-up"
                style={{
                  animationDelay: `${i * 60 + 300}ms`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 0',
                  borderBottom: i < leads.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.15s',
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--bg-base)',
                  flexShrink: 0,
                }}>
                  {lead.nome?.[0]?.toUpperCase() ?? '?'}
                </div>

                {/* Nome + telefone */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {lead.nome ?? '—'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>
                    {formatPhone(lead.numero)}
                  </div>
                </div>

                {/* Etapa */}
                {stage && (
                  <span style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-2)',
                    letterSpacing: '0.02em',
                    flexShrink: 0,
                  }}>
                    {stage.label}
                  </span>
                )}

                {/* Data + suporte */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  {lead.suporte_humano && (
                    <HeadphonesIcon size={12} color="var(--rose)" />
                  )}
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }}>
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
