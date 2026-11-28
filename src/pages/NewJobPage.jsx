import { PageHeader } from '../components/layout/PageHeader'
import { JobFormSteps } from '../features/jobs/JobFormSteps'

export default function NewJobPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Create job" description="Add a new role" />
      <JobFormSteps />
    </div>
  )
}
