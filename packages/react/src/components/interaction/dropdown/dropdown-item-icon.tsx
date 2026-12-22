'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useDropdownContext } from './dropdown-context'
import styles from './dropdown.module.css'
import { Styles } from '../../../overlay/styles'

type DropdownItemIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type DropdownItemIconProps = Omit<ComponentProps, 'index'> &
  DropdownItemIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The decorative icon of an item. It renders nothing without children. */
export function DropdownItemIcon({
  children,
  className,
  ref,
  style,
}: DropdownItemIconProps): ReactNode {
  const { isStyled } = useDropdownContext('DropdownItemIcon')
  if (!children)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-loica-dropdown-item-icon=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
