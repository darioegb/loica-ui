'use client'

import type { ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { ModalContent, type ModalContentProps } from '../modal'
import { useInModalBackdrop } from '../modal/modal-backdrop-context'
import { useModalContext } from '../modal/modal-context'
import { DrawerBackdrop } from './drawer-backdrop'
import { useDrawerContext } from './drawer-context'
import styles from './drawer.module.css'
import { Styles } from '../../../overlay/styles'

export type DrawerContentProps = ModalContentProps & RefAttributes<HTMLDialogElement>

/** The panel. It is named by the `DrawerHeader`, or by `aria-label` when there is none. */
export function DrawerContent({ className, ref, ...rest }: DrawerContentProps): ReactNode {
  const { shape, side } = useDrawerContext('DrawerContent')
  const { isStyled, size } = useModalContext('DrawerContent')
  const inBackdrop = useInModalBackdrop()

  const panel = (
    <ModalContent
      {...rest}
      className={joinClasses(
        isStyled && styles.drawer,
        isStyled && styles[side],
        isStyled && styles[size],
        isStyled && styles[shape],
        className,
      )}
      data-loica-drawer=""
      data-side={side}
      ref={ref}
    />
  )

  return (
    <>
      <Styles of={styles} />
      {inBackdrop ? panel : <DrawerBackdrop>{panel}</DrawerBackdrop>}
    </>
  )
}
