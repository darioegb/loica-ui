'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { ChevronDownIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useAccordionContext, useAccordionItemContext } from './accordion-context'
import styles from './accordion.module.css'
import { Styles } from '../../../overlay/styles'

type AccordionIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type AccordionIconProps = Omit<ComponentProps, 'index'> &
  AccordionIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The decorative icon inside the trigger, a chevron by default. It has `data-open` while its item
 * is open.
 */
export function AccordionIcon({
  children,
  className,
  ref,
  style,
  ...rest
}: AccordionIconProps): ReactNode {
  const { isStyled } = useAccordionContext('AccordionIcon')
  const item = useAccordionItemContext('AccordionIcon')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-open={item.open ? '' : undefined}
        data-loica-accordion-icon=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children ?? <ChevronDownIcon />}
      </span>
    </>
  )
}
