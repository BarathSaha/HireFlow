import { Modal } from '../../components/ui/Modal'
import { Badge } from '../../components/ui/Badge'

export function CompareView({ open, candidates, onClose }) {
  const fields = [
    ['Role', (candidate) => candidate.role],
    ['Stage', (candidate) => <Badge>{candidate.stage}</Badge>],
    ['Location', (candidate) => candidate.location],
    ['Rating', (candidate) => `${candidate.rating}/5`],
    ['Applied', (candidate) => candidate.appliedAt],
  ]

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Compare candidates"
      className="max-w-4xl"
    >
      {candidates.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="border-b border-hireflow-border p-3 text-left text-stone-500">
                  Field
                </th>
                {candidates.map((candidate) => (
                  <th
                    key={candidate.id}
                    className="border-b border-hireflow-border p-3 text-left"
                  >
                    {candidate.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fields.map(([label, accessor]) => (
                <tr key={label}>
                  <th className="border-b border-hireflow-border p-3 text-left text-xs font-medium text-stone-500">
                    {label}
                  </th>
                  {candidates.map((candidate) => (
                    <td
                      key={candidate.id}
                      className="border-b border-hireflow-border p-3"
                    >
                      {accessor(candidate)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-stone-500">
          Select up to three candidates to compare.
        </p>
      )}
    </Modal>
  )
}
