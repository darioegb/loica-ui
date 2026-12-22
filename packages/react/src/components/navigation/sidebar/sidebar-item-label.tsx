'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSidebarStyle } from './sidebar-context'
import styles from './sidebar.module.css'
import { Styles } from '../../../overlay/styles'

export type SidebarItemLabelProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>

/**
 * The text of an item. In the rail it is hidden visually and stays in the page for screen readers.
 */
export function SidebarItemLabel({
  children,
  className,
  ref,
  style,
}: SidebarItemLabelProps): ReactNode {
  const { isStyled } = useSidebarStyle('SidebarItemLabel')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.label, className)}
        data-loica-sidebar-item-label=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
