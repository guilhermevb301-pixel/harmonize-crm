'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { Search, X } from 'lucide-react'
import type { LeadStage } from '@/types'

const STAGES: { key: LeadStage | 'all'; label: string }[] = [
  { key: 'all',         label: 'Todos' },
  { key: 'Novo Lead',   label: 'Novo Lead' },
  { key: 'Em Contato',  label: 'Em Contato' },
  { key: 'Agendado',    label: 'Agendado' },
  { key: 'Atendido',    label: 'Atendido' },
  { key: 'Convertido',  label: 'Convertido' },
  { key: 'Perdido',     label: 'Perdido' },
]

export default function LeadsFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentStage  = searchParams.get('etapa') ?? 'all'
  const currentSearch = searchParams.get('q') ?? ''

  const update = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    value && value !== 'all' ? params.set(key, value) : params.delete(key)
    router.push(`${pathname}?${params.toString()}`)
  }, [pathname, router, searchParams])

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r-sm)',
        padding: '9px 14px',
        flex: '1 1 200px', maxWidth: 260,
        transition: 'border-color 0.2s',
      }}>
        <Search size={13} color="var(--text-3)" />
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={currentSearch}
          onChange={e => update('q', e.target.value)}
          style={{
            border: 'none', outline: 'none',
            background: 'transparent',
            fontSize: 13, color: 'var(--text-1)',
            flex: 1, minWidth: 0,
            fontFamily: 'DM Sans, sans-serif',
          }}
        />
        {currentSearch && (
          <button onClick={() => update('q', '')} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0,
          }}>
            <X size={12} color="var(--text-3)" />
          </button>
        )}
      </div>

      {/* Stage filters */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {STAGES.map(({ key, label }) => {
          const active = currentStage === key
          return (
            <button key={key} onClick={() => update('etapa', key)} style={{
              padding: '6px 14px',
              borderRadius: 99,
              fontSize: 12,
              fontWeight: active ? 600 : 400,
              border: active ? '1px solid var(--gold-border-strong)' : '1px solid var(--border)',
              background: active ? 'rgba(201,149,106,0.12)' : 'var(--bg-card)',
              color: active ? 'var(--gold-light)' : 'var(--text-2)',
              cursor: 'pointer',
              transition: 'all 0.15s',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
