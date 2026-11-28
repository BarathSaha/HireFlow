const STORAGE_PREFIX = 'hireflow:v1'
const STORAGE_VERSION = 1

function namespacedKey(key) {
  return `${STORAGE_PREFIX}:${key}`
}

export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(namespacedKey(key))
    if (!value) return fallback
    const envelope = JSON.parse(value)
    if (envelope?.version === STORAGE_VERSION && 'data' in envelope) {
      return envelope.data
    }
    if (Array.isArray(envelope)) return envelope
    return fallback
  } catch {
    removeStorage(key)
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(
      namespacedKey(key),
      JSON.stringify({ version: STORAGE_VERSION, data: value }),
    )
  } catch {
    return false
  }
  return true
}

export function removeStorage(key) {
  localStorage.removeItem(namespacedKey(key))
}
