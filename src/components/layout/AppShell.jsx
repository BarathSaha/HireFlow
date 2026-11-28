import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { MobileNav } from './MobileNav'

export function AppShell() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-hireflow-bg text-hireflow-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-hireflow-primary focus:px-4 focus:py-3 focus:text-white dark:focus:text-hireflow-bg"
      >
        Skip to main content
      </a>
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar onMenu={() => setMobileNavOpen(true)} />
        <main
          id="main-content"
          tabIndex="-1"
          className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8"
        >
          <Outlet />
        </main>
      </div>
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    </div>
  )
}
