import type { ReactNode } from 'react'
import { isTextareaInvalid, textareaColorVars, textareaFieldClasses } from './textarea-styles'
import type { TextareaProps } from './textarea-types'
import { TextareaWithCount } from './textarea-with-count'
import { Styles } from '../../../overlay/styles'
import textareaSheet from './textarea.module.css'

export type {
  TextareaLabels,
  TextareaOwnProps,
  TextareaProps,
  TextareaResize,
  TextareaVariant,
} from './textarea-types'

export function Textarea({
  className,
  colorScheme = 'secondary',
  disabled = false,
  ref,
  resize = 'vertical',
  rows = 3,
  shape = 'rounded',
  showCount = false,
  size = 'md',
  style,
  variant = 'outline',
  ...rest
}: TextareaProps): ReactNode {
  if (showCount) {
    return (
      <>
        <Styles of={textareaSheet} />
        <TextareaWithCount
          className={className}
          colorScheme={colorScheme}
          disabled={disabled}
          ref={ref}
          resize={resize}
          rows={rows}
          shape={shape}
          size={size}
          style={style}
          variant={variant}
          {...rest}
        />
      </>
    )
  }

  const invalid = isTextareaInvalid(rest['aria-invalid'])

  return (
    <>
      <Styles of={textareaSheet} />
      <textarea
        {...rest}
        className={textareaFieldClasses({
          className,
          disabled,
          invalid,
          resize,
          shape,
          size,
          variant,
        })}
        data-disabled={disabled ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-loica-textarea-field=""
        disabled={disabled}
        ref={ref}
        rows={rows}
        style={textareaColorVars(invalid ? 'error' : colorScheme, style)}
      />
    </>
  )
}
