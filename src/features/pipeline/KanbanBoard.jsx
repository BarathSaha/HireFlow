import { useEffect, useMemo, useReducer, useState } from 'react'
import {
  closestCorners,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { toast } from 'sonner'
import { CandidateDrawer } from '../candidates/CandidateDrawer'
import { useCandidates } from '../candidates/CandidatesContext'
import { PIPELINE_STAGES } from './stages'
import { KanbanColumn } from './KanbanColumn'
import { initialPipelineState, pipelineReducer } from './pipelineReducer'

export function KanbanBoard({ candidates }) {
  const { updateCandidate, refetch } = useCandidates()
  const [pipeline, dispatchPipeline] = useReducer(
    pipelineReducer,
    initialPipelineState,
  )
  const [drawerCandidate, setDrawerCandidate] = useState(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  useEffect(() => {
    dispatchPipeline({ type: 'hydrate', payload: candidates })
  }, [candidates])

  const candidateById = useMemo(
    () =>
      Object.fromEntries(
        candidates.map((candidate) => [candidate.id, candidate]),
      ),
    [candidates],
  )

  async function handleDragEnd({ active, over }) {
    if (!over) return
    const candidateId = String(active.id)
    const candidate = candidateById[candidateId]
    if (!candidate) return
    const overId = String(over.id)
    const toStage = PIPELINE_STAGES.includes(overId)
      ? overId
      : candidateById[overId]?.stage
    if (!toStage || toStage === candidate.stage) return
    const previousStage = candidate.stage

    dispatchPipeline({
      type: 'move',
      payload: { candidateId, fromStage: previousStage, toStage },
    })
    try {
      await updateCandidate(candidateId, { stage: toStage })
      toast.success(`Moved ${candidate.name} to ${toStage}`)
    } catch (error) {
      dispatchPipeline({
        type: 'move',
        payload: { candidateId, fromStage: toStage, toStage: previousStage },
      })
      toast.error(error.message)
      refetch()
    }
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-3 overflow-x-auto pb-5">
          {PIPELINE_STAGES.map((stage) => (
            <KanbanColumn
              key={stage}
              stage={stage}
              candidates={(pipeline.byStage[stage] || [])
                .map((id) => candidateById[id])
                .filter(Boolean)}
              onOpen={setDrawerCandidate}
            />
          ))}
        </div>
      </DndContext>
      <CandidateDrawer
        candidate={
          drawerCandidate
            ? candidateById[drawerCandidate.id] || drawerCandidate
            : null
        }
        open={Boolean(drawerCandidate)}
        onClose={() => setDrawerCandidate(null)}
      />
    </>
  )
}
