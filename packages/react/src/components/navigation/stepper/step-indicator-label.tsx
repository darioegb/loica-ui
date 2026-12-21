'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { visuallyHidden } from '../../../overlay/visually-hidden'
import type { ComponentProps } from '../../../theme'
import { useStepContext, useStepperContext } from './stepper-context'

type StepIndicatorLabelRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type StepIndicatorLabelProps = Omit<ComponentProps, 'index'> &
  StepIndicatorLabelRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The text only a screen reader gets: `children`, or the label of the step state (the `stepper` texts of the
 * `LocaleProvider`). It renders nothing when there is no text. It has `data-state`.
 */
export function StepIndicatorLabel({
  children,
  className,
  ref,
  style,
  ...rest
}: StepIndicatorLabelProps): ReactNode {
  const { labels } = useStepperContext('StepIndicatorLabel')
  const { status } = useStepContext('StepIndicatorLabel')
  const label = children ?? labels[status]
  if (!label) return null

  return (
    <span
      className={className}
      data-loica-step-indicator-label=""
      data-state={status}
      ref={ref}
      style={{ ...visuallyHidden, ...style }}
      {...rest}
    >
      {label}
    </span>
  )
}
