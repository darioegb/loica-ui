'use client'

import type { AnchorHTMLAttributes, ReactNode, Ref, RefAttributes } from 'react'
import { useAnchorElement } from '../../../link/use-anchor-element'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useBreadcrumbContext } from './breadcrumb-context'
import styles from './breadcrumb.module.css'
import { Styles } from '../../../overlay/styles'

export interface BreadcrumbLinkOwnProps {
  /**
   * Marks the link as the current page, with `aria-current="page"` and `data-current`.
   *
   * @default false
   */
  current?: boolean
}

type BreadcrumbLinkRootAttributes = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  | 'children'
  | 'hidden'
  | 'href'
  | 'hrefLang'
  | 'id'
  | 'onClick'
  | 'referrerPolicy'
  | 'rel'
  | 'target'
  | 'title'
>

export type BreadcrumbLinkProps = Omit<ComponentProps, 'index'> &
  BreadcrumbLinkRootAttributes &
  BreadcrumbLinkOwnProps &
  RefAttributes<HTMLElement>

/**
 * A link, or a `<span>` when it has no `href`. `current` marks the current page with
 * `aria-current="page"` and `data-current`.
 */
export function BreadcrumbLink({
  children,
  className,
  current = false,
  href,
  hrefLang,
  onClick,
  ref,
  referrerPolicy,
  rel,
  style,
  target,
  ...rest
}: BreadcrumbLinkProps): ReactNode {
  const { isStyled } = useBreadcrumbContext('BreadcrumbLink')
  const Element = useAnchorElement({ href, target })
  const common = {
    'aria-current': current ? ('page' as const) : undefined,
    className: joinClasses(isStyled && styles.link, className),
    'data-current': current ? '' : undefined,
    'data-loica-breadcrumb-link': '',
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
        hrefLang={hrefLang}
        onClick={onClick}
        ref={ref as Ref<HTMLAnchorElement>}
        referrerPolicy={referrerPolicy}
        rel={rel}
        target={target}
      >
        {children}
      </Element>
    </>
  )
}
