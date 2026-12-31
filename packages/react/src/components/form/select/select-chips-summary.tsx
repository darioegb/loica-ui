'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'

type SelectChipsSummaryRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectChipsSummaryProps = Omit<ComponentProps, 'index'> &
  SelectChipsSummaryRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The visually hidden list of the chosen options inside the `SelectCombobox` of a select that shows
 * them as chips, so the combobox announces its value. It renders nothing when nothing is chosen,
 * and `children` replace the list.
 */
export function SelectChipsSummary({
  children,
  className,
  ref,
  style,
}: SelectChipsSummaryProps): ReactNode {
  const context = useSelectContext('SelectChipsSummary')
  if (context.selectedOptions.length === 0) return null

  return (
    <span className={className} data-loica-select-chips-summary="" ref={ref} style={style}>
      {children ?? context.selectedOptions.map((option) => option.label).join(', ')}
    </span>
  )
}
