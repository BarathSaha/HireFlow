export const initialJobsState = {
  byId: {},
  ids: [],
  status: 'idle',
  error: null,
}

export function jobsReducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, status: 'loading', error: null }
    case 'success': {
      const byId = Object.fromEntries(
        action.payload.map((job) => [job.id, job]),
      )
      return {
        byId,
        ids: action.payload.map((job) => job.id),
        status: 'success',
        error: null,
      }
    }
    case 'error':
      return { ...state, status: 'error', error: action.payload }
    case 'upsert': {
      const job = action.payload
      return {
        ...state,
        byId: { ...state.byId, [job.id]: job },
        ids: state.ids.includes(job.id) ? state.ids : [...state.ids, job.id],
      }
    }
    default:
      return state
  }
}
