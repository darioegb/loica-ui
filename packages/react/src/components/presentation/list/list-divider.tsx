import type { LiHTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListDividerRootAttributes = Pick<LiHTMLAttributes<HTMLLIElement>, 'hidden' | 'id'>

export type ListDividerProps = Omit<ComponentProps, 'index'> &
  ListDividerRootAttributes &
  RefAttributes<HTMLLIElement>

/**
 * A line between two items. It is presentational: it doesn't count as an item of the list. With the
 * `unstyled` variant it is an empty `<li>` for your classes to draw.
 */
export function ListDivider({ className, ref, style, ...rest }: ListDividerProps): ReactNode {
  return (
    <li
      aria-hidden="true"
      className={className}
      data-loica-list-divider=""
      ref={ref}
      style={style}
      {...rest}
    />
  )
}
