import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type CardBodyRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type CardBodyProps = Omit<ComponentProps, 'index'> &
  CardBodyRootAttributes &
  RefAttributes<HTMLDivElement>

/** The content, which takes the free space of the Card. */
export function CardBody({ children, className, ref, style, ...rest }: CardBodyProps): ReactNode {
  return (
    <div className={className} data-loica-card-body="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
