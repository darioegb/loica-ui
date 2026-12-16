import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useRef, useState } from 'react'
import type { TableSort } from '../../table'
import { DataGrid, type DataGridColumn } from '..'

interface Person {
  amount: number
  city: string
  id: number
  name: string
  role: string
}

const NAMES = [
  'Ada Lovelace',
  'Grace Hopper',
  'Margaret Hamilton',
  'Katherine Johnson',
  'Hedy Lamarr',
]
const ROLES = ['Mathematician', 'Rear admiral', 'Engineer', 'Scientist']
const CITIES = ['London', 'New York', 'Boston', 'Vienna', 'Hampton']

const makeRows = (count: number): Person[] =>
  Array.from({ length: count }, (_, index) => ({
    amount: ((index * 7919) % 100000) / 100,
    city: CITIES[index % CITIES.length],
    id: index + 1,
    name: `${NAMES[index % NAMES.length]} ${index + 1}`,
    role: ROLES[(index * 3) % ROLES.length],
  }))

const money = new Intl.NumberFormat('en', { currency: 'USD', style: 'currency' })

const rows = makeRows(200)
const manyRows = makeRows(10000)

const columns: DataGridColumn<Person>[] = [
  { header: 'Name', id: 'name', sortable: true, width: 220 },
  { header: 'Role', id: 'role', sortable: true },
  { header: 'City', id: 'city', sortable: true },
  {
    align: 'end',
    cell: (row) => money.format(row.amount),
    header: 'Amount',
    id: 'amount',
    sortable: true,
  },
]

const wideColumns: DataGridColumn<Person>[] = [
  { header: 'Id', id: 'id', pinned: 'start', width: 64 },
  { header: 'Name', id: 'name', pinned: 'start', width: 200 },
  { header: 'Role', id: 'role', width: 160 },
  { header: 'City', id: 'city', width: 160 },
  { header: 'Role again', id: 'role2', accessor: (row) => row.role, width: 160 },
  { header: 'City again', id: 'city2', accessor: (row) => row.city, width: 160 },
  {
    align: 'end',
    cell: (row) => money.format(row.amount),
    header: 'Amount',
    id: 'amount',
    pinned: 'end',
    width: 140,
  },
]

const frame = { maxWidth: '100%', width: '40rem' }

/**
 * A grid of data that draws only the rows in view, so thousands of rows scroll smoothly.
 * Use it for a long list that the user sorts, selects from and moves through with the keyboard;
 * for a short table of content, use the `Table`.
 *
 * It has no dependencies. Every row has the same **rowHeight** (it follows **size**), which is what
 * lets it work out the rows in view from the scroll position. Give the grid a **height** and an
 * `aria-label`: the header stays at the top while the rows scroll inside it.
 *
 * **Columns.** Describe them with **columns**: an `id` (the key of the row it reads), a `header`,
 * and optionally a `cell` to render something other than the text of the value, a `width`, an
 * `align`, a `sortable` flag and a `sortFn`. Define the array outside of the component or memoize it,
 * because the rows only render again when it changes. A cell shows its content on one line, cut
 * with an ellipsis.
 *
 * **Sorting.** A `sortable` header is a button: click it, or press Enter or Space on it. The sort
 * uses the same model as the `Table` (`{ column, direction }`), controlled with **sort** and
 * **onSortChange** or left to the grid with **defaultSort**.
 *
 * **Pinned and resizable columns.** Set `pinned` to `start` or `end` to keep a column in view while the
 * rest scrolls sideways. Pinned columns always sit at the edges of the grid, whatever their order in
 * **columns**. **resizable** lets the user drag the edge of a header, and a column can override it
 * with its own `resizable`, `minWidth` and `maxWidth`.
 *
 * **Selection.** **selectable** adds a column of checkboxes and one to select every row.
 * The ids of the selected rows (**getRowId**, `row.id` by default) are controlled with **selected** and
 * **onSelectedChange**, or left to the grid with **defaultSelected**.
 *
 * ### Keyboard
 *
 * The grid follows the WAI-ARIA grid pattern: it has one tab stop, and the arrow keys move between cells.
 *
 * | Key | Action |
 * | --- | --- |
 * | Arrow keys | Move to the cell above, below, before or after. |
 * | Home, End | First or last cell of the row. |
 * | Ctrl + Home, Ctrl + End | First cell of the header, last cell of the last row. |
 * | Page Up, Page Down | Move a page of rows. |
 * | Enter, Space | On a header: sort the column, or select every row. On a cell: select the row. |
 * | Shift + Left, Shift + Right | On a header of a resizable column: make it narrower or wider. |
 *
 * It reads as a grid to a screen reader: `aria-rowcount` and `aria-rowindex` tell the real position of every row, even
 * when most of them are not in the page.
 */
