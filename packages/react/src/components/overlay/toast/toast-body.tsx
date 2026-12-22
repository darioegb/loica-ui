'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'
import { Styles } from '../../../overlay/styles'

type ToastBodyRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type ToastBodyProps = Omit<ComponentProps, 'index'> &
  ToastBodyRootAttributes &
  RefAttributes<HTMLDivElement>

/** The wrapper of the text and the action. */
export function ToastBody({ children, className, ref, style }: ToastBodyProps): ReactNode {
  const { isStyled } = useToastItem('ToastBody')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.content, className)}
        data-loica-toast-body=""
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
