'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { matchesQuery } from './select-match'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectEmptyRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type SelectEmptyProps = Omit<ComponentProps, 'index'> &
  SelectEmptyRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The message when the search finds nothing, and the select is not `loading`. Its `children` replace the `select.empty` text of the `LocaleProvider`. It is
 * always in the page, as a live region, so a screen reader announces the message when it appears.
 */
export function SelectEmpty({ children, className, ref, style }: SelectEmptyProps): ReactNode {
  const { filter, isStyled, labels, loading, locale, options, query } =
    useSelectContext('SelectEmpty')
  const hasMatches = options.some((option) => matchesQuery(option.label, query, locale, filter))
  const isEmpty = Boolean(query) && !hasMatches && !loading

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && isEmpty && styles.empty, className)}
        data-loica-select-empty=""
        ref={ref}
        role="status"
        style={style}
      >
        {isEmpty ? (children ?? labels.empty) : null}
      </div>
    </>
  )
}
