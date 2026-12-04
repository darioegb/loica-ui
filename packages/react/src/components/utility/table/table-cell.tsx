import type { ForwardedRef, TdHTMLAttributes, ReactNode } from 'react'
import { forwardRef } from 'react'
import type { Breakpoints, ComponentProps } from '../../../theme'

export interface TableCellOwnProps {
  /** The alignment of the text of the cell. */
  align?: 'start' | 'center' | 'end'
  /**
   * Hides the cell on a screen narrower than this breakpoint of the theme, so a secondary column
   * can leave a small screen. Give it to the `TableHead` and to every cell of the column. The
   * widths are the ones of the default theme.
   *
   * @since 1.7
   */
  hideBelow?: keyof Breakpoints
}

type TableCellRootAttributes = Pick<
  TdHTMLAttributes<HTMLTableCellElement>,
  'children' | 'colSpan' | 'headers' | 'hidden' | 'id' | 'rowSpan' | 'title'
>

export type TableCellProps = Omit<ComponentProps, 'index'> &
  TableCellRootAttributes &
  TableCellOwnProps

/** A `<td>`. */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  (
    { align, children, className, hideBelow, style, ...rest }: TableCellProps,
    ref: ForwardedRef<HTMLTableCellElement>,
  ): ReactNode => (
    <td
      className={className}
      data-align={align}
      data-hide-below={hideBelow}
      data-loica-table-cell=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </td>
  ),
)

TableCell.displayName = 'TableCell'
