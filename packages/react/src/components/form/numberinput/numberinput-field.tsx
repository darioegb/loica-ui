'use client'

import type { InputHTMLAttributes, ReactNode, RefAttributes, RefObject } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import styles from './numberinput.module.css'
import type { NumberInputState } from './use-number-input'
import { Styles } from '../../../overlay/styles'

interface NumberInputFieldProps
  extends InputHTMLAttributes<HTMLInputElement>, RefAttributes<HTMLInputElement> {
  disabled: boolean
  inputRef: RefObject<HTMLInputElement | null>
  invalid: boolean
  isStyled: boolean
  max: number | undefined
  min: number | undefined
  number: NumberInputState
  precision: number | undefined
  readOnly: boolean
}

export function NumberInputField({
  disabled,
  inputRef,
  invalid,
  isStyled,
  max,
  min,
  number,
  onBlur,
  onKeyDown,
  precision,
  readOnly,
  ref,
  ...rest
}: NumberInputFieldProps): ReactNode {
  const setRef = useMemo(() => mergeRefs<HTMLInputElement>(inputRef, ref), [inputRef, ref])

  return (
    <>
      <Styles of={styles} />
      <input
        aria-readonly={readOnly || undefined}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={number.value ?? undefined}
        aria-valuetext={number.valueText}
        autoComplete="off"
        className={joinClasses(isStyled && styles.input)}
        data-disabled={disabled ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-loica-numberinput-field=""
        disabled={disabled}
        inputMode={precision === 0 ? 'numeric' : 'decimal'}
        onChange={(event) => number.onTextChange(event.target.value)}
        readOnly={readOnly}
        ref={setRef}
        role="spinbutton"
        type="text"
        value={number.display}
        {...rest}
        onBlur={(event) => {
          number.commit()
          onBlur?.(event)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (!event.defaultPrevented) number.onKeyDown(event)
        }}
      />
    </>
  )
}
