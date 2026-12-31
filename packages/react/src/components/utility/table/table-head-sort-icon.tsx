import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { ChevronDownIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'

type TableHeadSortIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type TableHeadSortIconProps = Omit<ComponentProps, 'index'> &
  TableHeadSortIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The arrow of a sortable head, which turns with `aria-sort`. `children` replace it. */
export function TableHeadSortIcon({
  children,
  className,
  ref,
  style,
}: TableHeadSortIconProps): ReactNode {
  return (
    <span
      aria-hidden="true"
      className={className}
      data-loica-table-sort-icon=""
      ref={ref}
      style={style}
    >
      {children ?? <ChevronDownIcon />}
    </span>
  )
}
