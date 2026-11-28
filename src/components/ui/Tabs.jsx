import { cn } from '../../utils/cn'

export function Tabs({ items, value, onChange, className }) {
  return (
    <div
      role="tablist"
      className={cn(
        'flex gap-1 overflow-x-auto border-b border-hireflow-border',
        className,
      )}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            'min-h-11 shrink-0 border-b-2 px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hireflow-primary',
            value === item.value
              ? 'border-hireflow-primary text-hireflow-primary'
              : 'border-transparent text-stone-500 hover:text-hireflow-text',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
