'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useFileUploadItemContext } from './fileupload-context'

type FileUploadNameRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type FileUploadNameProps = Omit<ComponentProps, 'index'> &
  FileUploadNameRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The name of the file, or the children. */
export function FileUploadName({
  children,
  className,
  ref,
  style,
}: FileUploadNameProps): ReactNode {
  const { file } = useFileUploadItemContext('FileUploadName')

  return (
    <span className={className} data-loica-fileupload-name="" ref={ref} style={style}>
      {children ?? file.name}
    </span>
  )
}
