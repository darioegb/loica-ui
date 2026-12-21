'use client'

import type { ReactNode, RefAttributes } from 'react'
import { TimeColumn } from './time-column'
import { parseTime, range } from './time-utils'
import { selectedHour, toOptions, type TimePickerColumnProps } from './timepicker-options'
import { useTimePickerContext } from './timepicker-context'

export type TimePickerHoursProps = TimePickerColumnProps<number> & RefAttributes<HTMLDivElement>

/** The list of hours. With `hour12` it lists 1 to 12. */
export function TimePickerHours({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: TimePickerHoursProps): ReactNode {
  const { hour12, labels, pickHours, value } = useTimePickerContext('TimePickerHours')

  return (
    <TimeColumn
      className={className}
      columnRef={ref}
      kind="hours"
      label={ariaLabel ?? labels.hours}
      onSelect={pickHours}
      options={toOptions(hour12 ? range(12, 1, 1) : range(24))}
      selected={selectedHour(parseTime(value)?.hours, hour12)}
      style={style}
    >
      {children}
    </TimeColumn>
  )
}
