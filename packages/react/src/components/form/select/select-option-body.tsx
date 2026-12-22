'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectOptionBodyRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectOptionBodyProps = Omit<ComponentProps, 'index'> &
  SelectOptionBodyRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The column that holds the text and the description of an option. */
export function SelectOptionBody({
  children,
  className,
  ref,
  style,
}: SelectOptionBodyProps): ReactNode {
  const { isStyled } = useSelectContext('SelectOptionBody')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.optionBody, className)}
        data-loica-select-option-body=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
