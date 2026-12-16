import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { createRef, useState } from 'react'
import { LocaleProvider } from '../../../../locale/locale-provider'
import { es } from '../../../../locales/es'
import { DataGrid, type DataGridColumn } from '..'

interface Person {
  id: number
  name: string
  score: number
}

const makeRows = (count: number): Person[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `Person ${index + 1}`,
    score: (index * 37) % 101,
  }))

const columns: DataGridColumn<Person>[] = [
  { header: 'Name', id: 'name', sortable: true },
  { align: 'end', cell: (row) => `${row.score} pts`, header: 'Score', id: 'score', sortable: true },
]

const rows = makeRows(50)

const bodyRows = (): HTMLElement[] =>
  screen.getAllByRole('row').filter((row) => row.getAttribute('aria-rowindex') !== '1')

const names = (): string[] =>
  bodyRows().map((row) => within(row).getAllByRole('gridcell')[0].textContent ?? '')

const cellAt = (row: number, col: number): HTMLElement => {
  const cell = document.querySelector<HTMLElement>(`[data-row="${row}"][data-col="${col}"]`)
  if (!cell) throw new Error(`No cell at ${row}, ${col}`)
  return cell
}

describe('DataGrid', () => {
  it('is a grid with the size of the data', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    const grid = screen.getByRole('grid', { name: 'People' })
    expect(grid).toHaveAttribute('aria-rowcount', '51')
    expect(grid).toHaveAttribute('aria-colcount', '2')
    expect(screen.getAllByRole('columnheader')).toHaveLength(2)
  })

  it('draws only the rows in view', () => {
    render(<DataGrid aria-label="People" columns={columns} height={200} rows={makeRows(10000)} />)
    expect(bodyRows().length).toBeLessThan(30)
    expect(bodyRows()[0]).toHaveAttribute('aria-rowindex', '2')
    expect(screen.getByRole('grid')).toHaveAttribute('aria-rowcount', '10001')
  })

  it('moves the window with the scroll', () => {
    render(<DataGrid aria-label="People" columns={columns} height={200} rows={makeRows(1000)} />)
    const grid = screen.getByRole('grid')
    Object.defineProperty(grid, 'scrollTop', { configurable: true, value: 40 * 500 })
    fireEvent.scroll(grid)
    expect(names()).toContain('Person 501')
    expect(names()).not.toContain('Person 1')
  })

  it('renders the value of a column or what its cell returns', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    expect(screen.getByText('Person 1')).toBeInTheDocument()
    expect(screen.getByText('0 pts')).toBeInTheDocument()
  })

  it('reads a column through its accessor', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[
          { accessor: (row: Person) => row.name.toUpperCase(), header: 'Name', id: 'upper' },
        ]}
        rows={rows}
      />,
    )
    expect(screen.getByText('PERSON 1')).toBeInTheDocument()
  })

  it('shows the empty content when there are no rows', () => {
    render(<DataGrid aria-label="People" columns={columns} empty="Nothing here" rows={[]} />)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
    expect(screen.getByRole('grid')).toHaveAttribute('aria-rowcount', '1')
  })

  it('forwards the ref and the native attributes', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <DataGrid aria-label="People" columns={columns} data-extra="yes" ref={ref} rows={rows} />,
    )
    expect(ref.current).toBe(screen.getByRole('grid'))
    expect(ref.current).toHaveAttribute('data-extra', 'yes')
  })

  it('applies the Loica classes, and none when it is unstyled', () => {
    const { rerender } = render(
      <DataGrid
        aria-label="People"
        className="mine"
        columns={columns}
        rows={rows}
        size="lg"
        variant="striped"
      />,
    )
    expect(screen.getByRole('grid')).toHaveClass('datagrid', 'lg', 'striped', 'mine')
    rerender(
      <DataGrid
        aria-label="People"
        className="mine"
        columns={columns}
        rows={rows}
        variant="unstyled"
      />,
    )
    expect(screen.getByRole('grid').className).toBe('mine')
  })

  it('sets the height of the rows from the size or from rowHeight', () => {
    const { rerender } = render(
      <DataGrid aria-label="People" columns={columns} rows={rows} size="sm" />,
    )
    expect(screen.getByRole('grid').style.getPropertyValue('--datagrid-row-height')).toBe('32px')
    rerender(<DataGrid aria-label="People" columns={columns} rowHeight={60} rows={rows} />)
    expect(screen.getByRole('grid').style.getPropertyValue('--datagrid-row-height')).toBe('60px')
    expect(bodyRows()[1].style.insetBlockStart).toBe('60px')
  })

  it('lets the style prop win', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} style={{ height: 123 }} />)
    expect(screen.getByRole('grid')).toHaveStyle({ height: '123px' })
  })
})

