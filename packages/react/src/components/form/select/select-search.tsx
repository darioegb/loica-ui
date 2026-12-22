'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectSearchRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type SelectSearchProps = Omit<ComponentProps, 'index'> &
  SelectSearchRootAttributes &
  RefAttributes<HTMLDivElement>

/** The box around the search input. It renders nothing when the select is not `searchable`. */
export function SelectSearch({ children, className, ref, style }: SelectSearchProps): ReactNode {
  const { isStyled, searchable } = useSelectContext('SelectSearch')
  if (!searchable)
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
        className={joinClasses(isStyled && styles.search, className)}
        data-loica-select-search=""
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
