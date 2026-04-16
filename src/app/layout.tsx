import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/ui/Sidebar'

export const metadata: Metadata = {
  title: 'Harmonize CRM',
  description: 'CRM da Clínica de Estética Harmonize',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="grain h-full flex" style={{ background: 'var(--bg-base)' }}>
        <Sidebar />
        <main className="flex-1 overflow-auto" style={{ background: 'var(--bg-base)' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
