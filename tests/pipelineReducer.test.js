import { describe, expect, it } from 'vitest'
import {
  initialPipelineState,
  pipelineReducer,
} from '../src/features/pipeline/pipelineReducer'

describe('pipelineReducer', () => {
  it('hydrates candidates into stages', () => {
    const state = pipelineReducer(initialPipelineState, {
      type: 'hydrate',
      payload: [
        { id: 'cand-1', stage: 'Applied' },
        { id: 'cand-2', stage: 'Interview' },
      ],
    })
    expect(state.byStage.Applied).toEqual(['cand-1'])
    expect(state.byStage.Interview).toEqual(['cand-2'])
  })

  it('moves a candidate between stages', () => {
    const hydrated = pipelineReducer(initialPipelineState, {
      type: 'hydrate',
      payload: [{ id: 'cand-1', stage: 'Applied' }],
    })
    const moved = pipelineReducer(hydrated, {
      type: 'move',
      payload: {
        candidateId: 'cand-1',
        fromStage: 'Applied',
        toStage: 'Interview',
      },
    })
    expect(moved.byStage.Applied).not.toContain('cand-1')
    expect(moved.byStage.Interview).toContain('cand-1')
  })

  it('restores a moved candidate after rollback', () => {
    const hydrated = pipelineReducer(initialPipelineState, {
      type: 'hydrate',
      payload: [{ id: 'cand-1', stage: 'Applied' }],
    })
    const moved = pipelineReducer(hydrated, {
      type: 'move',
      payload: {
        candidateId: 'cand-1',
        fromStage: 'Applied',
        toStage: 'Offer',
      },
    })
    const rolledBack = pipelineReducer(moved, {
      type: 'move',
      payload: {
        candidateId: 'cand-1',
        fromStage: 'Offer',
        toStage: 'Applied',
      },
    })
    expect(rolledBack.byStage.Offer).not.toContain('cand-1')
    expect(rolledBack.byStage.Applied).toContain('cand-1')
  })
})
