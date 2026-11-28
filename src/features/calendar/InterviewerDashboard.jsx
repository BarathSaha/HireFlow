import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/layout/PageHeader'
import { ErrorState } from '../../components/data/ErrorState'
import { EmptyState } from '../../components/data/EmptyState'
import { Skeleton } from '../../components/ui/Skeleton'
import { Badge } from '../../components/ui/Badge'
import { useAuth } from '../auth'
import { useCandidates } from '../candidates'
import { mockApi } from '../../services/mockApi'
import { Avatar } from '../../components/ui/Avatar'

export function InterviewerDashboard() {
  const { user } = useAuth()
  const { candidates } = useCandidates()
  const [interviews, setInterviews] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    mockApi
      .getInterviews()
      .then((data) => {
        if (!active) return
        setInterviews(
          data
            .filter(
              (interview) =>
                interview.interviewerId === user.id &&
                interview.status !== 'Cancelled',
            )
            .sort(
              (left, right) =>
                new Date(left.startsAt).getTime() -
                new Date(right.startsAt).getTime(),
            ),
        )
        setStatus('success')
      })
      .catch((loadError) => {
        if (!active) return
        setError(loadError.message)
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [retry, user.id])

  const candidateById = Object.fromEntries(
    candidates.map((candidate) => [candidate.id, candidate]),
  )

  return (
    <div className="space-y-5">
      <PageHeader
        title={`Welcome, ${user.name.split(' ')[0]}`}
        description="Your assigned interviews and candidate scorecards"
      />
      <section className="rounded-xl border border-hireflow-border bg-hireflow-surface p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <CalendarDays size={18} className="text-hireflow-primary" />
          <h2 className="font-semibold text-hireflow-text">My interviews</h2>
          {status === 'success' && (
            <Badge variant="primary">{interviews.length}</Badge>
          )}
        </div>
        {status === 'loading' && (
          <div
            className="mt-4 space-y-3"
            role="status"
            aria-label="Loading interviews"
          >
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}
        {status === 'error' && (
          <div className="mt-4">
            <ErrorState
              title="Unable to load your interviews"
              description={error}
              onRetry={() => {
                setError(null)
                setStatus('loading')
                setRetry((current) => current + 1)
              }}
            />
          </div>
        )}
        {status === 'success' &&
          (interviews.length ? (
            <ul className="mt-4 divide-y divide-hireflow-border">
              {interviews.map((interview) => {
                const candidate = candidateById[interview.candidateId]
                return (
                  <li
                    key={interview.id}
                    className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={candidate?.name || 'Candidate'} />
                      <div>
                        <p className="font-medium text-hireflow-text">
                          {candidate?.name || 'Candidate'}
                        </p>
                        <p className="text-sm text-stone-500">
                          {candidate?.role || 'Interview'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <time
                        dateTime={interview.startsAt}
                        className="text-sm tabular-nums text-stone-500"
                      >
                        {format(
                          new Date(interview.startsAt),
                          'MMM d, yyyy · h:mm a',
                        )}
                      </time>
                      {candidate && (
                        <Link
                          to={`/candidates/${candidate.id}`}
                          className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-hireflow-primary transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:hover:bg-teal-950"
                        >
                          Review
                        </Link>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="mt-4">
              <EmptyState
                title="No assigned interviews"
                description="New interviews assigned to you will appear here."
              />
            </div>
          ))}
      </section>
    </div>
  )
}
