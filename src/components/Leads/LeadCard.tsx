import { formatDate, formatPhone, STAGE_CONFIG } from '@/lib/utils'
import { Phone, Clock, HeadphonesIcon, MessageSquare, CalendarDays } from 'lucide-react'
import type { Lead } from '@/types'

const STAGE_COLORS: Record<string, string> = {
  'Novo Lead':   '#8B80F9',
  'Em Contato':  '#7A9AC9',
  'Agendado':    '#C9956A',
  'Atendido':    '#E8847A',
  'Convertido':  '#7EB89A',
  'Perdido':     '#6B5750',
}

export default function LeadCard({ lead }: { lead: Lead }) {
  const stage = lead.etapa_lead ? STAGE_CONFIG[lead.etapa_lead] : null
  const stageColor = lead.etapa_lead ? STAGE_COLORS[lead.etapa_lead] : 'var(--text-3)'

  return (
    <div className="card-sm" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      cursor: 'default',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{
          width: 42,
          height: 42,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${stageColor}33, ${stageColor}66)`,
          border: `1.5px solid ${stageColor}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 15,
          fontWeight: 700,
          color: stageColor,
          flexShrink: 0,
          fontFamily: 'Cormorant Garamond, serif',
        }}>
          {lead.nome?.[0]?.toUpperCase() ?? '?'}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--text-1)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            marginBottom: 4,
          }}>
            {lead.nome ?? 'Sem nome'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {stage && (
              <span style={{
                fontSize: 10,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 99,
                background: `${stageColor}18`,
                color: stageColor,
                border: `1px solid ${stageColor}30`,
                letterSpacing: '0.03em',
              }}>
                {stage.label}
              </span>
            )}
            {lead.suporte_humano && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
                fontSize: 10,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 99,
                background: 'rgba(232,132,122,0.12)',
                color: 'var(--rose)',
                border: '1px solid rgba(232,132,122,0.25)',
              }}>
                <HeadphonesIcon size={9} />
                Suporte
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
        paddingTop: 10,
        borderTop: '1px solid var(--border)',
      }}>
        {lead.numero && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--text-2)' }}>
            <Phone size={11} color="var(--text-3)" />
            {formatPhone(lead.numero)}
          </div>
        )}
        {lead.resumo_lead && (
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 7,
            fontSize: 12,
            color: 'var(--text-2)',
          }}>
            <MessageSquare size={11} color="var(--text-3)" style={{ marginTop: 2, flexShrink: 0 }} />
            <span style={{
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.5,
            }}>
              {lead.resumo_lead}
            </span>
          </div>
        )}
        {lead.data_ultima_interacao && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: 'var(--text-3)' }}>
            <Clock size={10} />
            {formatDate(lead.data_ultima_interacao)}
            {lead.hora_ultima_interacao && ` às ${lead.hora_ultima_interacao}`}
          </div>
        )}
      </div>

      {/* Agendamento */}
      {lead.data_agendamento && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 12px',
          background: 'rgba(201,149,106,0.08)',
          borderRadius: 'var(--r-sm)',
          border: '1px solid rgba(201,149,106,0.2)',
        }}>
          <CalendarDays size={12} color="var(--gold)" />
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--gold)' }}>
            {formatDate(lead.data_agendamento)}
            {lead.hora_agendamento && ` · ${lead.hora_agendamento}`}
            {lead.tipo_evento && ` · ${lead.tipo_evento}`}
          </span>
        </div>
      )}
    </div>
  )
}
