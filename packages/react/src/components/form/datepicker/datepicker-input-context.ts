'use client'

import { createContext, useContext } from 'react'
import type { InputFieldProps } from '../input/input-field'

export interface DatePickerInputContextProps {
  canClear: boolean
  disabled: boolean
  fieldProps: InputFieldProps
  hint: string
  hintId: string
  onClear: () => void
  onTriggerClick: () => void
  setRef: (node: HTMLInputElement | null) => void
}

export const DatePickerInputContext = createContext<DatePickerInputContextProps | undefined>(
  undefined,
)

export const useDatePickerInputContext = (part: string): DatePickerInputContextProps => {
  const context = useContext(DatePickerInputContext)
  if (!context) {
    throw new Error(`${part} must be used within a <DatePickerInput>`)
  }
  return context
}
