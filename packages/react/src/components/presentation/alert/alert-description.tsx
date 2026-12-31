import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type AlertDescriptionRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'id'>

export type AlertDescriptionProps = Omit<ComponentProps, 'index'> &
  AlertDescriptionRootAttributes &
  RefAttributes<HTMLDivElement>

/** The details. */
export function AlertDescription({
  children,
  className,
  ref,
  style,
  ...rest
}: AlertDescriptionProps): ReactNode {
  return (
    <div className={className} data-loica-alert-description="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
