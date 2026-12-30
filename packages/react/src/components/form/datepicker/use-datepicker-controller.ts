'use client'

import type { CSSProperties, FocusEvent, ForwardedRef, ReactNode } from 'react'
import { useCallback, useEffect, useId, useMemo, useReducer, useRef } from 'react'
import type { ColorScheme, Shape, Size } from '../../../theme'
import { useLabels, useLocale } from '../../../locale/locale-provider'
import { useFloatingPanel } from '../../../overlay/use-floating-panel'
import { useFocusTrap } from '../../../overlay/use-focus-trap'
import type { DatePickerContextProps } from './datepicker-context'
import {
  DATE_PICKER_INITIAL_STATE,
  DEFAULT_DATE_PICKER_VALUE,
  datePickerReducer,
} from './datepicker-reducer'
import type {
  DateRange,
  DatePickerLabels,
  DatePickerPicker,
  DatePickerVariant,
  WeekStartsOn,
} from './datepicker-types'
import { resolveWeekStart } from './week-start'

const DEFAULT_LANGUAGE = 'en'
const DEFAULT_LABELS: Required<DatePickerLabels> = {
  apply: 'Apply',
  calendar: 'Calendar',
  cancel: 'Cancel',
  clear: 'Clear',
  format: (format) => `Format: ${format}`,
  formatDay: 'dd',
  formatMonth: 'mm',
  formatYear: 'yyyy',
  nextMonth: 'Next month',
  nextYear: 'Next year',
  nextYears: 'Next years',
  openCalendar: 'Open calendar',
  previousMonth: 'Previous month',
  previousYear: 'Previous year',
  previousYears: 'Previous years',
}

interface DatePickerControllerOptions {
  clearable: boolean
  colorScheme: ColorScheme
  locale?: string
  displayFormat?: string
  icon?: ReactNode
  inputRef: ForwardedRef<HTMLInputElement>
  isPanel: boolean
  isRange: boolean
  maxDate?: Date
  minDate?: Date
  onChange: (value: DateRange) => void
  panelVars: CSSProperties
  picker: DatePickerPicker
  root: HTMLDivElement | null
  shape?: Shape
  showFooter: boolean
  size?: Size
  value?: DateRange
  variant: DatePickerVariant
  weekStartsOn?: WeekStartsOn
}

interface DatePickerController {
  context: DatePickerContextProps
  handleBlur: (event: FocusEvent<HTMLDivElement>) => void
}

const findInitialFocus = (
  panel: HTMLElement | null,
  picker: DatePickerPicker,
): HTMLButtonElement | null => {
  if (!panel) return null
  if (picker === 'day') return panel.querySelector<HTMLButtonElement>('[data-date][tabindex="0"]')
  return (
    panel.querySelector<HTMLButtonElement>('[data-loica-datepicker-month-option][data-selected]') ??
    panel.querySelector<HTMLButtonElement>('[data-loica-datepicker-month-option]:enabled')
  )
}

const toMonthIndex = (year: number, month: number): number => year * 12 + month

const daysBetween = (start: Date, end: Date): Date[] => {
  const days: Date[] = []
  const current = new Date(start)
  while (current <= end) {
    days.push(new Date(current))
    current.setDate(current.getDate() + 1)
  }
  return days
}

