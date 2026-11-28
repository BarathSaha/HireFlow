export const initialPipelineState = {
  byStage: Object.fromEntries(
    ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'].map(
      (stage) => [stage, []],
    ),
  ),
  status: 'idle',
}

export function pipelineReducer(state, action) {
  switch (action.type) {
    case 'hydrate': {
      const byStage = Object.fromEntries(
        Object.keys(state.byStage).map((stage) => [stage, []]),
      )
      action.payload.forEach((candidate) => {
        byStage[candidate.stage] = [
          ...(byStage[candidate.stage] || []),
          candidate.id,
        ]
      })
      return { byStage, status: 'success' }
    }
    case 'move': {
      const { candidateId, fromStage, toStage } = action.payload
      const byStage = Object.fromEntries(
        Object.entries(state.byStage).map(([stage, ids]) => [
          stage,
          ids.filter((id) => id !== candidateId),
        ]),
      )
      byStage[toStage] = [...(byStage[toStage] || []), candidateId]
      if (fromStage !== toStage) byStage[fromStage] ||= []
      return { ...state, byStage }
    }
    default:
      return state
  }
}
