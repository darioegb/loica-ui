'use client'

import type { ChangeEvent, ForwardedRef, ReactNode } from 'react'
import { forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ComponentProps } from '../../../theme'
import { hasPart } from '../../../overlay/has-part'
import { mergeRefs } from '../../../overlay/trigger'
import { InputLayout } from '../input/input-layout'
import { inputColorVars } from '../input/input-types'
import {
  getDateFormatByLanguage,
  getDateFromDateString,
  getDateStringByLanguage,
  validateFormatDate,
} from '../../../utils/dates'
import type { DatePickerRootAttributes, DateRange } from './datepicker-types'
import { DatePickerClear } from './datepicker-clear'
import { DatePickerField } from './datepicker-field'
import { DatePickerFormatHint } from './datepicker-format-hint'
import { DatePickerInputContext } from './datepicker-input-context'
import { DatePickerTrigger } from './datepicker-trigger'
import { useDatePickerContext } from './datepicker-context'
import { DEFAULT_DATE_PICKER_VALUE } from './datepicker-reducer'
import { localizeFormat } from './format-letters'
import { useDatePickerFieldProps } from './use-datepicker-field-props'

export interface DatePickerInputOwnProps {
  /**
   * The parts to show instead of the default field and button: a `DatePickerField`, a `DatePickerClear` and a `DatePickerTrigger`, in the order you want. A `DatePickerFormatHint` among them takes the place of the default one.
   */
  children?: ReactNode
  /** Called with the current value when the input loses focus. */
  onBlur?: (value?: DateRange) => void
}

export type DatePickerInputProps = Omit<ComponentProps, 'index' | 'style'> &
  DatePickerRootAttributes &
  DatePickerInputOwnProps

const sameTime = (a: Date | null, b: Date | null): boolean => a?.getTime() === b?.getTime()

/**
 * The field with its button. Its `ref` goes to the native `<input>`. It renders nothing when the `DatePicker` is `panel`.
 */