export default {
  title: 'Components/DataGrid',
  component: DataGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      toc: {
        title: 'On this page',
        disable: false,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    className: { control: 'text' },
    height: { control: 'text' },
    resizable: { control: 'boolean' },
    selectable: { control: 'boolean' },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    style: { control: false },
    variant: { control: 'radio', options: ['plain', 'bordered', 'striped', 'unstyled'] },
    'aria-label': { control: 'text' },
  },
  args: {
    'aria-label': 'People',
    columns,
    height: 320,
    rows,
    style: frame,
  },
} satisfies Meta<typeof DataGrid<Person>>

type Story = StoryObj<typeof DataGrid<Person>>

/**
 * This is the default DataGrid: 200 rows that scroll under a sticky header, sortable by any column.
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `<DataGrid aria-label="People" columns={columns} height={320} rows={rows} />`,
      },
    },
  },
}

/**
 * Use the **variant** prop to pick how the DataGrid looks: `plain` draws a line under every row,
 * `bordered` borders every cell and `striped` alternates the background of the rows. `unstyled`
 * drops the Loica styles so you can style it yourself.
 */
export const Variants: Story = {
  parameters: {
    docs: {
      source: {
        code: `<DataGrid aria-label="Plain" columns={columns} height={200} rows={rows} variant="plain" />
<DataGrid aria-label="Bordered" columns={columns} height={200} rows={rows} variant="bordered" />
<DataGrid aria-label="Striped" columns={columns} height={200} rows={rows} variant="striped" />
<DataGrid aria-label="Unstyled" columns={columns} height={200} rows={rows} variant="unstyled" />`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: '1.5rem', ...frame }}>
      {(['plain', 'bordered', 'striped', 'unstyled'] as const).map((variant) => (
        <DataGrid
          {...args}
          aria-label={variant}
          height={200}
          key={variant}
          style={undefined}
          variant={variant}
        />
      ))}
    </div>
  ),
}

/**
 * The **size** sets the height of the rows (32, 40 and 48 pixels) and the text and padding that go
 * with it. **rowHeight** sets any other height.
 */
export const Sizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `<DataGrid aria-label="Small" columns={columns} height={200} rows={rows} size="sm" />
<DataGrid aria-label="Medium" columns={columns} height={200} rows={rows} size="md" />
<DataGrid aria-label="Large" columns={columns} height={200} rows={rows} size="lg" />`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: '1.5rem', ...frame }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <DataGrid
          {...args}
          aria-label={size}
          height={200}
          key={size}
          size={size}
          style={undefined}
        />
      ))}
    </div>
  ),
}

/**
 * Ten thousand rows. The page holds only the ones in view (plus a few more above and below), so the grid
 * scrolls as smoothly as with ten. Sort a column, select everything, or press Ctrl + End to jump to the last row.
 */
