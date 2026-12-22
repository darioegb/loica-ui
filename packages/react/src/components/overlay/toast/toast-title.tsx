'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'
import { Styles } from '../../../overlay/styles'

type ToastTitleRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type ToastTitleProps = Omit<ComponentProps, 'index'> &
  ToastTitleRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The title of the toast. `children` replaces the one of the toast. */
export function ToastTitle({ children, className, ref, style }: ToastTitleProps): ReactNode {
  const { isStyled, toast } = useToastItem('ToastTitle')
  const content = children ?? toast.title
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
        className={joinClasses(isStyled && styles.title, className)}
        data-loica-toast-title=""
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
