'use client'

import type { KeyboardEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { useControllableState } from '../../../overlay/use-controllable-state'
import {
  clamp,
  createNumberFormatter,
  decimalsOf,
  defaultParse,
  isPartialNumber,
  roundTo,
  sameNumber,
} from './number-format'

export interface UseNumberInputOptions {
  defaultValue?: number | null
  format?: (value: number) => string
  jumpKeys?: boolean
  largeStep?: number
  locale?: string
  max?: number
  min?: number
  onValueChange?: (value: number | null) => void
  parse?: (text: string) => number | null
  precision?: number
  readOnly: boolean
  step?: number
  value?: number | null
}

interface Draft {
  base: number | null
  emitted: number | null
  text: string
}

export interface NumberInputState {
  canDecrement: boolean
  canIncrement: boolean
  commit: () => void
  display: string
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
  onTextChange: (text: string) => void
  reset: () => void
  stepBy: (direction: 1 | -1, large?: boolean) => void
  value: number | null
  valueText: string | undefined
}

export function useNumberInput({
  defaultValue = null,
  format,
  jumpKeys = true,
  largeStep,
  locale = 'en',
  max = Number.POSITIVE_INFINITY,
  min = Number.NEGATIVE_INFINITY,
  onValueChange,
  parse,
  precision,
  readOnly,
  step = 1,
  value: valueProp,
}: UseNumberInputOptions): NumberInputState {
  const [value, setValue, resetValue] = useControllableState<number | null>({
    defaultValue,
    onChange: onValueChange,
    value: valueProp,
  })
  const [draft, setDraft] = useState<Draft | null>(null)
  const showsDraft =
    draft !== null && (sameNumber(draft.emitted, value) || sameNumber(draft.base, value))

  useEffect(() => {
    if (draft !== null && !showsDraft) setDraft(null)
  }, [draft, showsDraft])

  return useMemo(() => {
    const read = parse ?? defaultParse
    const formatDefault = createNumberFormatter(locale, precision)
    const formatValue = (next: number): string => {
      return format ? format(next) : formatDefault(next)
    }

    const normalize = (next: number, digits: number | undefined): number => {
      const bounded = clamp(next, min, max)
      return digits === undefined ? bounded : roundTo(bounded, digits)
    }

    const stepBy = (direction: 1 | -1, large = false): void => {
      if (readOnly) return
      const amount = large ? (largeStep ?? step * 10) : step
      const base = value ?? 0
      const digits = precision ?? Math.max(decimalsOf(amount), decimalsOf(base))
      setDraft(null)
      setValue(normalize(base + direction * amount, digits))
    }

    const onTextChange = (text: string): void => {
      if (readOnly || (!parse && !isPartialNumber(text, precision))) return
      const emitted = read(text)
      setDraft({ base: value, emitted, text })
      setValue(emitted)
    }

    const commit = (): void => {
      if (draft === null) return
      const parsed = read(draft.text)
      setDraft(null)
      setValue(parsed === null ? null : normalize(parsed, precision))
    }

    const reset = (): void => {
      setDraft(null)
      resetValue()
    }

    const jumpTo = (target: number): void => {
      if (readOnly || !Number.isFinite(target)) return
      setDraft(null)
      setValue(target)
    }

    const keyActions: Record<string, () => void> = {
      ArrowDown: () => stepBy(-1),
      ArrowUp: () => stepBy(1),
      Enter: commit,
      PageDown: () => stepBy(-1, true),
      PageUp: () => stepBy(1, true),
      ...(jumpKeys && { End: () => jumpTo(max), Home: () => jumpTo(min) }),
    }

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
      const action = keyActions[event.key]
      if (!action) return
      if (event.key !== 'Enter') event.preventDefault()
      action()
    }

    const formatted = value === null ? '' : formatValue(value)

    return {
      canDecrement: !readOnly && (value === null || value > min),
      canIncrement: !readOnly && (value === null || value < max),
      commit,
      display: showsDraft && draft ? draft.text : formatted,
      onKeyDown,
      onTextChange,
      reset,
      stepBy,
      value,
      valueText: format && value !== null ? formatted : undefined,
    }
  }, [
    draft,
    format,
    jumpKeys,
    largeStep,
    locale,
    max,
    min,
    parse,
    precision,
    readOnly,
    resetValue,
    setValue,
    showsDraft,
    step,
    value,
  ])
}
