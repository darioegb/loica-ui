import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListItemTextSecondaryRootAttributes = Pick<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'hidden' | 'id'
>

export type ListItemTextSecondaryProps = Omit<ComponentProps, 'index'> &
  ListItemTextSecondaryRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The smaller text of a `ListItemText`, under the main one. */
export function ListItemTextSecondary({
  children,
  className,
  ref,
  style,
  ...rest
}: ListItemTextSecondaryProps): ReactNode {
  return (
    <span
      className={className}
      data-loica-list-item-text-secondary=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </span>
  )
}
