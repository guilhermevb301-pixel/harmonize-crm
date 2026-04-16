'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, CalendarDays, HeadphonesIcon } from 'lucide-react'

const navItems = [
  { href: '/',             icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/leads',        icon: Users,           label: 'Leads' },
  { href: '/agendamentos', icon: CalendarDays,    label: 'Agendamentos' },
  { href: '/suporte',      icon: HeadphonesIcon,  label: 'Suporte' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside style={{
      width: 220,
      minHeight: '100vh',
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
    }}>

      {/* Logo */}
      <div style={{
        padding: '28px 20px 24px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Monograma */}
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 16px var(--gold-glow)',
          }}>
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--bg-base)',
              lineHeight: 1,
            }}>H</span>
          </div>
          <div>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 17,
              fontWeight: 600,
              color: 'var(--text-1)',
              letterSpacing: '0.02em',
              lineHeight: 1.1,
            }}>Harmonize</div>
            <div style={{
              fontSize: 10,
              color: 'var(--gold)',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: 2,
            }}>Clínica · CRM</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{
        flex: 1,
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}>
        <div style={{
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--text-3)',
          padding: '0 8px 10px',
        }}>Menu</div>

        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 'var(--r-sm)',
              fontSize: 13,
              fontWeight: active ? 600 : 400,
              color: active ? 'var(--gold-light)' : 'var(--text-2)',
              background: active
                ? 'linear-gradient(135deg, rgba(201,149,106,0.15), rgba(232,132,122,0.08))'
                : 'transparent',
              border: active ? '1px solid var(--gold-border)' : '1px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.18s',
              position: 'relative',
            }}>
              <Icon size={16} strokeWidth={active ? 2.5 : 1.8} />
              {label}
              {active && (
                <div style={{
                  position: 'absolute',
                  right: 10,
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: 'var(--gold)',
                  boxShadow: '0 0 8px var(--gold)',
                }} />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '16px 20px 24px',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{
          padding: '12px 14px',
          background: 'linear-gradient(135deg, rgba(201,149,106,0.08), rgba(232,132,122,0.05))',
          borderRadius: 'var(--r-sm)',
          border: '1px solid var(--gold-border)',
        }}>
          <div style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--gold)',
            letterSpacing: '0.04em',
            marginBottom: 3,
          }}>✦ Harmonize CRM</div>
          <div style={{ fontSize: 10, color: 'var(--text-3)', lineHeight: 1.5 }}>
            Integrado com Baserow<br />e Supabase
          </div>
        </div>
      </div>
    </aside>
  )
}
