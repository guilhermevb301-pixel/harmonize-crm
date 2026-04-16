-- Tabela principal de leads da Harmonize CRM
-- Cole esse SQL no Supabase > SQL Editor e execute

create table if not exists leads (
  id                    bigserial primary key,
  baserow_id            bigint unique not null,
  nome                  text,
  numero                text,
  resumo_lead           text,
  data_cadastro         date,
  data_ultima_interacao date,
  hora_ultima_interacao text,
  etapa_lead            text,
  suporte_humano        boolean default false,
  id_agendamento        text,
  data_agendamento      date,
  hora_agendamento      text,
  tipo_evento           text,
  created_at            timestamptz default now(),
  updated_at            timestamptz default now()
);

-- Index para buscas por nome
create index if not exists leads_nome_idx on leads (nome);

-- Index para agendamentos por data
create index if not exists leads_agendamento_idx on leads (data_agendamento);

-- Index para suporte humano
create index if not exists leads_suporte_idx on leads (suporte_humano) where suporte_humano = true;

-- Trigger para atualizar updated_at automaticamente
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger leads_updated_at
  before update on leads
  for each row
  execute function update_updated_at();
