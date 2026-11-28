export function PageHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 border-b border-hireflow-border pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-hireflow-text sm:text-[1.75rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-[70ch] text-sm text-stone-500">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
  )
}
