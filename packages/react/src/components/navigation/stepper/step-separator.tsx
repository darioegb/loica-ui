'use client'

import type { ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useStepContext, useStepperContext } from './stepper-context'
import styles from './stepper.module.css'

export type StepSeparatorProps = Omit<ComponentProps, 'index'> & RefAttributes<HTMLSpanElement>

/** The line to the next step. The last one is not shown. */
export function StepSeparator({ className, ref, style, ...rest }: StepSeparatorProps): ReactNode {
  const { isStyled } = useStepperContext('StepSeparator')
  const { status } = useStepContext('StepSeparator')

  return (
    <span
      aria-hidden="true"
      className={joinClasses(isStyled && styles.separator, className)}
      data-loica-step-separator=""
      data-state={status}
      ref={ref}
      style={style}
      {...rest}
    />
  )
}
