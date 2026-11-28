import jobs from '../data/jobs.json'
import candidates from '../data/candidates.json'
import users from '../data/users.json'
import interviews from '../data/interviews.json'
import { readStorage, writeStorage } from './storage'

const FAILURE_RATE = 0.04
const delay = (ms = 450) =>
  new Promise((resolve) => window.setTimeout(resolve, ms))

async function request(value, failureRate = FAILURE_RATE) {
  await delay(350 + Math.floor(Math.random() * 500))
  if (Math.random() < failureRate) {
    throw new Error('The mock service could not complete the request.')
  }
  return structuredClone(value)
}

function persistedList(key, seed) {
  return readStorage(key, seed)
}

export const mockApi = {
  getJobs: async () => request(persistedList('jobs', jobs)),
  getCandidates: async () => request(persistedList('candidates', candidates)),
  getUsers: () => request(users, 0),
  getInterviews: async () => request(persistedList('interviews', interviews)),
  saveJobs: async (value) => {
    await delay(300)
    writeStorage('jobs', value)
    return structuredClone(value)
  },
  saveCandidates: async (value) => {
    await delay(300)
    if (Math.random() < FAILURE_RATE) {
      throw new Error('The mock service could not save candidate changes.')
    }
    writeStorage('candidates', value)
    return structuredClone(value)
  },
  updateCandidate: async (candidate) => {
    await delay(350 + Math.floor(Math.random() * 450))
    if (Math.random() < 0.08) {
      throw new Error(
        'Could not update the candidate. Your change was rolled back.',
      )
    }
    const persisted = persistedList('candidates', candidates)
    const next = persisted.map((item) =>
      item.id === candidate.id ? candidate : item,
    )
    writeStorage('candidates', next)
    return structuredClone(candidate)
  },
}
