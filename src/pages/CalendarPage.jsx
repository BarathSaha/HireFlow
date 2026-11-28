import { PageHeader } from '../components/layout/PageHeader'
import { useEffect, useState } from 'react'
import { addMonths, addWeeks, format, subMonths, subWeeks } from 'date-fns'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Tabs } from '../components/ui/Tabs'
import { Skeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/data/ErrorState'
import { CalendarGrid } from '../features/calendar/CalendarGrid'
import { EventModal } from '../features/calendar/EventModal'
import { mockApi } from '../services/mockApi'
import { useCandidates } from '../features/candidates'
import { toast } from 'sonner'
import { writeStorage } from '../services/storage'
import { RoleGate } from '../components/guards/RoleGate'
import { ROLES } from '../features/auth/roles'
import { useAuth } from '../features/auth'

export default function CalendarPage() {
  const { user } = useAuth()
  const { candidates, status: candidatesStatus } = useCandidates()
  const [mode, setMode] = useState('week')
  const [cursor, setCursor] = useState(new Date())
  const [interviews, setInterviews] = useState([])
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const visibleInterviews =
    user?.role === ROLES.INTERVIEWER
      ? interviews.filter(
          (interview) =>
            interview.interviewerId === user.id &&
            interview.status !== 'Cancelled',
        )
      : interviews

  async function loadCalendar() {
    setStatus('loading')
    try {
      const [nextInterviews, nextUsers] = await Promise.all([
        mockApi.getInterviews(),
        mockApi.getUsers(),
      ])
      setInterviews(nextInterviews)
      setUsers(nextUsers)
      setStatus('success')
    } catch (loadError) {
      setError(loadError.message)
      setStatus('error')
    }
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      loadCalendar()
    }, 0)
    return () => window.clearTimeout(timeout)
  }, [])

  function navigate(direction) {
    if (mode === 'month') {
      setCursor((value) =>
        direction > 0 ? addMonths(value, 1) : subMonths(value, 1),
      )
    } else {
      setCursor((value) =>
        direction > 0 ? addWeeks(value, 1) : subWeeks(value, 1),
      )
    }
  }

  async function saveInterview(interview) {
    try {
      const next = [...interviews, interview]
      writeStorage('interviews', next)
      setInterviews(next)
      toast.success('Interview scheduled')
    } catch (saveError) {
      toast.error(saveError.message)
    }
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Calendar"
        description="Schedule and interviews"
        actions={
          <RoleGate allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
            <Button onClick={() => setModalOpen(true)}>
              <Plus size={16} /> New interview
            </Button>
          </RoleGate>
        }
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          items={[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            aria-label="Previous"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={18} />
          </Button>
          <span className="min-w-32 text-center text-sm font-semibold">
            {format(cursor, mode === 'month' ? 'MMMM yyyy' : 'MMM d, yyyy')}
          </span>
          <Button
            variant="secondary"
            aria-label="Next"
            onClick={() => navigate(1)}
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>
      {status === 'loading' || candidatesStatus === 'loading' ? (
        <Skeleton className="h-96 w-full" />
      ) : status === 'error' ? (
        <ErrorState
          title="Unable to load calendar"
          description={error}
          onRetry={loadCalendar}
        />
      ) : (
        <CalendarGrid
          mode={mode}
          cursor={cursor}
          interviews={visibleInterviews}
          candidates={candidates}
          users={users}
          onDateChange={setCursor}
        />
      )}
      <EventModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        candidates={candidates}
        interviews={interviews}
        users={users}
        onSave={saveInterview}
      />
    </div>
  )
}