export const TenThousandRows: Story = {
  args: { height: 420, rows: manyRows, selectable: true },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid
  aria-label="People"
  columns={columns}
  height={420}
  rows={manyRows}
  selectable
/>`,
      },
    },
  },
}

/**
 * Pinned columns stay in view while the rest scrolls sideways: the first two at the start and the amount at the
 * end. They keep their place with the selection column, whatever order the **columns** come in.
 */
export const PinnedColumns: Story = {
  args: { columns: wideColumns, selectable: true, variant: 'bordered' },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid
  aria-label="People"
  columns={[
    { header: 'Id', id: 'id', pinned: 'start', width: 64 },
    { header: 'Name', id: 'name', pinned: 'start', width: 200 },
    { header: 'Role', id: 'role', width: 160 },
    { header: 'City', id: 'city', width: 160 },
    { header: 'Amount', id: 'amount', pinned: 'end', width: 140 },
  ]}
  height={320}
  rows={rows}
  selectable
/>`,
      },
    },
  },
}

/**
 * Drag the edge of a header to resize its column, or focus the header and press Shift + Left or Shift + Right.
 * A column keeps within its `minWidth` and `maxWidth`.
 */
export const Resizable: Story = {
  args: { resizable: true },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid aria-label="People" columns={columns} height={320} resizable rows={rows} />`,
      },
    },
  },
}

/**
 * Row selection with the **selectable** prop. The header checkbox selects every row and shows a mixed state when only
 * some are selected. The selection is controlled here, so the page can use it.
 */
export const Selectable: Story = {
  parameters: {
    docs: {
      source: {
        code: `const [selected, setSelected] = useState<string[]>(['2', '4'])

<DataGrid
  aria-label="People"
  columns={columns}
  height={320}
  onSelectedChange={setSelected}
  rows={rows}
  selectable
  selected={selected}
/>
<p>{selected.length} selected</p>`,
      },
    },
  },
  render: function Render(args) {
    const [selected, setSelected] = useState<string[]>(['2', '4'])
    return (
      <div>
        <DataGrid {...args} onSelectedChange={setSelected} selectable selected={selected} />
        <p style={{ margin: '0.5rem 0 0' }}>{selected.length} selected</p>
      </div>
    )
  },
}

/**
 * The sort can be controlled with **sort** and **onSortChange**. To have a server sort the rows, add **manualSort**
 * (see Server side).
 */
export const ControlledSort: Story = {
  parameters: {
    docs: {
      source: {
        code: `const [sort, setSort] = useState<TableSort | null>({ column: 'amount', direction: 'descending' })

<DataGrid
  aria-label="People"
  columns={columns}
  height={320}
  onSortChange={setSort}
  rows={rows}
  sort={sort}
/>`,
      },
    },
  },
  render: function Render(args) {
    const [sort, setSort] = useState<TableSort | null>({
      column: 'amount',
      direction: 'descending',
    })
    return <DataGrid {...args} onSortChange={setSort} sort={sort} />
  },
}

const PAGE_SIZE = 50
const SERVER_TOTAL = 400

const compareBy = (sort: TableSort | null) => (first: Person, second: Person) => {
  if (!sort) return first.id - second.id
  const key = sort.column as keyof Person
  const [a, b] = [first[key], second[key]]
  const result =
    typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))
  return sort.direction === 'ascending' ? result : -result
}

/**
 * For data on a server. **manualSort** makes the header report the sort through **onSortChange** without reordering
 * the rows, so the page asks the server for them in order. **onEndReached** is called when the rows in view get
 * within a screen of the last one, so the page can load the next ones. Pass it only while there are more rows: it
 * tells a screen reader that the total is unknown, and once everything is loaded you leave it out.
 */
export const ServerSide: Story = {
  parameters: {
    docs: {
      source: {
        code: `const [sort, setSort] = useState<TableSort | null>(null)
const [rows, setRows] = useState(initialRows)
const [done, setDone] = useState(false)

useEffect(() => {
  fetchPeople({ from: 0, sort }).then((page) => {
    setRows(page.rows)
    setDone(page.done)
  })
}, [sort])

const loadMore = () =>
  fetchPeople({ from: rows.length, sort }).then((page) => {
    setRows((current) => [...current, ...page.rows])
    setDone(page.done)
  })

<DataGrid
  aria-label="People"
  columns={columns}
  height={320}
  manualSort
  onEndReached={done ? undefined : loadMore}
  onSortChange={setSort}
  rows={rows}
  sort={sort}
/>`,
      },
    },
  },
  render: function Render(args) {
    const [sort, setSort] = useState<TableSort | null>(null)
    const [count, setCount] = useState(PAGE_SIZE)
    const loading = useRef(false)
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    useEffect(() => () => clearTimeout(timer.current), [])

    const ordered = [...makeRows(SERVER_TOTAL)].sort(compareBy(sort))
    const loadMore = (): void => {
      if (loading.current) return
      loading.current = true
      timer.current = setTimeout(() => {
        setCount((current) => Math.min(current + PAGE_SIZE, SERVER_TOTAL))
        loading.current = false
      }, 300)
    }

    return (
      <>
        <DataGrid
          {...args}
          manualSort
          onEndReached={count < SERVER_TOTAL ? loadMore : undefined}
          onSortChange={(next) => {
            setSort(next)
            setCount(PAGE_SIZE)
          }}
          rows={ordered.slice(0, count)}
          sort={sort}
        />
        <p aria-live="polite">
          {count} of {SERVER_TOTAL} loaded
        </p>
      </>
    )
  },
}

/**
 * With no rows the grid shows what you pass as **empty**.
 */
export const Empty: Story = {
  args: { empty: 'No people found', rows: [] },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid aria-label="People" columns={columns} empty="No people found" height={200} rows={[]} />`,
      },
    },
  },
}

