'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import styles from './table.module.css'
import { useTableContext } from './table-context'
import { Styles } from '../../../overlay/styles'

type TableElementRootAttributes = Pick<
  HTMLAttributes<HTMLTableElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
>

export type TableElementProps = Omit<ComponentProps, 'index'> &
  TableElementRootAttributes &
  RefAttributes<HTMLTableElement>

/**
 * The `<table>`. It takes the name, the variant, the size and the states (`data-hoverable`,
 * `data-sticky`, `data-loading`, `aria-busy`) of the `Table`, and its `ref`.
 */
export function TableElement({
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  ref,
  style,
  ...rest
}: TableElementProps): ReactNode {
  const context = useTableContext('TableElement')
  const { hoverable, isStyled, loading, size, stickyHeader, tableRef, variant } = context
  const setRef = useMemo(() => mergeRefs(tableRef, ref), [tableRef, ref])
  const hasName = ariaLabel !== undefined || ariaLabelledBy !== undefined

  return (
    <>
      <Styles of={styles} />
      <table
        aria-busy={loading ? true : undefined}
        aria-label={hasName ? ariaLabel : context.ariaLabel}
        aria-labelledby={hasName ? ariaLabelledBy : context.ariaLabelledBy}
        className={joinClasses(
          isStyled && styles.table,
          isStyled && styles[variant],
          isStyled && styles[size],
          className,
        )}
        data-hoverable={hoverable ? '' : undefined}
        data-loading={loading ? '' : undefined}
        data-loica-table-element=""
        data-sticky={stickyHeader ? '' : undefined}
        ref={setRef}
        style={style}
        {...rest}
      >
        {children}
      </table>
    </>
  )
}
