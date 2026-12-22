'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { usePaginatorContext } from './paginator-context'
import { PaginatorFirst } from './paginator-first'
import { PaginatorItem } from './paginator-item'
import { PaginatorLast } from './paginator-last'
import { PaginatorNext } from './paginator-next'
import { PaginatorPages } from './paginator-pages'
import { PaginatorPrevious } from './paginator-previous'
import styles from './paginator.module.css'
import { Styles } from '../../../overlay/styles'

type PaginatorListRootAttributes = Pick<HTMLAttributes<HTMLUListElement>, 'children' | 'id'>

export type PaginatorListProps = Omit<ComponentProps, 'index'> &
  PaginatorListRootAttributes &
  RefAttributes<HTMLUListElement>

/**
 * The `<ul>`. Without children it builds the default: the edges, the previous button, the pages and
 * the next button, each in a `PaginatorItem`.
 */
export function PaginatorList({
  children,
  className,
  ref,
  style,
  ...rest
}: PaginatorListProps): ReactNode {
  const { isStyled, showEdges } = usePaginatorContext('PaginatorList')

  return (
    <>
      <Styles of={styles} />
      <ul
        className={joinClasses(isStyled && styles.list, className)}
        data-loica-paginator-list=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? (
          <>
            {showEdges ? (
              <PaginatorItem>
                <PaginatorFirst />
              </PaginatorItem>
            ) : null}
            <PaginatorItem>
              <PaginatorPrevious />
            </PaginatorItem>
            <PaginatorPages />
            <PaginatorItem>
              <PaginatorNext />
            </PaginatorItem>
            {showEdges ? (
              <PaginatorItem>
                <PaginatorLast />
              </PaginatorItem>
            ) : null}
          </>
        )}
      </ul>
    </>
  )
}
