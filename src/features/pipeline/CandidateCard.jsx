import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Avatar } from '../../components/ui/Avatar'

export function CandidateCard({ candidate, onOpen }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: candidate.id })

  return (
    <article
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
      }}
      className="rounded-lg border border-hireflow-border bg-hireflow-surface p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Move ${candidate.name}`}
          className="mt-0.5 flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary dark:hover:bg-white/5"
        >
          <GripVertical size={18} />
        </button>
        <button
          type="button"
          onClick={() => onOpen(candidate)}
          className="min-w-0 flex-1 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar name={candidate.name} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-hireflow-text">
                {candidate.name}
              </p>
              <p className="mt-0.5 truncate text-xs text-stone-500">
                {candidate.role}
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <Badge variant="neutral">{candidate.location}</Badge>
            <span className="text-xs font-medium tabular-nums">
              {candidate.rating}/5
            </span>
          </div>
        </button>
      </div>
    </article>
  )
}
