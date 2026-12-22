'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectPlaceholderRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectPlaceholderProps = Omit<ComponentProps, 'index'> &
  SelectPlaceholderRootAttributes &
  RefAttributes<HTMLSpanElement>

/** What the combobox shows when nothing is chosen. */
export function SelectPlaceholder({
  children,
  className,
  ref,
  style,
}: SelectPlaceholderProps): ReactNode {
  const { isStyled } = useSelectContext('SelectPlaceholder')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.placeholder, className)}
        data-loica-select-placeholder=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
