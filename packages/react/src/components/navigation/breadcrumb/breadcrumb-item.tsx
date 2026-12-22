'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useBreadcrumbContext } from './breadcrumb-context'
import { BreadcrumbSeparator } from './breadcrumb-separator'
import styles from './breadcrumb.module.css'
import { Styles } from '../../../overlay/styles'

export interface BreadcrumbItemOwnProps {
  /** Replaces the separator of the breadcrumb for this item. `null` removes it. */
  separator?: ReactNode
}

type BreadcrumbItemRootAttributes = Pick<
  HTMLAttributes<HTMLLIElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type BreadcrumbItemProps = Omit<ComponentProps, 'index'> &
  BreadcrumbItemRootAttributes &
  BreadcrumbItemOwnProps &
  RefAttributes<HTMLLIElement>

/**
 * One `<li>`, with the separator after it. `separator` replaces the separator of the breadcrumb for
 * this item, and `null` removes it.
 */
export function BreadcrumbItem({
  children,
  className,
  ref,
  separator,
  style,
  ...rest
}: BreadcrumbItemProps): ReactNode {
  const { isStyled } = useBreadcrumbContext('BreadcrumbItem')

  return (
    <>
      <Styles of={styles} />
      <li
        className={joinClasses(isStyled && styles.item, className)}
        data-loica-breadcrumb-item=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
        {separator === null ? null : <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
      </li>
    </>
  )
}
