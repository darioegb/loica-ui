'use client'

import type {
  ButtonHTMLAttributes,
  MouseEvent,
  ReactElement,
  ReactNode,
  Ref,
  RefAttributes,
} from 'react'
import { isValidElement } from 'react'
import { useLabels } from '../locale/locale-provider'
import type { ComponentProps } from '../theme'
import { joinClasses } from './class-names'
import { CloseIcon } from './icons'
import { cloneWithProps } from './trigger'

export interface OverlayCloseOwnProps {
  /**
   * Replaces the corner X icon. An element, such as a `Button`, becomes the close button and
   * gets the click handler.
   */
  children?: ReactNode
  /**
   * The accessible name of the close button. It defaults to the `close` text of the
   * `LocaleProvider`.
   * @default 'Close'
   */
  label?: string
}

export type OverlayCloseProps = Omit<ComponentProps, 'index'> &
  OverlayCloseOwnProps &
  RefAttributes<HTMLElement>

interface OverlayCloseInternalProps
  extends
    OverlayCloseProps,
    Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-labelledby' | 'disabled' | 'id'> {
  [attribute: `data-${string}`]: string | undefined
  closeClassName?: string
  onClose: (event: MouseEvent<HTMLButtonElement>) => void
}

const DEFAULT_LABELS = { label: 'Close' }

export function OverlayClose({
  children,
  className,
  closeClassName,
  label,
  onClose,
  ref,
  style,
  ...data
}: Readonly<OverlayCloseInternalProps>): ReactElement {
  const text = useLabels('close', DEFAULT_LABELS, { label })
  if (isValidElement(children)) return cloneWithProps(children, { ...data, onClick: onClose }, ref)

  return (
    <button
      {...data}
      aria-label={label ?? (children ? undefined : text.label)}
      className={joinClasses(closeClassName, className)}
      onClick={onClose}
      ref={ref as Ref<HTMLButtonElement>}
      style={style}
      type="button"
    >
      {children ?? <CloseIcon />}
    </button>
  )
}
