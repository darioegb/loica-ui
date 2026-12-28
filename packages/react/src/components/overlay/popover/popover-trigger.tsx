'use client'

import type { ReactElement, ReactNode, Ref, RefAttributes } from 'react'
import { isValidElement } from 'react'
import { cloneWithProps, mergeRefs } from '../../../overlay/trigger'
import { usePopoverContext } from './popover-context'

export interface PopoverTriggerProps extends RefAttributes<HTMLElement> {
  /**
   * One element, such as a `Button`, which gets the click handler and the `aria-*` attributes
   * and is what the popover is anchored to. With text, it renders a plain `<button>`.
   */
  children: ReactNode
  /** Class of the plain `<button>` it renders when `children` is text. */
  className?: string
}

/** What opens the popover and what it is anchored to. */
export function PopoverTrigger({ children, className, ref }: Readonly<PopoverTriggerProps>): ReactElement {
  const { open, setOpen, setTrigger } = usePopoverContext('PopoverTrigger')
  const injected = {
    'aria-expanded': open,
    'aria-haspopup': 'dialog' as const,
    onClick: () => setOpen(!open),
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
