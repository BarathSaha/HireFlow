import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

export const Input = forwardRef(function Input(
  { label, error, hint, id, className, ...props },
  ref,
) {
  const inputId = id || props.name
  const descriptionId = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-hireflow-text"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={descriptionId}
        className={cn(
          'min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] placeholder:text-stone-400 focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20',
          error &&
            'border-hireflow-danger focus:border-hireflow-danger focus:ring-hireflow-danger/20',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-hireflow-danger">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="text-sm text-stone-500">
          {hint}
        </p>
      )}
    </div>
  )
})
