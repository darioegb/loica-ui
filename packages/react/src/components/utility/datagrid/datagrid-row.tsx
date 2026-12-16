'use client'

import type { CSSProperties, ReactNode } from 'react'
import { memo } from 'react'
import type { Size } from '../../../theme'
import { Checkbox } from '../../form/checkbox'
import type { DataGridColumn, DataGridLabels } from './datagrid-types'

export const pinStyle = (
  column: { pinned?: 'start' | 'end' } | undefined,
  index: number,
  lead = false,
): CSSProperties | undefined => {
  if (lead || column?.pinned === 'start') {
    return { insetInlineStart: `var(--datagrid-pin-${index})` }
  }
  if (column?.pinned === 'end') return { insetInlineEnd: `var(--datagrid-pin-${index})` }
  return undefined
}

export const cellText = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return String(value)
  }
  return ''
}

export const keepOutOfTabOrder = (input: HTMLInputElement | null): void => {
  if (input) input.tabIndex = -1
}

export interface DataGridRowProps<Row> {
  activeCol: number
  columns: readonly DataGridColumn<Row>[]
  id: string
  index: number
  labels: DataGridLabels
  firstEnd: number
  lastStart: number
  row: Row
  rowHeight: number
  selectable: boolean
  selected: boolean
  size: Size
  onToggle: (id: string) => void
}

function DataGridRowInner<Row>({
  activeCol,
  columns,
  firstEnd,
  id,
  index,
  labels,
  lastStart,
  onToggle,
  row,
  rowHeight,
  selectable,
  selected,
  size,
}: Readonly<DataGridRowProps<Row>>): ReactNode {
  const lead = selectable ? 1 : 0
  return (
    <div
      aria-rowindex={index + 2}
      aria-selected={selectable ? selected : undefined}
      data-even={index % 2 === 1 ? '' : undefined}
      data-loica-datagrid-row=""
      data-selected={selected ? '' : undefined}
      role="row"
      style={{ insetBlockStart: index * rowHeight }}
    >
      {selectable ? (
        <div
          aria-colindex={1}
          data-col={0}
          data-loica-datagrid-active={activeCol === 0 ? '' : undefined}
          data-loica-datagrid-cell=""
          data-loica-datagrid-select=""
          data-pin-edge={lastStart === 0 ? '' : undefined}
          data-pinned="start"
          data-row={index}
          role="gridcell"
          style={pinStyle(undefined, 0, true)}
          tabIndex={activeCol === 0 ? 0 : -1}
        >
          <Checkbox
            aria-label={labels.selectRow(index + 1)}
            checked={selected}
            onChange={() => onToggle(id)}
            ref={keepOutOfTabOrder}
            size={size === 'sm' ? 'sm' : 'md'}
          />
        </div>
      ) : null}
      {columns.map((column, position) => {
        const col = position + lead
        const value = column.accessor
          ? column.accessor(row)
          : (row as Record<string, unknown>)[column.id]
        const active = activeCol === col
        return (
          <div
            aria-colindex={col + 1}
            data-align={column.align}
            data-col={col}
            data-loica-datagrid-active={active ? '' : undefined}
            data-loica-datagrid-cell=""
            data-pin-edge={col === lastStart || col === firstEnd ? '' : undefined}
            data-pinned={column.pinned}
            data-row={index}
            key={column.id}
            role="gridcell"
            style={pinStyle(column, col)}
            tabIndex={active ? 0 : -1}
          >
            <span data-loica-datagrid-content="">
              {column.cell ? column.cell(row, index) : cellText(value)}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export const DataGridRow = memo(DataGridRowInner) as typeof DataGridRowInner
