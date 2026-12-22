'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { FileUploadItemContext, useFileUploadContext } from './fileupload-context'
import { FileUploadName } from './fileupload-name'
import { FileUploadProgress } from './fileupload-progress'
import { FileUploadRemove } from './fileupload-remove'
import { FileUploadSize } from './fileupload-size'
import styles from './fileupload.module.css'
import { Styles } from '../../../overlay/styles'

type FileUploadItemRootAttributes = Pick<HTMLAttributes<HTMLLIElement>, 'children'>

export interface FileUploadItemOwnProps {
  /** The file this item shows. */
  file: File
}

export type FileUploadItemProps = Omit<ComponentProps, 'index'> &
  FileUploadItemRootAttributes &
  FileUploadItemOwnProps &
  RefAttributes<HTMLLIElement>

/**
 * A file of the list. Without children it holds the name, the size, the remove button and the
 * progress.
 */
export function FileUploadItem({
  children,
  className,
  file,
  ref,
  style,
}: FileUploadItemProps): ReactNode {
  const { isStyled } = useFileUploadContext('FileUploadItem')
  const context = useMemo(() => ({ file }), [file])

  return (
    <>
      <Styles of={styles} />
      <FileUploadItemContext.Provider value={context}>
        <li
          className={joinClasses(isStyled && styles.item, className)}
          data-loica-fileupload-item=""
          ref={ref}
          style={style}
        >
          {children ?? (
            <>
              <FileUploadName />
              <FileUploadSize />
              <FileUploadRemove />
              <FileUploadProgress />
            </>
          )}
        </li>
      </FileUploadItemContext.Provider>
    </>
  )
}
