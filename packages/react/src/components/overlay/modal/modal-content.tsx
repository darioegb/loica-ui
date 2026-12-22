'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useState } from 'react'
import type { ComponentProps } from '../../../theme'
import { useDismiss, useFocusTrap, useLayer, useScrollLock } from '../../../overlay'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import { ModalBackdrop } from './modal-backdrop'
import { useInModalBackdrop } from './modal-backdrop-context'
import { useModalContext } from './modal-context'
import styles from './modal.module.css'
import { Styles } from '../../../overlay/styles'

type ModalContentRootAttributes = Pick<
  HTMLAttributes<HTMLDialogElement>,
  'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'children' | 'role'
>

export type ModalContentProps = Omit<ComponentProps, 'index'> &
  ModalContentRootAttributes &
  RefAttributes<HTMLDialogElement>

/** The dialog. It is named by the `ModalHeader`, or by `aria-label` when there is none. */
export function ModalContent({
  children,
  className,
  ref,
  style,
  ...rest
}: ModalContentProps): ReactNode {
  const context = useModalContext('ModalContent')
  const { closeOnEscape, closeOnOutside, contentId, initialFocus, isStyled, open, setOpen } =
    context
  const [panel, setPanel] = useState<HTMLDialogElement | null>(null)
  const inBackdrop = useInModalBackdrop()
  const isTopmost = useLayer(open)

  useScrollLock(open)
  useDismiss({
    enabled: open,
    onDismiss: () => setOpen(false),
    elements: [panel],
    isTopmost,
    escapeKey: closeOnEscape,
    outsidePress: closeOnOutside,
  })
  useFocusTrap(panel, {
    active: open,
    initialFocus: initialFocus?.current ?? null,
    isTopmost,
    returnFocus: context.trigger,
  })

  if (!open)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  const classes = joinClasses(
    isStyled && styles.content,
    isStyled && styles[context.size],
    className,
  )
  const labelledBy = rest['aria-labelledby'] ?? (rest['aria-label'] ? undefined : context.titleId)
  const dialog = (
    <dialog
      {...rest}
      aria-labelledby={labelledBy}
      aria-modal="true"
      className={classes}
      data-open=""
      data-loica-dialog=""
      id={contentId}
      open
      ref={mergeRefs<HTMLDialogElement>(setPanel, ref)}
      style={style}
    >
      {children}
    </dialog>
  )

  return (
    <>
      <Styles of={styles} />
      {inBackdrop ? dialog : <ModalBackdrop>{dialog}</ModalBackdrop>}
    </>
  )
}
