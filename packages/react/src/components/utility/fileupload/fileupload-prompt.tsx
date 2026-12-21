'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useFileUploadContext } from './fileupload-context'

type FileUploadPromptRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type FileUploadPromptProps = Omit<ComponentProps, 'index'> &
  FileUploadPromptRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The instructions. They describe the input, and without children they come from
 * the `fileUpload.prompt` text of the `LocaleProvider`.
 */
export function FileUploadPrompt({
  children,
  className,
  ref,
  style,
}: FileUploadPromptProps): ReactNode {
  const { labels, promptId } = useFileUploadContext('FileUploadPrompt')

  return (
    <span
      className={className}
      data-loica-fileupload-prompt=""
      id={promptId}
      ref={ref}
      style={style}
    >
      {children ?? labels.prompt}
    </span>
  )
}
