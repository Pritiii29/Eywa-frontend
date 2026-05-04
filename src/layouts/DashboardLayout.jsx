import { Menu } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { TopNavbar } from '../components/TopNavbar'
import { ADMIN_NAV, CLIENT_NAV, RECEPTIONIST_NAV } from './navConfig'

function SidebarNav({ items, onNavigate }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            [
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
              isActive
                ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
            ].join(' ')
          }
        >
          <Icon className="h-5 w-5 shrink-0 opacity-90" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export function DashboardLayout() {
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const items = useMemo(() => {
    if (user?.role === 'admin') return ADMIN_NAV
    if (user?.role === 'receptionist') return RECEPTIONIST_NAV
    return CLIENT_NAV
  }, [user?.role])

  const brandSubtitle =
    user?.role === 'admin'
      ? 'Consultant'
      : user?.role === 'receptionist'
        ? 'Reception & Ops'
        : 'Member'

  return (
    <div className="flex min-h-svh bg-slate-50 dark:bg-slate-950">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold text-white shadow-sm">
              E
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                EWYA Care
              </p>
              <p className="text-xs text-slate-500">{brandSubtitle}</p>
            </div>
          </div>
        </div>
        <SidebarNav items={items} />
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition lg:hidden ${mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="absolute inset-0"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
        <div
          className={`absolute left-0 top-0 flex h-full w-[min(88vw,288px)] flex-col bg-white shadow-xl transition dark:bg-slate-900 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Menu
            </p>
          </div>
          <SidebarNav items={items} onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 lg:px-8">
          <button
            type="button"
            className="inline-flex rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <TopNavbar />
        </header>
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
