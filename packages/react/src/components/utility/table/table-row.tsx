import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

export interface TableRowOwnProps {
  /**
   * Marks the row as selected: it sets `aria-selected` and `data-selected`.
   * @default false
   */
  selected?: boolean
}

type TableRowRootAttributes = Pick<
  HTMLAttributes<HTMLTableRowElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type TableRowProps = Omit<ComponentProps, 'index'> &
  TableRowRootAttributes &
  TableRowOwnProps &
  RefAttributes<HTMLTableRowElement>

/** A `<tr>`. */
export function TableRow({
  children,
  className,
  ref,
  selected = false,
  style,
  ...rest
}: TableRowProps): ReactNode {
  return (
    <tr
      aria-selected={selected ? true : undefined}
      className={className}
      data-loica-table-row=""
      data-selected={selected ? '' : undefined}
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </tr>
  )
}
