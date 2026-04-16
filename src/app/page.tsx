import { supabase } from '@/lib/supabase'
import MetricCard from '@/components/Dashboard/MetricCard'
import PipelineBar from '@/components/Dashboard/PipelineBar'
import PipelineDonut from '@/components/Dashboard/PipelineDonut'
import LeadsAreaChart from '@/components/Dashboard/LeadsAreaChart'
import TodayAppointments from '@/components/Dashboard/TodayAppointments'
import RecentLeads from '@/components/Dashboard/RecentLeads'
import { Users, CalendarDays, HeadphonesIcon, TrendingUp } from 'lucide-react'
import type { Lead } from '@/types'

export const revalidate = 0

async function getLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads').select('*').order('created_at', { ascending: false })
  if (error) { console.error(error); return [] }
  return data as Lead[]
}

export default async function DashboardPage() {
  const leads = await getLeads()
  const today = new Date().toISOString().split('T')[0]

  const todayAppts   = leads.filter(l => l.data_agendamento === today)
  const support      = leads.filter(l => l.suporte_humano)
  const converted    = leads.filter(l => l.etapa_lead === 'Convertido')
  const recentLeads  = leads.slice(0, 8)
  const conversion   = leads.length > 0 ? Math.round((converted.length / leads.length) * 100) : 0

  const hour     = new Date().getHours()
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'
  const dayName  = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{
        padding: '36px 36px 32px',
        borderBottom: '1px solid var(--border)',
        background: 'linear-gradient(135deg, var(--surface) 0%, var(--pink-soft) 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Blobs decorativos */}
        <div style={{
          position: 'absolute', top: -40, right: -20,
          width: 220, height: 220, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,112,154,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: 60,
          width: 160, height: 160, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(179,157,219,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative' }}>
          <div className="animate-fade-up" style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--pink)', marginBottom: 8,
          }}>{dayName}</div>

          <h1 className="animate-fade-up delay-1 font-display" style={{
            fontSize: 36, fontWeight: 500,
            color: 'var(--text-1)', lineHeight: 1.15, marginBottom: 8,
          }}>
            {greeting}, <span className="text-gradient">Harmonize</span> ✨
          </h1>

          <p className="animate-fade-up delay-2" style={{ fontSize: 13, color: 'var(--text-2)' }}>
            {leads.length > 0
              ? `${leads.length} leads · ${todayAppts.length} agendamento${todayAppts.length !== 1 ? 's' : ''} hoje · ${conversion}% de conversão`
              : 'Configure o webhook do Baserow para sincronizar os leads'}
          </p>
        </div>
      </div>

      <div style={{ padding: '28px 36px', maxWidth: 1300 }}>

        {/* Métricas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 14, marginBottom: 24,
        }}>
          <MetricCard title="Total de Leads"    value={leads.length}        subtitle="todos os tempos"         icon={Users}          accent="pink"     delay={0} />
          <MetricCard title="Agendamentos Hoje" value={todayAppts.length}   subtitle={today}                   icon={CalendarDays}   accent="lavender" delay={80} />
          <MetricCard title="Suporte Pendente"  value={support.length}      subtitle="aguardando atendimento"  icon={HeadphonesIcon} accent="peach"    delay={160} />
          <MetricCard title="Conversão"         value={`${conversion}%`}    subtitle={`${converted.length} convertidos`} icon={TrendingUp} accent="mint" delay={240} />
        </div>

        {/* Linha de gráficos */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16, marginBottom: 20,
        }}>
          {/* Gráfico de área — cadastros */}
          <div className="card animate-fade-up delay-3">
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: 16, color: 'var(--text-1)' }}>Novos Leads</h3>
                  <div className="pink-line" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Últimos 14 dias</span>
              </div>
            </div>
            <LeadsAreaChart leads={leads} />
          </div>

          {/* Donut — pipeline */}
          <div className="card animate-fade-up delay-4">
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, color: 'var(--text-1)' }}>Pipeline</h3>
              <div className="pink-line" />
            </div>
            <PipelineDonut leads={leads} />
          </div>
        </div>

        {/* Barra de etapas */}
        <div className="card animate-fade-up delay-3" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 16, color: 'var(--text-1)' }}>Distribuição por Etapa</h3>
              <div className="pink-line" />
            </div>
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 26, fontWeight: 500,
              color: 'var(--pink)', lineHeight: 1,
            }}>{leads.length}</span>
          </div>
          <PipelineBar leads={leads} />
        </div>

        {/* Grid inferior */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '340px 1fr',
          gap: 16, alignItems: 'start',
        }}>
          <TodayAppointments appointments={todayAppts} />
          <RecentLeads leads={recentLeads} />
        </div>
      </div>
    </div>
  )
}
