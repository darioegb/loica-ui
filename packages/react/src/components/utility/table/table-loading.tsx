'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { Loader } from '../../presentation/loader'
import styles from './table.module.css'
import { useTableContext } from './table-context'
import { Styles } from '../../../overlay/styles'

export interface TableLoadingOwnProps {
  /**
   * The accessible name of the `Loader`. It defaults to the `loader` text of the `LocaleProvider`,
   * or `Loading`.
   */
  label?: string
}

type TableLoadingRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type TableLoadingProps = Omit<ComponentProps, 'index'> &
  TableLoadingRootAttributes &
  TableLoadingOwnProps &
  RefAttributes<HTMLDivElement>

/**
 * The veil with the `Loader`, only while the `Table` is `loading`. `children` replace the
 * loader.
 */
export function TableLoading({
  children,
  className,
  label,
  ref,
  style,
  ...rest
}: TableLoadingProps): ReactNode {
  const { isStyled, loading } = useTableContext('TableLoading')

  if (!loading)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.loading, className)}
        data-loica-table-loading=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? (
          <Loader colorScheme="primary" label={label} variant={isStyled ? 'spinner' : 'unstyled'} />
        )}
      </div>
    </>
  )
}
