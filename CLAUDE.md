# Harmonize CRM

CRM da Clínica de Estética Harmonize — integrado com Baserow via webhook.

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Supabase

## Commands
```bash
npm run dev    # localhost:3000
npm run build  # build produção
```

## Webhook Baserow
`POST /api/webhook/baserow` — aceita rows.created, rows.updated, rows.deleted

## Setup
1. Criar tabela: `supabase-schema.sql`
2. Preencher `.env.local`
3. Configurar webhook no Baserow
