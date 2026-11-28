import { useParams } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { useJobs } from '../features/jobs'
import { Skeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/data/ErrorState'
import { Badge } from '../components/ui/Badge'
import { EmptyState } from '../components/data/EmptyState'

export default function JobDetailPage() {
  const { jobId } = useParams()
  const { jobs, status, error, refetch } = useJobs()
  const job = jobs.find((item) => item.id === jobId)
  return (
    <div className="space-y-5">
      <PageHeader
        title="Job details"
        description={job?.title || `Job ${jobId}`}
      />
      {status === 'loading' || status === 'idle' ? (
        <Skeleton className="h-64 w-full" />
      ) : status === 'error' ? (
        <ErrorState
          title="Unable to load job"
          description={error}
          onRetry={refetch}
        />
      ) : !job ? (
        <EmptyState
          title="Job not found"
          description="This role may have been removed."
        />
      ) : (
        <dl className="grid gap-4 rounded-xl border border-hireflow-border bg-hireflow-surface p-5 shadow-sm sm:grid-cols-2 sm:p-6">
          {[
            ['Department', job.department],
            ['Location', job.location],
            ['Employment', job.employmentType],
            ['Openings', job.openings],
            ['Applicants', job.applicants],
            ['Owner', job.owner],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg bg-stone-50 p-3 dark:bg-white/[0.03]"
            >
              <dt className="text-xs font-semibold text-stone-500">{label}</dt>
              <dd className="mt-1 text-sm font-medium">{value}</dd>
            </div>
          ))}
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold text-stone-500">Status</dt>
            <dd className="mt-2">
              <Badge variant={job.status === 'Open' ? 'success' : 'neutral'}>
                {job.status}
              </Badge>
            </dd>
          </div>
        </dl>
      )}
    </div>
  )
}
