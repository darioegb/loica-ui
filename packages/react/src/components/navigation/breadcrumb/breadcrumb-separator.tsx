'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useBreadcrumbContext } from './breadcrumb-context'
import styles from './breadcrumb.module.css'
import { Styles } from '../../../overlay/styles'

type BreadcrumbSeparatorRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type BreadcrumbSeparatorProps = Omit<ComponentProps, 'index'> &
  BreadcrumbSeparatorRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The separator. `BreadcrumbItem` renders it for you, so use it with `separator={null}` on the item
 * to style it or to put one in another place.
 */
export function BreadcrumbSeparator({
  children,
  className,
  ref,
  style,
  ...rest
}: BreadcrumbSeparatorProps): ReactNode {
  const { isStyled, separator } = useBreadcrumbContext('BreadcrumbSeparator')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.separator, className)}
        data-loica-breadcrumb-separator=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? separator}
      </span>
    </>
  )
}