export function useDatePickerController({
  clearable,
  colorScheme,
  locale: localeProp,
  displayFormat,
  icon,
  inputRef,
  isPanel,
  isRange,
  maxDate,
  minDate,
  onChange,
  panelVars,
  picker,
  root,
  shape,
  showFooter,
  size,
  value,
  variant,
  weekStartsOn: weekStartsOnProp,
}: Readonly<DatePickerControllerOptions>): DatePickerController {
  const providerLocale = useLocale()
  const language = localeProp ?? providerLocale ?? DEFAULT_LANGUAGE
  const weekStartsOn = resolveWeekStart(weekStartsOnProp, language)
  const providedLabels = useLabels('datePicker', DEFAULT_LABELS)
  const mergedLabels = useMemo<Required<DatePickerLabels>>(
    () => ({
      ...providedLabels,
      clear: providedLabels.clear ?? DEFAULT_LABELS.clear,
      formatDay: providedLabels.formatDay ?? DEFAULT_LABELS.formatDay,
      formatMonth: providedLabels.formatMonth ?? DEFAULT_LABELS.formatMonth,
      formatYear: providedLabels.formatYear ?? DEFAULT_LABELS.formatYear,
      nextYear: providedLabels.nextYear ?? DEFAULT_LABELS.nextYear,
      previousYear: providedLabels.previousYear ?? DEFAULT_LABELS.previousYear,
    }),
    [providedLabels],
  )
  const [state, dispatch] = useReducer(datePickerReducer, value, (initialValue?: DateRange) =>
    initialValue
      ? datePickerReducer(DATE_PICKER_INITIAL_STATE, { type: 'SET_VALUE', payload: initialValue })
      : DATE_PICKER_INITIAL_STATE,
  )
  const isFirstRender = useRef(true)
  const popoverOpen = !isPanel && state.modalOpen
  const calendarId = useId()

  const focusInput = useCallback((): void => {
    root?.querySelector('input')?.focus()
  }, [root])

  const { isTopmost, panel, position, setPanel } = useFloatingPanel({
    anchor: root,
    enabled: popoverOpen,
    offset: 8,
    onDismiss: (reason) => {
      dispatch({ type: 'CLOSE_MODAL' })
      if (reason === 'escape') focusInput()
    },
    placement: 'bottom-start',
  })

  const { modalOpen, tempValue } = state
  useEffect(() => {
    if (!modalOpen) return
    const { startDate, endDate } = tempValue
    const days = isRange && startDate && endDate ? daysBetween(startDate, endDate) : []
    dispatch({ type: 'SET_RANGE_DAYS', payload: days })
  }, [isRange, tempValue, modalOpen])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    dispatch({ type: 'SET_VALUE', payload: value ?? DEFAULT_DATE_PICKER_VALUE })
  }, [value])

  const initialFocus = popoverOpen ? findInitialFocus(panel, picker) : null
  useFocusTrap(panel, {
    active: popoverOpen,
    initialFocus,
    isTopmost,
    restoreFocus: false,
  })

  const latestOnChange = useRef(onChange)
  useEffect(() => {
    latestOnChange.current = onChange
  })

  const commitTypedValue = useCallback((typed: DateRange): void => {
    dispatch({ type: 'SET_VALUE', payload: typed })
    latestOnChange.current(typed)
  }, [])

  const toggle = useCallback((): void => dispatch({ type: 'TOGGLE_MODAL' }), [])

  const closeAndRestoreFocus = useCallback((): void => {
    if (isPanel) return
    dispatch({ type: 'CLOSE_MODAL' })
    focusInput()
  }, [focusInput, isPanel])

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLDivElement>): void => {
      const next = event.relatedTarget as Node | null
      if (next && !event.currentTarget.contains(next) && !panel?.contains(next)) {
        dispatch({ type: 'CLOSE_MODAL' })
      }
    },
    [panel],
  )

  const showMonths = useCallback((first: number, second: number): void => {
    dispatch({ type: 'SET_YEAR', payload: Math.floor(first / 12) })
    dispatch({ type: 'SET_MONTH', payload: first % 12 })
    dispatch({ type: 'SET_SECOND_YEAR', payload: Math.floor(second / 12) })
    dispatch({ type: 'SET_SECOND_MONTH', payload: second % 12 })
  }, [])

  const { month, secondMonth, secondYear, year } = state

  const showFirstMonth = useCallback(
    (newYear: number, newMonth: number): void => {
      const first = toMonthIndex(newYear, newMonth)
      showMonths(first, Math.max(toMonthIndex(secondYear, secondMonth), first + 1))
    },
    [secondMonth, secondYear, showMonths],
  )

  const showSecondMonth = useCallback(
    (newYear: number, newMonth: number): void => {
      const second = toMonthIndex(newYear, newMonth)
      showMonths(Math.min(toMonthIndex(year, month), second - 1), second)
    },
    [month, showMonths, year],
  )

  const onFirstYearChange = useCallback(
    (newYear: number): void => showFirstMonth(newYear, month),
    [month, showFirstMonth],
  )
  const onFirstMonthChange = useCallback(
    (newMonth: number): void => showFirstMonth(year, newMonth),
    [showFirstMonth, year],
  )
  const onSecondYearChange = useCallback(
    (newYear: number): void => showSecondMonth(newYear, secondMonth),
    [secondMonth, showSecondMonth],
  )
  const onSecondMonthChange = useCallback(
    (newMonth: number): void => showSecondMonth(secondYear, newMonth),
    [secondYear, showSecondMonth],
  )

  const onApply = useCallback((): void => {
    dispatch({ type: 'SET_VALUE', payload: tempValue })
    if (tempValue.startDate) {
      onChange({ startDate: tempValue.startDate, endDate: tempValue.endDate })
    }
    closeAndRestoreFocus()
  }, [closeAndRestoreFocus, onChange, tempValue])

  const select = useCallback(
    (selectedDate: Date): void => {
      const newValue: DateRange = { ...tempValue }

      if (showFooter || !isRange || !newValue.startDate || newValue.endDate) {
        newValue.startDate = selectedDate
        newValue.endDate = null
      } else if (selectedDate < newValue.startDate) {
        newValue.endDate = newValue.startDate
        newValue.startDate = selectedDate
      } else {
        newValue.endDate = selectedDate
      }

      dispatch({ type: 'SET_TEMP_VALUE', payload: newValue })
      if (showFooter) return

      if (!isRange || newValue.endDate) {
        onChange({ startDate: newValue.startDate, endDate: newValue.endDate })
        dispatch({ type: 'SET_VALUE', payload: newValue })
        closeAndRestoreFocus()
      }
    },
    [closeAndRestoreFocus, isRange, onChange, showFooter, tempValue],
  )

  const onSelectDate = useCallback(
    (day: number, isSecondCalendar?: boolean): void => {
      select(
        new Date(
          isSecondCalendar ? secondYear : year,
          isSecondCalendar ? secondMonth : month,
          day,
        ),
      )
    },
    [month, secondMonth, secondYear, select, year],
  )

  const onSelectMonth = useCallback(
    (selectedMonth: number): void => {
      select(new Date(year, selectedMonth, 1))
    },
    [select, year],
  )

  const context = useMemo<DatePickerContextProps>(
    () => ({
      calendarId,
      clearable,
      closeAndRestoreFocus,
      commitTypedValue,
      colorScheme,
      dispatch,
      displayFormat,
      icon,
      inputRef,
      isPanel,
      isRange,
      labels: mergedLabels,
      language,
      maxDate,
      minDate,
      onApply,
      onFirstMonthChange,
      onFirstYearChange,
      onSecondMonthChange,
      onSecondYearChange,
      onSelectDate,
      onSelectMonth,
      panelVars,
      picker,
      position,
      setPanel,
      shape,
      showFooter,
      size,
      state,
      toggle,
      variant,
      weekStartsOn,
    }),
    [
      calendarId,
      clearable,
      closeAndRestoreFocus,
      commitTypedValue,
      colorScheme,
      displayFormat,
      icon,
      inputRef,
      isPanel,
      isRange,
      mergedLabels,
      language,
      maxDate,
      minDate,
      onApply,
      onFirstMonthChange,
      onFirstYearChange,
      onSecondMonthChange,
      onSecondYearChange,
      onSelectDate,
      onSelectMonth,
      panelVars,
      picker,
      position,
      setPanel,
      shape,
      showFooter,
      size,
      state,
      toggle,
      variant,
      weekStartsOn,
    ],
  )

  return { context, handleBlur }
}
