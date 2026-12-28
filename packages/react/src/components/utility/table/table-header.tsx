import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type TableHeaderRootAttributes = Pick<
  HTMLAttributes<HTMLTableSectionElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type TableHeaderProps = Omit<ComponentProps, 'index'> &
  TableHeaderRootAttributes &
  RefAttributes<HTMLTableSectionElement>

/** The `<thead>`. */
export function TableHeader({
  children,
  className,
  ref,
  style,
  ...rest
}: TableHeaderProps): ReactNode {
  return (
    <thead className={className} data-loica-table-header="" ref={ref} style={style} {...rest}>
      {children}
    </thead>
  )
}
