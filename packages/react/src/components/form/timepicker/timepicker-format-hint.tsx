'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { visuallyHidden } from '../../../overlay/visually-hidden'
import type { ComponentProps } from '../../../theme'
import { useTimePickerInputContext } from './timepicker-input-context'

export type TimePickerFormatHintProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>

/**
 * The visually hidden text that tells the expected format (the `timePicker.format` text of the `LocaleProvider`) and describes the input.
 * `children` replace the text. As a direct child of the `TimePickerInput` it takes the place of the default one.
 */
export function TimePickerFormatHint({
  children,
  className,
  ref,
  style,
}: TimePickerFormatHintProps): ReactNode {
  const { hint, hintId } = useTimePickerInputContext('TimePickerFormatHint')

  return (
    <span
      className={className}
      data-loica-timepicker-format-hint=""
      id={hintId}
      ref={ref}
      style={{ ...visuallyHidden, ...style }}
    >
      {children ?? hint}
    </span>
  )
}
