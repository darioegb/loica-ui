import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type CardFooterRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type CardFooterProps = Omit<ComponentProps, 'index'> &
  CardFooterRootAttributes &
  RefAttributes<HTMLDivElement>

/** A row for actions. */
export function CardFooter({
  children,
  className,
  ref,
  style,
  ...rest
}: CardFooterProps): ReactNode {
  return (
    <div className={className} data-loica-card-footer="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
