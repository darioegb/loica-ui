import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type CollapseBodyRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'title'>

export type CollapseBodyProps = Omit<ComponentProps, 'index'> &
  CollapseBodyRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The box that holds the content and takes the variant, the color scheme and the size. Without
 * it, the Collapse wraps its content in one.
 */
export function CollapseBody({
  children,
  className,
  ref,
  style,
  ...rest
}: CollapseBodyProps): ReactNode {
  return (
    <div className={className} data-loica-collapse-body="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
