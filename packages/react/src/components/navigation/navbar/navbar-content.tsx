'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useNavbarContext } from './navbar-context'
import styles from './navbar.module.css'
import { Styles } from '../../../overlay/styles'

export interface NavbarContentOwnProps {
  /**
   * Where the content sits in the bar: at its `start`, in the `center` or at its `end`.
   *
   * @default 'start'
   */
  align?: 'start' | 'center' | 'end'
}

type NavbarContentRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type NavbarContentProps = Omit<ComponentProps, 'index'> &
  NavbarContentRootAttributes &
  NavbarContentOwnProps &
  RefAttributes<HTMLDivElement>

/**
 * What folds: the links and anything else you want in the menu. `align` (`start`, `center` or
 * `end`) places them in the bar. It has `data-open` while the menu is open.
 */
export function NavbarContent({
  align = 'start',
  children,
  className,
  id,
  ref,
  style,
  ...rest
}: NavbarContentProps): ReactNode {
  const { contentId, isStyled, open } = useNavbarContext('NavbarContent')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.content, className)}
        data-align={align}
        data-open={open ? '' : undefined}
        data-loica-navbar-content=""
        id={id ?? contentId}
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </div>
    </>
  )
}
