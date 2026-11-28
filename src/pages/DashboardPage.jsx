import { PageHeader } from '../components/layout/PageHeader'
import { useJobs } from '../features/jobs'
import { useCandidates } from '../features/candidates'
import { Badge } from '../components/ui/Badge'
import { Skeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/data/ErrorState'
import { BriefcaseBusiness, CalendarDays, Star, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../features/auth'
import { ROLES } from '../features/auth/roles'
import { InterviewerDashboard } from '../features/calendar/InterviewerDashboard'
import { PIPELINE_STAGES } from '../features/pipeline/stages'

export default function DashboardPage() {
  const { user } = useAuth()
  const {
    jobs,
    status: jobsStatus,
    error: jobsError,
    refetch: refetchJobs,
  } = useJobs()
  const {
    candidates,
    status: candidatesStatus,
    error: candidatesError,
    refetch: refetchCandidates,
  } = useCandidates()

  const loading =
    jobsStatus === 'loading' ||
    jobsStatus === 'idle' ||
    candidatesStatus === 'loading' ||
    candidatesStatus === 'idle'
  const error =
    jobsStatus === 'error'
      ? jobsError
      : candidatesStatus === 'error'
        ? candidatesError
        : null
  const openJobs = jobs.filter((job) => job.status === 'Open').length
  const activeCandidates = candidates.filter(
    (candidate) => !['Hired', 'Rejected'].includes(candidate.stage),
  ).length
  const interviewsScheduled = candidates.filter(
    (candidate) => candidate.stage === 'Interview',
  ).length
  const averageRating = candidates.length
    ? (
        candidates.reduce(
          (total, candidate) => total + (candidate.rating || 0),
          0,
        ) / candidates.length
      ).toFixed(1)
    : '0.0'

  const activity = [
    ...candidates.slice(0, 3).map((candidate) => ({
      id: candidate.id,
      title: `${candidate.name} moved to ${candidate.stage}`,
      detail: candidate.role,
      time: candidate.appliedAt,
    })),
    ...jobs.slice(0, 2).map((job) => ({
      id: job.id,
      title: `${job.title} is ${job.status.toLowerCase()}`,
      detail: `${job.applicants} applicants`,
      time: job.createdAt,
    })),
  ].sort((left, right) => String(right.time).localeCompare(String(left.time)))

  const kpis = [
    {
      label: 'Open jobs',
      value: openJobs,
      icon: BriefcaseBusiness,
      to: '/jobs',
    },
    {
      label: 'Active candidates',
      value: activeCandidates,
      icon: Users,
      to: '/candidates',
    },
    {
      label: 'Interviews',
      value: interviewsScheduled,
      icon: CalendarDays,
      to: '/calendar',
    },
    {
      label: 'Average rating',
      value: `${averageRating}/5`,
      icon: Star,
      to: '/candidates',
    },
  ]
  const pipelineStages = PIPELINE_STAGES.slice(0, -1)
  const rejectedStage = PIPELINE_STAGES.at(-1)
  const rejectedCandidates = candidates.filter(
    (candidate) => candidate.stage === rejectedStage,
  ).length

  if (user?.role === ROLES.INTERVIEWER) {
    return <InterviewerDashboard />
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          user?.role === ROLES.ADMIN ? 'Admin dashboard' : 'Recruiter dashboard'
        }
        description={
          user?.role === ROLES.ADMIN
            ? 'Workspace-wide hiring overview'
            : 'Your recruiting workspace'
        }
      />
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <Skeleton key={item.label} className="h-28" />
          ))}
        </div>
      ) : error ? (
        <ErrorState
          title="Unable to load dashboard"
          description={error}
          onRetry={() => {
            refetchJobs()
            refetchCandidates()
          }}
        />
      ) : (
        <>
          <section
            aria-labelledby="pipeline-heading"
            className="rounded-xl border border-hireflow-border bg-hireflow-surface p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2
                  id="pipeline-heading"
                  className="font-semibold text-hireflow-text"
                >
                  Candidate pipeline
                </h2>
                <p className="mt-1 text-sm text-stone-500">
                  Where candidates are in the hiring process
                </p>
              </div>
              <Link
                to="/candidates"
                className="text-sm font-medium text-hireflow-primary underline-offset-4 hover:underline"
              >
                View candidates
              </Link>
            </div>
            <ol
              aria-label="Candidate stages"
              className="mt-6 grid gap-y-3 md:grid-cols-5 md:gap-0"
            >
              {pipelineStages.map((stage) => {
                const count = candidates.filter(
                  (candidate) => candidate.stage === stage,
                ).length
                return (
                  <li
                    key={stage}
                    className="relative border-l-2 border-hireflow-border py-2 pl-4 first:border-l-2 md:border-l-0 md:border-t-2 md:py-0 md:pl-0 md:pt-4"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-3 h-2.5 w-2.5 rounded-full border-2 border-hireflow-surface bg-hireflow-primary md:left-0 md:top-[-6px]"
                    />
                    <p className="text-sm text-stone-500">{stage}</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-hireflow-text">
                      {count}
                    </p>
                    <p className="text-xs text-stone-500">
                      {count === 1 ? 'candidate' : 'candidates'}
                    </p>
                  </li>
                )
              })}
            </ol>
            <p className="mt-4 border-t border-hireflow-border pt-3 text-sm text-stone-500">
              {rejectedCandidates} rejected
            </p>
          </section>

          <section
            className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hireflow-border bg-hireflow-border xl:grid-cols-4"
            aria-label="Recruiting KPIs"
          >
            {kpis.map(({ label, value, icon: Icon, to }) => (
              <Link
                key={label}
                to={to}
                className="flex min-h-28 items-center justify-between gap-2 bg-hireflow-surface p-3 transition-colors hover:bg-teal-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hireflow-primary sm:p-4 dark:hover:bg-teal-950/30"
              >
                <div className="min-w-0">
                  <p className="text-xs leading-snug text-stone-500 sm:text-sm">
                    {label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold tabular-nums text-hireflow-text sm:text-3xl">
                    {value}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-hireflow-primary dark:bg-teal-950">
                  <Icon size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </section>

          <section className="grid gap-4">
            <div className="rounded-xl border border-hireflow-border bg-hireflow-surface p-4 sm:p-5">
              <h2 className="font-semibold text-hireflow-text">
                Recent activity
              </h2>
              {activity.length ? (
                <div className="mt-4 divide-y divide-hireflow-border">
                  {activity.map((item) => (
                    <article
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3 animate-[fade-in_200ms_ease-out] motion-reduce:animate-none"
                    >
                      <div>
                        <p className="text-sm font-medium text-hireflow-text">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500">
                          {item.detail}
                        </p>
                      </div>
                      <Badge variant="neutral">{item.time}</Badge>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-stone-500">
                  No recent activity.
                </p>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
