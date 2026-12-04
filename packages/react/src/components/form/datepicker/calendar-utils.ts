import type { ReactNode } from 'react'
import type { WeekDay } from '../../../utils/dates'

export const DATA_DATE_FORMAT = 'yyyy-mm-dd'

export const YEARS_PER_PAGE = 20

export interface DatePickerDayData {
  dataDate: string
  date: Date
  isCurrentMonth: boolean
  isDisabled: boolean
  isInRange: boolean
  isSelected: boolean
  isToday: boolean
  label: string
  tabIndex: 0 | -1
}

export interface DatePickerMonthData {
  /**
   * Whether the month falls entirely outside `minDate` and `maxDate`.
   *
   * @since 1.7
   */
  disabled?: boolean
  index: number
  label: string
  selected: boolean
}

export interface DatePickerYearData {
  /**
   * Whether the year falls entirely outside `minDate` and `maxDate`.
   *
   * @since 1.7
   */
  disabled?: boolean
  selected: boolean
  value: number
}

export const addDays = (date: Date, days: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

export const addMonths = (date: Date, months: number): Date => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate()
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay))
}

export const daysFromWeekStart = (date: Date, weekStartsOn: WeekDay): number =>
  (date.getDay() - weekStartsOn + 7) % 7

export const KEY_MOVES: Record<string, (date: Date, weekStartsOn: WeekDay) => Date> = {
  ArrowLeft: (date) => addDays(date, -1),
  ArrowRight: (date) => addDays(date, 1),
  ArrowUp: (date) => addDays(date, -7),
  ArrowDown: (date) => addDays(date, 7),
  Home: (date, weekStartsOn) => addDays(date, -daysFromWeekStart(date, weekStartsOn)),
  End: (date, weekStartsOn) => addDays(date, 6 - daysFromWeekStart(date, weekStartsOn)),
  PageUp: (date) => addMonths(date, -1),
  PageDown: (date) => addMonths(date, 1),
}

export const startOfDay = (date: Date): number =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

export const isMonthOutOfRange = (
  year: number,
  month: number,
  minDate?: Date,
  maxDate?: Date,
): boolean =>
  (minDate !== undefined && new Date(year, month + 1, 0) < new Date(startOfDay(minDate))) ||
  (maxDate !== undefined && new Date(year, month, 1) > new Date(startOfDay(maxDate)))

export const isYearOutOfRange = (year: number, minDate?: Date, maxDate?: Date): boolean =>
  (minDate !== undefined && year < minDate.getFullYear()) ||
  (maxDate !== undefined && year > maxDate.getFullYear())

const GRID_MOVES: Record<string, (index: number, columns: number, last: number) => number> = {
  ArrowDown: (index, columns) => index + columns,
  ArrowLeft: (index) => index - 1,
  ArrowRight: (index) => index + 1,
  ArrowUp: (index, columns) => index - columns,
  End: (_index, _columns, last) => last,
  Home: () => 0,
}

export const moveInGrid = (
  key: string,
  index: number,
  columns: number,
  last: number,
): number | null => {
  const target = GRID_MOVES[key]?.(index, columns, last)
  return target === undefined || target < 0 || target > last ? null : target
}

const isSameDay = (a: Date | null, b: Date): boolean => a?.toDateString() === b.toDateString()

interface BuildDaysOptions {
  endDate: Date | null
  focusedDate: Date | null
  formatKey: (date: Date) => string
  language: string
  maxDate?: Date
  minDate?: Date
  month: number
  rangeDays: Date[]
  startDate: Date | null
  weekStartsOn: WeekDay
  year: number
}

export function buildCalendarDays({
  endDate,
  focusedDate,
  formatKey,
  language,
  maxDate,
  minDate,
  month,
  rangeDays,
  startDate,
  weekStartsOn,
  year,
}: Readonly<BuildDaysOptions>): DatePickerDayData[] {
  const daysFromPrevMonth = daysFromWeekStart(new Date(year, month, 1), weekStartsOn)
  const minTime = minDate ? startOfDay(minDate) : -Infinity
  const maxTime = maxDate ? startOfDay(maxDate) : Infinity
  const today = new Date().toDateString()
  const dateLabel = new Intl.DateTimeFormat(language, { dateStyle: 'full' })

  const allDays = Array.from({ length: 42 }, (_, i) => {
    const date = new Date(year, month, i - daysFromPrevMonth + 1)
    const isCurrentMonth = date.getMonth() === month
    const isDisabled = !isCurrentMonth || date.getTime() < minTime || date.getTime() > maxTime
    return { date, isCurrentMonth, isDisabled }
  })

  const enabledDays = allDays.filter(({ isDisabled }) => !isDisabled).map(({ date }) => date)
  const tabStop =
    [focusedDate, startDate, new Date()]
      .map((candidate) => enabledDays.find((date) => isSameDay(candidate, date)))
      .find(Boolean) ?? enabledDays[0]

  return allDays.map(({ date, isCurrentMonth, isDisabled }) => {
    const isSelected = isCurrentMonth && (isSameDay(startDate, date) || isSameDay(endDate, date))
    return {
      dataDate: formatKey(date),
      date,
      isCurrentMonth,
      isDisabled,
      isInRange: rangeDays.some((rangeDate) => isSameDay(rangeDate, date)),
      isSelected,
      isToday: isCurrentMonth && date.toDateString() === today,
      label: dateLabel.format(date),
      tabIndex: tabStop && isSameDay(tabStop, date) ? 0 : -1,
    }
  })
}

export function renderItems<T>(
  items: T[],
  children: ((item: T, index: number) => ReactNode) | ReactNode,
  fallback: (item: T) => ReactNode,
): ReactNode {
  if (typeof children === 'function') return items.map((item, index) => children(item, index))
  return children === undefined ? items.map(fallback) : children
}
