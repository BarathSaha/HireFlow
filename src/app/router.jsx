import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { ErrorBoundary } from '../components/guards/ErrorBoundary'
import { Skeleton } from '../components/ui/Skeleton'
import { ProtectedRoute } from '../components/guards/ProtectedRoute'
import { ROLES } from '../features/auth/roles'

const LoginPage = lazy(() => import('../pages/LoginPage'))
const DashboardPage = lazy(() => import('../pages/DashboardPage'))
const JobsPage = lazy(() => import('../pages/JobsPage'))
const NewJobPage = lazy(() => import('../pages/NewJobPage'))
const JobDetailPage = lazy(() => import('../pages/JobDetailPage'))
const CandidatesPage = lazy(() => import('../pages/CandidatesPage'))
const CandidateDetailPage = lazy(() => import('../pages/CandidateDetailPage'))
const CalendarPage = lazy(() => import('../pages/CalendarPage'))
const AnalyticsPage = lazy(() => import('../pages/AnalyticsPage'))
const SettingsPage = lazy(() => import('../pages/SettingsPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

function PageLoading() {
  return (
    <div className="space-y-4 p-2" role="status" aria-label="Loading page">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
      <span className="sr-only">Loading</span>
    </div>
  )
}

export function AppRouter() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route
              path="/jobs"
              element={
                <ProtectedRoute allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
                  <JobsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/new"
              element={
                <ProtectedRoute allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
                  <NewJobPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/:jobId"
              element={
                <ProtectedRoute allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
                  <JobDetailPage />
                </ProtectedRoute>
              }
            />
            <Route path="/candidates" element={<CandidatesPage />} />
            <Route path="/candidates/:id" element={<CandidateDetailPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
                  <AnalyticsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute allow={[ROLES.ADMIN]}>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
