import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type TableFooterRootAttributes = Pick<
  HTMLAttributes<HTMLTableSectionElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type TableFooterProps = Omit<ComponentProps, 'index'> &
  TableFooterRootAttributes &
  RefAttributes<HTMLTableSectionElement>

/** The `<tfoot>`. */
export function TableFooter({
  children,
  className,
  ref,
  style,
  ...rest
}: TableFooterProps): ReactNode {
  return (
    <tfoot className={className} data-loica-table-footer="" ref={ref} style={style} {...rest}>
      {children}
    </tfoot>
  )
}
