import type { ReactElement, ReactNode } from 'react'
import {
  ModalBody,
  ModalClose,
  ModalFooter,
  ModalHeader,
  ModalTrigger,
  type ModalBodyProps,
  type ModalCloseProps,
  type ModalFooterProps,
  type ModalHeaderProps,
  type ModalTriggerProps,
} from '../modal'

export type DrawerBodyProps = ModalBodyProps
export type DrawerCloseProps = ModalCloseProps
export type DrawerFooterProps = ModalFooterProps
export type DrawerHeaderProps = ModalHeaderProps
export type DrawerTriggerProps = ModalTriggerProps

/** The content. It scrolls when it is taller than the screen. */
export function DrawerBody(props: DrawerBodyProps): ReactNode {
  return <ModalBody {...props} />
}

/**
 * A button that closes the Drawer. Without children it is the corner X button; with an element,
 * such as a `Button`, it gives it the click handler.
 */
export function DrawerClose(props: DrawerCloseProps): ReactElement {
  return <ModalClose {...props} />
}

/** A row for the actions. */
export function DrawerFooter(props: DrawerFooterProps): ReactNode {
  return <ModalFooter {...props} />
}

/** The title, which names the panel. */
export function DrawerHeader(props: DrawerHeaderProps): ReactNode {
  return <ModalHeader {...props} />
}

/** What opens the Drawer. */
export function DrawerTrigger(props: Readonly<DrawerTriggerProps>): ReactElement {
  return <ModalTrigger {...props} />
}
