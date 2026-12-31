'use client'

import type { ChangeEvent, InputHTMLAttributes, MouseEvent, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { useFileUploadContext } from './fileupload-context'

type FileUploadInputRootAttributes = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'id' | 'name' | 'title'
>

export type FileUploadInputProps = Omit<ComponentProps, 'index'> &
  FileUploadInputRootAttributes &
  RefAttributes<HTMLInputElement>

/**
 * The native `<input type="file">`, invisible over the dropzone. The `ref` of the `FileUpload`
 * goes to it as well.
 */
export function FileUploadInput({
  'aria-describedby': describedBy,
  className,
  ref,
  style,
  ...own
}: FileUploadInputProps): ReactNode {
  const { disabled, inputProps, inputRef, invalid, promptId, readOnly, receive } =
    useFileUploadContext('FileUploadInput')
  const setRef = useMemo(() => mergeRefs(inputRef, ref), [inputRef, ref])

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    receive(Array.from(event.target.files ?? []))
  }

  const handleClick = (event: MouseEvent<HTMLInputElement>): void => {
    if (readOnly) event.preventDefault()
  }

  return (
    <input
      {...inputProps}
      {...own}
      aria-describedby={[promptId, describedBy ?? inputProps['aria-describedby']]
        .filter(Boolean)
        .join(' ')}
      aria-invalid={invalid || undefined}
      className={className}
      data-disabled={disabled ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      data-loica-fileupload-input=""
      disabled={disabled}
      onChange={handleChange}
      onClick={handleClick}
      ref={setRef}
      style={style}
      type="file"
    />
  )
}
