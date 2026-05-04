import { motion } from 'framer-motion'
import { ArrowRight, LayoutDashboard, Menu, Sprout, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/plans', label: 'Plans' },
  { to: '/blogs', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export function PublicNavbar() {
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated, user } = useAuth()
  const [open, setOpen] = useState(false)

  const isClient = user?.role === 'client'

  const bookGradient =
    'inline-flex shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/25 ring-2 ring-white/30 transition hover:brightness-105 dark:ring-teal-500/40'

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-slate-200/85 bg-white/92 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/92"
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:gap-8 lg:px-8">
        <Link to="/" className="relative z-[1] flex items-center gap-2.5 lg:min-w-[9rem]" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-white shadow-lg shadow-teal-500/20">
            <Sprout className="h-5 w-5" strokeWidth={2.25} aria-hidden />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Ewya
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 lg:flex lg:gap-10 lg:pb-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={Boolean(l.end)}
              className={({ isActive }) =>
                [
                  'relative whitespace-nowrap pb-3 text-sm font-semibold tracking-tight transition',
                  'after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-[2px] after:mx-auto after:h-[3px] after:w-[86%] after:rounded-full after:bg-gradient-to-r after:from-emerald-400 after:to-sky-500 after:opacity-0 after:transition-opacity',
                  'hover:after:opacity-100',
                  isActive
                    ? 'text-teal-700 after:opacity-100 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white',
                ].join(' ')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="relative z-[1] hidden items-center gap-2 md:flex lg:min-w-[9rem] lg:justify-end">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {isAuthenticated && isClient ? (
            <Link to="/dashboard" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
              <span className="inline-flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                Login
              </Link>
              <Link to="/register" className={bookGradient} onClick={() => setOpen(false)}>
                Book Now <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link to="/register" className={`${bookGradient} !px-4 !py-2 text-xs !ring-1`}>
            Book
          </Link>
          <button
            type="button"
            className="inline-flex rounded-xl border border-slate-200 p-2 dark:border-slate-700"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-950 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={Boolean(l.end)}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-4 py-3 text-sm font-semibold',
                    isActive
                      ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-100'
                      : 'text-slate-700 dark:text-slate-200',
                  ].join(' ')
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            {!isAuthenticated || !isClient ? (
              <Link to="/login" className="rounded-xl py-2 text-center text-sm font-semibold" onClick={() => setOpen(false)}>
                Login
              </Link>
            ) : null}
            <button type="button" onClick={() => toggleTheme()} className="rounded-xl border border-slate-200 py-2 text-sm dark:border-slate-700">
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  )
}
