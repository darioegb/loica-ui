import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

type CollapseClipRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'title'>

export type CollapseClipProps = Omit<ComponentProps, 'index'> &
  CollapseClipRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The element that clips the content while the height animates. Without it, the Collapse wraps
 * its content in one.
 */
export function CollapseClip({
  children,
  className,
  ref,
  style,
  ...rest
}: CollapseClipProps): ReactNode {
  return (
    <div className={className} data-loica-collapse-clip="" ref={ref} style={style} {...rest}>
      {children}
    </div>
  )
}
