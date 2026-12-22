'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { UploadIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useFileUploadContext } from './fileupload-context'
import styles from './fileupload.module.css'
import { Styles } from '../../../overlay/styles'

type FileUploadIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type FileUploadIconProps = Omit<ComponentProps, 'index'> &
  FileUploadIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The decorative icon of the dropzone, hidden from assistive technology. Without children it
 * shows an upload arrow.
 */
export function FileUploadIcon({
  children,
  className,
  ref,
  style,
}: FileUploadIconProps): ReactNode {
  const { isStyled } = useFileUploadContext('FileUploadIcon')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-loica-fileupload-icon=""
        ref={ref}
        style={style}
      >
        {children ?? <UploadIcon />}
      </span>
    </>
  )
}
