import { PageHeader } from '../components/layout/PageHeader'
import { useSearchParams } from 'react-router-dom'
import { useMemo } from 'react'
import { Download } from 'lucide-react'
import { useCandidates } from '../features/candidates'
import {
  buildFunnelData,
  buildSourceData,
  buildTimeToHireData,
} from '../features/analytics'
import { ChartCard } from '../components/charts/ChartCard'
import { FunnelChart } from '../components/charts/FunnelChart'
import { TrendChart } from '../components/charts/TrendChart'
import { SourceChart } from '../components/charts/SourceChart'
import { Select } from '../components/ui/Select'
import { Button } from '../components/ui/Button'
import { Skeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/data/ErrorState'
import { downloadCsv } from '../utils/csv'
import { toast } from 'sonner'

export default function AnalyticsPage() {
  const { candidates, status, error, refetch } = useCandidates()
  const [searchParams, setSearchParams] = useSearchParams()
  const range = searchParams.get('range') || '90'

  const filteredCandidates = useMemo(() => {
    if (range === 'all') return candidates
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - Number(range))
    return candidates.filter(
      (candidate) => new Date(candidate.appliedAt) >= cutoff,
    )
  }, [candidates, range])

  const funnelData = buildFunnelData(filteredCandidates)
  const sourceData = buildSourceData(filteredCandidates)
  const trendData = buildTimeToHireData(filteredCandidates)

  function exportAnalytics() {
    if (!filteredCandidates.length) {
      toast.error('No analytics data to export')
      return
    }
    downloadCsv(
      'hireflow-analytics.csv',
      filteredCandidates.map((candidate) => ({
        name: candidate.name,
        role: candidate.role,
        stage: candidate.stage,
        location: candidate.location,
        rating: candidate.rating,
        appliedAt: candidate.appliedAt,
      })),
    )
    toast.success('Analytics CSV exported')
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Analytics"
        description="Hiring performance"
        actions={
          <Button variant="secondary" onClick={exportAnalytics}>
            <Download size={16} /> Export CSV
          </Button>
        }
      />
      <div className="flex items-end">
        <Select
          label="Date range"
          value={range}
          onChange={(event) => {
            setSearchParams((current) => {
              current.set('range', event.target.value)
              return current
            })
          }}
          className="w-full sm:w-48"
        >
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="all">All time</option>
        </Select>
      </div>
      {status === 'loading' || status === 'idle' ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      ) : status === 'error' ? (
        <ErrorState
          title="Unable to load analytics"
          description={error}
          onRetry={refetch}
        />
      ) : filteredCandidates.length === 0 ? (
        <div className="rounded-lg border border-dashed border-hireflow-border p-10 text-center">
          <p className="font-semibold text-hireflow-text">
            No candidates in this range
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Try selecting a wider date range.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Hiring funnel">
            <FunnelChart data={funnelData} />
          </ChartCard>
          <ChartCard title="Time to hire">
            <TrendChart data={trendData} />
          </ChartCard>
          <ChartCard title="Candidate sources">
            <SourceChart data={sourceData} />
          </ChartCard>
        </div>
      )}
    </div>
  )
}
