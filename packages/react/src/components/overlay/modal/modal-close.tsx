'use client'

import type { ReactElement } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { useModalContext } from './modal-context'
import styles from './modal.module.css'
import { Styles } from '../../../overlay/styles'

export type ModalCloseProps = OverlayCloseProps

/**
 * A button that closes the Modal. Without children it is the corner X button; with an element,
 * such as a `Button`, it gives it the click handler.
 */
export function ModalClose(props: ModalCloseProps): ReactElement {
  const { isStyled, setOpen } = useModalContext('ModalClose')

  return (
    <>
      <Styles of={styles} />
      <OverlayClose
        {...props}
        closeClassName={isStyled ? styles.close : undefined}
        onClose={() => setOpen(false)}
      />
    </>
  )
}
