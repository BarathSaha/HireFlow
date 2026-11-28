import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Tabs } from '../../components/ui/Tabs'
import {
  readStorage,
  removeStorage,
  writeStorage,
} from '../../services/storage'
import { useJobs } from './JobsContext'
import { useNavigate } from 'react-router-dom'

const baseSchema = z.object({
  title: z.string().trim().min(3, 'Enter at least 3 characters'),
  department: z.string().trim().min(2, 'Select a department'),
  location: z.string().trim().min(2, 'Enter a location'),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract']),
  openings: z.coerce.number().int().min(1).max(20),
  status: z.enum(['Draft', 'Open', 'Closed']),
  description: z
    .string()
    .trim()
    .min(20, 'Description must be at least 20 characters'),
  responsibilities: z.string().trim().min(10, 'Enter responsibilities'),
  requirements: z.string().trim().min(10, 'Enter requirements'),
})

const draftKey = 'create-job-draft'
const defaults = {
  title: '',
  department: 'Engineering',
  location: '',
  employmentType: 'Full-time',
  openings: 1,
  status: 'Draft',
  description: '',
  responsibilities: '',
  requirements: '',
}

export function JobFormSteps() {
  const navigate = useNavigate()
  const { createJob } = useJobs()
  const [step, setStep] = useState(0)
  const [draftSaved, setDraftSaved] = useState(false)
  const savedDraft = readStorage(draftKey, null)
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(baseSchema),
    defaultValues: savedDraft || defaults,
  })

  useEffect(() => {
    let timeout
    // React Hook Form's watch callback is the only supported draft subscription.
    // eslint-disable-next-line react-hooks/incompatible-library
    const subscription = watch((values) => {
      window.clearTimeout(timeout)
      timeout = window.setTimeout(() => {
        writeStorage(draftKey, values)
        setDraftSaved(true)
      }, 500)
    })
    return () => {
      window.clearTimeout(timeout)
      subscription.unsubscribe()
    }
  }, [watch])

  const fieldGroups = [
    ['title', 'department', 'location'],
    ['employmentType', 'openings', 'status'],
    ['description', 'responsibilities', 'requirements'],
  ]

  async function nextStep() {
    const valid = await trigger(fieldGroups[step])
    if (valid) setStep((current) => Math.min(2, current + 1))
  }

  async function submit(values) {
    const valid = await trigger(
      fieldGroups[0].concat(fieldGroups[1], fieldGroups[2]),
    )
    if (!valid) return
    try {
      await createJob(values)
      removeStorage(draftKey)
      toast.success('Job created')
      navigate('/jobs')
    } catch (error) {
      toast.error(error.message)
    }
  }

  function FieldError({ name }) {
    return errors[name] ? (
      <p className="mt-1 text-sm text-hireflow-danger">
        {errors[name].message}
      </p>
    ) : null
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="max-w-2xl rounded-xl border border-hireflow-border bg-hireflow-surface p-5 shadow-sm sm:p-6"
    >
      <Tabs
        items={[
          { value: '0', label: 'Basics' },
          { value: '1', label: 'Details' },
          { value: '2', label: 'Content' },
        ]}
        value={String(step)}
        onChange={(value) => setStep(Number(value))}
      />
      <div className="mt-5">
        {step === 0 && (
          <div className="space-y-4">
            <div>
              <Input label="Job title" name="title" {...register('title')} />
              <FieldError name="title" />
            </div>
            <div>
              <Select
                label="Department"
                name="department"
                {...register('department')}
              >
                {[
                  'Engineering',
                  'Product',
                  'Design',
                  'Marketing',
                  'Sales',
                  'People',
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </Select>
              <FieldError name="department" />
            </div>
            <div>
              <Input
                label="Location"
                name="location"
                {...register('location')}
              />
              <FieldError name="location" />
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Select
                label="Employment type"
                name="employmentType"
                {...register('employmentType')}
              >
                {['Full-time', 'Part-time', 'Contract'].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </Select>
            </div>
            <div>
              <Input
                label="Openings"
                type="number"
                min="1"
                max="20"
                name="openings"
                {...register('openings')}
              />
              <FieldError name="openings" />
            </div>
            <div>
              <Select label="Status" name="status" {...register('status')}>
                {['Draft', 'Open', 'Closed'].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </Select>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            {[
              ['description', 'Description', 5],
              ['responsibilities', 'Responsibilities', 4],
              ['requirements', 'Requirements', 4],
            ].map(([name, label, rows]) => (
              <div key={name}>
                <label
                  htmlFor={name}
                  className="mb-1.5 block text-sm font-medium text-hireflow-text"
                >
                  {label}
                </label>
                <textarea
                  id={name}
                  rows={rows}
                  {...register(name)}
                  className="w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 py-2.5 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
                />
                <FieldError name={name} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-hireflow-border pt-4">
        <p className="text-xs text-stone-500" aria-live="polite">
          {draftSaved ? 'Draft saved' : 'Saving draft...'}
        </p>
        <div className="flex gap-2">
          {step > 0 && (
            <Button
              variant="secondary"
              onClick={() => setStep((current) => current - 1)}
            >
              Back
            </Button>
          )}
          {step < 2 ? (
            <Button onClick={nextStep}>Continue</Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create job'}
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}
