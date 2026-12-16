import type { ReactNode } from 'react'

export type DataGridVariant = 'plain' | 'bordered' | 'striped' | 'unstyled'

export interface DataGridLabels {
  resizeColumn: (column: string) => string
  selectAll: string
  selectColumn: string
  selectRow: (row: number) => string
}

export interface DataGridColumn<Row> {
  /** The value of the column in a row, for sorting and for the cell when there is no `cell`. It is `row[id]` by default. */
  accessor?: (row: Row) => unknown
  /** The alignment of the text of the column. */
  align?: 'start' | 'center' | 'end'
  /** What the cell shows. Without it the cell shows the value of the column as text. */
  cell?: (row: Row, index: number) => ReactNode
  /** The content of the header cell. */
  header: ReactNode
  /** The name of the column, for the sort state and the `aria-label` of its resize handle. It is the text of `header` by default. */
  id: string
  /** The name that assistive technology reads for the column when `header` is not plain text. It is `id` by default. */
  label?: string
  /** The widest the column can be resized to, in pixels. */
  maxWidth?: number
  /**
   * The narrowest the column can be resized to, in pixels.
   * @default 64
   */
  minWidth?: number
  /** Keeps the column in view at the start or the end of the grid while the rest scrolls sideways. */
  pinned?: 'start' | 'end'
  /** Lets the user resize the column. It overrides the `resizable` of the grid. */
  resizable?: boolean
  /** Makes the header a sort control. */
  sortable?: boolean
  /** A compare function for the sort of the column. Define it outside of the component or memoize it. */
  sortFn?: (first: Row, second: Row) => number
  /**
   * The width of the column, in pixels.
   * @default 160
   */
  width?: number
}
