import { useState } from 'react'
import { toast } from 'sonner'
import { Drawer } from '../../components/ui/Drawer'
import { Tabs } from '../../components/ui/Tabs'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { ScorecardForm } from './ScorecardForm'
import { useCandidates } from './CandidatesContext'
import { RoleGate } from '../../components/guards/RoleGate'
import { ROLES } from '../auth/roles'

export function CandidateDrawer({ candidate, open, onClose }) {
  const { updateCandidate } = useCandidates()
  const [tab, setTab] = useState('details')
  const [note, setNote] = useState('')
  const [tag, setTag] = useState('')

  if (!candidate) return null

  async function addNote(event) {
    event.preventEvent?.()
    event.preventDefault()
    if (!note.trim()) return
    const nextNotes = [
      ...(candidate.notes || []),
      {
        id: `note-${Date.now()}`,
        text: note.trim(),
        createdAt: new Date().toISOString(),
      },
    ]
    try {
      await updateCandidate(candidate.id, { notes: nextNotes })
      setNote('')
      toast.success('Note added')
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function addTag(event) {
    event.preventDefault()
    if (!tag.trim()) return
    const nextTags = Array.from(
      new Set([...(candidate.tags || []), tag.trim()]),
    )
    try {
      await updateCandidate(candidate.id, { tags: nextTags })
      setTag('')
      toast.success('Tag added')
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function submitScorecard(scorecard) {
    try {
      await updateCandidate(candidate.id, {
        scorecards: [...(candidate.scorecards || []), scorecard],
      })
      toast.success('Scorecard submitted')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <Drawer open={open} onClose={onClose} title={candidate.name}>
      <Tabs
        items={[
          { value: 'details', label: 'Details' },
          { value: 'timeline', label: 'Timeline' },
          { value: 'notes', label: 'Notes' },
          { value: 'scorecard', label: 'Scorecard' },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === 'details' && (
        <div className="mt-5 space-y-5">
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-stone-500">Role</dt>
              <dd className="mt-1 font-medium">{candidate.role}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Stage</dt>
              <dd className="mt-1">
                <Badge>{candidate.stage}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Email</dt>
              <dd className="mt-1 break-all">{candidate.email}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Location</dt>
              <dd className="mt-1">{candidate.location}</dd>
            </div>
          </dl>
          <div>
            <p className="text-sm font-medium">Tags</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(candidate.tags || []).length ? (
                candidate.tags.map((item) => (
                  <Badge key={item} variant="primary">
                    {item}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-stone-500">No tags</span>
              )}
            </div>
            <RoleGate allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
              <form onSubmit={addTag} className="mt-3 flex gap-2">
                <Input
                  name="tag"
                  value={tag}
                  onChange={(event) => setTag(event.target.value)}
                  placeholder="Add tag"
                  className="min-w-0"
                />
                <Button type="submit" size="sm">
                  Add
                </Button>
              </form>
            </RoleGate>
          </div>
        </div>
      )}

      {tab === 'timeline' && (
        <ol className="mt-5 space-y-4 border-l border-hireflow-border pl-4">
          <li>
            <p className="text-sm font-medium">Applied</p>
            <p className="text-xs text-stone-500">{candidate.appliedAt}</p>
          </li>
          {(candidate.scorecards || []).map((scorecard) => (
            <li key={scorecard.id}>
              <p className="text-sm font-medium">
                Scorecard: {scorecard.recommendation}
              </p>
              <p className="text-xs text-stone-500">{scorecard.createdAt}</p>
            </li>
          ))}
        </ol>
      )}

      {tab === 'notes' && (
        <div className="mt-5 space-y-4">
          <RoleGate allow={[ROLES.ADMIN, ROLES.RECRUITER]}>
            <form onSubmit={addNote} className="space-y-2">
              <label htmlFor="candidate-note" className="text-sm font-medium">
                New note
              </label>
              <textarea
                id="candidate-note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={4}
                className="w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 py-2.5 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
              />
              <Button type="submit" size="sm">
                Save note
              </Button>
            </form>
          </RoleGate>
          {(candidate.notes || []).length ? (
            <div className="space-y-3">
              {[...(candidate.notes || [])].reverse().map((item) => (
                <article
                  key={item.id}
                  className="rounded-lg border border-hireflow-border bg-stone-50/60 p-3 dark:bg-white/[0.03]"
                >
                  <p className="text-sm">{item.text}</p>
                  <p className="mt-2 text-xs text-stone-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-500">No notes yet.</p>
          )}
        </div>
      )}

      {tab === 'scorecard' && (
        <div className="mt-5">
          <ScorecardForm candidate={candidate} onSubmit={submitScorecard} />
        </div>
      )}
    </Drawer>
  )
}
