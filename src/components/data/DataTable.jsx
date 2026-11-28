import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '../../utils/cn'
import { EmptyState } from './EmptyState'

export function DataTable({
  data = [],
  columns,
  getRowId = (row) => row.id,
  selectable = false,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search',
  sortKey,
  sortDirection = 'asc',
  onSortChange,
  page = 1,
  pageSize = 10,
  onPageChange,
  onSelectionChange,
  emptyTitle = 'No results',
  emptyDescription = 'Try changing your filters.',
  className,
}) {
  const [selected, setSelected] = useState(() => new Set())

  useEffect(() => {
    onSelectionChange?.(Array.from(selected))
  }, [selected, onSelectionChange])

  const searched = useMemo(() => {
    const query = searchValue.trim().toLowerCase()
    if (!query) return data
    return data.filter((row) =>
      columns.some((column) => {
        const value = column.accessor ? column.accessor(row) : row[column.key]
        return String(value ?? '')
          .toLowerCase()
          .includes(query)
      }),
    )
  }, [columns, data, searchValue])

  const sorted = useMemo(() => {
    if (!sortKey) return searched
    return [...searched].sort((left, right) => {
      const column = columns.find((item) => item.key === sortKey)
      const leftValue = column?.accessor ? column.accessor(left) : left[sortKey]
      const rightValue = column?.accessor
        ? column.accessor(right)
        : right[sortKey]
      if (leftValue == null) return 1
      if (rightValue == null) return -1
      const comparison =
        typeof leftValue === 'number'
          ? leftValue - rightValue
          : String(leftValue).localeCompare(String(rightValue))
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [columns, searched, sortDirection, sortKey])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const start = (safePage - 1) * pageSize
  const visibleRows = sorted.slice(start, start + pageSize)
  const visibleIds = visibleRows.map(getRowId)
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selected.has(id))

  function toggleRow(id) {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleVisible() {
    setSelected((current) => {
      const next = new Set(current)
      visibleIds.forEach((id) => {
        if (allVisibleSelected) next.delete(id)
        else next.add(id)
      })
      return next
    })
  }

  function handleSort(column) {
    if (!column.sortable) return
    const nextDirection =
      sortKey === column.key && sortDirection === 'asc' ? 'desc' : 'asc'
    onSortChange?.(column.key, nextDirection)
  }

  if (!sorted.length) {
    return (
      <div
        className={cn(
          'rounded-xl border border-hireflow-border bg-hireflow-surface p-4 sm:p-5',
          className,
        )}
      >
        {onSearchChange && (
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="mb-4 min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
          />
        )}
        <EmptyState title={emptyTitle} description={emptyDescription} />
      </div>
    )
  }

  return (
    <div className={cn('space-y-3', className)}>
      {onSearchChange && (
        <input
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="min-h-11 w-full rounded-lg border border-hireflow-border bg-hireflow-surface px-3 text-sm text-hireflow-text outline-none transition-[border-color,box-shadow] focus:border-hireflow-primary focus:ring-2 focus:ring-hireflow-primary/20"
        />
      )}

      <div className="hidden overflow-x-auto rounded-xl border border-hireflow-border bg-hireflow-surface sm:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hireflow-border bg-stone-50 text-xs font-semibold tracking-normal text-stone-600 dark:bg-white/5 dark:text-stone-300">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleVisible}
                    aria-label="Select all rows"
                    className="h-4 w-4 accent-hireflow-primary"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th key={column.key} scope="col" className="px-4 py-3.5">
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(column)}
                      className="flex items-center gap-1 rounded-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary"
                    >
                      {column.header}
                      {sortKey === column.key ? (
                        sortDirection === 'asc' ? (
                          <ArrowUp size={14} />
                        ) : (
                          <ArrowDown size={14} />
                        )
                      ) : (
                        <ArrowUpDown size={14} />
                      )}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-hireflow-border">
            {visibleRows.map((row) => {
              const id = getRowId(row)
              return (
                <tr
                  key={id}
                  className="transition-colors hover:bg-teal-50/40 dark:hover:bg-white/[0.03]"
                >
                  {selectable && (
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={selected.has(id)}
                        onChange={() => toggleRow(id)}
                        aria-label={`Select row ${id}`}
                        className="h-4 w-4 accent-hireflow-primary"
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-4 py-3.5 text-hireflow-text tabular-nums"
                    >
                      {column.render
                        ? column.render(row)
                        : column.accessor
                          ? column.accessor(row)
                          : row[column.key]}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 sm:hidden">
        {visibleRows.map((row) => {
          const id = getRowId(row)
          return (
            <article
              key={id}
              className="rounded-xl border border-hireflow-border bg-hireflow-surface p-4"
            >
              {selectable && (
                <label className="mb-3 flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selected.has(id)}
                    onChange={() => toggleRow(id)}
                    className="h-4 w-4 accent-hireflow-primary"
                  />
                  Select
                </label>
              )}
              <dl className="space-y-2">
                {columns.map((column) => (
                  <div
                    key={column.key}
                    className="flex items-start justify-between gap-4"
                  >
                    <dt className="text-xs font-semibold text-stone-500">
                      {column.header}
                    </dt>
                    <dd className="text-right text-sm text-hireflow-text">
                      {column.render
                        ? column.render(row)
                        : column.accessor
                          ? column.accessor(row)
                          : row[column.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          )
        })}
      </div>

      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className="text-sm text-stone-500">
          {sorted.length
            ? `${start + 1}-${Math.min(start + pageSize, sorted.length)} of ${sorted.length}`
            : '0 results'}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={safePage <= 1}
            onClick={() => onPageChange?.(safePage - 1)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-hireflow-border transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary disabled:opacity-40 dark:hover:bg-white/5"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="px-2 text-sm tabular-nums">
            {safePage} / {pageCount}
          </span>
          <button
            type="button"
            aria-label="Next page"
            disabled={safePage >= pageCount}
            onClick={() => onPageChange?.(safePage + 1)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-hireflow-border transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hireflow-primary disabled:opacity-40 dark:hover:bg-white/5"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
