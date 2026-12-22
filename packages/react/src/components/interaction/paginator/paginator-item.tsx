'use client'

import type { LiHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { usePaginatorContext } from './paginator-context'
import styles from './paginator.module.css'
import { Styles } from '../../../overlay/styles'

type PaginatorItemRootAttributes = Pick<LiHTMLAttributes<HTMLLIElement>, 'children' | 'id'>

export type PaginatorItemProps = Omit<ComponentProps, 'index'> &
  PaginatorItemRootAttributes &
  RefAttributes<HTMLLIElement>

/** A `<li>`. Every control goes in one. */
export function PaginatorItem({
  children,
  className,
  ref,
  style,
  ...rest
}: PaginatorItemProps): ReactNode {
  const { isStyled } = usePaginatorContext('PaginatorItem')

  return (
    <>
      <Styles of={styles} />
      <li
        className={joinClasses(isStyled && styles.item, className)}
        data-loica-paginator-item=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </li>
    </>
  )
}