export const DatePickerInput = forwardRef<HTMLInputElement, DatePickerInputProps>(
  (
    {
      children,
      className,
      disabled = false,
      onBlur,
      placeholder,
      readOnly,
      ...rest
    }: DatePickerInputProps,
    ref: ForwardedRef<HTMLInputElement>,
  ): ReactNode => {
    const {
      state: {
        value: { startDate, endDate },
      },
      clearable,
      commitTypedValue,
      dispatch,
      displayFormat,
      inputRef,
      isPanel,
      colorScheme,
      isRange,
      labels,
      language,
      picker,
      shape,
      size,
      toggle,
      variant,
    } = useDatePickerContext('DatePickerInput')
    const withDay = picker === 'day'
    const currentFormat = displayFormat ?? getDateFormatByLanguage(language, withDay)
    const typedFormat = displayFormat ?? (withDay ? undefined : currentFormat)
    const [inputValue, setInputValue] = useState<string>(
      getDateStringByLanguage({
        displayFormat: typedFormat,
        range: isRange,
        ...(startDate && { startDate }),
        ...(endDate && { endDate }),
        language,
      }),
    )

    const hintId = useId()
    const fieldRef = useRef<HTMLInputElement>(null)
    const setRef = useMemo(() => mergeRefs(fieldRef, inputRef, ref), [inputRef, ref])

    const commitIfChanged = useCallback(
      (typed: DateRange): void => {
        if (sameTime(typed.startDate, startDate) && sameTime(typed.endDate, endDate)) return
        commitTypedValue(typed)
      },
      [commitTypedValue, endDate, startDate],
    )

    // Only an empty text or a complete one with a valid format commits, so there is no partial value to wait out.
    const commitText = useCallback(
      (text: string): void => {
        if (text === '') {
          commitIfChanged(DEFAULT_DATE_PICKER_VALUE)
          return
        }

        const single = currentFormat.length
        if (
          text.length === single &&
          !isRange &&
          validateFormatDate(text, language, currentFormat)
        ) {
          commitIfChanged({
            startDate: getDateFromDateString(text, currentFormat),
            endDate: null,
          })
        } else if (
          text.length === single * 2 + 3 &&
          validateFormatDate(text.split(' - ')[0], language, currentFormat) &&
          validateFormatDate(text.split(' - ')[1], language, currentFormat)
        ) {
          const [startDateString, endDateString] = text.split(' - ')
          commitIfChanged({
            startDate: getDateFromDateString(startDateString, currentFormat),
            endDate: getDateFromDateString(endDateString, currentFormat),
          })
        }
      },
      [commitIfChanged, currentFormat, isRange, language],
    )

    useEffect(() => {
      setInputValue(
        getDateStringByLanguage({
          displayFormat: typedFormat,
          range: isRange,
          ...(startDate && { startDate }),
          ...(endDate && { endDate }),
          language,
        }),
      )
    }, [startDate, endDate, typedFormat, isRange, language])

    const handleButtonClick = useCallback((): void => {
      fieldRef.current?.focus()
      toggle()
    }, [toggle])

    // Committed here and not in an effect, which would also run when the parent changes the value and commit the old text.
    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>): void => {
        setInputValue(e.target.value)
        commitText(e.target.value)
      },
      [commitText],
    )

    // The button unmounts, so focus moves to the input.
    const handleClear = useCallback((): void => {
      setInputValue('')
      commitIfChanged(DEFAULT_DATE_PICKER_VALUE)
      dispatch({ type: 'CLOSE_MODAL' })
      fieldRef.current?.focus()
    }, [commitIfChanged, dispatch])

    const handleBlur = useCallback((): void => {
      onBlur?.({ startDate, endDate })
    }, [endDate, onBlur, startDate])

    const singleMask = currentFormat.replace(/[a-zA-Z]/g, '#')
    const mask = isRange ? `${singleMask} - ${singleMask}` : singleMask
    const describedBy = [rest['aria-describedby'], hintId].filter(Boolean).join(' ')
    const shownDate = localizeFormat(currentFormat, labels)
    const shownFormat = isRange ? `${shownDate} - ${shownDate}` : shownDate
    const hint = labels.format(shownFormat)

    const fieldProps = useDatePickerFieldProps({
      describedBy,
      disabled,
      mask,
      onBlur: handleBlur,
      onChange: handleChange,
      placeholder: placeholder ?? shownFormat,
      readOnly,
      rest,
      shape,
      size,
      value: inputValue,
      variant,
    })
    const isLocked = disabled || Boolean(readOnly)
    const canClear = clearable && !isLocked && Boolean(startDate ?? endDate)
    const inputContext = useMemo(
      () => ({
        canClear,
        disabled: isLocked,
        fieldProps,
        hint,
        hintId,
        onClear: handleClear,
        onTriggerClick: handleButtonClick,
        setRef,
      }),
      [canClear, fieldProps, handleButtonClick, handleClear, hint, hintId, isLocked, setRef],
    )

    if (isPanel) return null

    const invalid = rest['aria-invalid'] === true || rest['aria-invalid'] === 'true'

    return (
      <DatePickerInputContext.Provider value={inputContext}>
        <InputLayout
          addonAfter={null}
          addonBefore={null}
          className={className}
          disabled={disabled}
          elementAfter={null}
          elementBefore={null}
          field={
            children ?? (
              <>
                <DatePickerField />
                <DatePickerClear />
                <DatePickerTrigger />
              </>
            )
          }
          invalid={invalid}
          isStyled={variant !== 'unstyled'}
          reveal={null}
          style={inputColorVars(invalid ? 'error' : colorScheme)}
        />
        {hasPart(children, [DatePickerFormatHint]) ? null : <DatePickerFormatHint />}
      </DatePickerInputContext.Provider>
    )
  },
)

DatePickerInput.displayName = 'DatePickerInput'
