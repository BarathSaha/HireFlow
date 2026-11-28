import { useSearchParams } from 'react-router-dom'

export function useUrlFilters(defaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const values = Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [
      key,
      searchParams.get(key) ?? fallback,
    ]),
  )

  function setValues(nextValues) {
    setSearchParams((current) => {
      Object.entries(nextValues).forEach(([key, value]) => {
        if (value === '' || value == null) current.delete(key)
        else current.set(key, value)
      })
      return current
    })
  }

  return [values, setValues]
}
