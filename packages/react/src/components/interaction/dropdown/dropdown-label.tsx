'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useContext } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useDropdownContext } from './dropdown-context'
import { DropdownGroupContext } from './dropdown-group-context'
import styles from './dropdown.module.css'
import { Styles } from '../../../overlay/styles'

type DropdownLabelRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'id'>

export type DropdownLabelProps = Omit<ComponentProps, 'index'> &
  DropdownLabelRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * A heading for the items that follow. It isn't focusable. Inside a `DropdownGroup` it names the
 * group.
 */
export function DropdownLabel({
  children,
  className,
  id,
  ref,
  style,
}: DropdownLabelProps): ReactNode {
  const { isStyled } = useDropdownContext('DropdownLabel')
  const group = useContext(DropdownGroupContext)
  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.groupLabel, className)}
        data-loica-dropdown-label=""
        id={id ?? group?.labelId}
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
