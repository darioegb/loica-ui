import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListItemTextPrimaryRootAttributes = Pick<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'hidden' | 'id'
>

export type ListItemTextPrimaryProps = Omit<ComponentProps, 'index'> &
  ListItemTextPrimaryRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The main text of a `ListItemText`. */
export function ListItemTextPrimary({
  children,
  className,
  ref,
  style,
  ...rest
}: ListItemTextPrimaryProps): ReactNode {
  return (
    <span
      className={className}
      data-loica-list-item-text-primary=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </span>
  )
}
