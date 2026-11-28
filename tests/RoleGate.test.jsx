import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

let mockedUser = null

vi.mock('../src/features/auth', () => ({
  useAuth: () => ({ user: mockedUser }),
}))

import { RoleGate } from '../src/components/guards/RoleGate'

describe('RoleGate', () => {
  beforeEach(() => {
    mockedUser = null
  })

  it('renders fallback when the role is not allowed', () => {
    mockedUser = { role: 'interviewer' }
    render(
      <RoleGate allow={['admin']} fallback={<p>Restricted</p>}>
        <p>Admin tools</p>
      </RoleGate>,
    )
    expect(screen.getByText('Restricted')).toBeInTheDocument()
    expect(screen.queryByText('Admin tools')).not.toBeInTheDocument()
  })

  it('renders children for an allowed role', () => {
    mockedUser = { role: 'admin' }
    render(
      <RoleGate allow={['admin']}>
        <p>Admin tools</p>
      </RoleGate>,
    )
    expect(screen.getByText('Admin tools')).toBeInTheDocument()
  })
})
