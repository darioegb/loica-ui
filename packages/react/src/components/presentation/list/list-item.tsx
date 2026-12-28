import type { LiHTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListItemRootAttributes = Pick<
  LiHTMLAttributes<HTMLLIElement>,
  'children' | 'hidden' | 'id' | 'title' | 'value'
>

export type ListItemProps = Omit<ComponentProps, 'index'> &
  ListItemRootAttributes &
  RefAttributes<HTMLLIElement>

/**
 * A row that lines up its icon, its text and anything you add after them, like a `Badge` or a
 * switch.
 */
export function ListItem({ children, className, ref, style, ...rest }: ListItemProps): ReactNode {
  return (
    <li className={className} data-loica-list-item="" ref={ref} style={style} {...rest}>
      {children}
    </li>
  )
}
