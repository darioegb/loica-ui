'use client'

import type { ReactNode, RefAttributes } from 'react'
import { TimeColumn } from './time-column'
import { parseTime, toTwelveHour, type Period } from './time-utils'
import type { TimePickerColumnProps } from './timepicker-options'
import { useTimePickerContext } from './timepicker-context'

export type TimePickerPeriodProps = TimePickerColumnProps<Period> & RefAttributes<HTMLDivElement>

/** The list of the period (AM and PM). It only exists with `hour12`. */
export function TimePickerPeriod({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: TimePickerPeriodProps): ReactNode {
  const { hour12, labels, pickPeriod, value } = useTimePickerContext('TimePickerPeriod')
  const parts = parseTime(value)

  if (!hour12) return null

  return (
    <TimeColumn
      className={className}
      columnRef={ref}
      kind="period"
      label={ariaLabel ?? labels.period}
      onSelect={pickPeriod}
      options={[
        { label: labels.am, value: 'am' as const },
        { label: labels.pm, value: 'pm' as const },
      ]}
      selected={parts ? toTwelveHour(parts.hours).period : undefined}
      style={style}
    >
      {children}
    </TimeColumn>
  )
}
