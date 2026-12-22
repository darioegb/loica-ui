'use client'

import type { ReactNode, RefAttributes } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { useAlertContext } from './alert-context'
import styles from './alert.module.css'
import { Styles } from '../../../overlay/styles'

export type AlertDismissProps = OverlayCloseProps & RefAttributes<HTMLElement>

/**
 * The close button. It dismisses the `Alert`, calls `onDismiss` and takes its name from the `close`
 * text of the `LocaleProvider` unless you give it a `label`. An element given as `children`, such as a
 * `Button`, becomes the button.
 */
export function AlertDismiss({ label, ref, ...props }: AlertDismissProps): ReactNode {
  const { dismiss, isStyled } = useAlertContext('AlertDismiss')

  return (
    <>
      <Styles of={styles} />
      <OverlayClose
        {...props}
        closeClassName={isStyled ? styles.dismiss : undefined}
        data-loica-alert-dismiss=""
        label={label}
        onClose={dismiss}
        ref={ref}
      />
    </>
  )
}
