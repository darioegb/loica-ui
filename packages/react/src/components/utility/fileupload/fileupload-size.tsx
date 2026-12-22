'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useFileUploadContext, useFileUploadItemContext } from './fileupload-context'
import styles from './fileupload.module.css'
import { Styles } from '../../../overlay/styles'

type FileUploadSizeRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type FileUploadSizeProps = Omit<ComponentProps, 'index'> &
  FileUploadSizeRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The size of the file, from the `fileUpload.fileSize` text of the `LocaleProvider`, or the children. */
export function FileUploadSize({
  children,
  className,
  ref,
  style,
}: FileUploadSizeProps): ReactNode {
  const { isStyled, labels } = useFileUploadContext('FileUploadSize')
  const { file } = useFileUploadItemContext('FileUploadSize')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.fileSize, className)}
        data-loica-fileupload-size=""
        ref={ref}
        style={style}
      >
        {children ?? labels.fileSize(file.size)}
      </span>
    </>
  )
}
