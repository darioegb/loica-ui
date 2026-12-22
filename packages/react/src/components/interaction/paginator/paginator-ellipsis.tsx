'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { usePaginatorContext } from './paginator-context'
import styles from './paginator.module.css'
import { Styles } from '../../../overlay/styles'

type PaginatorEllipsisRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'id'>

export type PaginatorEllipsisProps = Omit<ComponentProps, 'index'> &
  PaginatorEllipsisRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The mark that stands for the folded pages. It is `aria-hidden`, so it is never announced, and it
 * shows `…` unless you give it `children`.
 */
export function PaginatorEllipsis({
  children,
  className,
  ref,
  style,
  ...rest
}: PaginatorEllipsisProps): ReactNode {
  const { isStyled } = usePaginatorContext('PaginatorEllipsis')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.ellipsis, className)}
        data-loica-paginator-ellipsis=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? '…'}
      </span>
    </>
  )
}
