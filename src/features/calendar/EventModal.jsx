import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Button } from '../../components/ui/Button'
import { findInterviewConflicts } from './conflictUtils'

export function EventModal({
  open,
  onClose,
  candidates,
  interviews,
  users,
  onSave,
}) {
  const [candidateId, setCandidateId] = useState(candidates[0]?.id || '')
  const [interviewerId, setInterviewersId] = useState(
    users[1]?.id || users[0]?.id || '',
  )
  const [startsAt, setStartsAt] = useState('')
  const [status, setStatus] = useState('Scheduled')

  async function handleSubmit(event) {
    event.preventDefault()
    if (!candidateId || !interviewerId || !startsAt) return
    const nextEvent = {
      id: `interview-${Date.now()}`,
      candidateId,
      jobId:
        candidates.find((candidate) => candidate.id === candidateId)?.jobId ||
        '',
      interviewerId,
      startsAt,
      status,
    }
    const conflicts = findInterviewConflicts(nextEvent, interviews)
    if (conflicts.length) {
      toast.warning(
        `Conflict: ${conflicts.length} interview(s) overlap this time`,
      )
      return
    }
    await onSave(nextEvent)
    setStartsAt('')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Schedule interview"
      description="Choose a candidate and available time"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Candidate"
          value={candidateId}
          onChange={(event) => setCandidateId(event.target.value)}
        >
          {candidates.map((candidate) => (
            <option key={candidate.id} value={candidate.id}>
              {candidate.name}
            </option>
          ))}
        </Select>
        <Select
          label="Interviewer"
          value={interviewerId}
          onChange={(event) => setInterviewersId(event.target.value)}
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </Select>
        <Input
          label="Start time"
          type="datetime-local"
          name="startsAt"
          value={startsAt}
          onChange={(event) => setStartsAt(event.target.value)}
          required
        />
        <Select
          label="Status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          {['Scheduled', 'Completed', 'Cancelled'].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </Select>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Schedule</Button>
        </div>
      </form>
    </Modal>
  )
}
