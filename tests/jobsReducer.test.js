import { describe, expect, it } from 'vitest'
import { initialJobsState, jobsReducer } from '../src/features/jobs/jobsReducer'

describe('jobsReducer', () => {
  it('normalizes jobs by id', () => {
    const state = jobsReducer(initialJobsState, {
      type: 'success',
      payload: [
        { id: 'job-1', title: 'Engineer' },
        { id: 'job-2', title: 'Designer' },
      ],
    })
    expect(state.ids).toEqual(['job-1', 'job-2'])
    expect(state.byId['job-2'].title).toBe('Designer')
  })

  it('records load failures', () => {
    const state = jobsReducer(initialJobsState, {
      type: 'error',
      payload: 'Unavailable',
    })
    expect(state.status).toBe('error')
    expect(state.error).toBe('Unavailable')
  })
})
