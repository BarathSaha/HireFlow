import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

export const Select = forwardRef(function Select(
  { label, error, id, className, children, ...props },
  ref,
) {
  const selectId = id || props.name
  const errorId = error && selectId ? `${selectId}-error` : undefined
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-hireflow-text"
        >
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={cn(
          'min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20',
          error &&
            'border-hireflow-danger focus:border-hireflow-danger focus:ring-hireflow-danger/20',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p id={errorId} className="text-sm text-hireflow-danger">
          {error}
        </p>
      )}
    </div>
  )
})
