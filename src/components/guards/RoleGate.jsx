import { useAuth } from '../../features/auth'

export function RoleGate({ allow = [], children, fallback = null }) {
  const { user } = useAuth()
  if (!user || (allow.length && !allow.includes(user.role))) return fallback
  return children
}
