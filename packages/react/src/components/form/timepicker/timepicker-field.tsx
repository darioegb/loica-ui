'use client'

import type { ReactNode } from 'react'
import { useMemo } from 'react'
import { mergeRefs } from '../../../overlay/trigger'
import { InputField, type InputFieldProps } from '../input/input-field'
import { useTimePickerInputContext } from './timepicker-input-context'

export type TimePickerFieldProps = InputFieldProps

/** The `<input>` inside a `TimePickerInput`. It takes the native props of an input. */
export function TimePickerField({ ref, ...props }: TimePickerFieldProps): ReactNode {
  const { fieldProps, setRef } = useTimePickerInputContext('TimePickerField')
  const mergedRef = useMemo(() => mergeRefs(setRef, ref), [ref, setRef])

  return <InputField data-loica-timepicker-field="" {...fieldProps} {...props} ref={mergedRef} />
}
