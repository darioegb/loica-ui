import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type CardHeaderRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type CardHeaderProps = Omit<ComponentProps, 'index'> &
  CardHeaderRootAttributes &
  RefAttributes<HTMLDivElement>

/** The title area, in a larger and bolder type. */
export function CardHeader({
  children,
  className,
  ref,
  style,
  ...rest
}: CardHeaderProps): ReactNode {
  return (
    <div className={className} data-loica-card-header="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
