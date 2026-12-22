'use client'

import type { ButtonHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'
import { Styles } from '../../../overlay/styles'

type ToastActionButtonRootAttributes = Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

export type ToastActionButtonProps = Omit<ComponentProps, 'index'> &
  ToastActionButtonRootAttributes &
  RefAttributes<HTMLButtonElement>

/** The action button. It runs `onClick` and dismisses the toast. `children` replaces its label. */
export function ToastActionButton({
  children,
  className,
  ref,
  style,
}: ToastActionButtonProps): ReactNode {
  const { isStyled, onAction, toast } = useToastItem('ToastActionButton')
  if (!toast.action)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <button
        className={joinClasses(isStyled && styles.action, className)}
        data-loica-toast-action=""
        onClick={onAction}
        ref={ref}
        style={style}
        type="button"
      >
        {children ?? toast.action.label}
      </button>
    </>
  )
}
