'use client'

import type { PointerEvent, ReactNode } from 'react'
import { ChevronDownIcon } from '../../../overlay/icons'
import type { Size } from '../../../theme'
import { Checkbox } from '../../form/checkbox'
import type { TableSort } from '../table/table-state'
import { HEADER_ROW } from './datagrid-layout'
import { keepOutOfTabOrder, pinStyle } from './datagrid-row'
import type { DataGridColumn, DataGridLabels } from './datagrid-types'

export const headerName = <Row,>(column: DataGridColumn<Row>): string =>
  column.label ?? (typeof column.header === 'string' ? column.header : column.id)

interface DataGridSelectHeadProps {
  active: boolean
  allSelected: boolean
  indeterminate: boolean
  labels: DataGridLabels
  lastStart: number
  size: Size
  onToggleAll: () => void
}

export function DataGridSelectHead({
  active,
  allSelected,
  indeterminate,
  labels,
  lastStart,
  onToggleAll,
  size,
}: Readonly<DataGridSelectHeadProps>): ReactNode {
  return (
    <div
      aria-colindex={1}
      aria-label={labels.selectColumn}
      data-col={0}
      data-loica-datagrid-active={active ? '' : undefined}
      data-loica-datagrid-head=""
      data-loica-datagrid-select=""
      data-pin-edge={lastStart === 0 ? '' : undefined}
      data-pinned="start"
      data-row={HEADER_ROW}
      role="columnheader"
      style={pinStyle(undefined, 0, true)}
      tabIndex={active ? 0 : -1}
    >
      <Checkbox
        aria-label={labels.selectAll}
        checked={allSelected}
        indeterminate={indeterminate}
        onChange={onToggleAll}
        ref={keepOutOfTabOrder}
        size={size === 'sm' ? 'sm' : 'md'}
      />
    </div>
  )
}

interface DataGridColumnHeadProps<Row> {
  active: boolean
  col: number
  column: DataGridColumn<Row>
  edge: boolean
  labels: DataGridLabels
  resizable: boolean
  sort: TableSort | null
  onResizeEnd: (event: PointerEvent<HTMLElement>) => void
  onResizeMove: (event: PointerEvent<HTMLElement>) => void
  onResizeStart: (event: PointerEvent<HTMLElement>, column: DataGridColumn<Row>) => void
}

const ariaSort = (
  column: DataGridColumn<unknown>,
  sort: TableSort | null,
): 'ascending' | 'descending' | 'none' | undefined => {
  if (!column.sortable) return undefined
  return sort?.column === column.id ? sort.direction : 'none'
}

export function DataGridColumnHead<Row>({
  active,
  col,
  column,
  edge,
  labels,
  onResizeEnd,
  onResizeMove,
  onResizeStart,
  resizable,
  sort,
}: Readonly<DataGridColumnHeadProps<Row>>): ReactNode {
  return (
    <div
      aria-colindex={col + 1}
      aria-sort={ariaSort(column as DataGridColumn<unknown>, sort)}
      data-align={column.align}
      data-col={col}
      data-loica-datagrid-active={active ? '' : undefined}
      data-loica-datagrid-head=""
      data-pin-edge={edge ? '' : undefined}
      data-pinned={column.pinned}
      data-row={HEADER_ROW}
      data-sort={sort?.column === column.id ? sort.direction : undefined}
      data-sortable={column.sortable ? '' : undefined}
      role="columnheader"
      style={pinStyle(column, col)}
      tabIndex={active ? 0 : -1}
    >
      <span data-loica-datagrid-content="">{column.header}</span>
      {column.sortable ? (
        <span aria-hidden="true" data-loica-datagrid-sort-icon="">
          <ChevronDownIcon />
        </span>
      ) : null}
      {resizable ? (
        <span
          aria-label={labels.resizeColumn(headerName(column))}
          aria-orientation="vertical"
          data-loica-datagrid-resize=""
          onPointerCancel={onResizeEnd}
          onPointerDown={(event) => onResizeStart(event, column)}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeEnd}
          role="separator"
        />
      ) : null}
    </div>
  )
}
