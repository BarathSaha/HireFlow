export function ErrorState({ title = 'Unable to load', description, onRetry }) {
  return (
    <div
      className="rounded-xl border border-hireflow-border bg-hireflow-surface p-8 text-center sm:p-10"
      role="alert"
    >
      <p className="font-semibold text-hireflow-text">{title}</p>
      {description && (
        <p className="mt-1 text-sm text-stone-500">{description}</p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 min-h-11 rounded-lg border border-hireflow-border px-4 text-sm font-semibold transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:hover:bg-white/5"
        >
          Retry
        </button>
      )}
    </div>
  )
}
