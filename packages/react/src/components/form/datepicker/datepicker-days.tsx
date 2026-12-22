'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { renderItems, type DatePickerDayData } from './calendar-utils'
import { useDatePickerContext } from './datepicker-context'
import { useDatePickerPageContext } from './datepicker-page-context'
import styles from './datepicker.module.css'
import { Styles } from '../../../overlay/styles'

type PartProps = Omit<ComponentProps, 'index'>

export type DatePickerWeekdaysProps = PartProps & {
  /**
   * A node, or a function of the weekday and its index that returns each `DatePickerWeekday`. Without it every weekday is rendered.
   */
  children?: ((weekday: string, index: number) => ReactNode) | ReactNode
} & RefAttributes<HTMLDivElement>
export type DatePickerWeekdayProps = PartProps &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>
export type DatePickerGridProps = PartProps & {
  /**
   * A node, or a function of the day that returns each `DatePickerDay`. Without it every day of the month is rendered.
   */
  children?: ((day: DatePickerDayData) => ReactNode) | ReactNode
} & RefAttributes<HTMLDivElement>
export type DatePickerDayNumberProps = PartProps &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>
export type DatePickerDayProps = PartProps &
  Pick<HTMLAttributes<HTMLButtonElement>, 'children'> & {
    /** The day this button stands for, as the `DatePickerGrid` gives it to its function. */
    day: DatePickerDayData
  } & RefAttributes<HTMLButtonElement>

/** The name of one weekday. */
export function DatePickerWeekday({
  children,
  className,
  ref,
  style,
}: DatePickerWeekdayProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerWeekday')
  useDatePickerPageContext('DatePickerWeekday')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(variant !== 'unstyled' && styles.dayOfWeek, className)}
        data-loica-datepicker-weekday=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}

/** The row of weekday names above the days. */
export function DatePickerWeekdays({
  children,
  className,
  ref,
  style,
}: DatePickerWeekdaysProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerWeekdays')
  const { weekdays } = useDatePickerPageContext('DatePickerWeekdays')
  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.daysOfWeek, className)}
        data-loica-datepicker-weekdays=""
        ref={ref}
        style={style}
      >
        {renderItems(weekdays, children, (weekday) => (
          <DatePickerWeekday key={weekday}>{weekday}</DatePickerWeekday>
        ))}
      </div>
    </>
  )
}

/** The number of a day, inside its `DatePickerDay`. */
export function DatePickerDayNumber({
  children,
  className,
  ref,
  style,
}: DatePickerDayNumberProps): ReactNode {
  useDatePickerPageContext('DatePickerDayNumber')

  return (
    <>
      <Styles of={styles} />
      <span className={className} data-loica-datepicker-day-number="" ref={ref} style={style}>
        {children}
      </span>
    </>
  )
}

/** One day of the grid. `children` replace its `DatePickerDayNumber`. */
export function DatePickerDay({
  children,
  className,
  day,
  ref,
  style,
}: DatePickerDayProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerDay')
  const { hover, onDayKeyDown, selectDay } = useDatePickerPageContext('DatePickerDay')
  const { isCurrentMonth, isDisabled, isInRange, isSelected, isToday } = day
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <button
        aria-current={isToday ? 'date' : undefined}
        aria-hidden={isCurrentMonth ? undefined : true}
        aria-label={day.label}
        aria-pressed={isCurrentMonth ? isSelected : undefined}
        className={joinClasses(
          isStyled && styles.day,
          isStyled && !isCurrentMonth && styles.disabledDay,
          isStyled && isSelected && styles.selected,
          isStyled && isInRange && !isSelected && isCurrentMonth && styles.rangeItem,
          isStyled && isCurrentMonth && isDisabled && styles.outOfRangeDay,
          isStyled && isToday && styles.today,
          className,
        )}
        data-date={day.dataDate}
        data-disabled={isDisabled ? '' : undefined}
        data-in-range={isInRange && isCurrentMonth ? '' : undefined}
        data-outside={isCurrentMonth ? undefined : ''}
        data-loica-datepicker-day=""
        data-selected={isSelected ? '' : undefined}
        data-today={isToday ? '' : undefined}
        disabled={isDisabled}
        onClick={() => {
          selectDay(day)
        }}
        onFocus={() => {
          if (isCurrentMonth) hover(day.dataDate)
        }}
        onKeyDown={onDayKeyDown}
        onMouseEnter={() => {
          if (isCurrentMonth) hover(day.dataDate)
        }}
        ref={ref}
        style={style}
        tabIndex={day.tabIndex}
        type="button"
      >
        {children ?? <DatePickerDayNumber>{day.date.getDate()}</DatePickerDayNumber>}
      </button>
    </>
  )
}

/** The grid of days of the month. */
export function DatePickerGrid({
  children,
  className,
  ref,
  style,
}: DatePickerGridProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerGrid')
  const { days } = useDatePickerPageContext('DatePickerGrid')
  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.calendarGrid, className)}
        data-loica-datepicker-grid=""
        ref={ref}
        style={style}
      >
        {renderItems(days, children, (day) => (
          <DatePickerDay day={day} key={day.dataDate} />
        ))}
      </div>
    </>
  )
}
