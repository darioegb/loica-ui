'use client'

import type { ReactElement, ReactNode, Ref, RefAttributes } from 'react'
import { isValidElement } from 'react'
import { cloneWithProps, mergeRefs } from '../../../overlay/trigger'
import { useModalContext } from './modal-context'

export interface ModalTriggerProps extends RefAttributes<HTMLElement> {
  /**
   * One element, such as a `Button`, which gets the click handler and the `aria-*` attributes.
   * With text, it renders a plain `<button>`.
   */
  children: ReactNode
  /** Class of the plain `<button>` it renders when `children` is text. */
  className?: string
}

/** What opens the Modal. */
export function ModalTrigger({ children, className, ref }: Readonly<ModalTriggerProps>): ReactElement {
  const { open, setOpen, setTrigger } = useModalContext('ModalTrigger')
  const injected = {
    'aria-expanded': open,
    'aria-haspopup': 'dialog' as const,
    onClick: () => setOpen(true),
  }

  if (isValidElement(children)) return cloneWithProps(children, injected, setTrigger, ref)

  return (
    <button
      {...injected}
      className={className}
      ref={mergeRefs<HTMLButtonElement>(setTrigger, ref as Ref<HTMLButtonElement>)}
      type="button"
    >
      {children}
    </button>
  )
}
