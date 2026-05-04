import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

function addMonths(d, n) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1)
}

export function CalendarMonth({ events = [], onDayClick }) {
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()))

  const grid = useMemo(() => {
    const first = startOfMonth(cursor)
    const startWeekday = first.getDay()
    const daysInMonth = new Date(
      cursor.getFullYear(),
      cursor.getMonth() + 1,
      0,
    ).getDate()
    const cells = []
    for (let i = 0; i < startWeekday; i++) cells.push(null)
    for (let day = 1; day <= daysInMonth; day++) cells.push(day)
    while (cells.length % 7 !== 0) cells.push(null)
    return cells
  }, [cursor])

  const title = cursor.toLocaleString('default', { month: 'long', year: 'numeric' })

  function eventsForDay(day) {
    if (!day) return []
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter((e) => e.date === iso)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setCursor((c) => addMonths(c, -1))}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
        <button
          type="button"
          onClick={() => setCursor((c) => addMonths(c, 1))}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-px bg-slate-100 dark:bg-slate-800">
        {weekdays.map((w) => (
          <div
            key={w}
            className="bg-slate-50 px-2 py-2 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400"
          >
            {w}
          </div>
        ))}
        {grid.map((day, idx) => {
          const dayEvents = eventsForDay(day)
          const isToday =
            day &&
            new Date().toDateString() ===
              new Date(cursor.getFullYear(), cursor.getMonth(), day).toDateString()
          return (
            <button
              type="button"
              key={idx}
              disabled={!day}
              onClick={() => day && onDayClick?.({ day, cursor })}
              className={[
                'min-h-[88px] bg-white p-1.5 text-left align-top transition hover:bg-teal-50/60 dark:bg-slate-900 dark:hover:bg-teal-950/30',
                !day ? 'cursor-default bg-slate-50/50 dark:bg-slate-950/40' : '',
                isToday ? 'ring-1 ring-inset ring-teal-500/40' : '',
              ].join(' ')}
            >
              {day ? (
                <>
                  <span
                    className={[
                      'inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold',
                      isToday
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-700 dark:text-slate-200',
                    ].join(' ')}
                  >
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className="truncate rounded-md bg-teal-100 px-1 py-0.5 text-[10px] font-medium text-teal-900 dark:bg-teal-950/60 dark:text-teal-100"
                      >
                        {ev.time} {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 ? (
                      <div className="text-[10px] text-slate-500">
                        +{dayEvents.length - 2} more
                      </div>
                    ) : null}
                  </div>
                </>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
