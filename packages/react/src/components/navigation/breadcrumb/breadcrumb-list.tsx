'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useBreadcrumbContext } from './breadcrumb-context'
import styles from './breadcrumb.module.css'
import { Styles } from '../../../overlay/styles'

type BreadcrumbListRootAttributes = Pick<HTMLAttributes<HTMLOListElement>, 'children' | 'title'>

export type BreadcrumbListProps = Omit<ComponentProps, 'index'> &
  BreadcrumbListRootAttributes &
  RefAttributes<HTMLOListElement>

/**
 * The `<ol>` that holds the items. The `Breadcrumb` wraps its items in one; add it yourself to
 * style the list.
 */
export function BreadcrumbList({
  children,
  className,
  ref,
  style,
  ...rest
}: BreadcrumbListProps): ReactNode {
  const { isStyled } = useBreadcrumbContext('BreadcrumbList')

  return (
    <>
      <Styles of={styles} />
      <ol
        className={joinClasses(isStyled && styles.list, className)}
        data-loica-breadcrumb-list=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </ol>
    </>
  )
}
