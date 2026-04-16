import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import type { BaserowWebhookPayload, BaserowRow, Lead } from '@/types'

function mapRowToLead(row: BaserowRow): Omit<Lead, 'id' | 'created_at' | 'updated_at'> {
  const etapa = row['Etapa do Lead']
  return {
    baserow_id:             row.id,
    nome:                   row.Nome ?? null,
    numero:                 row['Número'] ?? null,
    resumo_lead:            row['Resumo do Lead'] ?? null,
    data_cadastro:          row['Data de Cadastro'] ?? null,
    data_ultima_interacao:  row['Data última interação'] ?? null,
    hora_ultima_interacao:  row['Hora última interação'] ?? null,
    etapa_lead:             etapa && typeof etapa === 'object' ? (etapa.value as Lead['etapa_lead']) : null,
    suporte_humano:         row['Suporte Humano'] ?? false,
    id_agendamento:         row['ID do agendamento'] ?? null,
    data_agendamento:       row['Data do agendamento'] ?? null,
    hora_agendamento:       row['Hora do agendamento'] ?? null,
    tipo_evento:            row['Tipo de Evento'] ?? null,
  }
}

export async function POST(req: NextRequest) {
  let payload: BaserowWebhookPayload
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { event_type, items } = payload

  if (!items || items.length === 0) {
    return NextResponse.json({ ok: true, processed: 0 })
  }

  try {
    if (event_type === 'rows.created') {
      const records = items.map(mapRowToLead)
      const { error } = await supabase.from('leads').upsert(records, {
        onConflict: 'baserow_id',
      })
      if (error) throw error
    }

    if (event_type === 'rows.updated') {
      for (const row of items) {
        const update = mapRowToLead(row)
        const { error } = await supabase
          .from('leads')
          .update({ ...update, updated_at: new Date().toISOString() })
          .eq('baserow_id', row.id)
        if (error) throw error
      }
    }

    if (event_type === 'rows.deleted') {
      const ids = items.map((r) => r.id)
      const { error } = await supabase.from('leads').delete().in('baserow_id', ids)
      if (error) throw error
    }

    return NextResponse.json({ ok: true, event: event_type, processed: items.length })
  } catch (err) {
    console.error('[Webhook Baserow]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
