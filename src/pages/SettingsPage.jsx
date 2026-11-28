import { PageHeader } from '../components/layout/PageHeader'
import { Button } from '../components/ui/Button'
import { ROLES, ROLE_LABELS } from '../features/auth/roles'
import { useAuth } from '../features/auth'
import { readStorage, removeStorage } from '../services/storage'
import { downloadCsv } from '../utils/csv'
import { toast } from 'sonner'
import { Download, RotateCcw } from 'lucide-react'

export default function SettingsPage() {
  const { user } = useAuth()

  function resetDemoData() {
    ;['jobs', 'candidates', 'interviews', 'create-job-draft'].forEach(
      removeStorage,
    )
    toast.success('Demo data reset')
    window.location.reload()
  }

  function exportData() {
    const jobs = readStorage('jobs', [])
    downloadCsv('hireflow-jobs.csv', jobs)
    toast.success('Jobs CSV exported')
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Settings" description="Workspace preferences" />
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-hireflow-border bg-hireflow-surface p-5">
          <h2 className="font-semibold text-hireflow-text">Current session</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-stone-500">User</dt>
              <dd className="font-medium">{user?.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-stone-500">Role</dt>
              <dd className="font-medium">
                {ROLE_LABELS[user?.role] || 'Unknown'}
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-lg border border-hireflow-border bg-hireflow-surface p-5">
          <h2 className="font-semibold text-hireflow-text">Data</h2>
          <p className="mt-2 text-sm text-stone-500">
            Export persisted jobs or restore the seeded demo state.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="secondary" onClick={exportData}>
              <Download size={16} /> Export jobs
            </Button>
            {user?.role === ROLES.ADMIN && (
              <Button variant="danger" onClick={resetDemoData}>
                <RotateCcw size={16} /> Reset demo data
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