describe('DataGrid sorting', () => {
  it('sorts by a header and flips the direction', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    const head = screen.getByRole('columnheader', { name: 'Score' })
    expect(head).toHaveAttribute('aria-sort', 'none')
    fireEvent.click(head)
    expect(head).toHaveAttribute('aria-sort', 'ascending')
    expect(names()[0]).toBe('Person 1')
    fireEvent.click(head)
    expect(head).toHaveAttribute('aria-sort', 'descending')
    expect(screen.getAllByRole('gridcell')[1].textContent).toBe('100 pts')
    fireEvent.click(head)
    expect(head).toHaveAttribute('aria-sort', 'none')
  })

  it('sorts with the keyboard', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    const head = screen.getByRole('columnheader', { name: 'Name' })
    fireEvent.keyDown(head, { key: 'Enter' })
    expect(head).toHaveAttribute('aria-sort', 'ascending')
    fireEvent.keyDown(head, { key: ' ' })
    expect(head).toHaveAttribute('aria-sort', 'descending')
    expect(names()[0]).toBe('Person 50')
  })

  it('does not sort a column that is not sortable', () => {
    render(<DataGrid aria-label="People" columns={[{ header: 'Name', id: 'name' }]} rows={rows} />)
    const head = screen.getByRole('columnheader')
    expect(head).not.toHaveAttribute('aria-sort')
    fireEvent.click(head)
    fireEvent.keyDown(head, { key: 'Enter' })
    expect(head).not.toHaveAttribute('aria-sort')
  })

  it('starts from defaultSort and reports changes', () => {
    const onSortChange = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        defaultSort={{ column: 'name', direction: 'descending' }}
        onSortChange={onSortChange}
        rows={rows}
      />,
    )
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    fireEvent.click(screen.getByRole('columnheader', { name: 'Score' }))
    expect(onSortChange).toHaveBeenCalledWith({ column: 'score', direction: 'ascending' })
  })

  it('can be controlled', () => {
    function Controlled(): React.ReactNode {
      const [sort, setSort] = useState<{
        column: string
        direction: 'ascending' | 'descending'
      } | null>(null)
      return (
        <DataGrid
          aria-label="People"
          columns={columns}
          onSortChange={setSort}
          rows={rows}
          sort={sort}
        />
      )
    }
    render(<Controlled />)
    fireEvent.click(screen.getByRole('columnheader', { name: 'Name' }))
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
  })

  it('uses the sortFn of a column', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[
          {
            header: 'Name',
            id: 'name',
            sortable: true,
            sortFn: (first: Person, second: Person) => second.id - first.id,
          },
        ]}
        defaultSort={{ column: 'name', direction: 'ascending' }}
        rows={rows}
      />,
    )
    expect(names()[0]).toBe('Person 50')
  })

  it('sorts by the accessor of the column', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[
          { accessor: (row: Person) => -row.id, header: 'Name', id: 'name', sortable: true },
        ]}
        defaultSort={{ column: 'name', direction: 'ascending' }}
        rows={rows}
      />,
    )
    expect(names()[0]).toBe('-50')
  })
})

