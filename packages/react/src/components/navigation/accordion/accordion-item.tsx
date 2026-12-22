'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useId, useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { AccordionItemContext, useAccordionContext } from './accordion-context'
import styles from './accordion.module.css'
import { Styles } from '../../../overlay/styles'

export interface AccordionItemOwnProps {
  /**
   * Disables the item. It can also be disabled for all items with `disabled` on the `Accordion`.
   *
   * @default false
   */
  disabled?: boolean
  /** Identifies the item. It is what `value` and `defaultValue` of the `Accordion` refer to. */
  value: string
}

type AccordionItemRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type AccordionItemProps = Omit<ComponentProps, 'index'> &
  AccordionItemRootAttributes &
  AccordionItemOwnProps &
  RefAttributes<HTMLDivElement>

/**
 * One section. `value` identifies it and is required. It has `data-open` and `data-disabled` to
 * style it.
 */
export function AccordionItem({
  children,
  className,
  disabled = false,
  ref,
  style,
  value,
  ...rest
}: AccordionItemProps): ReactNode {
  const accordion = useAccordionContext('AccordionItem')
  const id = useId()
  const open = accordion.isOpen(value)
  const isDisabled = accordion.disabled || disabled

  const context = useMemo(
    () => ({
      contentId: `${id}-content`,
      disabled: isDisabled,
      open,
      triggerId: `${id}-trigger`,
      value,
    }),
    [id, isDisabled, open, value],
  )

  return (
    <>
      <Styles of={styles} />
      <AccordionItemContext.Provider value={context}>
        <div
          className={joinClasses(accordion.isStyled && styles.item, className)}
          data-disabled={isDisabled ? '' : undefined}
          data-open={open ? '' : undefined}
          data-loica-accordion-item=""
          ref={ref}
          style={style}
          {...rest}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    </>
  )
}
