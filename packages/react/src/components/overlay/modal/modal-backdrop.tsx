'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { Portal } from '../../../overlay'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { ModalBackdropProvider } from './modal-backdrop-context'
import { useModalContext } from './modal-context'
import styles from './modal.module.css'
import { Styles } from '../../../overlay/styles'

type ModalBackdropRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type ModalBackdropProps = Omit<ComponentProps, 'index'> &
  ModalBackdropRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The layer behind the dialog, which covers the screen and centers it. `ModalContent` renders it
 * on its own; wrap `ModalContent` in it to style it, or to put other elements next to the
 * dialog. It renders nothing while the Modal is closed.
 */
export function ModalBackdrop({
  children,
  className,
  ref,
  style,
  ...rest
}: ModalBackdropProps): ReactNode {
  const { isStyled, open } = useModalContext('ModalBackdrop')

  if (!open)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <Portal>
        <div
          {...rest}
          className={joinClasses(isStyled && styles.backdrop, className)}
          data-open=""
          data-loica-modal-backdrop=""
          ref={ref}
          style={style}
        >
          <ModalBackdropProvider value>{children}</ModalBackdropProvider>
        </div>
      </Portal>
    </>
  )
}
