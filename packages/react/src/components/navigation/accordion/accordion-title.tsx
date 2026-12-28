'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useAccordionItemContext } from './accordion-context'

type AccordionTitleRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'title'>

export type AccordionTitleProps = Omit<ComponentProps, 'index'> &
  AccordionTitleRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The text inside the trigger. */
export function AccordionTitle({
  children,
  className,
  ref,
  style,
  ...rest
}: AccordionTitleProps): ReactNode {
  const item = useAccordionItemContext('AccordionTitle')

  return (
    <span
      className={className}
      data-open={item.open ? '' : undefined}
      data-loica-accordion-title=""
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </span>
  )
}
