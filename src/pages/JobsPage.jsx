import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'
import { Badge } from '../components/ui/Badge'
import { DataTable } from '../components/data/DataTable'
import { FilterBar } from '../components/data/FilterBar'
import { ErrorState } from '../components/data/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { RoleGate } from '../components/guards/RoleGate'
import { ROLES } from '../features/auth/roles'
import { useJobs } from '../features/jobs'

export default function JobsPage() {
  const { jobs, status, error, refetch } = useJobs()
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedIds, setSelectedIds] = useState([])
  const query = searchParams.get('q') || ''
  const statusFilter = searchParams.get('status') || 'All'
  const department = searchParams.get('department') || 'All'
  const sortKey = searchParams.get('sort') || 'title'
  const sortDirection = searchParams.get('direction') || 'asc'
  const page = Math.max(1, Number(searchParams.get('page') || 1))

  function updateParams(values) {
    setSearchParams((current) => {
      Object.entries(values).forEach(([key, value]) => {
        if (!value || value === 'All') current.delete(key)
        else current.set(key, String(value))
      })
      if (!Object.hasOwn(values, 'page')) current.delete('page')
      return current
    })
  }

  const departments = useMemo(
    () => [
      'All',
      ...Array.from(new Set(jobs.map((job) => job.department))).sort(),
    ],
    [jobs],
  )
  const filteredJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (statusFilter === 'All' || job.status === statusFilter) &&
          (department === 'All' || job.department === department),
      ),
    [department, jobs, statusFilter],
  )

  const columns = useMemo(
    () => [
      {
        key: 'title',
        header: 'Job',
        sortable: true,
        render: (job) => (
          <Link
            to={`/jobs/${job.id}`}
            className="font-semibold text-hireflow-primary hover:underline"
          >
            {job.title}
          </Link>
        ),
      },
      {
        key: 'department',
        header: 'Department',
        accessor: (job) => job.department,
        sortable: true,
      },
      {
        key: 'location',
        header: 'Location',
        accessor: (job) => job.location,
        sortable: true,
      },
      {
        key: 'status',
        header: 'Status',
        sortable: true,
        render: (job) => (
          <Badge
            variant={
              job.status === 'Open'
                ? 'success'
                : job.status === 'Draft'
                  ? 'warning'
                  : 'neutral'
            }
          >
            {job.status}
          </Badge>
        ),
      },
      {
        key: 'applicants',
        header: 'Applicants',
        accessor: (job) => job.applicants,
        sortable: true,
      },
    ],
    [],
  )

  return (
    <div className="space-y-5">
      <PageHeader
        title="Jobs"
        description="Manage open roles"
        actions={
          <RoleGate allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
            <Link to="/jobs/new">
              <Button>New job</Button>
            </Link>
          </RoleGate>
        }
      />

      {status === 'loading' && (
        <div className="space-y-3" role="status" aria-label="Loading jobs">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      )}
      {status === 'error' && (
        <ErrorState
          title="Unable to load jobs"
          description={error}
          onRetry={refetch}
        />
      )}
      {status === 'success' && (
        <div className="space-y-4">
          <FilterBar>
            <Select
              label="Status"
              value={statusFilter}
              onChange={(event) => updateParams({ status: event.target.value })}
              className="w-full sm:w-40"
            >
              {['All', 'Open', 'Draft', 'Closed'].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </Select>
            <Select
              label="Department"
              value={department}
              onChange={(event) =>
                updateParams({ department: event.target.value })
              }
              className="w-full sm:w-48"
            >
              {departments.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </Select>
            {selectedIds.length > 0 && (
              <Badge variant="primary">{selectedIds.length} selected</Badge>
            )}
          </FilterBar>
          <DataTable
            data={filteredJobs}
            columns={columns}
            selectable
            searchValue={query}
            onSearchChange={(value) => updateParams({ q: value })}
            searchPlaceholder="Search jobs"
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSortChange={(key, direction) =>
              updateParams({ sort: key, direction, page: 1 })
            }
            page={page}
            pageSize={8}
            onPageChange={(nextPage) => updateParams({ page: nextPage })}
            onSelectionChange={setSelectedIds}
            emptyTitle="No jobs found"
            emptyDescription="Try a different search or filter."
          />
        </div>
      )}
    </div>
  )
}