/**
 * Some examples of DataGrid with Tailwind classes. With `variant="unstyled"` the Loica classes are gone and the structure
 * stays: the scrolling box, the pinned columns and the sizes. Style the rows and the cells through their `data-loica-datagrid-*` attributes.
 */
export const Tailwind: Story = {
  args: { variant: 'unstyled' },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid
  aria-label="People"
  className="rounded-lg border border-border bg-surface text-sm text-foreground [&_[data-loica-datagrid-cell]]:px-3 [&_[data-loica-datagrid-head]]:px-3 [&_[data-loica-datagrid-head]]:font-semibold [&_[data-loica-datagrid-header]]:bg-surface-muted [&_[data-loica-datagrid-row]]:border-b [&_[data-loica-datagrid-row]]:border-border"
  columns={columns}
  height={320}
  rows={rows}
  variant="unstyled"
/>`,
      },
    },
  },
  render: (args) => (
    <DataGrid
      {...args}
      className="rounded-lg border border-border bg-surface text-sm text-foreground [&_[data-loica-datagrid-cell]]:px-3 [&_[data-loica-datagrid-head]]:px-3 [&_[data-loica-datagrid-head]]:font-semibold [&_[data-loica-datagrid-header]]:bg-surface-muted [&_[data-loica-datagrid-row]]:border-b [&_[data-loica-datagrid-row]]:border-border"
    />
  ),
}

/**
 * Some examples of DataGrid with Bootstrap classes. The grid is not a `<table>`, so the table classes of Bootstrap don't
 * apply: use its utilities (`border`, `rounded`, `small`) on the box and the cells.
 */
export const Bootstrap: Story = {
  args: { variant: 'unstyled' },
  parameters: {
    docs: {
      source: {
        code: `<DataGrid
  aria-label="People"
  className="bs-datagrid border rounded small"
  columns={columns}
  height={320}
  rows={rows}
  variant="unstyled"
/>`,
      },
    },
  },
  render: (args) => (
    <>
      <style>{`
        .bs-datagrid [data-loica-datagrid-cell], .bs-datagrid [data-loica-datagrid-head] { padding: 0 0.75rem; }
        .bs-datagrid [data-loica-datagrid-header] { background: var(--bs-tertiary-bg); font-weight: 600; }
        .bs-datagrid [data-loica-datagrid-row] { border-bottom: 1px solid var(--bs-border-color); }
      `}</style>
      <DataGrid {...args} className="bs-datagrid border rounded small" />
    </>
  ),
}
