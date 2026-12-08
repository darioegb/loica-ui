'use client'

import type { ChangeEvent, RefCallback } from 'react'
import { useCallback, useRef } from 'react'
import { useIsomorphicLayoutEffect } from '../overlay/use-isomorphic-layout-effect'

export type MaskChangeHandler = (event: ChangeEvent<HTMLInputElement>) => void

export type MaskFormatter = (value: string) => string

export type MaskDefinition = string | MaskFormatter

export interface UseMaskProps {
  mask?: MaskDefinition
  value?: string
  defaultValue?: string
  onChange?: MaskChangeHandler
}

export interface UseMaskResult {
  value: string | undefined
  defaultValue: string | undefined
  onChange: MaskChangeHandler
  ref: RefCallback<HTMLInputElement>
}

const SLOT_TESTS: Record<string, RegExp> = {
  '#': /^\d$/,
  A: /^\p{L}$/u,
  '*': /^[\p{L}\d]$/u,
}

type MaskToken = { slot: RegExp } | { literal: string }

function parseMask(mask: string): MaskToken[] {
  const tokens: MaskToken[] = []
  for (let index = 0; index < mask.length; index += 1) {
    const char = mask[index]
    if (char === '\\' && index + 1 < mask.length) {
      index += 1
      tokens.push({ literal: mask[index] })
    } else if (char in SLOT_TESTS) {
      tokens.push({ slot: SLOT_TESTS[char] })
    } else {
      tokens.push({ literal: char })
    }
  }
  return tokens
}

/**
 * Formats `value` according to `mask`. A string mask uses `#` for a digit, `A`
 * for a letter and `*` for a letter or digit; `\` escapes the next character as
 * a literal; any other character is a literal that is auto-inserted as the user
 * types. Input characters that don't fit the next slot are dropped.
 * e.g. applyMask('15082024', '##/##/####') -> '15/08/2024'.
 * A function mask receives the raw text and returns the formatted one.
 */
export function applyMask(value: string, mask: MaskDefinition): string {
  if (typeof mask === 'function') return mask(value)
  if (!mask) return value

  let result = ''
  // Literals are only emitted once a slot after them is filled, so deleting never leaves a dangling one.
  let pendingLiterals = ''
  let valueIndex = 0

  for (const token of parseMask(mask)) {
    if (valueIndex >= value.length) break

    if ('literal' in token) {
      pendingLiterals += token.literal
      if (value[valueIndex] === token.literal) valueIndex += 1
      continue
    }

    while (valueIndex < value.length && !token.slot.test(value[valueIndex])) valueIndex += 1
    if (valueIndex >= value.length) break

    result += pendingLiterals + value[valueIndex]
    pendingLiterals = ''
    valueIndex += 1
  }

  return result
}

/**
 * Masks an input's value. Works for both controlled (`value` provided) and
 * uncontrolled usage: an uncontrolled input keeps no state, so a form library
 * that writes the DOM value (react-hook-form's `register`) keeps working, and
 * the `ref` it returns formats that value on every render. When no `mask` is
 * given it passes the value/handler through untouched, so callers can use it
 * unconditionally.
 */
export function useMask({ mask, value, defaultValue, onChange }: UseMaskProps): UseMaskResult {
  const isControlled = value !== undefined
  const nodeRef = useRef<HTMLInputElement | null>(null)
  const ref: RefCallback<HTMLInputElement> = useCallback((node) => {
    nodeRef.current = node
  }, [])

  useIsomorphicLayoutEffect(() => {
    const node = nodeRef.current
    if (!mask || isControlled || !node) return
    const formatted = applyMask(node.value, mask)
    if (formatted !== node.value) node.value = formatted
  })

  const handleChange: MaskChangeHandler = useCallback(
    (event) => {
      if (mask) {
        // Mutate the event so consumers reading event.target.value get the masked value.
        event.target.value = applyMask(event.target.value, mask)
      }
      onChange?.(event)
    },
    [mask, onChange],
  )

  if (!mask) {
    return { value, defaultValue: isControlled ? undefined : defaultValue, onChange: handleChange, ref }
  }

  return {
    value: isControlled ? applyMask(value, mask) : undefined,
    defaultValue:
      isControlled || defaultValue === undefined ? undefined : applyMask(defaultValue, mask),
    onChange: handleChange,
    ref,
  }
}
