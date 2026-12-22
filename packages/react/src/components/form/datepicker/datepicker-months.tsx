'use client'

import type { HTMLAttributes, KeyboardEvent, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { logicalKey } from '../../../overlay/direction'
import type { ComponentProps } from '../../../theme'
import {
  moveInGrid,
  renderItems,
  type DatePickerMonthData,
  type DatePickerYearData,
} from './calendar-utils'
import { useDatePickerContext } from './datepicker-context'
import { useDatePickerPageContext } from './datepicker-page-context'
import styles from './datepicker.module.css'
import { Styles } from '../../../overlay/styles'

type PartProps = Omit<ComponentProps, 'index'>

export type DatePickerMonthsProps = PartProps & {
  /**
   * A node, or a function of the month that returns each `DatePickerMonthOption`. Without it the twelve months are rendered.
   */
  children?: ((month: DatePickerMonthData) => ReactNode) | ReactNode
} & RefAttributes<HTMLDivElement>
export type DatePickerMonthOptionProps = PartProps &
  Pick<HTMLAttributes<HTMLButtonElement>, 'children'> & {
    /** The month this option stands for, as `DatePickerMonths` gives it to its function. */
    month: DatePickerMonthData
  } & RefAttributes<HTMLButtonElement>
export type DatePickerYearsProps = PartProps & {
  /**
   * A node, or a function of the year that returns each `DatePickerYearOption`. Without it the years of the page are rendered.
   */
  children?: ((year: DatePickerYearData) => ReactNode) | ReactNode
} & RefAttributes<HTMLDivElement>
export type DatePickerYearOptionProps = PartProps &
  Pick<HTMLAttributes<HTMLButtonElement>, 'children'> & {
    /** The year this option stands for, as `DatePickerYears` gives it to its function. */
    year: DatePickerYearData
  } & RefAttributes<HTMLButtonElement>

const moveBetweenOptions = (event: KeyboardEvent<HTMLButtonElement>): void => {
  const grid = event.currentTarget.parentElement
  if (!grid) return
  const options = Array.from(grid.querySelectorAll<HTMLButtonElement>('button:enabled'))
  const index = options.indexOf(event.currentTarget)
  const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length
  const target = moveInGrid(
    logicalKey(event.key, grid),
    index,
    Math.max(columns, 1),
    options.length - 1,
  )
  if (target === null) return
  event.preventDefault()
  options[target].focus()
}

/** One month of the month view. */
export function DatePickerMonthOption({
  children,
  className,
  month,
  ref,
  style,
}: DatePickerMonthOptionProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerMonthOption')
  const { selectMonth } = useDatePickerPageContext('DatePickerMonthOption')
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <button
        aria-pressed={month.selected}
        className={joinClasses(
          isStyled && month.selected && styles.selected,
          isStyled && styles.month,
          className,
        )}
        data-loica-datepicker-month-option=""
        data-selected={month.selected ? '' : undefined}
        disabled={month.disabled}
        onClick={() => {
          selectMonth(month.index)
        }}
        onKeyDown={moveBetweenOptions}
        ref={ref}
        style={style}
        type="button"
      >
        {children ?? month.label}
      </button>
    </>
  )
}

/** The list of months shown in the month view. */
export function DatePickerMonths({
  children,
  className,
  ref,
  style,
}: DatePickerMonthsProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerMonths')
  const { monthOptions } = useDatePickerPageContext('DatePickerMonths')
  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.monthSelectorGrid, className)}
        data-loica-datepicker-months=""
        ref={ref}
        style={style}
      >
        {renderItems(monthOptions, children, (month) => (
          <DatePickerMonthOption key={month.label} month={month} />
        ))}
      </div>
    </>
  )
}

/** One year of the year view. */
export function DatePickerYearOption({
  children,
  className,
  ref,
  style,
  year,
}: DatePickerYearOptionProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerYearOption')
  const { selectYear } = useDatePickerPageContext('DatePickerYearOption')
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <button
        aria-pressed={year.selected}
        className={joinClasses(
          isStyled && year.selected && styles.selected,
          isStyled && styles.year,
          className,
        )}
        data-loica-datepicker-year-option=""
        data-selected={year.selected ? '' : undefined}
        disabled={year.disabled}
        onClick={() => {
          selectYear(year.value)
        }}
        onKeyDown={moveBetweenOptions}
        ref={ref}
        style={style}
        type="button"
      >
        {children ?? year.value}
      </button>
    </>
  )
}

/** The list of years shown in the year view. */
export function DatePickerYears({
  children,
  className,
  ref,
  style,
}: DatePickerYearsProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerYears')
  const { yearOptions } = useDatePickerPageContext('DatePickerYears')
  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.yearSelectorGrid, className)}
        data-loica-datepicker-years=""
        ref={ref}
        style={style}
      >
        {renderItems(yearOptions, children, (year) => (
          <DatePickerYearOption key={year.value} year={year} />
        ))}
      </div>
    </>
  )
}
