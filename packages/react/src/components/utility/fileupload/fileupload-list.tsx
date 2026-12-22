'use client'

import type { ReactNode, RefAttributes } from 'react'
import { Fragment } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useFileUploadContext } from './fileupload-context'
import { FileUploadItem } from './fileupload-item'
import styles from './fileupload.module.css'
import { Styles } from '../../../overlay/styles'

export interface FileUploadListOwnProps {
  /**
   * The items. A function `(file, index) => ReactNode` is called once per file. Given none, it
   * renders a `FileUploadItem` per file.
   */
  children?: ReactNode | ((file: File, index: number) => ReactNode)
}

export type FileUploadListProps = Omit<ComponentProps, 'index'> &
  FileUploadListOwnProps &
  RefAttributes<HTMLUListElement>

const fileKey = (file: File, position: number): string => `${file.name}-${file.size}-${position}`

/** The list of the files, which is not there while there are none. */
export function FileUploadList({
  children,
  className,
  ref,
  style,
}: FileUploadListProps): ReactNode {
  const { files, isStyled } = useFileUploadContext('FileUploadList')
  if (files.length === 0)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  const content =
    typeof children === 'function'
      ? files.map((file, position) => (
          <Fragment key={fileKey(file, position)}>{children(file, position)}</Fragment>
        ))
      : (children ??
        files.map((file, position) => <FileUploadItem file={file} key={fileKey(file, position)} />))

  return (
    <>
      <Styles of={styles} />
      <ul
        className={joinClasses(isStyled && styles.list, className)}
        data-loica-fileupload-list=""
        ref={ref}
        style={style}
      >
        {content}
      </ul>
    </>
  )
}
