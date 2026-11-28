import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import { mockApi } from '../../services/mockApi'
import { candidatesReducer, initialCandidatesState } from './candidatesReducer'

const CandidatesContext = createContext(null)

export function CandidatesProvider({ children }) {
  const [state, dispatch] = useReducer(
    candidatesReducer,
    initialCandidatesState,
  )

  const loadCandidates = useCallback(async () => {
    dispatch({ type: 'loading' })
    try {
      const candidates = await mockApi.getCandidates()
      dispatch({ type: 'success', payload: candidates })
    } catch (error) {
      dispatch({ type: 'error', payload: error.message })
    }
  }, [])

  useEffect(() => {
    loadCandidates()
  }, [loadCandidates])

  const candidates = useMemo(
    () => state.ids.map((id) => state.byId[id]),
    [state.byId, state.ids],
  )
  const updateCandidate = useCallback(
    async (candidateId, changes) => {
      const previous = state.byId[candidateId]
      if (!previous) throw new Error('Candidate not found.')
      const next = {
        ...previous,
        tags: changes.tags ?? previous.tags ?? [],
        notes: changes.notes ?? previous.notes ?? [],
        scorecards: changes.scorecards ?? previous.scorecards ?? [],
        ...changes,
      }
      dispatch({ type: 'upsert', payload: next })
      try {
        await mockApi.updateCandidate(next)
        return next
      } catch (error) {
        dispatch({ type: 'upsert', payload: previous })
        throw error
      }
    },
    [state.byId],
  )

  const bulkUpdateCandidates = useCallback(
    async (ids, changes) => {
      const previous = ids.map((id) => state.byId[id]).filter(Boolean)
      const nextById = { ...state.byId }
      previous.forEach((candidate) => {
        const next = { ...candidate, ...changes }
        if (changes.tags) {
          next.tags = Array.from(
            new Set([...(candidate.tags || []), ...changes.tags]),
          )
        }
        nextById[candidate.id] = next
        dispatch({ type: 'upsert', payload: next })
      })
      try {
        await mockApi.saveCandidates(
          Object.keys(nextById).map((id) => nextById[id]),
        )
      } catch (error) {
        previous.forEach((candidate) =>
          dispatch({ type: 'upsert', payload: candidate }),
        )
        throw error
      }
    },
    [state.byId],
  )

  const value = useMemo(
    () => ({
      ...state,
      candidates,
      refetch: loadCandidates,
      updateCandidate,
      bulkUpdateCandidates,
    }),
    [state, candidates, loadCandidates, updateCandidate, bulkUpdateCandidates],
  )
  return (
    <CandidatesContext.Provider value={value}>
      {children}
    </CandidatesContext.Provider>
  )
}

export function useCandidates() {
  const context = useContext(CandidatesContext)
  if (!context)
    throw new Error('useCandidates must be used within CandidatesProvider')
  return context
}
