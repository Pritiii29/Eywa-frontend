import { motion } from 'framer-motion'
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export function MemberLayout() {
  const navigate = useNavigate()
  const { user, logout, hasActivePlan } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/plans', label: 'Browse Plans', icon: ShoppingBag, end: false },
    ...(hasActivePlan
      ? [{ to: '/dashboard/plan', label: 'Plan Dashboard', icon: ClipboardList, end: false }]
      : []),
  ]

  return (
    <div className="flex min-h-svh bg-slate-50 dark:bg-slate-950">
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="border-b border-slate-100 px-5 py-6 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-lg font-bold text-white shadow-lg shadow-teal-500/25">
              E
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">EWYA Care</p>
              <p className="text-xs text-slate-500">Member space</p>
            </div>
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-teal-600 text-white shadow-md dark:bg-teal-500'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                ].join(' ')
              }
            >
              <Icon className="h-5 w-5" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-100 p-4 dark:border-slate-800">
          <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
            {user?.name}
          </p>
          <p className="truncate text-[11px] text-slate-500">{user?.email}</p>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/', { replace: true })
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <button type="button" className="absolute inset-0" onClick={() => setOpen(false)} />
        <motion.div
          initial={false}
          animate={{ x: open ? 0 : -280 }}
          transition={{ type: 'spring', damping: 26 }}
          className="absolute left-0 top-0 flex h-full w-[min(88vw,280px)] flex-col bg-white shadow-xl dark:bg-slate-900"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 dark:border-slate-800">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">Menu</span>
            <button type="button" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-3">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-700 dark:text-slate-200',
                  ].join(' ')
                }
              >
                <Icon className="h-5 w-5" /> {label}
              </NavLink>
            ))}
          </nav>
        </motion.div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-xl border border-slate-200 p-2 lg:hidden dark:border-slate-700"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-2 lg:flex">
              <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Welcome to Your Health Dashboard
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide dark:border-slate-700"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </header>
        <main className="flex-1 px-4 py-8 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
