'use client'

import type { CSSProperties, MouseEventHandler, ReactNode, Ref, RefAttributes } from 'react'
import { useAnchorElement } from '../../../link/use-anchor-element'

export interface NavLinkProps extends RefAttributes<HTMLElement> {
  active: boolean
  children?: ReactNode
  className?: string
  dataAttribute: string
  disabled: boolean
  href?: string
  id?: string
  onClick?: MouseEventHandler<HTMLElement>
  rel?: string
  style?: CSSProperties
  target?: string
  title?: string
  hidden?: boolean
}

export function NavLink({
  active,
  children,
  dataAttribute,
  disabled,
  href,
  onClick,
  ref,
  rel,
  target,
  ...rest
}: Readonly<NavLinkProps>): ReactNode {
  const Element = useAnchorElement({ disabled, href, target })
  const common = {
    'aria-current': active ? ('page' as const) : undefined,
    'data-active': active ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    [dataAttribute]: '',
    ...rest,
  }

  if (href === undefined) {
    return (
      <button
        {...common}
        disabled={disabled}
        onClick={onClick}
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
      >
        {children}
      </button>
    )
  }

  return (
    <Element
      {...common}
      aria-disabled={disabled || undefined}
      href={disabled ? undefined : href}
      onClick={onClick}
      ref={ref as Ref<HTMLAnchorElement>}
      rel={rel}
      role={disabled ? 'link' : undefined}
      tabIndex={disabled ? -1 : undefined}
      target={target}
    >
      {children}
    </Element>
  )
}
