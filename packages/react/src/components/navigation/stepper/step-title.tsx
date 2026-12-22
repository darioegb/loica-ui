'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useStepContext, useStepperContext } from './stepper-context'
import styles from './stepper.module.css'
import { Styles } from '../../../overlay/styles'

type StepTitleRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'id' | 'title'>

export type StepTitleProps = Omit<ComponentProps, 'index'> &
  StepTitleRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The name of the step. */
export function StepTitle({ children, className, ref, style, ...rest }: StepTitleProps): ReactNode {
  const { isStyled } = useStepperContext('StepTitle')
  const { status } = useStepContext('StepTitle')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.title, className)}
        data-loica-step-title=""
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
