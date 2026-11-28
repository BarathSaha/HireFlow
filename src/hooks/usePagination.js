import { useState } from 'react'

export function usePagination(totalItems, initialPageSize = 20) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize))
  return { page, pageSize, pageCount, setPage, setPageSize }
}
