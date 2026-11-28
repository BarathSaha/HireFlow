import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CandidateCard } from './CandidateCard'

export function KanbanColumn({ stage, candidates, onOpen }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage })

  return (
    <section
      ref={setNodeRef}
      className={`min-h-72 w-72 shrink-0 rounded-xl border p-3 ${
        isOver
          ? 'border-hireflow-primary bg-teal-50/50 shadow-sm dark:bg-teal-950/20'
          : 'border-hireflow-border bg-stone-50/80 dark:bg-white/[0.02]'
      }`}
      aria-label={`${stage} candidates`}
    >
      <header className="mb-3 flex items-center justify-between border-b border-hireflow-border pb-3">
        <h2 className="text-sm font-semibold text-hireflow-text">{stage}</h2>
        <span className="rounded-md bg-hireflow-surface px-2 py-1 text-xs font-semibold tabular-nums">
          {candidates.length}
        </span>
      </header>
      <SortableContext
        items={candidates.map((candidate) => candidate.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              onOpen={onOpen}
            />
          ))}
        </div>
      </SortableContext>
    </section>
  )
}
