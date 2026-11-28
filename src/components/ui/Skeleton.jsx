import { cn } from '../../utils/cn'

export function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-lg bg-stone-200/80 dark:bg-white/10',
        className,
      )}
    />
  )
}
