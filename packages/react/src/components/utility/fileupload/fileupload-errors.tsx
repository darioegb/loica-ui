'use client'

import type { ReactNode, RefAttributes } from 'react'
import { Fragment } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import type { FileRejection } from './file-utils'
import { useFileUploadContext } from './fileupload-context'
import { FileUploadError } from './fileupload-error'
import styles from './fileupload.module.css'
import { Styles } from '../../../overlay/styles'

export interface FileUploadErrorsOwnProps {
  /**
   * The errors. A function `(rejection, index) => ReactNode` is called once per rejected file.
   * Given none, it renders a `FileUploadError` per rejection.
   */
  children?: ReactNode | ((rejection: FileRejection, index: number) => ReactNode)
}

export type FileUploadErrorsProps = Omit<ComponentProps, 'index'> &
  FileUploadErrorsOwnProps &
  RefAttributes<HTMLUListElement>

const rejectionKey = (rejection: FileRejection, position: number): string =>
  `${rejection.file.name}-${position}`

/**
 * The list of the files that were left out, announced with `role="alert"`, which is not there
 * while there are none.
 */
export function FileUploadErrors({
  children,
  className,
  ref,
  style,
}: FileUploadErrorsProps): ReactNode {
  const { isStyled, rejections } = useFileUploadContext('FileUploadErrors')
  if (rejections.length === 0)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  const content =
    typeof children === 'function'
      ? rejections.map((rejection, position) => (
          <Fragment key={rejectionKey(rejection, position)}>
            {children(rejection, position)}
          </Fragment>
        ))
      : (children ??
        rejections.map((rejection, position) => (
          <FileUploadError key={rejectionKey(rejection, position)} rejection={rejection} />
        )))

  return (
    <>
      <Styles of={styles} />
      <ul
        className={joinClasses(isStyled && styles.errors, className)}
        data-loica-fileupload-errors=""
        ref={ref}
        role="alert"
        style={style}
      >
        {content}
      </ul>
    </>
  )
}
