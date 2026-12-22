'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'
import { Styles } from '../../../overlay/styles'

type ToastIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type ToastIconProps = Omit<ComponentProps, 'index'> &
  ToastIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The icon of the status. `children` replaces it. */
export function ToastIcon({ children, className, ref, style }: ToastIconProps): ReactNode {
  const { icon, isStyled } = useToastItem('ToastIcon')
  const content = children ?? icon
  if (!content)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-loica-toast-icon=""
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
