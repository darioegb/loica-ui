'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useAccordionContext, useAccordionItemContext } from './accordion-context'
import styles from './accordion.module.css'
import { Styles } from '../../../overlay/styles'

type AccordionBodyRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'title'>

export type AccordionBodyProps = Omit<ComponentProps, 'index'> &
  AccordionBodyRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The box with the content and the padding of the panel. Add it to style that box, or to change its
 * padding.
 */
export function AccordionBody({
  children,
  className,
  ref,
  style,
  ...rest
}: AccordionBodyProps): ReactNode {
  const { isStyled } = useAccordionContext('AccordionBody')
  const item = useAccordionItemContext('AccordionBody')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.body, className)}
        data-open={item.open ? '' : undefined}
        data-loica-accordion-body=""
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </div>
    </>
  )
}
