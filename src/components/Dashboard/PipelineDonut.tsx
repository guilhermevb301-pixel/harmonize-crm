'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { Lead, LeadStage } from '@/types'

const STAGES: { key: LeadStage; label: string; color: string }[] = [
  { key: 'Novo Lead',   label: 'Novo Lead',   color: '#B39DDB' },
  { key: 'Em Contato',  label: 'Em Contato',  color: '#6AABF4' },
  { key: 'Agendado',    label: 'Agendado',    color: '#F4A7C3' },
  { key: 'Atendido',    label: 'Atendido',    color: '#E8709A' },
  { key: 'Convertido',  label: 'Convertido',  color: '#5DBFA0' },
  { key: 'Perdido',     label: 'Perdido',     color: '#E8C0C8' },
]

interface Props { leads: Lead[] }

export default function PipelineDonut({ leads }: Props) {
  const data = STAGES
    .map(s => ({ ...s, value: leads.filter(l => l.etapa_lead === s.key).length }))
    .filter(s => s.value > 0)

  const total = leads.length

  if (total === 0) return (
    <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-3)', fontSize: 12 }}>
      Nenhum lead ainda
    </div>
  )

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      {/* Donut */}
      <div style={{ width: 160, height: 160, flexShrink: 0, position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={52} outerRadius={72}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                fontSize: 12,
                boxShadow: '0 4px 16px rgba(180,80,120,0.1)',
              }}
              formatter={(value, name) => [`${value} leads`, name as string]}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Centro */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 28, fontWeight: 600,
            color: 'var(--text-1)', lineHeight: 1,
          }}>{total}</div>
          <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500, marginTop: 2 }}>leads</div>
        </div>
      </div>

      {/* Legenda */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {data.map(s => (
          <div key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: s.color, flexShrink: 0,
            }} />
            <span style={{ fontSize: 12, color: 'var(--text-2)', flex: 1 }}>{s.label}</span>
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 17, fontWeight: 600,
              color: 'var(--text-1)',
            }}>{s.value}</span>
            <span style={{ fontSize: 10, color: 'var(--text-3)', width: 30, textAlign: 'right' }}>
              {Math.round((s.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
