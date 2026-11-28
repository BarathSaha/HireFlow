import {
  addDays,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from 'date-fns'
import { Badge } from '../../components/ui/Badge'

export function CalendarGrid({
  mode,
  cursor,
  interviews,
  candidates,
  users,
  onDateChange,
}) {
  const weekStart = startOfWeek(cursor, { weekStartsOn: 1 })
  const monthStart = startOfMonth(cursor)
  const gridStart =
    mode === 'month' ? startOfWeek(monthStart, { weekStartsOn: 1 }) : weekStart
  const cellCount = mode === 'month' ? 42 : 7

  return (
    <div className="overflow-x-auto rounded-xl border border-hireflow-border bg-hireflow-surface">
      <div
        className={`grid ${mode === 'month' ? 'min-w-[35rem] grid-cols-7' : 'grid-cols-1 sm:grid-cols-7'}`}
      >
        {Array.from(
          { length: mode === 'month' ? cellCount : 7 },
          (_, index) => {
            const day = addDays(gridStart, index)
            const dayEvents = interviews.filter((interview) =>
              isSameDay(new Date(interview.startsAt), day),
            )
            return (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => onDateChange(day)}
                className={`min-h-24 border-b border-r border-hireflow-border p-1.5 text-left transition-colors hover:bg-teal-50/30 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hireflow-primary sm:p-2 dark:hover:bg-white/[0.03] ${
                  mode === 'month' && !isSameMonth(day, monthStart)
                    ? 'text-stone-400'
                    : 'text-hireflow-text'
                } ${isSameDay(day, cursor) ? 'bg-teal-50/70 dark:bg-teal-950/30' : ''}`}
              >
                <span className="text-xs font-semibold">
                  {format(day, mode === 'month' ? 'd' : 'EEE d')}
                </span>
                <div className="mt-2 space-y-1">
                  {dayEvents.slice(0, 3).map((interview) => {
                    const candidate = candidates.find(
                      (item) => item.id === interview.candidateId,
                    )
                    const interviewer = users.find(
                      (item) => item.id === interview.interviewerId,
                    )
                    return (
                      <Badge
                        key={interview.id}
                        variant={
                          interview.status === 'Cancelled'
                            ? 'danger'
                            : interview.status === 'Completed'
                              ? 'neutral'
                              : 'primary'
                        }
                        className="block max-w-full truncate"
                      >
                        {format(new Date(interview.startsAt), 'HH:mm')}{' '}
                        {candidate?.name || 'Interview'}
                        {interview.status === 'Scheduled' && interviewer
                          ? ` · ${interviewer.name.split(' ')[0]}`
                          : ''}
                      </Badge>
                    )
                  })}
                  {dayEvents.length > 3 && (
                    <span className="block text-xs text-stone-500">
                      +{dayEvents.length - 3} more
                    </span>
                  )}
                </div>
              </button>
            )
          },
        )}
      </div>
    </div>
  )
}
