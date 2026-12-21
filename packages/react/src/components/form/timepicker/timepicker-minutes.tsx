'use client'

import type { ReactNode, RefAttributes } from 'react'
import { TimeColumn } from './time-column'
import { parseTime, range } from './time-utils'
import { toOptions, type TimePickerColumnProps } from './timepicker-options'
import { useTimePickerContext } from './timepicker-context'

export type TimePickerMinutesProps = TimePickerColumnProps<number> & RefAttributes<HTMLDivElement>

/** The list of minutes, spaced by `minuteStep`. */
export function TimePickerMinutes({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: TimePickerMinutesProps): ReactNode {
  const { labels, minuteStep, pickMinutes, value } = useTimePickerContext('TimePickerMinutes')

  return (
    <TimeColumn
      className={className}
      columnRef={ref}
      kind="minutes"
      label={ariaLabel ?? labels.minutes}
      onSelect={pickMinutes}
      options={toOptions(range(60, minuteStep))}
      selected={parseTime(value)?.minutes}
      style={style}
    >
      {children}
    </TimeColumn>
  )
}
