import { createContext, useContext, useMemo, useState } from 'react'
import { ROLES } from './roles'

const SESSION_KEY = 'hireflow-auth'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY))
    } catch {
      return null
    }
  })

  function login(role) {
    if (!Object.values(ROLES).includes(role)) return false
    const profiles = {
      [ROLES.ADMIN]: {
        id: 'user-admin',
        name: 'Alex Rivera',
        email: 'admin@hireflow.demo',
        role: ROLES.ADMIN,
      },
      [ROLES.RECRUITER]: {
        id: 'user-recruiter',
        name: 'Priya Shah',
        email: 'recruiter@hireflow.demo',
        role: ROLES.RECRUITER,
      },
      [ROLES.INTERVIEWER]: {
        id: 'user-interviewer',
        name: 'Jordan Lee',
        email: 'interviewer@hireflow.demo',
        role: ROLES.INTERVIEWER,
      },
    }
    const nextUser = profiles[role]
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
    return true
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
