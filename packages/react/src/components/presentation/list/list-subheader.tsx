import type { LiHTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListSubheaderRootAttributes = Pick<
  LiHTMLAttributes<HTMLLIElement>,
  'children' | 'hidden' | 'id'
>

export type ListSubheaderProps = Omit<ComponentProps, 'index'> &
  ListSubheaderRootAttributes &
  RefAttributes<HTMLLIElement>

/** A small title for the items that follow. */
export function ListSubheader({
  children,
  className,
  ref,
  style,
  ...rest
}: ListSubheaderProps): ReactNode {
  return (
    <li className={className} data-loica-list-subheader="" ref={ref} style={style} {...rest}>
      {children}
    </li>
  )
}