describe('DataGrid manual sort', () => {
  it('reports the sort without reordering the rows', () => {
    const onSortChange = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        manualSort
        onSortChange={onSortChange}
        rows={[...rows].reverse()}
      />,
    )
    const first = names()[0]
    fireEvent.click(screen.getByRole('columnheader', { name: /Name/ }))
    expect(onSortChange).toHaveBeenCalledWith({ column: 'name', direction: 'ascending' })
    expect(names()[0]).toBe(first)
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveAttribute(
      'aria-sort',
      'ascending',
    )
  })

  it('goes back to the top when the sort changes', () => {
    render(<DataGrid aria-label="People" columns={columns} manualSort rows={rows} />)
    const grid = screen.getByRole('grid')
    grid.scrollTop = 400
    fireEvent.click(screen.getByRole('columnheader', { name: /Name/ }))
    expect(grid.scrollTop).toBe(0)
  })

  it('shows the sort it is given', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        manualSort
        rows={rows}
        sort={{ column: 'score', direction: 'descending' }}
      />,
    )
    expect(screen.getByRole('columnheader', { name: /Score/ })).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    expect(names()[0]).toBe('Person 1')
  })
})

describe('DataGrid end reached', () => {
  it('is called when every row fits in two screens', () => {
    const onEndReached = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        height={200}
        onEndReached={onEndReached}
        rows={makeRows(8)}
      />,
    )
    expect(onEndReached).toHaveBeenCalledTimes(1)
  })

  it('waits for the scroll when there are many rows', () => {
    const onEndReached = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        height={200}
        onEndReached={onEndReached}
        rows={makeRows(1000)}
      />,
    )
    expect(onEndReached).not.toHaveBeenCalled()
    const grid = screen.getByRole('grid')
    Object.defineProperty(grid, 'scrollTop', { configurable: true, value: 40 * 500 })
    fireEvent.scroll(grid)
    expect(onEndReached).not.toHaveBeenCalled()
    Object.defineProperty(grid, 'scrollTop', { configurable: true, value: 40 * 992 })
    fireEvent.scroll(grid)
    expect(onEndReached).toHaveBeenCalledTimes(1)
  })

  it('is called once for each number of rows', () => {
    const onEndReached = vi.fn()
    const props = { 'aria-label': 'People', columns, height: 200, onEndReached }
    const { rerender } = render(<DataGrid {...props} rows={makeRows(8)} />)
    rerender(<DataGrid {...props} rows={makeRows(8)} />)
    expect(onEndReached).toHaveBeenCalledTimes(1)
    rerender(<DataGrid {...props} rows={makeRows(10)} />)
    expect(onEndReached).toHaveBeenCalledTimes(2)
  })

  it('does not ask for rows when the grid is empty', () => {
    const onEndReached = vi.fn()
    render(<DataGrid aria-label="People" columns={columns} onEndReached={onEndReached} rows={[]} />)
    expect(onEndReached).not.toHaveBeenCalled()
  })

  it('says the total is unknown while it is set', () => {
    const { rerender } = render(
      <DataGrid aria-label="People" columns={columns} onEndReached={() => undefined} rows={rows} />,
    )
    expect(screen.getByRole('grid')).toHaveAttribute('aria-rowcount', '-1')
    rerender(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    expect(screen.getByRole('grid')).toHaveAttribute('aria-rowcount', '51')
  })
})

