import type { InputHTMLAttributes } from 'react'
import type { WeekDay } from '../../../utils/dates'

export interface DateRange {
  endDate: Date | null
  startDate: Date | null
}

/**
 * Every text the component shows or announces: the buttons of the footer (`apply`, `cancel`), the name of the calendar
 * (`calendar`), of the button that opens it (`openCalendar`) and of the one that clears the value (`clear`), and the navigation buttons (`previousMonth`,
 * `nextMonth`, `previousYear`, `nextYear`, `previousYears`, `nextYears`).
 */
export interface DatePickerLabels {
  apply: string
  calendar: string
  cancel: string
  /**
   * The button that clears the value of a `clearable` DatePicker.
   *
   * @since 1.12
   * @default 'Clear'
   */
  clear?: string
  format: (format: string) => string
  nextMonth: string
  /**
   * The button that goes forward a year in a month picker.
   *
   * @since 1.7
   * @default 'Next year'
   */
  nextYear?: string
  nextYears: string
  openCalendar: string
  previousMonth: string
  /**
   * The button that goes back a year in a month picker.
   *
   * @since 1.7
   * @default 'Previous year'
   */
  previousYear?: string
  previousYears: string
}

/**
 * The first day of the week of the calendar: a `WeekDay` (`0` is Sunday, `1` Monday, up to `6` Saturday), or
 * `'locale'` to take it from the `locale`.
 *
 * @since 1.1
 */
export type WeekStartsOn = WeekDay | 'locale'

/**
 * What the calendar picks: a `day` (the default), or only a `month` of a year.
 *
 * @since 1.7
 */
export type DatePickerPicker = 'day' | 'month'

export type DatePickerVariant = 'outline' | 'filled' | 'underline' | 'unstyled'

export type DatePickerRootAttributes = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  | 'aria-describedby'
  | 'aria-invalid'
  | 'aria-label'
  | 'aria-labelledby'
  | 'disabled'
  | 'readOnly'
  | 'id'
  | 'name'
  | 'required'
  | 'placeholder'
>
