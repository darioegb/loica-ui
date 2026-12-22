'use client'

import type { AnchorHTMLAttributes, MouseEventHandler, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { NavLink } from '../shared/nav-link'
import { useNavbarContext } from './navbar-context'
import styles from './navbar.module.css'
import { Styles } from '../../../overlay/styles'

export interface NavbarItemOwnProps {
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
  /** Called when the item is clicked. */
  onClick?: MouseEventHandler<HTMLElement>
}

type NavbarItemRootAttributes = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'hidden' | 'href' | 'id' | 'rel' | 'target' | 'title'
>

export type NavbarItemProps = Omit<ComponentProps, 'index'> &
  NavbarItemRootAttributes &
  NavbarItemOwnProps &
  RefAttributes<HTMLElement>

/** A link, or a button without `href`. It has `data-active` and `data-disabled`. */
export function NavbarItem({
  active = false,
  className,
  disabled = false,
  ref,
  ...rest
}: NavbarItemProps): ReactNode {
  const { isStyled } = useNavbarContext('NavbarItem')

  return (
    <>
      <Styles of={styles} />
      <NavLink
        active={active}
        className={joinClasses(isStyled && styles.item, className)}
        dataAttribute="data-loica-navbar-item"
        disabled={disabled}
        ref={ref}
        {...rest}
      />
    </>
  )
}