describe('DataGrid keyboard', () => {
  it('has a single tab stop, on the first header', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    expect(document.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
    expect(cellAt(-1, 0)).toHaveAttribute('tabindex', '0')
  })

  it('moves between cells with the arrow keys', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    cellAt(-1, 0).focus()
    fireEvent.keyDown(cellAt(-1, 0), { key: 'ArrowDown' })
    expect(cellAt(0, 0)).toHaveFocus()
    fireEvent.keyDown(cellAt(0, 0), { key: 'ArrowRight' })
    expect(cellAt(0, 1)).toHaveFocus()
    fireEvent.keyDown(cellAt(0, 1), { key: 'ArrowUp' })
    expect(cellAt(-1, 1)).toHaveFocus()
    expect(cellAt(-1, 1)).toHaveAttribute('tabindex', '0')
    expect(cellAt(-1, 0)).toHaveAttribute('tabindex', '-1')
  })

  it('does nothing when the grid cannot move', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    cellAt(-1, 0).focus()
    fireEvent.keyDown(cellAt(-1, 0), { key: 'ArrowLeft' })
    expect(cellAt(-1, 0)).toHaveFocus()
    fireEvent.keyDown(cellAt(-1, 0), { key: 'a' })
    expect(cellAt(-1, 0)).toHaveFocus()
  })

  it('jumps to the last row even when it is not in the page', () => {
    render(<DataGrid aria-label="People" columns={columns} height={200} rows={makeRows(1000)} />)
    cellAt(-1, 0).focus()
    fireEvent.keyDown(cellAt(-1, 0), { key: 'End', ctrlKey: true })
    expect(cellAt(999, 1)).toHaveFocus()
    expect(screen.getByRole('gridcell', { name: 'Person 1000' })).toBeInTheDocument()
    fireEvent.keyDown(cellAt(999, 1), { key: 'Home', ctrlKey: true })
    expect(cellAt(-1, 0)).toHaveFocus()
  })

  it('moves a page at a time', () => {
    render(<DataGrid aria-label="People" columns={columns} height={200} rows={makeRows(1000)} />)
    cellAt(-1, 0).focus()
    fireEvent.keyDown(cellAt(-1, 0), { key: 'PageDown' })
    expect(cellAt(3, 0)).toHaveFocus()
    fireEvent.keyDown(cellAt(3, 0), { key: 'PageUp' })
    expect(cellAt(-1, 0)).toHaveFocus()
  })

  it('follows the focus of the pointer', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    act(() => cellAt(4, 1).focus())
    expect(cellAt(4, 1)).toHaveAttribute('tabindex', '0')
  })

  it('keeps the tab stop inside the grid when the rows shrink', () => {
    const { rerender } = render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    act(() => cellAt(10, 0).focus())
    rerender(<DataGrid aria-label="People" columns={columns} rows={rows.slice(0, 5)} />)
    expect(document.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
    expect(cellAt(4, 0)).toHaveAttribute('tabindex', '0')
  })
})

describe('DataGrid selection', () => {
  it('has no checkboxes unless it is selectable', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
    expect(screen.getByRole('grid')).not.toHaveAttribute('aria-multiselectable')
  })

  it('selects a row with its checkbox and reports it', () => {
    const onSelectedChange = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        onSelectedChange={onSelectedChange}
        rows={rows}
        selectable
      />,
    )
    expect(screen.getByRole('grid')).toHaveAttribute('aria-multiselectable', 'true')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 2' }))
    expect(onSelectedChange).toHaveBeenCalledWith(['2'])
    expect(bodyRows()[1]).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 2' }))
    expect(onSelectedChange).toHaveBeenLastCalledWith([])
    expect(bodyRows()[1]).toHaveAttribute('aria-selected', 'false')
  })

  it('selects every row from the header and shows the mixed state', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} selectable />)
    const all = screen.getByRole('checkbox', { name: 'Select all rows' })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 1' }))
    expect(all).toHaveAttribute('data-indeterminate')
    fireEvent.click(all)
    expect(all).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Select row 3' })).toBeChecked()
    fireEvent.click(all)
    expect(all).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Select row 1' })).not.toBeChecked()
  })

  it('names the selection column apart from its checkbox', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} selectable />)
    expect(screen.getAllByRole('columnheader')[0]).toHaveAccessibleName('Selection')
  })

  it('keeps the checkboxes out of the tab order', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} selectable />)
    for (const box of screen.getAllByRole('checkbox')) expect(box).toHaveAttribute('tabindex', '-1')
    expect(document.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
  })

  it('toggles the row with Space and everything from the header', () => {
    const onSelectedChange = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        onSelectedChange={onSelectedChange}
        rows={rows}
        selectable
      />,
    )
    fireEvent.keyDown(cellAt(2, 1), { key: ' ' })
    expect(onSelectedChange).toHaveBeenCalledWith(['3'])
    fireEvent.keyDown(cellAt(-1, 0), { key: ' ' })
    expect(onSelectedChange).toHaveBeenLastCalledWith(expect.arrayContaining(['1', '3', '50']))
    fireEvent.keyDown(cellAt(-1, 0), { key: 'Enter' })
    expect(onSelectedChange).toHaveBeenLastCalledWith([])
  })

  it('does not toggle twice when the checkbox has the focus', () => {
    const onSelectedChange = vi.fn()
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        onSelectedChange={onSelectedChange}
        rows={rows}
        selectable
      />,
    )
    fireEvent.keyDown(screen.getByRole('checkbox', { name: 'Select row 1' }), { key: ' ' })
    expect(onSelectedChange).not.toHaveBeenCalled()
  })

  it('leaves Space alone when the grid cannot select', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} />)
    const notPrevented = fireEvent.keyDown(cellAt(0, 0), { key: ' ' })
    expect(notPrevented).toBe(true)
  })

  it('can be controlled and uses getRowId', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        getRowId={(row) => row.name}
        rows={rows}
        selectable
        selected={['Person 2']}
      />,
    )
    expect(screen.getByRole('checkbox', { name: 'Select row 2' })).toBeChecked()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 3' }))
    expect(screen.getByRole('checkbox', { name: 'Select row 3' })).not.toBeChecked()
  })

  it('starts from defaultSelected', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={columns}
        defaultSelected={['1']}
        rows={rows}
        selectable
      />,
    )
    expect(screen.getByRole('checkbox', { name: 'Select row 1' })).toBeChecked()
  })

  it('does not call the grid all selected when there are no rows', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={[]} selectable />)
    expect(screen.getByRole('checkbox', { name: 'Select all rows' })).not.toBeChecked()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
  })
})

