import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-hireflow-bg p-4 text-center">
      <div className="w-full max-w-md rounded-xl border border-hireflow-border bg-hireflow-surface p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold text-hireflow-primary">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-hireflow-text">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          This page may have moved or is no longer available.
        </p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button>Back to dashboard</Button>
        </Link>
      </div>
    </main>
  )
}
