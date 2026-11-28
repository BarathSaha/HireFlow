import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-64 items-center justify-center p-6 text-center">
          <div>
            <h1 className="text-lg font-semibold">Something went wrong</h1>
            <button
              type="button"
              className="mt-4 min-h-11 rounded-lg bg-hireflow-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary focus-visible:ring-offset-2 dark:text-hireflow-bg"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
