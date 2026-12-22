'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { usePaginatorContext } from './paginator-context'
import styles from './paginator.module.css'
import { Styles } from '../../../overlay/styles'

type PaginatorSummaryRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'id'>

export type PaginatorSummaryProps = Omit<ComponentProps, 'index'> &
  PaginatorSummaryRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The range that is shown, such as `11–20 of 54`. Its text is `paginator.summary` of the `LocaleProvider` and its `children`
 * replace it. It renders nothing without a `total` in the `Paginator`.
 */
export function PaginatorSummary({
  children,
  className,
  ref,
  style,
  ...rest
}: PaginatorSummaryProps): ReactNode {
  const { current, isStyled, labels, pageSize, total } = usePaginatorContext('PaginatorSummary')

  const from = total === 0 ? 0 : (current - 1) * pageSize + 1
  const to = Math.min(current * pageSize, total)

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.summary, className)}
        data-loica-paginator-summary=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? labels.summary(from, to, total)}
      </span>
    </>
  )
}
