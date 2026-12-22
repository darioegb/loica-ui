'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSidebarStyle } from './sidebar-context'
import styles from './sidebar.module.css'
import { Styles } from '../../../overlay/styles'

export type SidebarItemIconProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>

/** The icon of an item, hidden from assistive technology. */
export function SidebarItemIcon({
  children,
  className,
  ref,
  style,
}: SidebarItemIconProps): ReactNode {
  const { isStyled } = useSidebarStyle('SidebarItemIcon')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-loica-sidebar-item-icon=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
