import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../features/auth'
import { Avatar } from '../ui/Avatar'

export function Topbar({ onMenu }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('hireflow-theme')
    return saved
      ? saved === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('hireflow-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="flex h-16 items-center justify-between border-b border-hireflow-border bg-hireflow-surface px-4 sm:px-6">
      <button
        type="button"
        aria-label="Open navigation"
        onClick={onMenu}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-hireflow-text transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary md:hidden dark:hover:bg-white/5"
      >
        <Menu size={21} />
      </button>
      <span className="text-sm font-semibold text-hireflow-text md:hidden">
        HireFlow
      </span>
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => setDark((value) => !value)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-stone-600 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:text-stone-300 dark:hover:bg-white/5"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        {user && (
          <button
            type="button"
            aria-label={`Sign out ${user.name}`}
            onClick={() => {
              logout()
              navigate('/login', { replace: true })
            }}
            className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:hover:bg-white/5"
            title="Sign out"
          >
            <Avatar name={user.name} />
            <span className="hidden text-left lg:block">
              <span className="block font-semibold">{user.name}</span>
              <span className="block text-xs capitalize text-stone-500">
                {user.role}
              </span>
            </span>
          </button>
        )}
      </div>
    </header>
  )
}
