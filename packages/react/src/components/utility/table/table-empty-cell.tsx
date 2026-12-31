import type { ReactNode, RefAttributes, TdHTMLAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type TableEmptyCellRootAttributes = Pick<
  TdHTMLAttributes<HTMLTableCellElement>,
  'children' | 'colSpan' | 'hidden' | 'id'
>

export type TableEmptyCellProps = Omit<ComponentProps, 'index'> &
  TableEmptyCellRootAttributes &
  RefAttributes<HTMLTableCellElement>

/** The `<td>` of a `TableEmpty`, 100 columns wide by default. */
export function TableEmptyCell({
  children,
  className,
  colSpan = 100,
  ref,
  style,
  ...rest
}: TableEmptyCellProps): ReactNode {
  return (
    <td
      className={className}
      colSpan={colSpan}
      data-loica-table-empty-cell=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </td>
  )
}
