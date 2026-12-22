'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useDropdownContext } from './dropdown-context'
import styles from './dropdown.module.css'
import { Styles } from '../../../overlay/styles'

type DropdownItemLabelRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type DropdownItemLabelProps = Omit<ComponentProps, 'index'> &
  DropdownItemLabelRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The text of an item. */
export function DropdownItemLabel({
  children,
  className,
  ref,
  style,
}: DropdownItemLabelProps): ReactNode {
  const { isStyled } = useDropdownContext('DropdownItemLabel')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.label, className)}
        data-loica-dropdown-item-label=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
