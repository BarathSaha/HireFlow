import { mkdir, writeFile } from 'node:fs/promises'

const departments = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'People',
]
const locations = [
  'New York, NY',
  'Austin, TX',
  'San Francisco, CA',
  'Remote',
  'London, UK',
]
const titles = [
  'Senior Frontend Engineer',
  'Product Designer',
  'Backend Engineer',
  'Growth Marketing Manager',
  'Account Executive',
  'People Operations Partner',
  'Engineering Manager',
  'Data Analyst',
  'UX Researcher',
  'Sales Development Representative',
  'Staff Platform Engineer',
  'Product Manager',
]
const firstNames = [
  'Avery',
  'Maya',
  'Liam',
  'Sofia',
  'Noah',
  'Iris',
  'Ethan',
  'Nina',
  'Mateo',
  'Chloe',
]
const lastNames = [
  'Patel',
  'Chen',
  'Williams',
  'Garcia',
  'Kim',
  'Martin',
  'Brown',
  'Johnson',
  'Singh',
  'Thompson',
]
const stages = [
  'Applied',
  'Screening',
  'Interview',
  'Offer',
  'Hired',
  'Rejected',
]

const jobs = titles.map((title, index) => ({
  id: `job-${String(index + 1).padStart(3, '0')}`,
  title,
  department: departments[index % departments.length],
  location: locations[index % locations.length],
  status: ['Open', 'Open', 'Open', 'Draft', 'Closed'][index % 5],
  employmentType: ['Full-time', 'Full-time', 'Contract'][index % 3],
  openings: (index % 3) + 1,
  applicants: 8 + ((index * 7) % 24),
  createdAt: `2026-${String((index % 8) + 1).padStart(2, '0')}-${String((index % 27) + 1).padStart(2, '0')}`,
  owner: ['Alex Rivera', 'Priya Shah', 'Jordan Lee'][index % 3],
}))

const candidates = Array.from({ length: 48 }, (_, index) => {
  const firstName = firstNames[index % firstNames.length]
  const lastName = lastNames[(index * 3) % lastNames.length]
  const stage = stages[index % stages.length]
  return {
    id: `cand-${String(index + 1).padStart(3, '0')}`,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index + 1}@example.com`,
    role: titles[index % titles.length],
    jobId: jobs[index % jobs.length].id,
    stage,
    rating: 3 + (index % 3) + (index % 2) * 0.5,
    location: locations[(index * 2) % locations.length],
    appliedAt: `2026-10-${String((index % 28) + 1).padStart(2, '0')}`,
  }
})

const users = [
  {
    id: 'user-admin',
    name: 'Alex Rivera',
    email: 'admin@hireflow.demo',
    role: 'admin',
  },
  {
    id: 'user-recruiter',
    name: 'Priya Shah',
    email: 'recruiter@hireflow.demo',
    role: 'recruiter',
  },
  {
    id: 'user-interviewer',
    name: 'Jordan Lee',
    email: 'interviewer@hireflow.demo',
    role: 'interviewer',
  },
]

const interviews = Array.from({ length: 30 }, (_, index) => ({
  id: `interview-${String(index + 1).padStart(3, '0')}`,
  candidateId: candidates[index % candidates.length].id,
  jobId: jobs[index % jobs.length].id,
  interviewerId: users[(index % 2) + 1].id,
  startsAt: `2026-11-${String((index % 24) + 1).padStart(2, '0')}T${String(9 + (index % 8)).padStart(2, '0')}:00:00`,
  status: ['Scheduled', 'Completed', 'Cancelled'][index % 3],
}))

await mkdir(new URL('../src/data/', import.meta.url), { recursive: true })
await Promise.all([
  writeFile(
    new URL('../src/data/jobs.json', import.meta.url),
    `${JSON.stringify(jobs, null, 2)}\n`,
  ),
  writeFile(
    new URL('../src/data/candidates.json', import.meta.url),
    `${JSON.stringify(candidates, null, 2)}\n`,
  ),
  writeFile(
    new URL('../src/data/users.json', import.meta.url),
    `${JSON.stringify(users, null, 2)}\n`,
  ),
  writeFile(
    new URL('../src/data/interviews.json', import.meta.url),
    `${JSON.stringify(interviews, null, 2)}\n`,
  ),
])

console.log(
  `Generated ${jobs.length} jobs, ${candidates.length} candidates, ${users.length} users, and ${interviews.length} interviews.`,
)
