import {
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react'
import { ROLES } from './roles'

const navigationItems = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: [ROLES.ADMIN, ROLES.RECRUITER, ROLES.INTERVIEWER],
  },
  {
    to: '/jobs',
    label: 'Jobs',
    icon: BriefcaseBusiness,
    roles: [ROLES.ADMIN, ROLES.RECRUITER],
  },
  {
    to: '/candidates',
    label: 'Candidates',
    icon: Users,
    roles: [ROLES.ADMIN, ROLES.RECRUITER, ROLES.INTERVIEWER],
  },
  {
    to: '/calendar',
    label: 'Calendar',
    icon: CalendarDays,
    roles: [ROLES.ADMIN, ROLES.RECRUITER, ROLES.INTERVIEWER],
  },
  {
    to: '/analytics',
    label: 'Analytics',
    icon: BarChart3,
    roles: [ROLES.ADMIN, ROLES.RECRUITER],
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: Settings,
    roles: [ROLES.ADMIN],
  },
]

export function getNavigationItems(role) {
  return navigationItems.filter((item) => item.roles.includes(role))
}
