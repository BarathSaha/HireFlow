import { cn } from '../../utils/cn'

const sizes = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-12 w-12 text-sm',
}

export function Avatar({ name = '', size = 'md', className }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200',
        sizes[size],
        className,
      )}
    >
      {initials}
    </span>
  )
}
