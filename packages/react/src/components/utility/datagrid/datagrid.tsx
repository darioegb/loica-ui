'use client'

import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ForwardedRef,
  KeyboardEvent,
  PointerEvent,
  ReactNode,
  Ref,
  UIEvent,
} from 'react'
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLabels, useResolvedLocale } from '../../../locale/locale-provider'
import { joinClasses } from '../../../overlay/class-names'
import { createCountFormatter } from '../../../overlay/format-count'
import { ChevronDownIcon } from '../../../overlay/icons'
import { mergeRefs } from '../../../overlay/trigger'
import { useControllableState } from '../../../overlay/use-controllable-state'
import type { Size } from '../../../theme'
import { Checkbox } from '../../form/checkbox'
import styles from './datagrid.module.css'
import {
  clampWidth,
  columnWidth,
  getRowWindow,
  HEADER_ROW,
  KEYBOARD_RESIZE_STEP,
  measureColumns,
  moveCell,
  orderColumns,
  renderedRows,
  ROW_HEIGHTS,
} from './datagrid-layout'
import { DataGridRow, keepOutOfTabOrder, pinStyle } from './datagrid-row'
import { revealCell } from './datagrid-scroll'
import type { DataGridColumn, DataGridLabels, DataGridVariant } from './datagrid-types'
import type { TableSort } from '../table/table-state'
import { nextSort, sortRows } from '../table/table-state'

export interface DataGridOwnProps<Row> {
  /**
   * The columns of the grid. Define the array outside of the component or memoize it: the rows
   * only render again when it changes.
   */
  columns: readonly DataGridColumn<Row>[]
  /** The ids of the rows selected to start with, when you don't control them. */
  defaultSelected?: string[]
  /** The sort to start with, when you don't control it. */
  defaultSort?: TableSort | null
  /** What the grid shows when there are no rows. */
  empty?: ReactNode
  /**
   * The id of a row, for the selection. It is `row.id` by default.
   */
  getRowId?: (row: Row) => string
  /**
   * Leaves the rows in the order they come, for a server that sorts them. The header still
   * sorts, and `onSortChange` and `sort` work as always, but the grid doesn't reorder anything.
   * @default false
   */
  manualSort?: boolean
  /**
   * The height of the grid. The rows scroll inside it, and only the ones in view are in the
   * page. A number is in pixels.
   * @default 400
   */
  height?: number | string
  /**
   * Called when the rows in view get within a screen of the last row, so the page can load more.
   * It is called once for each number of rows, so a page that has nothing more to add doesn't call
   * it again. While it is set the total is unknown, and the grid tells assistive technology so;
   * leave it out once every row is in.
   */
  onEndReached?: () => void
  /** Called with the ids of the selected rows when the user changes them. */
  onSelectedChange?: (selected: string[]) => void
  /** Called with the new sort when the user changes it. */
  onSortChange?: (sort: TableSort | null) => void
  /**
   * Lets the user resize every column that doesn't say otherwise.
   * @default false
   */
  resizable?: boolean
  /**
   * The height of a row, in pixels. Every row has the same height, which is what lets the grid
   * render only the rows in view. It follows `size` by default.
   */
  rowHeight?: number
  /** The data. Every row is an object with the values of the columns. */
  rows: readonly Row[]
  /**
   * Adds a column with a `Checkbox` to select rows, and one in the header to select them all.
   * @default false
   */
  selectable?: boolean
  /** The ids of the selected rows. */
  selected?: string[]
  /**
   * Density of the grid: the height of its rows (32, 40 or 48 pixels).
   * @default 'md'
   */
  size?: Size
  /** The sort of the grid: the id of a column and its direction. `null` leaves the rows as they come. */
  sort?: TableSort | null
  /**
   * Visual variant. `plain` draws a line under every row, `bordered` borders every cell and
   * `striped` alternates the background of the rows. `unstyled` drops the Loica styles so you can
   * bring your own; the scrolling box, the pinned columns and the sizes keep working.
   * @default 'plain'
   */
  variant?: DataGridVariant
}

