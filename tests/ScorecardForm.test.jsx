import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ScorecardForm } from '../src/features/candidates/ScorecardForm'

describe('ScorecardForm', () => {
  const candidate = { id: 'cand-1', appliedAt: '2026-10-01', scorecards: [] }

  it('shows Zod validation feedback for short feedback', async () => {
    render(<ScorecardForm candidate={candidate} onSubmit={vi.fn()} />)
    fireEvent.change(screen.getByLabelText('Interview feedback'), {
      target: { value: 'short' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Submit scorecard' }))
    expect(
      await screen.findByText('Feedback must be at least 10 characters'),
    ).toBeInTheDocument()
  })

  it('submits valid scorecard data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<ScorecardForm candidate={candidate} onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText('Overall rating'), {
      target: { value: '5' },
    })
    fireEvent.change(screen.getByLabelText('Recommendation'), {
      target: { value: 'Strong yes' },
    })
    fireEvent.change(screen.getByLabelText('Interview feedback'), {
      target: { value: 'Strong communication and excellent technical depth.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Submit scorecard' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce())
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      overall: 5,
      recommendation: 'Strong yes',
      candidateId: 'cand-1',
    })
  })
})
