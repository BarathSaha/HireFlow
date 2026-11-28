import { describe, expect, it } from 'vitest'
import { getNavigationItems } from '../src/features/auth/navigation'
import { ROLES } from '../src/features/auth/roles'

describe('role navigation', () => {
  it('limits interviewers to their work screens', () => {
    const destinations = getNavigationItems(ROLES.INTERVIEWER).map(
      (item) => item.to,
    )

    expect(destinations).toEqual(['/dashboard', '/candidates', '/calendar'])
  })

  it('shows admin tools only to admins', () => {
    const recruiterDestinations = getNavigationItems(ROLES.RECRUITER).map(
      (item) => item.to,
    )
    const adminDestinations = getNavigationItems(ROLES.ADMIN).map(
      (item) => item.to,
    )

    expect(recruiterDestinations).not.toContain('/settings')
    expect(adminDestinations).toContain('/settings')
  })
})
