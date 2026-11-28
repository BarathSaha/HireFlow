import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Button } from '../src/components/ui/Button'

describe('foundation', () => {
  it('renders a button', () => {
    render(
      <MemoryRouter>
        <Button>Continue</Button>
      </MemoryRouter>,
    )
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
  })
})
