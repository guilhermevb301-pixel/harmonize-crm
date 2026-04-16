import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO, isToday, isTomorrow, isYesterday } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—'
  try {
    const date = parseISO(dateStr)
    if (isToday(date)) return 'Hoje'
    if (isTomorrow(date)) return 'Amanhã'
    if (isYesterday(date)) return 'Ontem'
    return format(date, "dd 'de' MMM", { locale: ptBR })
  } catch {
    return dateStr
  }
}

export function formatPhone(phone: string | null): string {
  if (!phone) return '—'
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return phone
}

export const STAGE_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  'Novo Lead':   { label: 'Novo Lead',   color: '#9B80D4', bg: '#F0EAFA' },
  'Em Contato':  { label: 'Em Contato', color: '#4A8FD4', bg: '#E8F3FF' },
  'Agendado':    { label: 'Agendado',   color: '#E8709A', bg: '#FFF0F6' },
  'Atendido':    { label: 'Atendido',   color: '#C94F7C', bg: '#FFE0EE' },
  'Convertido':  { label: 'Convertido', color: '#3DA080', bg: '#E8FAF4' },
  'Perdido':     { label: 'Perdido',    color: '#B08898', bg: '#F8F0F4' },
}
