'use client'

import type {
  AnchorHTMLAttributes,
  ElementType,
  MouseEventHandler,
  ReactNode,
  RefAttributes,
} from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { hasPart } from '../../../overlay/has-part'
import type { ComponentProps } from '../../../theme'
import { NavLink } from '../shared/nav-link'
import { useSidebarStyle } from './sidebar-context'
import { SidebarItemIcon } from './sidebar-item-icon'
import { SidebarItemLabel } from './sidebar-item-label'
import styles from './sidebar.module.css'
import { Styles } from '../../../overlay/styles'

export interface SidebarItemOwnProps {
  /**
   * Marks the item as the current one, with `aria-current="page"` and `data-active`.
   *
   * @default false
   */
  active?: boolean
  /**
   * Disables the item: it can't be activated and the keyboard skips it.
   *
   * @default false
   */
  disabled?: boolean
  /** Icon shown before the text. It has no effect when the item is composed with parts. */
  icon?: ReactNode
  /** Called when the item is clicked. */
  onClick?: MouseEventHandler<HTMLElement>
}

type SidebarItemRootAttributes = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'hidden' | 'href' | 'id' | 'rel' | 'target' | 'title'
>

export type SidebarItemProps = Omit<ComponentProps, 'index'> &
  SidebarItemRootAttributes &
  SidebarItemOwnProps &
  RefAttributes<HTMLElement>

const ITEM_PARTS: readonly ElementType[] = [SidebarItemIcon, SidebarItemLabel]

/**
 * A link, or a button without `href`. Given text it renders the `icon` and the label; given
 * `SidebarItemIcon` or `SidebarItemLabel` it renders them as written. It has `data-active` and
 * `data-disabled`.
 */
export function SidebarItem({
  active = false,
  children,
  className,
  disabled = false,
  icon,
  ref,
  ...rest
}: SidebarItemProps): ReactNode {
  const { isStyled } = useSidebarStyle('SidebarItem')

  return (
    <>
      <Styles of={styles} />
      <NavLink
        active={active}
        className={joinClasses(isStyled && styles.item, className)}
        dataAttribute="data-loica-sidebar-item"
        disabled={disabled}
        ref={ref}
        {...rest}
      >
        {hasPart(children, ITEM_PARTS) ? (
          children
        ) : (
          <>
            {icon ? <SidebarItemIcon>{icon}</SidebarItemIcon> : null}
            <SidebarItemLabel>{children}</SidebarItemLabel>
          </>
        )}
      </NavLink>
    </>
  )
}
