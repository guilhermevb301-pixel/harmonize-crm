import { supabase } from '@/lib/supabase'
import LeadCard from '@/components/Leads/LeadCard'
import LeadsFilters from '@/components/Leads/LeadsFilters'
import { Users } from 'lucide-react'
import type { Lead, LeadStage } from '@/types'
import { Suspense } from 'react'

export const revalidate = 0

async function getLeads(etapa?: string, q?: string): Promise<Lead[]> {
  let query = supabase.from('leads').select('*').order('created_at', { ascending: false })
  if (etapa && etapa !== 'all') query = query.eq('etapa_lead', etapa)
  if (q) query = query.ilike('nome', `%${q}%`)
  const { data, error } = await query
  if (error) { console.error(error); return [] }
  return data as Lead[]
}

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ etapa?: string; q?: string }>
}) {
  const { etapa, q } = await searchParams
  const leads = await getLeads(etapa, q)

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '40px 36px 32px',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: 0,
          width: 250, height: 250, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,132,122,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="animate-fade-up" style={{
          fontSize: 11, fontWeight: 600, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8,
        }}>
          Gestão
        </div>
        <h1 className="animate-fade-up delay-1 font-display" style={{
          fontSize: 36, fontWeight: 500, color: 'var(--text-1)', marginBottom: 6,
        }}>
          Leads
        </h1>
        <p className="animate-fade-up delay-2" style={{ fontSize: 13, color: 'var(--text-2)' }}>
          {leads.length} {leads.length === 1 ? 'lead encontrado' : 'leads encontrados'}
          {(etapa || q) && ' com os filtros aplicados'}
        </p>
      </div>

      <div style={{ padding: '28px 36px' }}>
        {/* Filtros */}
        <div style={{ marginBottom: 24 }}>
          <Suspense fallback={null}>
            <LeadsFilters />
          </Suspense>
        </div>

        {/* Grid */}
        {leads.length === 0 ? (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: '80px 0', gap: 12,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Users size={24} color="var(--text-3)" strokeWidth={1.5} />
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)', fontFamily: 'Cormorant Garamond, serif' }}>
              Nenhum lead encontrado
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
              {etapa || q ? 'Tente remover os filtros' : 'Os leads do Baserow aparecerão aqui automaticamente'}
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: 14,
          }}>
            {leads.map((lead, i) => (
              <div key={lead.id} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
                <LeadCard lead={lead} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
