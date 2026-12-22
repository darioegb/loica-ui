'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectFieldRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type SelectFieldProps = Omit<ComponentProps, 'index'> &
  SelectFieldRootAttributes &
  RefAttributes<HTMLDivElement>

/** The row that holds the chips and the combobox. */
export function SelectField({ children, className, ref, style }: SelectFieldProps): ReactNode {
  const { isStyled } = useSelectContext('SelectField')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.field, className)}
        data-loica-select-field=""
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
