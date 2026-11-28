export function FilterBar({ children }) {
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border border-hireflow-border bg-hireflow-surface p-3 sm:p-4">
      {children}
    </div>
  )
}
