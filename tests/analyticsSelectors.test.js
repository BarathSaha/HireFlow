import { describe, expect, it } from 'vitest'
import {
  buildFunnelData,
  buildSourceData,
  buildTimeToHireData,
} from '../src/features/analytics/selectors'

describe('analytics selectors', () => {
  const candidates = [
    { id: '1', stage: 'Applied' },
    { id: '2', stage: 'Interview' },
    { id: '3', stage: 'Hired' },
  ]

  it('builds stage counts for the funnel', () => {
    const funnel = buildFunnelData(candidates)
    expect(funnel.find((item) => item.stage === 'Applied').count).toBe(3)
    expect(funnel.find((item) => item.stage === 'Hired').count).toBe(1)
  })

  it('builds source and time-to-hire datasets', () => {
    expect(buildSourceData(candidates)).toHaveLength(4)
    expect(buildTimeToHireData(candidates)).toHaveLength(6)
  })
})
