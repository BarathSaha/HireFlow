import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../components/ui/Button'

const scorecardSchema = z.object({
  overall: z.coerce
    .number()
    .int()
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating must be at most 5'),
  recommendation: z.enum(['Strong yes', 'Yes', 'Maybe', 'No'], {
    error: 'Choose a recommendation',
  }),
  feedback: z
    .string()
    .trim()
    .min(10, 'Feedback must be at least 10 characters')
    .max(1000, 'Feedback must be at most 1000 characters'),
})

export function ScorecardForm({ candidate, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(scorecardSchema),
    defaultValues: {
      overall: 3,
      recommendation: 'Maybe',
      feedback: '',
    },
  })

  async function submit(values) {
    await onSubmit({
      ...values,
      id: `score-${candidate.id}-${(candidate.scorecards?.length || 0) + 1}`,
      candidateId: candidate.id,
      createdAt: candidate.appliedAt,
    })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div>
        <label
          htmlFor="overall"
          className="mb-1.5 block text-sm font-medium text-hireflow-text"
        >
          Overall rating
        </label>
        <select
          id="overall"
          {...register('overall')}
          aria-invalid={Boolean(errors.overall)}
          aria-describedby={errors.overall ? 'overall-error' : undefined}
          className="min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        {errors.overall && (
          <p id="overall-error" className="mt-1 text-sm text-hireflow-danger">
            {errors.overall.message}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="recommendation"
          className="mb-1.5 block text-sm font-medium text-hireflow-text"
        >
          Recommendation
        </label>
        <select
          id="recommendation"
          {...register('recommendation')}
          aria-invalid={Boolean(errors.recommendation)}
          aria-describedby={
            errors.recommendation ? 'recommendation-error' : undefined
          }
          className="min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
        >
          {['Strong yes', 'Yes', 'Maybe', 'No'].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        {errors.recommendation && (
          <p
            id="recommendation-error"
            className="mt-1 text-sm text-hireflow-danger"
          >
            {errors.recommendation.message}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="feedback"
          className="mb-1.5 block text-sm font-medium text-hireflow-text"
        >
          Interview feedback
        </label>
        <textarea
          id="feedback"
          rows={5}
          {...register('feedback')}
          aria-describedby={errors.feedback ? 'feedback-error' : undefined}
          className="w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 py-2.5 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
        />
        {errors.feedback && (
          <p id="feedback-error" className="mt-1 text-sm text-hireflow-danger">
            {errors.feedback.message}
          </p>
        )}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Saving...' : 'Submit scorecard'}
      </Button>
    </form>
  )
}
