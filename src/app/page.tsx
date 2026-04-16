import { supabase } from '@/lib/supabase'
import MetricCard from '@/components/Dashboard/MetricCard'
import PipelineBar from '@/components/Dashboard/PipelineBar'
import TodayAppointments from '@/components/Dashboard/TodayAppointments'
import RecentLeads from '@/components/Dashboard/RecentLeads'
import { Users, CalendarDays, HeadphonesIcon, TrendingUp } from 'lucide-react'
import type { Lead } from '@/types'

export const revalidate = 0

async function getLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) { console.error(error); return [] }
  return data as Lead[]
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

export default async function DashboardPage() {
  const leads = await getLeads()
  const today = getTodayStr()

  const todayAppointments = leads.filter(l => l.data_agendamento === today)
  const humanSupport      = leads.filter(l => l.suporte_humano)
  const converted         = leads.filter(l => l.etapa_lead === 'Convertido')
  const recentLeads       = leads.slice(0, 8)
  const conversionRate    = leads.length > 0 ? Math.round((converted.length / leads.length) * 100) : 0

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'

  const monthName = new Date().toLocaleDateString('pt-BR', { month: 'long' })
  const dayName   = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric' })

  return (
    <div style={{ padding: '0', minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{
        position: 'relative',
        padding: '40px 36px 36px',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        {/* Glow de fundo */}
        <div style={{
          position: 'absolute',
          top: -60,
          right: -40,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,149,106,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: -80,
          left: 40,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,132,122,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative' }}>
          <div className="animate-fade-up" style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: 8,
          }}>
            {dayName} · {monthName}
          </div>

          <h1 className="animate-fade-up delay-1 font-display" style={{
            fontSize: 38,
            fontWeight: 500,
            color: 'var(--text-1)',
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
            marginBottom: 8,
          }}>
            {greeting},<br />
            <span className="text-gradient">Harmonize</span>
          </h1>

          <p className="animate-fade-up delay-2" style={{
            fontSize: 13,
            color: 'var(--text-2)',
            fontWeight: 400,
          }}>
            {leads.length > 0
              ? `${leads.length} leads no sistema · ${todayAppointments.length} agendamento${todayAppointments.length !== 1 ? 's' : ''} hoje`
              : 'Configure o webhook do Baserow para sincronizar os leads'}
          </p>
        </div>
      </div>

      <div style={{ padding: '32px 36px', maxWidth: 1280 }}>
        {/* Métricas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 14,
          marginBottom: 24,
        }}>
          <MetricCard title="Total de Leads"       value={leads.length}         subtitle="todos os tempos"         icon={Users}          accent="gold"  delay={0} />
          <MetricCard title="Agendamentos Hoje"     value={todayAppointments.length} subtitle={today}              icon={CalendarDays}   accent="rose"  delay={80} />
          <MetricCard title="Suporte Pendente"      value={humanSupport.length}  subtitle="aguardando atendimento" icon={HeadphonesIcon} accent="blush" delay={160} />
          <MetricCard title="Taxa de Conversão"     value={`${conversionRate}%`} subtitle={`${converted.length} convertidos`} icon={TrendingUp} accent="info" delay={240} />
        </div>

        {/* Pipeline */}
        <div style={{ marginBottom: 24 }}>
          <PipelineBar leads={leads} />
        </div>

        {/* Grid inferior */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '340px 1fr',
          gap: 16,
          alignItems: 'start',
        }}>
          <TodayAppointments appointments={todayAppointments} />
          <RecentLeads leads={recentLeads} />
        </div>
      </div>
    </div>
  )
}
