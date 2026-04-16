import { supabase } from '@/lib/supabase'
import { formatDate, formatPhone } from '@/lib/utils'
import { HeadphonesIcon, Phone, Clock, MessageSquare } from 'lucide-react'
import type { Lead } from '@/types'

export const revalidate = 0

async function getSupportLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads').select('*')
    .eq('suporte_humano', true)
    .order('data_ultima_interacao', { ascending: false })
  if (error) { console.error(error); return [] }
  return data as Lead[]
}

export default async function SuportePage() {
  const leads = await getSupportLeads()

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
          background: 'radial-gradient(circle, rgba(212,132,156,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="animate-fade-up" style={{
          fontSize: 11, fontWeight: 600, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8,
        }}>
          Atendimento
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h1 className="animate-fade-up delay-1 font-display" style={{
            fontSize: 36, fontWeight: 500, color: 'var(--text-1)',
          }}>
            Suporte Humano
          </h1>
          {leads.length > 0 && (
            <span className="pulse-gold animate-fade-up delay-2" style={{
              padding: '3px 10px',
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 700,
              background: 'rgba(232,132,122,0.15)',
              color: 'var(--rose)',
              border: '1px solid rgba(232,132,122,0.3)',
            }}>
              {leads.length}
            </span>
          )}
        </div>

        <p className="animate-fade-up delay-2" style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 6 }}>
          Leads aguardando atendimento humano
        </p>
      </div>

      <div style={{ padding: '32px 36px', maxWidth: 860 }}>
        {leads.length === 0 ? (
          <div className="card animate-fade-up" style={{
            textAlign: 'center', padding: '64px 32px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'rgba(126,184,154,0.1)',
              border: '1px solid rgba(126,184,154,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <HeadphonesIcon size={24} color="var(--success)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-2)', fontFamily: 'Cormorant Garamond, serif' }}>
              Tudo em dia
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', maxWidth: 280, lineHeight: 1.6 }}>
              Quando um lead solicitar suporte humano no Baserow, ele aparecerá aqui
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {leads.map((lead, i) => (
              <div key={lead.id}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '16px 20px',
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--r-md)',
                  border: '1px solid rgba(232,132,122,0.15)',
                  borderLeft: '3px solid var(--rose)',
                  transition: 'transform 0.2s',
                }}>
                  {/* Avatar */}
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: 'rgba(232,132,122,0.12)',
                    border: '1.5px solid rgba(232,132,122,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, fontWeight: 600,
                    color: 'var(--rose)',
                    flexShrink: 0,
                    fontFamily: 'Cormorant Garamond, serif',
                  }}>
                    {lead.nome?.[0]?.toUpperCase() ?? '?'}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)', marginBottom: 4 }}>
                      {lead.nome ?? 'Sem nome'}
                    </div>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      {lead.numero && (
                        <span style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          fontSize: 12, color: 'var(--text-2)',
                        }}>
                          <Phone size={11} />
                          {formatPhone(lead.numero)}
                        </span>
                      )}
                      {lead.data_ultima_interacao && (
                        <span style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          fontSize: 11, color: 'var(--text-3)',
                        }}>
                          <Clock size={10} />
                          {formatDate(lead.data_ultima_interacao)}
                        </span>
                      )}
                    </div>
                    {lead.resumo_lead && (
                      <div style={{
                        display: 'flex', alignItems: 'flex-start', gap: 7,
                        marginTop: 8, fontSize: 12, color: 'var(--text-2)',
                        lineHeight: 1.5,
                      }}>
                        <MessageSquare size={11} color="var(--text-3)" style={{ marginTop: 2, flexShrink: 0 }} />
                        {lead.resumo_lead}
                      </div>
                    )}
                  </div>

                  {lead.etapa_lead && (
                    <span style={{
                      fontSize: 11, fontWeight: 600,
                      color: 'var(--text-2)',
                      background: 'var(--bg-surface)',
                      padding: '4px 12px', borderRadius: 99,
                      border: '1px solid var(--border)',
                      flexShrink: 0,
                    }}>
                      {lead.etapa_lead}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
