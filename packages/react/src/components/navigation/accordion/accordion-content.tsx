'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { hasPart } from '../../../overlay/has-part'
import type { ComponentProps } from '../../../theme'
import { Collapse, CollapseBody, CollapseClip } from '../../utility/collapse'
import { useAccordionContext, useAccordionItemContext } from './accordion-context'
import { AccordionBody } from './accordion-body'
import styles from './accordion.module.css'
import { Styles } from '../../../overlay/styles'

type AccordionContentRootAttributes = Pick<HTMLAttributes<HTMLElement>, 'children' | 'title'>

export type AccordionContentProps = Omit<ComponentProps, 'index'> &
  AccordionContentRootAttributes &
  RefAttributes<HTMLElement>

/**
 * The panel, a `<section>` that only animates its height. Its content sits in a box with the
 * padding, unless you put an `AccordionBody` in it.
 */
export function AccordionContent({
  children,
  className,
  ref,
  style,
  ...rest
}: AccordionContentProps): ReactNode {
  const { isStyled } = useAccordionContext('AccordionContent')
  const item = useAccordionItemContext('AccordionContent')
  const composed = hasPart(children, [AccordionBody])

  return (
    <>
      <Styles of={styles} />
      <Collapse
        aria-labelledby={item.triggerId}
        as="section"
        className={className}
        data-loica-accordion-content=""
        id={item.contentId}
        open={item.open}
        ref={ref}
        style={style}
        variant="unstyled"
        {...rest}
      >
        {composed ? (
          <CollapseClip>{children}</CollapseClip>
        ) : (
          <CollapseBody className={joinClasses(isStyled && styles.body)}>{children}</CollapseBody>
        )}
      </Collapse>
    </>
  )
}