describe('DataGrid pinned columns', () => {
  const pinned: DataGridColumn<Person>[] = [
    { header: 'Score', id: 'score', pinned: 'end', width: 100 },
    { header: 'Name', id: 'name', width: 200 },
    { header: 'Id', id: 'id', pinned: 'start', width: 80 },
  ]

  it('orders them at the edges and positions them', () => {
    render(<DataGrid aria-label="People" columns={pinned} rows={rows} selectable />)
    const heads = screen.getAllByRole('columnheader')
    expect(heads.map((head) => head.textContent)).toEqual(['', 'Id', 'Name', 'Score'])
    expect(heads[1]).toHaveAttribute('data-pinned', 'start')
    expect(heads[1]).toHaveAttribute('data-pin-edge')
    expect(heads[3]).toHaveAttribute('data-pinned', 'end')
    expect(heads[3]).toHaveAttribute('data-pin-edge')
    expect(heads[1].style.insetInlineStart).toBe('var(--datagrid-pin-1)')
    expect(heads[3].style.insetInlineEnd).toBe('var(--datagrid-pin-3)')
    const grid = screen.getByRole('grid')
    expect(grid.style.getPropertyValue('--datagrid-pin-1')).toBe('48px')
    expect(grid.style.getPropertyValue('--datagrid-pin-3')).toBe('0px')
    expect(grid.style.getPropertyValue('--datagrid-pad-start')).toBe('128px')
    expect(grid.style.getPropertyValue('--datagrid-width')).toBe('428px')
    expect(screen.getByRole('gridcell', { name: '1' })).toHaveAttribute('data-pinned', 'start')
  })

  it('marks the selection column as the edge when nothing else is pinned at the start', () => {
    render(<DataGrid aria-label="People" columns={columns} rows={rows} selectable />)
    expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('data-pin-edge')
  })
})

