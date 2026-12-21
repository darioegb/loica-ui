import type { ButtonHTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type TableHeadSortRootAttributes = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'children' | 'id' | 'onClick' | 'title'
>

export type TableHeadSortProps = Omit<ComponentProps, 'index'> &
  TableHeadSortRootAttributes &
  RefAttributes<HTMLButtonElement>

/** The button of a sortable head. */
export function TableHeadSort({
  children,
  className,
  ref,
  style,
  ...rest
}: TableHeadSortProps): ReactNode {
  return (
    <button
      className={className}
      data-loica-table-sort=""
      ref={ref}
      style={style}
      type="button"
      {...rest}
    >
      {children}
    </button>
  )
}
