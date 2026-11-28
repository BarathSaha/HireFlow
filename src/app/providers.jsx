import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from '../features/auth'
import { JobsProvider } from '../features/jobs/JobsContext'
import { CandidatesProvider } from '../features/candidates/CandidatesContext'

export function Providers({ children }) {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobsProvider>
          <CandidatesProvider>
            {children}
            <Toaster position="top-right" richColors closeButton />
          </CandidatesProvider>
        </JobsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
