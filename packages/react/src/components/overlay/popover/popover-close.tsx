'use client'

import type { ReactElement } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { usePopoverContext } from './popover-context'
import styles from './popover.module.css'
import { Styles } from '../../../overlay/styles'

export type PopoverCloseProps = OverlayCloseProps

/**
 * A button that closes the popover. Without children it is a small X button; with an element,
 * such as a `Button`, it gives it the click handler.
 */
export function PopoverClose(props: PopoverCloseProps): ReactElement {
  const { isStyled, setOpen } = usePopoverContext('PopoverClose')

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
