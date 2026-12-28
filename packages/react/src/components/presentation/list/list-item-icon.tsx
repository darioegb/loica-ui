import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type ListItemIconRootAttributes = Pick<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'hidden' | 'id'
>

export type ListItemIconProps = Omit<ComponentProps, 'index'> &
  ListItemIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** An icon at the start of the row. It is hidden from screen readers. */
export function ListItemIcon({
  children,
  className,
  ref,
  style,
  ...rest
}: ListItemIconProps): ReactNode {
  return (
    <span
      aria-hidden="true"
      className={className}
      data-loica-list-item-icon=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </span>
  )
}
