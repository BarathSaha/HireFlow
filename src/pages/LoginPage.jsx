import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'
import { useAuth } from '../features/auth'
import { ROLES, ROLE_LABELS } from '../features/auth/roles'

export default function LoginPage() {
  const { user, login } = useAuth()
  const [role, setRole] = useState(ROLES.ADMIN)
  const navigate = useNavigate()
  const location = useLocation()
  if (user) return <Navigate to="/dashboard" replace />

  function handleSubmit(event) {
    event.preventDefault()
    if (login(role))
      navigate(location.state?.from?.pathname || '/dashboard', {
        replace: true,
      })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-hireflow-bg p-4 sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-hireflow-border bg-hireflow-surface shadow-sm">
        <div aria-hidden="true" className="h-1 bg-hireflow-primary" />
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-hireflow-primary text-sm font-bold text-white shadow-sm">
              HF
            </span>
            <span className="text-xl font-semibold text-hireflow-text">
              HireFlow
            </span>
          </div>
          <h1 className="text-2xl font-semibold text-hireflow-text">Sign in</h1>
          <p className="mt-2 text-sm text-stone-500">
            Choose a simulated role for this demo session.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Select
              label="Role"
              name="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              {Object.values(ROLES).map((value) => (
                <option key={value} value={value}>
                  {ROLE_LABELS[value]}
                </option>
              ))}
            </Select>
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
        </div>
      </div>
    </main>
  )
}
