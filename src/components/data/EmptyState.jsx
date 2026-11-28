export function EmptyState({ title = 'No results', description }) {
  return (
    <div className="rounded-xl border border-dashed border-hireflow-border bg-hireflow-surface/60 p-8 text-center sm:p-10">
      <p className="text-base font-semibold text-hireflow-text">{title}</p>
      {description && (
        <p className="mt-1 text-sm text-stone-500">{description}</p>
      )}
    </div>
  )
}
