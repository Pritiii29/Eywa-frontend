export function StatCard({ title, value, hint, icon: Icon, accent = 'teal' }) {
  const accents = {
    teal: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
    violet:
      'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
    amber:
      'bg-amber-50 text-amber-800 dark:bg-amber-950/35 dark:text-amber-200',
    rose: 'bg-rose-50 text-rose-700 dark:bg-rose-950/35 dark:text-rose-300',
  }
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
          {hint ? (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
          ) : null}
        </div>
        {Icon ? (
          <div className={`rounded-xl p-2.5 ${accents[accent]}`}>
            <Icon className="h-5 w-5" strokeWidth={2} />
          </div>
        ) : null}
      </div>
    </div>
  )
}
