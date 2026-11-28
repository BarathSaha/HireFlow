import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../features/auth'

export function ProtectedRoute({ children, allow = [] }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  if (allow.length && !allow.includes(user.role)) {
    return <Navigate to="/dashboard" replace />
  }
  return children || <Outlet />
}
