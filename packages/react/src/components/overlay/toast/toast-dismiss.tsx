'use client'

import type { ReactNode, RefAttributes } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { useToastItem } from './toast-item-context'
import styles from './toast.module.css'
import { Styles } from '../../../overlay/styles'

export type ToastDismissProps = OverlayCloseProps & RefAttributes<HTMLElement>

/**
 * The dismiss button. Its name is the `close` text of the `LocaleProvider` unless you give it a
 * `label`, and an element given as `children`, such as a `Button`, becomes the button.
 */
export function ToastDismiss({ label, ref, ...props }: ToastDismissProps): ReactNode {
  const { dismiss, isStyled } = useToastItem('ToastDismiss')

  return (
    <>
      <Styles of={styles} />
      <OverlayClose
        {...props}
        closeClassName={isStyled ? styles.dismiss : undefined}
        data-loica-toast-dismiss=""
        label={label}
        onClose={dismiss}
        ref={ref}
      />
    </>
  )
}
