'use client'

import type { ComponentPropsWithRef, ReactNode } from 'react'
import { useMemo } from 'react'
import type { MaskDefinition } from '../../../hooks/use-mask'
import { useMask } from '../../../hooks/use-mask'
import { mergeRefs } from '../../../overlay/trigger'
import type { Shape, Size } from '../../../theme'
import { inputFieldClasses, stateAttributes } from './input-styles'
import type { InputVariant } from './input-types'
import { Styles } from '../../../overlay/styles'
import inputSheet from './input.module.css'

export interface InputFieldOwnProps {
  /**
   * Optional input mask: a pattern string or a function. In a pattern `#` accepts a digit, `A` a letter and `*` a letter or digit; characters that do not fit are rejected. Any other character is a literal auto-inserted as the user types, and `\` escapes the next character. A function receives the text of the field and returns it formatted, for a value with no fixed pattern; it must give the same result when it formats its own output.
   */
  mask?: MaskDefinition
  /**
   * Corners of the field.
   *
   * @default 'rounded'
   */
  shape?: Shape
  /**
   * Size of the field.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * Visual variant of the field. `unstyled` drops the Loica styles so you can bring your own.
   *
   * @default 'outline'
   */
  variant?: InputVariant
}

export type InputFieldProps = Omit<ComponentPropsWithRef<'input'>, 'size'> & InputFieldOwnProps

export function InputField({
  className,
  defaultValue,
  disabled = false,
  mask,
  onChange,
  readOnly = false,
  ref,
  shape = 'rounded',
  size = 'md',
  value,
  variant = 'outline',
  ...rest
}: InputFieldProps): ReactNode {
  const invalid = rest['aria-invalid'] === true || rest['aria-invalid'] === 'true'
  const masked = useMask({
    mask,
    value: typeof value === 'string' ? value : undefined,
    defaultValue: typeof defaultValue === 'string' ? defaultValue : undefined,
    onChange,
  })
  const mergedRef = useMemo(() => mergeRefs(ref, masked.ref), [ref, masked.ref])

  return (
    <>
      <Styles of={inputSheet} />
      <input
        {...rest}
        {...stateAttributes(disabled, invalid)}
        className={inputFieldClasses({ className, disabled, invalid, shape, size, variant })}
        data-loica-input-field=""
        defaultValue={mask ? masked.defaultValue : defaultValue}
        disabled={disabled}
        onChange={masked.onChange}
        readOnly={readOnly}
        ref={mergedRef}
        value={mask ? masked.value : value}
      />
    </>
  )
}
