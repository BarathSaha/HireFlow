import { describe, expect, it } from 'vitest'
import { findInterviewConflicts } from '../src/features/calendar/conflictUtils'

describe('findInterviewConflicts', () => {
  const existing = [
    {
      id: 'existing',
      interviewerId: 'user-recruiter',
      startsAt: '2026-11-28T10:00:00',
      status: 'Scheduled',
    },
  ]

  it('finds overlapping interviews for the same interviewer', () => {
    const conflicts = findInterviewConflicts(
      {
        interviewerId: 'user-recruiter',
        startsAt: '2026-11-28T10:30:00',
      },
      existing,
    )
    expect(conflicts).toHaveLength(1)
  })

  it('ignores cancelled and different-interviewer interviews', () => {
    const conflicts = findInterviewConflicts(
      {
        interviewerId: 'user-interviewer',
        startsAt: '2026-11-28T10:30:00',
      },
      [{ ...existing[0], status: 'Cancelled' }],
    )
    expect(conflicts).toHaveLength(0)
  })
})
