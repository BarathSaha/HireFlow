import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { useAuth } from '../../features/auth'
import { getNavigationItems } from '../../features/auth/navigation'

export function Sidebar({ collapsed = false }) {
  const { user } = useAuth()
  const navItems = getNavigationItems(user?.role)

  return (
    <aside
      className={cn(
        'hidden h-screen shrink-0 border-r border-hireflow-border bg-hireflow-surface md:flex md:w-20 md:flex-col lg:w-64',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="flex h-16 items-center justify-center border-b border-hireflow-border px-3 lg:justify-start lg:px-5">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 text-hireflow-text"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-hireflow-primary text-sm font-bold text-white shadow-sm dark:text-hireflow-bg">
            HF
          </span>
          {!collapsed && (
            <span className="hidden text-lg font-semibold lg:inline">
              HireFlow
            </span>
          )}
        </NavLink>
      </div>
      <nav aria-label="Main navigation" className="flex-1 space-y-1 p-2 lg:p-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            aria-label={label}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center justify-center gap-3 rounded-lg border-l-2 border-transparent px-2 text-sm font-medium transition-colors duration-150 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary focus-visible:ring-offset-2 md:px-0 lg:justify-start lg:px-3',
                isActive
                  ? 'border-l-hireflow-primary bg-teal-50 text-hireflow-primary dark:bg-teal-950'
                  : 'text-stone-600 hover:text-hireflow-text dark:text-stone-300 dark:hover:bg-white/5',
                collapsed && 'justify-center',
              )
            }
          >
            <Icon size={19} aria-hidden="true" />
            {!collapsed && <span className="hidden lg:inline">{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
