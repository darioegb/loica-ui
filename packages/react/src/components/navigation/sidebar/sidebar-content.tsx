'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSidebarStyle } from './sidebar-context'
import styles from './sidebar.module.css'
import { Styles } from '../../../overlay/styles'

type SidebarContentRootAttributes = Pick<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
>

export type SidebarContentProps = Omit<ComponentProps, 'index'> &
  SidebarContentRootAttributes &
  RefAttributes<HTMLElement>

/** The `<nav>` with the items. */
export function SidebarContent({
  children,
  className,
  ref,
  style,
  ...rest
}: SidebarContentProps): ReactNode {
  const { isStyled } = useSidebarStyle('SidebarContent')

  return (
    <>
      <Styles of={styles} />
      <nav
        className={joinClasses(isStyled && styles.content, className)}
        data-loica-sidebar-content=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </nav>
    </>
  )
}
