import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import { mockApi } from '../../services/mockApi'
import { initialJobsState, jobsReducer } from './jobsReducer'

const JobsContext = createContext(null)

export function JobsProvider({ children }) {
  const [state, dispatch] = useReducer(jobsReducer, initialJobsState)

  const loadJobs = useCallback(async () => {
    dispatch({ type: 'loading' })
    try {
      const jobs = await mockApi.getJobs()
      dispatch({ type: 'success', payload: jobs })
    } catch (error) {
      dispatch({ type: 'error', payload: error.message })
    }
  }, [])

  useEffect(() => {
    loadJobs()
  }, [loadJobs])

  const jobs = useMemo(
    () => state.ids.map((id) => state.byId[id]),
    [state.byId, state.ids],
  )
  const createJob = useCallback(
    async (job) => {
      const nextJob = {
        ...job,
        id: `job-${String(state.ids.length + 1).padStart(3, '0')}`,
        applicants: 0,
        createdAt: new Date().toISOString().slice(0, 10),
        owner: 'Alex Rivera',
      }
      dispatch({ type: 'upsert', payload: nextJob })
      await mockApi.saveJobs([
        ...state.ids.map((id) => state.byId[id]),
        nextJob,
      ])
      return nextJob
    },
    [state.byId, state.ids],
  )
  const value = useMemo(
    () => ({ ...state, jobs, refetch: loadJobs, createJob }),
    [state, jobs, loadJobs, createJob],
  )
  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>
}

export function useJobs() {
  const context = useContext(JobsContext)
  if (!context) throw new Error('useJobs must be used within JobsProvider')
  return context
}
