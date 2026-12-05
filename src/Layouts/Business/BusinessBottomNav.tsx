
import { NavLink } from 'react-router-dom'
import {
  ChartNoAxesCombined,
  Megaphone,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

interface Tab {
  to: string
  label: string
  icon: LucideIcon
}

const TABS: Tab[] = [
  {
    to: '/business/admin/analytics',
    label: 'Analytics',
    icon: ChartNoAxesCombined,
  },
  {
    to: '/business/admin/ads',
    label: 'Ads',
    icon: Megaphone,
  },
  {
    to: '/business/admin/financial',
    label: 'Financeiro',
    icon: Wallet,
  },
]

export default function BusinessBottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-1/2 z-40 grid w-full max-w-[var(--app-max-width)] -translate-x-1/2 grid-cols-3 pb-[env(safe-area-inset-bottom)]"
      style={{
        background: 'var(--bnav-bg)',
        borderTop: '1px solid var(--bnav-border)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
      aria-label="Navegação empresarial"
    >
      {TABS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className="flex h-16 flex-col items-center justify-center gap-[0.15rem] transition-colors"
          style={({ isActive }) => ({
            color: isActive
              ? 'var(--bnav-text-active)'
              : 'var(--bnav-text)',
          })}
        >
          <Icon size={24} strokeWidth={2} />
          <span className="text-[0.68rem] font-bold">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
