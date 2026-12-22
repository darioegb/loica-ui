'use client'

import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { Button } from '../../interaction/button'
import { DatePickerIcon } from './datepicker-icons'
import { useDatePickerPageContext } from './datepicker-page-context'
import { useDatePickerContext } from './datepicker-context'
import styles from './datepicker.module.css'
import { Styles } from '../../../overlay/styles'

type PartProps = Omit<ComponentProps, 'index'>
type ContainerAttributes = Pick<HTMLAttributes<HTMLElement>, 'children'>
type ButtonAttributes = Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'>

export type DatePickerHeaderProps = PartProps & ContainerAttributes & RefAttributes<HTMLDivElement>
export type DatePickerNavProps = PartProps & ContainerAttributes & RefAttributes<HTMLDivElement>
export type DatePickerSeparatorProps = PartProps & ContainerAttributes & RefAttributes<HTMLElement>
export type DatePickerPreviousProps = PartProps &
  ButtonAttributes &
  RefAttributes<HTMLButtonElement>
export type DatePickerNextProps = PartProps & ButtonAttributes & RefAttributes<HTMLButtonElement>
export type DatePickerMonthButtonProps = PartProps &
  ButtonAttributes &
  RefAttributes<HTMLButtonElement>
export type DatePickerYearButtonProps = PartProps &
  ButtonAttributes &
  RefAttributes<HTMLButtonElement>

const isText = (children: ReactNode): boolean =>
  typeof children === 'string' || typeof children === 'number'

/** The top row of a page. */
export function DatePickerHeader({
  children,
  className,
  ref,
  style,
}: DatePickerHeaderProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerHeader')
  useDatePickerPageContext('DatePickerHeader')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.calendarHeader, className)}
        data-loica-datepicker-header=""
        ref={ref}
        style={style}
      >
        {children ?? <DatePickerNav />}
      </div>
    </>
  )
}

/** The row of controls inside the header. */
export function DatePickerNav({ children, className, ref, style }: DatePickerNavProps): ReactNode {
  const { picker, variant } = useDatePickerContext('DatePickerNav')
  useDatePickerPageContext('DatePickerNav')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.monthYearSelectors, className)}
        data-loica-datepicker-nav=""
        ref={ref}
        style={style}
      >
        {children ?? (
          <>
            <DatePickerPrevious />
            {picker === 'month' ? null : (
              <>
                <DatePickerMonthButton />
                <DatePickerSeparator />
              </>
            )}
            <DatePickerYearButton />
            <DatePickerNext />
          </>
        )}
      </div>
    </>
  )
}

/** The `/` between the month and the year in the header. */
export function DatePickerSeparator({
  children,
  className,
  ref,
  style,
}: DatePickerSeparatorProps): ReactNode {
  useDatePickerPageContext('DatePickerSeparator')

  return (
    <>
      <Styles of={styles} />
      <strong className={className} data-loica-datepicker-separator="" ref={ref} style={style}>
        {children ?? '/'}
      </strong>
    </>
  )
}

/**
 * The button that goes back a month (a year in a month picker), or 20 years in the year view. Its name is the
 * `datePicker.previousMonth`, `datePicker.previousYear` or `datePicker.previousYears` text of the `LocaleProvider`,
 * unless `children` are text, which then name it.
 */
export function DatePickerPrevious({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: DatePickerPreviousProps): ReactNode {
  const { labels, picker, variant } = useDatePickerContext('DatePickerPrevious')
  const { previous, view } = useDatePickerPageContext('DatePickerPrevious')
  const years = view === 'year'
  const unit = picker === 'month' ? labels.previousYear : labels.previousMonth
  const fallback = years ? labels.previousYears : unit

  return (
    <>
      <Styles of={styles} />
      <Button
        aria-label={ariaLabel ?? (isText(children) ? undefined : fallback)}
        className={className}
        data-loica-datepicker-previous=""
        onClick={previous}
        ref={ref}
        style={style}
        variant={variant === 'unstyled' ? 'unstyled' : 'icon'}
      >
        {children ?? <DatePickerIcon name={years ? 'previousYears' : 'previous'} />}
      </Button>
    </>
  )
}

/**
 * The button that goes forward a month (a year in a month picker), or 20 years in the year view. Its name is the
 * `datePicker.nextMonth`, `datePicker.nextYear` or `datePicker.nextYears` text of the `LocaleProvider`, unless
 * `children` are text, which then name it.
 */
export function DatePickerNext({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: DatePickerNextProps): ReactNode {
  const { labels, picker, variant } = useDatePickerContext('DatePickerNext')
  const { next, view } = useDatePickerPageContext('DatePickerNext')
  const years = view === 'year'
  const unit = picker === 'month' ? labels.nextYear : labels.nextMonth
  const fallback = years ? labels.nextYears : unit

  return (
    <>
      <Styles of={styles} />
      <Button
        aria-label={ariaLabel ?? (isText(children) ? undefined : fallback)}
        className={className}
        data-loica-datepicker-next=""
        onClick={next}
        ref={ref}
        style={style}
        variant={variant === 'unstyled' ? 'unstyled' : 'icon'}
      >
        {children ?? <DatePickerIcon name={years ? 'nextYears' : 'next'} />}
      </Button>
    </>
  )
}

/** The button that opens the list of months. */
export function DatePickerMonthButton({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: DatePickerMonthButtonProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerMonthButton')
  const { monthLabel, toggleView, view } = useDatePickerPageContext('DatePickerMonthButton')

  return (
    <>
      <Styles of={styles} />
      <button
        aria-expanded={view === 'month'}
        aria-label={ariaLabel}
        className={joinClasses(variant !== 'unstyled' && styles.monthSelector, className)}
        data-active={view === 'month' ? '' : undefined}
        data-loica-datepicker-month-button=""
        onClick={() => {
          toggleView('month')
        }}
        ref={ref}
        style={style}
        type="button"
      >
        {children ?? monthLabel}
      </button>
    </>
  )
}

/** The button that opens the list of years. */
export function DatePickerYearButton({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: DatePickerYearButtonProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerYearButton')
  const { toggleView, view, year } = useDatePickerPageContext('DatePickerYearButton')

  return (
    <>
      <Styles of={styles} />
      <button
        aria-expanded={view === 'year'}
        aria-label={ariaLabel}
        className={joinClasses(variant !== 'unstyled' && styles.yearSelector, className)}
        data-active={view === 'year' ? '' : undefined}
        data-loica-datepicker-year-button=""
        onClick={() => {
          toggleView('year')
        }}
        ref={ref}
        style={style}
        type="button"
      >
        {children ?? year}
      </button>
    </>
  )
}
