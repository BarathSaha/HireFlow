import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../utils/cn'

export function Drawer({
  open,
  onClose,
  title,
  side = 'right',
  children,
  className,
}) {
  const panelRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return undefined
    const previousFocus = document.activeElement
    panelRef.current
      ?.querySelector(
        'button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      ?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = panel.querySelectorAll(
        'button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button
        type="button"
        aria-label="Close drawer"
        className="absolute inset-0 animate-[fade-in_160ms_ease-out] bg-stone-950/55 motion-reduce:animate-none"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'absolute top-0 h-full w-full max-w-md overflow-y-auto border-hireflow-border bg-hireflow-surface p-5 shadow-xl sm:max-w-lg sm:p-6',
          side === 'right'
            ? 'right-0 animate-[slide-in-right_180ms_ease-out] border-l motion-reduce:animate-none'
            : 'left-0 animate-[slide-in-left_180ms_ease-out] border-r motion-reduce:animate-none',
          className,
        )}
      >
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="text-lg font-semibold text-hireflow-text">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:hover:bg-white/5"
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </aside>
    </div>
  )
}