export type DataGridProps<Row> = Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'role' | keyof DataGridOwnProps<Row>
> &
  DataGridOwnProps<Row>

const DEFAULT_HEIGHT = 400
const NO_FUNCTIONS = {}
const NO_SELECTION: string[] = []

const defaultGetRowId = <Row,>(row: Row): string => String((row as { id?: unknown }).id)

const createDefaultLabels = (locale: string): DataGridLabels => {
  const format = createCountFormatter(locale)
  return {
    resizeColumn: (column) => `Resize ${column}`,
    selectAll: 'Select all rows',
    selectColumn: 'Selection',
    selectRow: (row) => `Select row ${format(row)}`,
  }
}

const headerName = <Row,>(column: DataGridColumn<Row>): string =>
  column.label ?? (typeof column.header === 'string' ? column.header : column.id)

interface Viewport {
  height: number
  width: number
}

interface Resize<Row> {
  column: DataGridColumn<Row>
  direction: number
  startWidth: number
  startX: number
}

function DataGridInner<Row>(
  {
    className,
    columns,
    defaultSelected = NO_SELECTION,
    defaultSort = null,
    empty,
    getRowId = defaultGetRowId,
    height = DEFAULT_HEIGHT,
    manualSort = false,
    onEndReached,
    onSelectedChange,
    onSortChange,
    resizable = false,
    rowHeight: rowHeightProp,
    rows,
    selectable = false,
    selected: selectedProp,
    size = 'md',
    sort: sortProp,
    style,
    variant = 'plain',
    ...rest
  }: DataGridProps<Row>,
  ref: ForwardedRef<HTMLDivElement>,
): ReactNode {
  const isStyled = variant !== 'unstyled'
  const rowHeight = rowHeightProp ?? ROW_HEIGHTS[size]
  const locale = useResolvedLocale()
  const defaultLabels = useMemo(() => createDefaultLabels(locale), [locale])
  const labels = useLabels('dataGrid', defaultLabels)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const setRef = useMemo(() => mergeRefs(rootRef, ref), [ref])
  const [viewport, setViewport] = useState<Viewport>({
    height: typeof height === 'number' ? height : DEFAULT_HEIGHT,
    width: 0,
  })
  const [firstRow, setFirstRow] = useState(0)
  const [widths, setWidths] = useState<Record<string, number>>(NO_FUNCTIONS)
  const [active, setActive] = useState({ col: 0, row: HEADER_ROW })
  const focusRequest = useRef(false)
  const resize = useRef<Resize<Row> | null>(null)

  const [sort, setSort] = useControllableState<TableSort | null>({
    defaultValue: defaultSort,
    onChange: onSortChange,
    value: sortProp,
  })
  const [selected, setSelected] = useControllableState<string[]>({
    defaultValue: defaultSelected,
    onChange: onSelectedChange,
    value: selectedProp,
  })

  const ordered = useMemo(() => orderColumns(columns), [columns])
  const sortFns = useMemo(() => {
    const fns: Record<string, (first: Row, second: Row) => number> = {}
    for (const column of columns) if (column.sortFn) fns[column.id] = column.sortFn
    return fns
  }, [columns])
  const accessors = useMemo(() => {
    const map = new Map<string, DataGridColumn<Row>>()
    for (const column of columns) map.set(column.id, column)
    return map
  }, [columns])

  const sorted = useMemo(
    () =>
      manualSort
        ? rows
        : sortRows(
            rows,
            sort,
            (row, id) => {
              const column = accessors.get(id)
              return column?.accessor ? column.accessor(row) : (row as Record<string, unknown>)[id]
            },
            sortFns,
            locale,
          ),
    [accessors, locale, manualSort, rows, sort, sortFns],
  )

  const selectedSet = useMemo(() => new Set(selected), [selected])
  const selectedCount = useMemo(
    () => sorted.reduce((count, row) => count + (selectedSet.has(getRowId(row)) ? 1 : 0), 0),
    [getRowId, selectedSet, sorted],
  )
  const allSelected = sorted.length > 0 && selectedCount === sorted.length

  const latest = useRef({ getRowId, selected, selectedSet, sorted })
  latest.current = { getRowId, selected, selectedSet, sorted }

  const toggleRow = useCallback(
    (id: string) => {
      const { selected: current, selectedSet: set } = latest.current
      setSelected(set.has(id) ? current.filter((item) => item !== id) : [...current, id])
    },
    [setSelected],
  )
  const toggleAll = useCallback(() => {
    const { getRowId: idOf, selected: current, selectedSet: set, sorted: all } = latest.current
    const ids = all.map(idOf)
    const every = ids.length > 0 && ids.every((id) => set.has(id))
    if (every) {
      const drop = new Set(ids)
      setSelected(current.filter((id) => !drop.has(id)))
    } else {
      setSelected([...current, ...ids.filter((id) => !set.has(id))])
    }
  }, [setSelected])

  const metrics = useMemo(
    () => measureColumns(ordered, widths, selectable),
    [ordered, selectable, widths],
  )
  const lead = selectable ? 1 : 0
  const colCount = ordered.length + lead
  const lastStart = useMemo(() => {
    const pinned = ordered.filter((column) => column.pinned === 'start').length
    return pinned > 0 ? pinned + lead - 1 : lead - 1
  }, [lead, ordered])
  const firstEnd = useMemo(() => {
    const index = ordered.findIndex((column) => column.pinned === 'end')
    return index < 0 ? -1 : index + lead
  }, [lead, ordered])

  const activeRow = Math.min(active.row, sorted.length - 1)
  const activeCol = Math.min(active.col, colCount - 1)
  const window = getRowWindow(firstRow, viewport.height, rowHeight, sorted.length)
  const indexes = renderedRows(window, activeRow, sorted.length)

  const reachedFor = useRef(-1)
  useEffect(() => {
    if (!onEndReached || sorted.length === 0 || reachedFor.current === sorted.length) return
    const screen = Math.ceil(viewport.height / rowHeight)
    if (firstRow + screen * 2 < sorted.length) return
    reachedFor.current = sorted.length
    onEndReached()
  }, [firstRow, onEndReached, rowHeight, sorted.length, viewport.height])

  useEffect(() => {
    const element = rootRef.current
    if (!element) return undefined
    const measure = (): void => {
      const { clientHeight, clientWidth } = element
      if (clientHeight === 0) return
      setViewport((current) =>
        current.height === clientHeight && current.width === clientWidth
          ? current
          : { height: clientHeight, width: clientWidth },
      )
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!focusRequest.current) return
    focusRequest.current = false
    const root = rootRef.current
    const cell = root?.querySelector<HTMLElement>('[data-loica-datagrid-active]')
    if (!root || !cell) return
    if (active.row === HEADER_ROW) root.scrollTop = 0
    cell.focus({ preventScroll: true })
    revealCell(root, cell, {
      bottom: 0,
      end: metrics.edgeEnd,
      start: metrics.edgeStart,
      top: rowHeight,
    })
  }, [active, metrics.edgeEnd, metrics.edgeStart, rowHeight])

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const next = Math.floor(event.currentTarget.scrollTop / rowHeight)
    if (next !== firstRow) setFirstRow(next)
  }

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-col]')
    if (!cell || !event.currentTarget.contains(cell)) return
    const next = { col: Number(cell.dataset.col), row: Number(cell.dataset.row) }
    if (next.col !== active.col || next.row !== active.row) setActive(next)
  }

  const columnAt = (col: number): DataGridColumn<Row> | undefined => ordered[col - lead]
  const isResizable = (column: DataGridColumn<Row>): boolean => column.resizable ?? resizable

  const setWidth = (column: DataGridColumn<Row>, width: number): void =>
    setWidths((current) => ({ ...current, [column.id]: clampWidth(column, width) }))

  const toggleSort = (column: DataGridColumn<Row>): void => {
    if (!column.sortable) return
    if (manualSort && rootRef.current) rootRef.current.scrollTop = 0
    setSort(nextSort(sort, column.id))
  }

  const activateHeader = (col: number): void => {
    if (col < lead) toggleAll()
    else {
      const column = columnAt(col)
      if (column) toggleSort(column)
    }
  }

  const handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const target = event.target as HTMLElement
    if (target.closest('[data-loica-datagrid-resize]')) return
    const head = target.closest<HTMLElement>('[data-loica-datagrid-head]')
    if (!head || head.dataset.sortable === undefined) return
    const column = columnAt(Number(head.dataset.col))
    if (column) toggleSort(column)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const target = event.target as HTMLElement
    const cell = target.closest<HTMLElement>('[data-col]')
    if (event.defaultPrevented || !cell || !event.currentTarget.contains(cell)) return
    const row = Number(cell.dataset.row)
    const col = Number(cell.dataset.col)
    const isInput = target.tagName === 'INPUT'

    if (row === HEADER_ROW && event.shiftKey && !event.ctrlKey && !event.metaKey) {
      const column = columnAt(col)
      const step =
        event.key === 'ArrowRight'
          ? KEYBOARD_RESIZE_STEP
          : event.key === 'ArrowLeft'
            ? -KEYBOARD_RESIZE_STEP
            : 0
      if (column && step !== 0 && isResizable(column)) {
        event.preventDefault()
        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
        const sign = (rtl ? -1 : 1) * (column.pinned === 'end' ? -1 : 1)
        setWidth(column, columnWidth(column, widths) + step * sign)
        return
      }
    }

    if ((event.key === ' ' || event.key === 'Enter') && !isInput) {
      if (row === HEADER_ROW) {
        event.preventDefault()
        activateHeader(col)
      } else if (selectable && event.key === ' ') {
        event.preventDefault()
        const item = latest.current.sorted[row]
        if (item !== undefined) toggleRow(latest.current.getRowId(item))
      }
      return
    }

    const page = Math.max(1, Math.floor((viewport.height - rowHeight) / rowHeight))
    const next = moveCell(event.key, { col, row }, event.ctrlKey || event.metaKey, {
      colCount,
      page,
      rowCount: sorted.length,
      rtl: getComputedStyle(event.currentTarget).direction === 'rtl',
    })
    if (!next) return
    event.preventDefault()
    focusRequest.current = true
    setActive({ ...next })
  }

  const startResize = (event: PointerEvent<HTMLElement>, column: DataGridColumn<Row>): void => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    event.currentTarget.setPointerCapture(event.pointerId)
    resize.current = {
      column,
      direction: (rtl ? -1 : 1) * (column.pinned === 'end' ? -1 : 1),
      startWidth: columnWidth(column, widths),
      startX: event.clientX,
    }
  }

  const moveResize = (event: PointerEvent<HTMLElement>): void => {
    const drag = resize.current
    if (!drag) return
    const width = drag.startWidth + (event.clientX - drag.startX) * drag.direction
    setWidth(drag.column, width)
  }

  const endResize = (event: PointerEvent<HTMLElement>): void => {
    resize.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const gridStyle = {
    '--datagrid-columns': metrics.columns,
    '--datagrid-pad-end': `${metrics.edgeEnd}px`,
    '--datagrid-pad-start': `${metrics.edgeStart}px`,
    '--datagrid-row-height': `${rowHeight}px`,
    '--datagrid-visible-width': viewport.width > 0 ? `${viewport.width}px` : undefined,
    '--datagrid-width': `${metrics.total}px`,
    height,
    ...Object.fromEntries(
      Object.entries(metrics.offsets).map(([index, offset]) => [
        `--datagrid-pin-${index}`,
        `${offset}px`,
      ]),
    ),
    ...style,
  } as CSSProperties

  const headerRow = HEADER_ROW
  const sortState = (
    column: DataGridColumn<Row>,
  ): 'ascending' | 'descending' | 'none' | undefined => {
    if (!column.sortable) return undefined
    return sort?.column === column.id ? sort.direction : 'none'
  }

  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- the cells are the tab stops of the grid
    <div
      aria-colcount={colCount}
      aria-multiselectable={selectable ? true : undefined}
      aria-rowcount={onEndReached ? -1 : sorted.length + 1}
      className={joinClasses(
        isStyled && styles.datagrid,
        isStyled && styles[size],
        isStyled && styles[variant],
        className,
      )}
      data-loica-datagrid=""
      onClick={handleClick}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      onScroll={handleScroll}
      ref={setRef}
      role="grid"
      style={gridStyle}
      {...rest}
    >
      <div data-loica-datagrid-header="" role="rowgroup">
        <div aria-rowindex={1} data-loica-datagrid-row="" role="row">
          {selectable ? (
            <div
              aria-colindex={1}
              aria-label={labels.selectColumn}
              data-col={0}
              data-loica-datagrid-active={
                activeRow === headerRow && activeCol === 0 ? '' : undefined
              }
              data-loica-datagrid-head=""
              data-loica-datagrid-select=""
              data-pin-edge={lastStart === 0 ? '' : undefined}
              data-pinned="start"
              data-row={headerRow}
              role="columnheader"
              style={pinStyle(undefined, 0, true)}
              tabIndex={activeRow === headerRow && activeCol === 0 ? 0 : -1}
            >
              <Checkbox
                aria-label={labels.selectAll}
                checked={allSelected}
                indeterminate={selectedCount > 0 && !allSelected}
                onChange={toggleAll}
                ref={keepOutOfTabOrder}
                size={size === 'sm' ? 'sm' : 'md'}
              />
            </div>
          ) : null}
          {ordered.map((column, position) => {
            const col = position + lead
            const isActive = activeRow === headerRow && activeCol === col
            return (
              <div
                aria-colindex={col + 1}
                aria-sort={sortState(column)}
                data-align={column.align}
                data-col={col}
                data-loica-datagrid-active={isActive ? '' : undefined}
                data-loica-datagrid-head=""
                data-pin-edge={col === lastStart || col === firstEnd ? '' : undefined}
                data-pinned={column.pinned}
                data-row={headerRow}
                data-sort={sort?.column === column.id ? sort.direction : undefined}
                data-sortable={column.sortable ? '' : undefined}
                key={column.id}
                role="columnheader"
                style={pinStyle(column, col)}
                tabIndex={isActive ? 0 : -1}
              >
                <span data-loica-datagrid-content="">{column.header}</span>
                {column.sortable ? (
                  <span aria-hidden="true" data-loica-datagrid-sort-icon="">
                    <ChevronDownIcon />
                  </span>
                ) : null}
                {isResizable(column) ? (
                  <span
                    aria-label={labels.resizeColumn(headerName(column))}
                    aria-orientation="vertical"
                    data-loica-datagrid-resize=""
                    onPointerCancel={endResize}
                    onPointerDown={(event) => startResize(event, column)}
                    onPointerMove={moveResize}
                    onPointerUp={endResize}
                    role="separator"
                  />
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
      <div
        data-loica-datagrid-body=""
        role="rowgroup"
        style={{ height: sorted.length > 0 ? sorted.length * rowHeight : undefined }}
      >
        {sorted.length === 0 ? (
          <div aria-rowindex={2} role="row">
            <div
              aria-colindex={1}
              aria-colspan={colCount}
              data-loica-datagrid-empty=""
              role="gridcell"
            >
              {empty}
            </div>
          </div>
        ) : (
          indexes.map((index) => {
            const row = sorted[index]
            const id = getRowId(row)
            return (
              <DataGridRow
                activeCol={index === activeRow ? activeCol : -1}
                columns={ordered}
                firstEnd={firstEnd}
                id={id}
                index={index}
                key={id}
                labels={labels}
                lastStart={lastStart}
                onToggle={toggleRow}
                row={row}
                rowHeight={rowHeight}
                selectable={selectable}
                selected={selectedSet.has(id)}
                size={size}
              />
            )
          })
        )}
      </div>
    </div>
  )
}

/**
 * A grid of rows and columns that draws only the rows in view.
 *
 * @since 1.9
 */
export const DataGrid = forwardRef(DataGridInner) as (<Row>(
  props: DataGridProps<Row> & { ref?: Ref<HTMLDivElement> },
) => ReactNode) & { displayName?: string }

DataGrid.displayName = 'DataGrid'
