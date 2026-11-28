import { cn } from '../../utils/cn'

const variants = {
  neutral: 'bg-stone-100 text-stone-700 dark:bg-white/10 dark:text-stone-200',
  success:
    'bg-green-50 text-hireflow-success dark:bg-green-950/70 dark:text-green-300',
  warning:
    'bg-amber-50 text-hireflow-warning dark:bg-amber-950/70 dark:text-amber-300',
  danger: 'bg-red-50 text-hireflow-danger dark:bg-red-950/70 dark:text-red-300',
  primary: 'bg-teal-50 text-hireflow-primary dark:bg-teal-950/70',
}

export function Badge({ children, variant = 'neutral', className }) {
  return (
    <span
      className={cn(
        'inline-flex min-h-6 items-center rounded-md px-2.5 text-xs font-semibold leading-none',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
