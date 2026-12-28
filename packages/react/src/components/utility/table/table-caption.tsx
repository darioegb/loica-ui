import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'

export interface TableCaptionOwnProps {
  /**
   * Whether the caption is above or below the table.
   * @default 'top'
   */
  side?: 'top' | 'bottom'
}

type TableCaptionRootAttributes = Pick<HTMLAttributes<HTMLElement>, 'children' | 'id' | 'title'>

export type TableCaptionProps = Omit<ComponentProps, 'index'> &
  TableCaptionRootAttributes &
  TableCaptionOwnProps &
  RefAttributes<HTMLTableCaptionElement>

/** The name of the table. */
export function TableCaption({
  children,
  className,
  ref,
  side = 'top',
  style,
  ...rest
}: TableCaptionProps): ReactNode {
  return (
    <caption
      className={className}
      data-loica-table-caption=""
      data-side={side}
      ref={ref}
      style={style}
      {...rest}
    >
      {children}
    </caption>
  )
}
