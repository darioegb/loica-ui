'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'

type ToastDescriptionRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type ToastDescriptionProps = Omit<ComponentProps, 'index'> &
  ToastDescriptionRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The description of the toast. `children` replaces the one of the toast. */
export function ToastDescription({
  children,
  className,
  ref,
  style,
}: ToastDescriptionProps): ReactNode {
  const { isStyled, toast } = useToastItem('ToastDescription')
  const content = children ?? toast.description
  if (!content) return null

  return (
    <span
      className={joinClasses(isStyled && styles.description, className)}
      data-loica-toast-description=""
      ref={ref}
      style={style}
    >
      {content}
    </span>
  )
}
