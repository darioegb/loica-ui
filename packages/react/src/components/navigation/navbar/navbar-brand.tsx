'use client'

import type { AnchorHTMLAttributes, MouseEventHandler, ReactNode, Ref, RefAttributes } from 'react'
import { useAnchorElement } from '../../../link/use-anchor-element'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useNavbarContext } from './navbar-context'
import styles from './navbar.module.css'
import { Styles } from '../../../overlay/styles'

export interface NavbarBrandOwnProps {
  /** Called when the brand is clicked. */
  onClick?: MouseEventHandler<HTMLElement>
}

type NavbarBrandRootAttributes = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'hidden' | 'href' | 'id' | 'rel' | 'target' | 'title'
>

export type NavbarBrandProps = Omit<ComponentProps, 'index'> &
  NavbarBrandRootAttributes &
  NavbarBrandOwnProps &
  RefAttributes<HTMLElement>

/** The name or the logo. A link with `href`, a `<span>` without it. */
export function NavbarBrand({
  children,
  className,
  href,
  onClick,
  ref,
  rel,
  style,
  target,
  ...rest
}: NavbarBrandProps): ReactNode {
  const { isStyled } = useNavbarContext('NavbarBrand')
  const Element = useAnchorElement({ href, target })
  const common = {
    className: joinClasses(isStyled && styles.brand, className),
    'data-loica-navbar-brand': '',
    style,
    ...rest,
  }

  if (href === undefined) {
    return (
      <>
        <Styles of={styles} />
        <span {...common} ref={ref}>
          {children}
        </span>
      </>
    )
  }

  return (
    <>
      <Styles of={styles} />
      <Element
        {...common}
        href={href}
        onClick={onClick}
        ref={ref as Ref<HTMLAnchorElement>}
        rel={rel}
        target={target}
      >
        {children}
      </Element>
    </>
  )
}
