'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { ProgressBar } from '../progressbar'
import { useFileUploadContext, useFileUploadItemContext } from './fileupload-context'

type FileUploadProgressRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'aria-label' | 'children'
>

export type FileUploadProgressProps = Omit<ComponentProps, 'index'> &
  FileUploadProgressRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The `ProgressBar` of the file, from `progress`. The `className` goes to its outermost element
 * and the `ref` to the bar. Its children, such as a `ProgressBarIndicator`, go inside the bar.
 * It is not there when `progress` gives `undefined`.
 */
export function FileUploadProgress({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: FileUploadProgressProps): ReactNode {
  const { colorScheme, isStyled, labels, progress } = useFileUploadContext('FileUploadProgress')
  const { file } = useFileUploadItemContext('FileUploadProgress')
  const value = progress?.(file)
  if (value === undefined) return null

  return (
    <ProgressBar
      aria-label={ariaLabel ?? labels.progress(file)}
      className={className}
      colorScheme={value >= 100 ? 'success' : colorScheme}
      ref={ref}
      showValue
      size="sm"
      style={style}
      value={value}
      variant={isStyled ? 'solid' : 'unstyled'}
    >
      {children}
    </ProgressBar>
  )
}
