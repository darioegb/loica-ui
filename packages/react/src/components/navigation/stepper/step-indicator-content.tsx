'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { CheckIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useStepContext } from './stepper-context'

type StepIndicatorContentRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type StepIndicatorContentProps = Omit<ComponentProps, 'index'> &
  StepIndicatorContentRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * What is drawn inside the circle: the number, a check when the step is completed, or `children`.
 * It is hidden from screen readers. It has `data-state`.
 */
export function StepIndicatorContent({
  children,
  className,
  ref,
  style,
  ...rest
}: StepIndicatorContentProps): ReactNode {
  const { index, status } = useStepContext('StepIndicatorContent')

  return (
    <span
      aria-hidden="true"
      className={className}
      data-loica-step-indicator-content=""
      data-state={status}
      ref={ref}
      style={style}
      {...rest}
    >
      {children ?? (status === 'completed' ? <CheckIcon /> : index + 1)}
    </span>
  )
}
