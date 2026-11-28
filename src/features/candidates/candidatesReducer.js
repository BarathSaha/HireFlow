export const initialCandidatesState = {
  byId: {},
  ids: [],
  stageMembership: {},
  status: 'idle',
  error: null,
}

export function candidatesReducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, status: 'loading', error: null }
    case 'success': {
      const byId = Object.fromEntries(
        action.payload.map((candidate) => [candidate.id, candidate]),
      )
      const stageMembership = action.payload.reduce((stages, candidate) => {
        const key = candidate.stage
        stages[key] = [...(stages[key] || []), candidate.id]
        return stages
      }, {})
      return {
        byId,
        ids: action.payload.map((candidate) => candidate.id),
        stageMembership,
        status: 'success',
        error: null,
      }
    }
    case 'error':
      return { ...state, status: 'error', error: action.payload }
    case 'upsert': {
      const candidate = action.payload
      const previous = state.byId[candidate.id]
      let stageMembership = state.stageMembership
      if (previous && previous.stage !== candidate.stage) {
        stageMembership = Object.fromEntries(
          Object.entries(stageMembership).map(([stage, ids]) => [
            stage,
            ids.filter((id) => id !== candidate.id),
          ]),
        )
        stageMembership[candidate.stage] = [
          ...(stageMembership[candidate.stage] || []),
          candidate.id,
        ]
      }
      return {
        ...state,
        byId: { ...state.byId, [candidate.id]: candidate },
        ids: state.ids.includes(candidate.id)
          ? state.ids
          : [...state.ids, candidate.id],
        stageMembership,
      }
    }
    default:
      return state
  }
}
