import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DataTable } from '../src/components/data/DataTable'

const columns = [
  { key: 'name', header: 'Name', accessor: (row) => row.name, sortable: true },
  { key: 'role', header: 'Role', accessor: (row) => row.role, sortable: true },
]
const rows = [
  { id: '1', name: 'Avery Patel', role: 'Engineer' },
  { id: '2', name: 'Maya Garcia', role: 'Designer' },
]

describe('DataTable', () => {
  it('filters rows by search text', () => {
    const onSearchChange = vi.fn()
    const { rerender } = render(
      <DataTable
        data={rows}
        columns={columns}
        searchValue=""
        onSearchChange={onSearchChange}
        searchPlaceholder="Search people"
      />,
    )
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search people' }), {
      target: { value: 'maya' },
    })
    expect(onSearchChange).toHaveBeenCalledWith('maya')

    rerender(
      <DataTable
        data={rows}
        columns={columns}
        searchValue="maya"
        onSearchChange={onSearchChange}
        searchPlaceholder="Search people"
      />,
    )
    expect(screen.getAllByText('Maya Garcia').length).toBeGreaterThan(0)
    expect(screen.queryByText('Avery Patel')).not.toBeInTheDocument()
  })

  it('requests sorting and reports selected rows', async () => {
    const onSortChange = vi.fn()
    const onSelectionChange = vi.fn()
    render(
      <DataTable
        data={rows}
        columns={columns}
        selectable
        sortKey="name"
        sortDirection="asc"
        onSortChange={onSortChange}
        onSelectionChange={onSelectionChange}
        pageSize={1}
        page={1}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /name/i }))
    expect(onSortChange).toHaveBeenCalledWith('name', 'desc')

    fireEvent.click(screen.getAllByRole('checkbox', { name: /select row/i })[0])
    await waitFor(() => expect(onSelectionChange).toHaveBeenCalledWith(['1']))
  })

  it('shows an accessible empty state', () => {
    render(
      <DataTable
        data={[]}
        columns={columns}
        emptyTitle="No people"
        emptyDescription="Try another filter"
      />,
    )
    expect(screen.getByText('No people')).toBeInTheDocument()
    expect(screen.getByText('Try another filter')).toBeInTheDocument()
  })
})
