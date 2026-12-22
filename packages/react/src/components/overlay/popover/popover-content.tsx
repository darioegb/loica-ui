'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { Portal, useFocusTrap } from '../../../overlay'
import { useFloatingPanel } from '../../../overlay/use-floating-panel'
import { mergeRefs } from '../../../overlay/trigger'
import { usePopoverContext } from './popover-context'
import styles from './popover.module.css'
import { Styles } from '../../../overlay/styles'

type PopoverContentRootAttributes = Pick<
  HTMLAttributes<HTMLDialogElement>,
  'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'children'
>

export type PopoverContentProps = Omit<ComponentProps, 'index'> &
  PopoverContentRootAttributes &
  RefAttributes<HTMLDialogElement>

/**
 * The panel, a non-modal `dialog`. Give it an `aria-label` or point `aria-labelledby` to its
 * title.
 */
export function PopoverContent({
  children,
  className = '',
  ref,
  style,
  ...rest
}: PopoverContentProps): ReactNode {
  const context = usePopoverContext('PopoverContent')
  const { contentId, flip, isStyled, offset, open, placement, setOpen, shift, trigger } = context
  const { isTopmost, panel, position, setPanel } = useFloatingPanel({
    anchor: trigger,
    enabled: open,
    flip,
    offset,
    onDismiss: () => setOpen(false),
    placement,
    shift,
    tabOut: true,
  })
  useFocusTrap(panel, { active: open, isTopmost, returnFocus: trigger, trap: false })

  if (!open)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  const classes = [
    isStyled && styles.content,
    isStyled && styles[context.size],
    isStyled && styles[context.variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <Styles of={styles} />
      <Portal>
        <dialog
          {...rest}
          className={classes}
          data-placement={position.placement}
          data-loica-dialog=""
          id={contentId}
          open
          ref={mergeRefs<HTMLDialogElement>(setPanel, ref)}
          style={{ ...position.style, opacity: position.isPositioned ? undefined : 0, ...style }}
        >
          {children}
        </dialog>
      </Portal>
    </>
  )
}
