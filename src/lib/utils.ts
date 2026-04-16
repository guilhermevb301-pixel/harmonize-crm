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
  'Novo Lead':    { label: 'Novo Lead',   color: '#8B80F9', bg: 'rgba(139,128,249,0.12)' },
  'Em Contato':   { label: 'Em Contato', color: '#7A9AC9', bg: 'rgba(122,154,201,0.12)' },
  'Agendado':     { label: 'Agendado',   color: '#C9956A', bg: 'rgba(201,149,106,0.12)' },
  'Atendido':     { label: 'Atendido',   color: '#E8847A', bg: 'rgba(232,132,122,0.12)' },
  'Convertido':   { label: 'Convertido', color: '#7EB89A', bg: 'rgba(126,184,154,0.12)' },
  'Perdido':      { label: 'Perdido',    color: '#6B5750', bg: 'rgba(107,87,80,0.15)'   },
}
