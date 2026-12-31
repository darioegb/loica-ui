import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { createElement } from 'react'
import type { ComponentProps } from '../../../theme'

export interface AlertTitleOwnProps {
  /**
   * Element of the title. Use a heading when it belongs in the outline of the page.
   *
   * @default 'div'
   */
  as?: 'div' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

type AlertTitleRootAttributes = Pick<HTMLAttributes<HTMLElement>, 'children' | 'id'>

export type AlertTitleProps = Omit<ComponentProps, 'index'> &
  AlertTitleRootAttributes &
  AlertTitleOwnProps &
  RefAttributes<HTMLElement>

/** The title, in bold. Use a heading when it belongs in the outline of the page. */
export function AlertTitle({
  as = 'div',
  children,
  className,
  ref,
  style,
  ...rest
}: AlertTitleProps): ReactNode {
  return createElement(
    as,
    { className, 'data-loica-alert-title': '', ref, style, ...rest },
    children,
  )
}
