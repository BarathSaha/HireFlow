import { NavLink } from 'react-router-dom'
import { Drawer } from '../ui/Drawer'
import { cn } from '../../utils/cn'
import { useAuth } from '../../features/auth'
import { getNavigationItems } from '../../features/auth/navigation'

export function MobileNav({ open, onClose }) {
  const { user } = useAuth()
  const navItems = getNavigationItems(user?.role)

  return (
    <Drawer open={open} onClose={onClose} title="Navigation" side="left">
      <nav aria-label="Mobile navigation" className="space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary',
                isActive
                  ? 'bg-teal-50 text-hireflow-primary dark:bg-teal-950'
                  : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300',
              )
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>
    </Drawer>
  )
}
