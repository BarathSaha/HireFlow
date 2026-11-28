import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-hireflow-primary text-white shadow-sm hover:brightness-95 active:brightness-90 dark:text-hireflow-bg',
  secondary:
    'border border-hireflow-border bg-hireflow-surface text-hireflow-text hover:bg-stone-50 active:bg-stone-100 dark:hover:bg-white/5 dark:active:bg-white/10',
  danger:
    'bg-hireflow-danger text-white shadow-sm hover:brightness-95 active:brightness-90',
  ghost:
    'text-hireflow-text hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-white/5 dark:active:bg-white/10',
}

export const Button = forwardRef(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    type = 'button',
    children,
    ...props
  },
  ref,
) {
  const sizes = {
    sm: 'min-h-9 px-3 text-sm',
    md: 'min-h-11 px-4 text-sm',
    lg: 'min-h-12 px-5',
  }
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-[background-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99] motion-reduce:transform-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
})
