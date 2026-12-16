import type { Size } from '../../../theme'
import type { DataGridColumn } from './datagrid-types'

export const DEFAULT_COLUMN_WIDTH = 160
export const DEFAULT_MIN_WIDTH = 64
export const SELECT_COLUMN_WIDTH = 48
export const OVERSCAN = 6
export const KEYBOARD_RESIZE_STEP = 16

export const ROW_HEIGHTS: Record<Size, number> = { lg: 48, md: 40, sm: 32 }

export const HEADER_ROW = -1
export const DEFAULT_HEIGHT = 400

export const isRtl = (element: Element): boolean => getComputedStyle(element).direction === 'rtl'

export function resizeStep(key: string): number {
  if (key === 'ArrowRight') return KEYBOARD_RESIZE_STEP
  if (key === 'ArrowLeft') return -KEYBOARD_RESIZE_STEP
  return 0
}

export function pinnedEdges<Row>(
  ordered: readonly DataGridColumn<Row>[],
  lead: number,
): { firstEnd: number; lastStart: number } {
  const pinnedStart = ordered.filter((column) => column.pinned === 'start').length
  const endIndex = ordered.findIndex((column) => column.pinned === 'end')
  return {
    firstEnd: endIndex < 0 ? -1 : endIndex + lead,
    lastStart: pinnedStart > 0 ? pinnedStart + lead - 1 : lead - 1,
  }
}

export function toggledSelection(
  current: readonly string[],
  ids: readonly string[],
  selected: ReadonlySet<string>,
): string[] {
  const every = ids.length > 0 && ids.every((id) => selected.has(id))
  if (!every) return [...current, ...ids.filter((id) => !selected.has(id))]
  const drop = new Set(ids)
  return current.filter((id) => !drop.has(id))
}

export function orderColumns<Row>(columns: readonly DataGridColumn<Row>[]): DataGridColumn<Row>[] {
  const start = columns.filter((column) => column.pinned === 'start')
  const middle = columns.filter((column) => !column.pinned)
  const end = columns.filter((column) => column.pinned === 'end')
  return [...start, ...middle, ...end]
}

export function clampWidth<Row>(column: DataGridColumn<Row>, width: number): number {
  const min = column.minWidth ?? DEFAULT_MIN_WIDTH
  const max = column.maxWidth ?? Number.POSITIVE_INFINITY
  return Math.round(Math.min(Math.max(width, min), Math.max(min, max)))
}

export function columnWidth<Row>(
  column: DataGridColumn<Row>,
  widths: Readonly<Record<string, number>>,
): number {
  return clampWidth(column, widths[column.id] ?? column.width ?? DEFAULT_COLUMN_WIDTH)
}

export interface GridMetrics {
  columns: string
  edgeEnd: number
  edgeStart: number
  offsets: Record<number, number>
  total: number
  widths: number[]
}

export function measureColumns<Row>(
  columns: readonly DataGridColumn<Row>[],
  widths: Readonly<Record<string, number>>,
  selectable: boolean,
): GridMetrics {
  const sizes = columns.map((column) => columnWidth(column, widths))
  const lead = selectable ? [SELECT_COLUMN_WIDTH] : []
  const all = [...lead, ...sizes]
  const first = selectable ? 1 : 0
  const offsets: Record<number, number> = {}
  let edgeStart = 0
  let running = 0

  all.forEach((width, index) => {
    const column = columns[index - first]
    if (index < first || column?.pinned === 'start') {
      offsets[index] = running
      edgeStart = running + width
    }
    running += width
  })

  let trailing = 0
  for (let index = all.length - 1; index >= first; index -= 1) {
    if (columns[index - first]?.pinned !== 'end') break
    offsets[index] = trailing
    trailing += all[index]
  }

  return {
    columns: all.map((width) => `${width}px`).join(' '),
    edgeEnd: trailing,
    edgeStart,
    offsets,
    total: running,
    widths: all,
  }
}

export interface RowWindow {
  end: number
  start: number
}

export function getRowWindow(
  firstRow: number,
  viewportHeight: number,
  rowHeight: number,
  count: number,
  overscan = OVERSCAN,
): RowWindow {
  const first = Math.min(Math.max(0, firstRow), Math.max(0, count - 1))
  const visible = Math.ceil(Math.max(0, viewportHeight - rowHeight) / rowHeight) + 1
  return {
    end: Math.min(count, first + visible + overscan),
    start: Math.max(0, first - overscan),
  }
}

export function renderedRows(window: RowWindow, active: number, count: number): number[] {
  const rows: number[] = []
  const keepActive =
    active >= 0 && active < count && (active < window.start || active >= window.end)
  if (keepActive && active < window.start) rows.push(active)
  for (let index = window.start; index < window.end; index += 1) rows.push(index)
  if (keepActive && active >= window.end) rows.push(active)
  return rows
}

export interface CellPosition {
  col: number
  row: number
}

interface MoveContext {
  colCount: number
  page: number
  rowCount: number
  rtl: boolean
}

export function moveCell(
  key: string,
  position: CellPosition,
  ctrl: boolean,
  { colCount, page, rowCount, rtl }: MoveContext,
): CellPosition | null {
  const lastRow = rowCount - 1
  const lastCol = colCount - 1
  const row = (value: number): number => Math.min(Math.max(value, HEADER_ROW), lastRow)
  const col = (value: number): number => Math.min(Math.max(value, 0), lastCol)
  const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
  const backward = rtl ? 'ArrowRight' : 'ArrowLeft'

  if (key === 'ArrowDown') return { col: position.col, row: row(position.row + 1) }
  if (key === 'ArrowUp') return { col: position.col, row: row(position.row - 1) }
  if (key === forward) return { col: col(position.col + 1), row: position.row }
  if (key === backward) return { col: col(position.col - 1), row: position.row }
  if (key === 'PageDown') return { col: position.col, row: row(position.row + page) }
  if (key === 'PageUp') return { col: position.col, row: row(position.row - page) }
  if (key === 'Home') return { col: 0, row: ctrl ? HEADER_ROW : position.row }
  if (key === 'End') return { col: lastCol, row: ctrl ? lastRow : position.row }
  return null
}
