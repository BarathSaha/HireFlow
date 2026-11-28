import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { Badge } from '../components/ui/Badge'
import { Select } from '../components/ui/Select'
import { DataTable } from '../components/data/DataTable'
import { FilterBar } from '../components/data/FilterBar'
import { ErrorState } from '../components/data/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { useCandidates } from '../features/candidates'
import { KanbanBoard } from '../features/pipeline'
import { Tabs } from '../components/ui/Tabs'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { RoleGate } from '../components/guards/RoleGate'
import { ROLES } from '../features/auth/roles'
import { toast } from 'sonner'
import { CompareView } from '../features/candidates/CompareView'
import { useAuth } from '../features/auth'
import { mockApi } from '../services/mockApi'
import { Avatar } from '../components/ui/Avatar'

export default function CandidatesPage() {
  const { candidates, status, error, refetch, bulkUpdateCandidates } =
    useCandidates()
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [assignmentStatus, setAssignmentStatus] = useState(
    user?.role === ROLES.INTERVIEWER ? 'loading' : 'success',
  )
  const [assignmentError, setAssignmentError] = useState(null)
  const [assignedCandidateIds, setAssignedCandidateIds] = useState(null)
  const [assignmentRetry, setAssignmentRetry] = useState(0)
  const [selectedIds, setSelectedIds] = useState(() => {
    const ids = searchParams.get('ids')
    return ids ? ids.split(',').filter(Boolean).slice(0, 3) : []
  })
  const query = searchParams.get('q') || ''
  const stage = searchParams.get('stage') || 'All'
  const location = searchParams.get('location') || 'All'
  const sortKey = searchParams.get('sort') || 'name'
  const sortDirection = searchParams.get('direction') || 'asc'
  const page = Math.max(1, Number(searchParams.get('page') || 1))
  const view =
    user?.role !== ROLES.INTERVIEWER && searchParams.get('view') === 'kanban'
      ? 'kanban'
      : 'table'
  const [bulkStage, setBulkStage] = useState('Screening')
  const [bulkTag, setBulkTag] = useState('')

  useEffect(() => {
    if (user?.role !== ROLES.INTERVIEWER) return undefined

    let active = true
    mockApi
      .getInterviews()
      .then((interviews) => {
        if (!active) return
        setAssignedCandidateIds(
          new Set(
            interviews
              .filter(
                (interview) =>
                  interview.interviewerId === user.id &&
                  interview.status !== 'Cancelled',
              )
              .map((interview) => interview.candidateId),
          ),
        )
        setAssignmentStatus('success')
      })
      .catch((loadError) => {
        if (!active) return
        setAssignmentError(loadError.message)
        setAssignmentStatus('error')
      })

    return () => {
      active = false
    }
  }, [assignmentRetry, user?.id, user?.role])
  const [compareOpen, setCompareOpen] = useState(
    searchParams.get('compare') === 'true',
  )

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

  const visibleCandidates = useMemo(
    () =>
      user?.role === ROLES.INTERVIEWER && assignedCandidateIds
        ? candidates.filter((candidate) =>
            assignedCandidateIds.has(candidate.id),
          )
        : candidates,
    [assignedCandidateIds, candidates, user?.role],
  )

  const locations = useMemo(
    () => [
      'All',
      ...Array.from(
        new Set(visibleCandidates.map((candidate) => candidate.location)),
      ).sort(),
    ],
    [visibleCandidates],
  )
  const filteredCandidates = useMemo(
    () =>
      visibleCandidates.filter(
        (candidate) =>
          (stage === 'All' || candidate.stage === stage) &&
          (location === 'All' || candidate.location === location),
      ),
    [location, stage, visibleCandidates],
  )

  const columns = useMemo(
    () => [
      {
        key: 'name',
        header: 'Candidate',
        sortable: true,
        render: (candidate) => (
          <Link
            to={`/candidates/${candidate.id}`}
            className="inline-flex max-w-full items-center gap-2.5 font-semibold text-hireflow-primary hover:underline"
          >
            <Avatar name={candidate.name} size="sm" />
            <span className="truncate">{candidate.name}</span>
          </Link>
        ),
      },
      {
        key: 'role',
        header: 'Role',
        accessor: (candidate) => candidate.role,
        sortable: true,
      },
      {
        key: 'stage',
        header: 'Stage',
        sortable: true,
        render: (candidate) => (
          <Badge
            variant={
              candidate.stage === 'Hired'
                ? 'success'
                : candidate.stage === 'Rejected'
                  ? 'danger'
                  : 'primary'
            }
          >
            {candidate.stage}
          </Badge>
        ),
      },
      {
        key: 'location',
        header: 'Location',
        accessor: (candidate) => candidate.location,
        sortable: true,
      },
      {
        key: 'rating',
        header: 'Rating',
        accessor: (candidate) => candidate.rating,
        sortable: true,
      },
    ],
    [],
  )

  return (
    <div className="space-y-5">
      <PageHeader
        title={
          user?.role === ROLES.INTERVIEWER ? 'My candidates' : 'Candidates'
        }
        description={
          user?.role === ROLES.INTERVIEWER
            ? 'Candidates assigned to your interviews'
            : 'Review your candidate pool'
        }
      />
      {(status === 'loading' ||
        (user?.role === ROLES.INTERVIEWER &&
          assignmentStatus === 'loading')) && (
        <div
          className="space-y-3"
          role="status"
          aria-label="Loading candidates"
        >
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      )}
      {status === 'error' && (
        <ErrorState
          title="Unable to load candidates"
          description={error}
          onRetry={refetch}
        />
      )}
      {status === 'success' &&
        user?.role === ROLES.INTERVIEWER &&
        assignmentStatus === 'error' && (
          <ErrorState
            title="Unable to load your assigned candidates"
            description={assignmentError}
            onRetry={() => {
              setAssignmentError(null)
              setAssignmentStatus('loading')
              setAssignmentRetry((retry) => retry + 1)
            }}
          />
        )}
      {status === 'success' &&
        (user?.role !== ROLES.INTERVIEWER ||
          assignmentStatus === 'success') && (
          <div className="space-y-4">
            {user?.role !== ROLES.INTERVIEWER && (
              <Tabs
                items={[
                  { value: 'table', label: 'Table' },
                  { value: 'kanban', label: 'Pipeline' },
                ]}
                value={view}
                onChange={(value) =>
                  updateParams({ view: value === 'table' ? null : 'kanban' })
                }
              />
            )}
            <FilterBar>
              <Select
                label="Stage"
                value={stage}
                onChange={(event) =>
                  updateParams({ stage: event.target.value })
                }
                className="w-full sm:w-40"
              >
                {[
                  'All',
                  'Applied',
                  'Screening',
                  'Interview',
                  'Offer',
                  'Hired',
                  'Rejected',
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </Select>
              <Select
                label="Location"
                value={location}
                onChange={(event) =>
                  updateParams({ location: event.target.value })
                }
                className="w-full sm:w-48"
              >
                {locations.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </Select>
              {selectedIds.length > 0 && (
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{selectedIds.length} selected</Badge>
                  {selectedIds.length <= 3 && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setCompareOpen(true)
                        setSearchParams((current) => {
                          current.set('compare', 'true')
                          current.set('ids', selectedIds.join(','))
                          return current
                        })
                      }}
                    >
                      Compare
                    </Button>
                  )}
                </div>
              )}
            </FilterBar>
            {selectedIds.length > 0 && (
              <RoleGate allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
                <div className="flex flex-wrap items-end gap-2 rounded-lg border border-hireflow-border bg-hireflow-surface p-3">
                  <Select
                    label="Move to"
                    value={bulkStage}
                    onChange={(event) => setBulkStage(event.target.value)}
                    className="w-full sm:w-40"
                  >
                    {[
                      'Applied',
                      'Screening',
                      'Interview',
                      'Offer',
                      'Hired',
                      'Rejected',
                    ].map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                  </Select>
                  <Button
                    size="sm"
                    onClick={async () => {
                      try {
                        await bulkUpdateCandidates(selectedIds, {
                          stage: bulkStage,
                        })
                        toast.success(`Moved ${selectedIds.length} candidates`)
                        setSelectedIds([])
                      } catch (bulkError) {
                        toast.error(bulkError.message)
                      }
                    }}
                  >
                    Move
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={async () => {
                      try {
                        await bulkUpdateCandidates(selectedIds, {
                          stage: 'Rejected',
                        })
                        toast.success(
                          `Rejected ${selectedIds.length} candidates`,
                        )
                        setSelectedIds([])
                      } catch (bulkError) {
                        toast.error(bulkError.message)
                      }
                    }}
                  >
                    Reject
                  </Button>
                  <div className="flex items-end gap-2">
                    <Input
                      label="Tag"
                      name="bulk-tag"
                      value={bulkTag}
                      onChange={(event) => setBulkTag(event.target.value)}
                      className="w-36"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={!bulkTag.trim()}
                      onClick={async () => {
                        try {
                          await bulkUpdateCandidates(selectedIds, {
                            tags: [bulkTag.trim()],
                          })
                          toast.success(
                            `Tagged ${selectedIds.length} candidates`,
                          )
                          setBulkTag('')
                          setSelectedIds([])
                        } catch (bulkError) {
                          toast.error(bulkError.message)
                        }
                      }}
                    >
                      Apply tag
                    </Button>
                  </div>
                </div>
              </RoleGate>
            )}
            {view === 'kanban' ? (
              <KanbanBoard candidates={filteredCandidates} />
            ) : (
              <DataTable
                data={filteredCandidates}
                columns={columns}
                selectable
                searchValue={query}
                onSearchChange={(value) => updateParams({ q: value })}
                searchPlaceholder="Search candidates"
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSortChange={(key, direction) =>
                  updateParams({ sort: key, direction, page: 1 })
                }
                page={page}
                pageSize={10}
                onPageChange={(nextPage) => updateParams({ page: nextPage })}
                onSelectionChange={setSelectedIds}
                emptyTitle="No candidates found"
                emptyDescription="Try a different search or filter."
              />
            )}
            <CompareView
              open={compareOpen}
              candidates={selectedIds
                .slice(0, 3)
                .map((id) =>
                  visibleCandidates.find((candidate) => candidate.id === id),
                )
                .filter(Boolean)}
              onClose={() => {
                setCompareOpen(false)
                setSearchParams((current) => {
                  current.delete('compare')
                  current.delete('ids')
                  return current
                })
              }}
            />
          </div>
        )}
    </div>
  )
}
