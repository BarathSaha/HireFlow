import { describe, expect, it } from 'vitest'
import {
  candidatesReducer,
  initialCandidatesState,
} from '../src/features/candidates/candidatesReducer'

describe('candidatesReducer', () => {
  it('normalizes candidates and stage membership', () => {
    const state = candidatesReducer(initialCandidatesState, {
      type: 'success',
      payload: [
        { id: 'cand-1', name: 'A', stage: 'Interview' },
        { id: 'cand-2', name: 'B', stage: 'Interview' },
      ],
    })
    expect(state.ids).toHaveLength(2)
    expect(state.stageMembership.Interview).toEqual(['cand-1', 'cand-2'])
  })

  it('moves a candidate to a new stage', () => {
    const loaded = candidatesReducer(initialCandidatesState, {
      type: 'success',
      payload: [{ id: 'cand-1', name: 'A', stage: 'Applied' }],
    })
    const moved = candidatesReducer(loaded, {
      type: 'upsert',
      payload: { id: 'cand-1', name: 'A', stage: 'Interview' },
    })
    expect(moved.byId['cand-1'].stage).toBe('Interview')
    expect(moved.stageMembership.Applied).not.toContain('cand-1')
    expect(moved.stageMembership.Interview).toContain('cand-1')
  })
})
