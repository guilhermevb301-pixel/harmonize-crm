'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import type { Lead } from '@/types'
import { format, parseISO, subDays, startOfDay } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface Props { leads: Lead[] }

export default function LeadsAreaChart({ leads }: Props) {
  // Agrupa leads dos últimos 14 dias
  const today = startOfDay(new Date())
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = subDays(today, 13 - i)
    const key = format(d, 'yyyy-MM-dd')
    const label = format(d, 'dd/MM')
    const count = leads.filter(l => l.data_cadastro === key).length
    return { label, count, key }
  })

  const hasData = days.some(d => d.count > 0)

  if (!hasData) return (
    <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-3)', fontSize: 12 }}>
      Nenhum lead cadastrado nos últimos 14 dias
    </div>
  )

  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={days} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
        <defs>
          <linearGradient id="pinkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8709A" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#E8709A" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'DM Sans' }}
          axisLine={false}
          tickLine={false}
          interval={2}
        />
        <YAxis
          tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'DM Sans' }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            fontSize: 12,
            boxShadow: '0 4px 16px rgba(180,80,120,0.1)',
            fontFamily: 'DM Sans',
          }}
          formatter={(v) => [`${v} lead${Number(v) !== 1 ? 's' : ''}`, 'Cadastros']}
          labelStyle={{ color: 'var(--text-2)', marginBottom: 4 }}
        />
        <Area
          type="monotone"
          dataKey="count"
          stroke="var(--pink)"
          strokeWidth={2.5}
          fill="url(#pinkGrad)"
          dot={{ fill: 'var(--pink)', strokeWidth: 0, r: 3 }}
          activeDot={{ fill: 'var(--pink)', r: 5, strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
