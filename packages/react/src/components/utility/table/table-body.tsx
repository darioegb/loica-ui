import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type TableBodyRootAttributes = Pick<
  HTMLAttributes<HTMLTableSectionElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type TableBodyProps = Omit<ComponentProps, 'index'> &
  TableBodyRootAttributes &
  RefAttributes<HTMLTableSectionElement>

/** The `<tbody>`. */
export function TableBody({ children, className, ref, style, ...rest }: TableBodyProps): ReactNode {
  return (
    <tbody className={className} data-loica-table-body="" ref={ref} style={style} {...rest}>
      {children}
    </tbody>
  )
}
