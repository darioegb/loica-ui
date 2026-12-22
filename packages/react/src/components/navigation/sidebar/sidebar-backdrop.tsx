'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSidebarContext, useSidebarStyle } from './sidebar-context'
import styles from './sidebar.module.css'
import { Styles } from '../../../overlay/styles'

type SidebarBackdropRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'hidden' | 'id' | 'onClick' | 'title'
>

export type SidebarBackdropProps = Omit<ComponentProps, 'index'> &
  SidebarBackdropRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The layer behind the sidebar on a small screen. Put one in the `Sidebar` to replace the default;
 * the `Sidebar` renders it before its panel, so it is never inside it. A press closes the sidebar
 * unless `onClick` prevents the default. It has `data-open`.
 */
export function SidebarBackdrop({
  className,
  onClick,
  ref,
  style,
  ...rest
}: SidebarBackdropProps): ReactNode {
  const { breakpoint, open, setOpen } = useSidebarContext('SidebarBackdrop')
  const { isStyled } = useSidebarStyle('SidebarBackdrop')

  return (
    <>
      <Styles of={styles} />
      <div
        aria-hidden="true"
        className={joinClasses(isStyled && styles.backdrop, className)}
        data-breakpoint={breakpoint}
        data-open={open ? '' : undefined}
        data-loica-sidebar-backdrop=""
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) setOpen(false)
        }}
        ref={ref}
        style={style}
        {...rest}
      />
    </>
  )
}
