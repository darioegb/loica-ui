'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useDropdownContext } from './dropdown-context'
import styles from './dropdown.module.css'
import { Styles } from '../../../overlay/styles'

type DropdownItemShortcutRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type DropdownItemShortcutProps = Omit<ComponentProps, 'index'> &
  DropdownItemShortcutRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The shortcut of an item. It renders nothing without children. */
export function DropdownItemShortcut({
  children,
  className,
  ref,
  style,
}: DropdownItemShortcutProps): ReactNode {
  const { isStyled } = useDropdownContext('DropdownItemShortcut')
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
        className={joinClasses(isStyled && styles.shortcut, className)}
        data-loica-dropdown-item-shortcut=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
