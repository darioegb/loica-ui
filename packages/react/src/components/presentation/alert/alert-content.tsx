'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useAlertContext } from './alert-context'

type AlertContentRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type AlertContentProps = Omit<ComponentProps, 'index'> &
  AlertContentRootAttributes &
  RefAttributes<HTMLDivElement>

/** The block that holds the title and the description. */
export function AlertContent({ children, className, ref, style }: AlertContentProps): ReactNode {
  useAlertContext('AlertContent')

  return (
    <div className={className} data-loica-alert-content="" ref={ref} style={style}>
      {children}
    </div>
  )
}
