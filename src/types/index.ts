export type LeadStage =
  | 'Novo Lead'
  | 'Em Contato'
  | 'Agendado'
  | 'Atendido'
  | 'Convertido'
  | 'Perdido'

export interface Lead {
  id: number
  baserow_id: number
  nome: string | null
  numero: string | null
  resumo_lead: string | null
  data_cadastro: string | null
  data_ultima_interacao: string | null
  hora_ultima_interacao: string | null
  etapa_lead: LeadStage | null
  suporte_humano: boolean
  id_agendamento: string | null
  data_agendamento: string | null
  hora_agendamento: string | null
  tipo_evento: string | null
  created_at: string
  updated_at: string
}

export type BaserowEventType = 'rows.created' | 'rows.updated' | 'rows.deleted'

export interface BaserowWebhookPayload {
  table_id: number
  database_id: number
  workspace_id: number
  event_id: string
  event_type: BaserowEventType
  items: BaserowRow[]
}

export interface BaserowRow {
  id: number
  order: string
  Nome?: string
  'Número'?: string
  'Resumo do Lead'?: string
  'Data de Cadastro'?: string | null
  'Data última interação'?: string | null
  'Hora última interação'?: string
  'Etapa do Lead'?: { id: number; value: string; color: string } | null
  'Suporte Humano'?: boolean
  'ID do agendamento'?: string
  'Data do agendamento'?: string | null
  'Hora do agendamento'?: string
  'Tipo de Evento'?: string
}