describe('DataGrid resizing', () => {
  const resizable: DataGridColumn<Person>[] = [
    { header: 'Name', id: 'name', maxWidth: 400, minWidth: 100, width: 200 },
    { header: 'Id', id: 'id', pinned: 'end', width: 100 },
    { header: 'Score', id: 'score', resizable: false, width: 100 },
  ]
  const width = (): string => screen.getByRole('grid').style.getPropertyValue('--datagrid-columns')

  it('has handles only for the columns that can resize', () => {
    render(<DataGrid aria-label="People" columns={resizable} resizable rows={rows} />)
    expect(screen.getAllByRole('separator')).toHaveLength(2)
    expect(screen.getByRole('separator', { name: 'Resize Name' })).toBeInTheDocument()
  })

  it('has none unless asked', () => {
    render(<DataGrid aria-label="People" columns={resizable} rows={rows} />)
    expect(screen.queryAllByRole('separator')).toHaveLength(0)
  })

  it('resizes with the keyboard inside the limits', () => {
    render(<DataGrid aria-label="People" columns={resizable} resizable rows={rows} />)
    const head = cellAt(-1, 0)
    fireEvent.keyDown(head, { key: 'ArrowRight', shiftKey: true })
    expect(width()).toBe('216px 100px 100px')
    fireEvent.keyDown(head, { key: 'ArrowLeft', shiftKey: true })
    fireEvent.keyDown(head, { key: 'ArrowLeft', shiftKey: true })
    expect(width()).toBe('184px 100px 100px')
    for (let index = 0; index < 20; index += 1)
      fireEvent.keyDown(head, { key: 'ArrowLeft', shiftKey: true })
    expect(width()).toBe('100px 100px 100px')
    for (let index = 0; index < 40; index += 1)
      fireEvent.keyDown(head, { key: 'ArrowRight', shiftKey: true })
    expect(width()).toBe('400px 100px 100px')
  })

  it('grows a column pinned at the end towards the start', () => {
    render(<DataGrid aria-label="People" columns={resizable} resizable rows={rows} />)
    fireEvent.keyDown(cellAt(-1, 2), { key: 'ArrowLeft', shiftKey: true })
    expect(width()).toBe('200px 100px 116px')
  })

  it('ignores Shift and the arrows on a column that cannot resize', () => {
    render(<DataGrid aria-label="People" columns={resizable} resizable rows={rows} />)
    fireEvent.keyDown(cellAt(-1, 1), { key: 'ArrowRight', shiftKey: true })
    expect(width()).toBe('200px 100px 100px')
  })

  it('resizes by dragging the handle', () => {
    const setPointerCapture = vi.fn()
    const releasePointerCapture = vi.fn()
    Object.assign(HTMLElement.prototype, {
      hasPointerCapture: () => true,
      releasePointerCapture,
      setPointerCapture,
    })
    render(<DataGrid aria-label="People" columns={resizable} resizable rows={rows} />)
    const handle = screen.getByRole('separator', { name: 'Resize Name' })
    fireEvent.pointerMove(handle, { clientX: 500, pointerId: 1 })
    expect(width()).toBe('200px 100px 100px')
    fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 150, pointerId: 1 })
    expect(width()).toBe('250px 100px 100px')
    fireEvent.pointerUp(handle, { pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 300, pointerId: 1 })
    expect(width()).toBe('250px 100px 100px')
    expect(setPointerCapture).toHaveBeenCalled()
    expect(releasePointerCapture).toHaveBeenCalled()
    fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 })
    fireEvent.pointerCancel(handle, { pointerId: 1 })
  })

  it('does not sort when the handle is clicked', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[{ header: 'Name', id: 'name', resizable: true, sortable: true }]}
        rows={rows}
      />,
    )
    fireEvent.click(screen.getByRole('separator'))
    expect(screen.getByRole('columnheader')).toHaveAttribute('aria-sort', 'none')
  })
})

describe('DataGrid texts', () => {
  it('reads its labels from the LocaleProvider', () => {
    render(
      <LocaleProvider locale="es" messages={es}>
        <DataGrid aria-label="Personas" columns={columns} resizable rows={rows} selectable />
      </LocaleProvider>,
    )
    expect(
      screen.getByRole('checkbox', { name: 'Seleccionar todas las filas' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Seleccionar fila 1' })).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')[0]).toHaveAccessibleName('Selección')
    expect(screen.getByRole('separator', { name: 'Cambiar el tamaño de Name' })).toBeInTheDocument()
  })

  it('names a column that has a node as header', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[
          { header: <b>Bold</b>, id: 'a', label: 'Strong', resizable: true },
          { header: <b>Bold</b>, id: 'b', resizable: true },
        ]}
        rows={rows}
      />,
    )
    expect(screen.getByRole('separator', { name: 'Resize Strong' })).toBeInTheDocument()
    expect(screen.getByRole('separator', { name: 'Resize b' })).toBeInTheDocument()
  })

  it('shows what a value that is not text has', () => {
    render(
      <DataGrid
        aria-label="People"
        columns={[
          { header: 'Flag', id: 'flag' },
          { header: 'Big', id: 'big' },
          { header: 'None', id: 'none' },
        ]}
        rows={[{ big: 10n, flag: true, id: 1, none: null }]}
      />,
    )
    expect(screen.getByText('true')).toBeInTheDocument()
    expect(screen.getByText('10')).toBeInTheDocument()
  })
})
