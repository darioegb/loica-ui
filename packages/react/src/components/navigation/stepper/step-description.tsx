'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useStepContext, useStepperContext } from './stepper-context'
import styles from './stepper.module.css'
import { Styles } from '../../../overlay/styles'

type StepDescriptionRootAttributes = Pick<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'id' | 'title'
>

export type StepDescriptionProps = Omit<ComponentProps, 'index'> &
  StepDescriptionRootAttributes &
  RefAttributes<HTMLSpanElement>

/** A line of detail under the title. */
export function StepDescription({
  children,
  className,
  ref,
  style,
  ...rest
}: StepDescriptionProps): ReactNode {
  const { isStyled } = useStepperContext('StepDescription')
  const { status } = useStepContext('StepDescription')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.description, className)}
        data-loica-step-description=""
        data-state={status}
        ref={ref}
        style={style}
        {...rest}
      >
        {children}
      </span>
    </>
  )
}
