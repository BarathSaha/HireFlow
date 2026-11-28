import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { CandidateDrawer } from '../features/candidates/CandidateDrawer'
import { useCandidates } from '../features/candidates'
import { Skeleton } from '../components/ui/Skeleton'
import { EmptyState } from '../components/data/EmptyState'
import { ErrorState } from '../components/data/ErrorState'
import { mockApi } from '../services/mockApi'
import { useAuth } from '../features/auth'
import { ROLES } from '../features/auth/roles'

export default function CandidateDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { candidates, status } = useCandidates()
  const [assignmentStatus, setAssignmentStatus] = useState(
    user?.role === ROLES.INTERVIEWER ? 'loading' : 'success',
  )
  const [assignmentError, setAssignmentError] = useState(null)
  const [isAssigned, setIsAssigned] = useState(false)
  const [retry, setRetry] = useState(0)
  const candidate = candidates.find((item) => item.id === id)

  useEffect(() => {
    if (user?.role !== ROLES.INTERVIEWER) return undefined

    let active = true
    mockApi
      .getInterviews()
      .then((interviews) => {
        if (!active) return
        setIsAssigned(
          interviews.some(
            (interview) =>
              interview.candidateId === id &&
              interview.interviewerId === user.id &&
              interview.status !== 'Cancelled',
          ),
        )
        setAssignmentStatus('success')
      })
      .catch((error) => {
        if (!active) return
        setAssignmentError(error.message)
        setAssignmentStatus('error')
      })

    return () => {
      active = false
    }
  }, [id, retry, user?.id, user?.role])

  const assignmentLoading =
    user?.role === ROLES.INTERVIEWER && assignmentStatus === 'loading'
  const assignmentDenied =
    user?.role === ROLES.INTERVIEWER &&
    assignmentStatus === 'success' &&
    !isAssigned

  return (
    <>
      <PageHeader
        title="Candidate details"
        description={candidate?.name || `Candidate ${id}`}
      />
      {status === 'loading' || status === 'idle' || assignmentLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : assignmentStatus === 'error' && user?.role === ROLES.INTERVIEWER ? (
        <ErrorState
          title="Unable to verify candidate assignment"
          description={assignmentError}
          onRetry={() => {
            setAssignmentError(null)
            setAssignmentStatus('loading')
            setRetry((current) => current + 1)
          }}
        />
      ) : assignmentDenied ? (
        <EmptyState
          title="Candidate not assigned to you"
          description="Interviewers can only open candidates assigned to their interviews."
        />
      ) : !candidate ? (
        <EmptyState
          title="Candidate not found"
          description="This candidate may have been removed."
        />
      ) : (
        <CandidateDrawer
          candidate={candidate}
          open
          onClose={() => navigate('/candidates')}
        />
      )}
    </>
  )
}
