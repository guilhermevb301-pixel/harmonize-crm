'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, CalendarDays, HeadphonesIcon, Sparkles } from 'lucide-react'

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
      width: 230,
      minHeight: '100vh',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
    }}>
      {/* Logo */}
      <div style={{
        padding: '28px 22px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: 'linear-gradient(135deg, var(--pink) 0%, var(--lavender) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(232,112,154,0.35)',
          flexShrink: 0,
        }}>
          <Sparkles size={18} color="white" strokeWidth={2} />
        </div>
        <div>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-1)',
            letterSpacing: '0.01em',
            lineHeight: 1.1,
          }}>Harmonize</div>
          <div style={{
            fontSize: 10,
            fontWeight: 600,
            color: 'var(--pink)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginTop: 2,
          }}>Clínica · CRM</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div style={{
          fontSize: 10, fontWeight: 700,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--text-3)', padding: '0 10px 10px',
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
              color: active ? 'var(--pink-deep)' : 'var(--text-2)',
              background: active ? 'var(--pink-soft)' : 'transparent',
              border: active ? '1px solid var(--pink-pale)' : '1px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}>
              <Icon size={16} strokeWidth={active ? 2.5 : 1.8} />
              {label}
              {active && (
                <div style={{
                  marginLeft: 'auto',
                  width: 6, height: 6,
                  borderRadius: '50%',
                  background: 'var(--pink)',
                  boxShadow: '0 0 6px var(--pink)',
                }} />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 20px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          padding: '12px 14px',
          background: 'var(--pink-soft)',
          border: '1px solid var(--pink-pale)',
          borderRadius: 'var(--r-sm)',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--pink)', marginBottom: 2 }}>
            ✦ Harmonize CRM
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-3)', lineHeight: 1.5 }}>
            Baserow + Supabase<br />+ Vercel
          </div>
        </div>
      </div>
    </aside>
  )
}
