'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { Chip } from '../../presentation/chip'
import { ChipRemoveLabelContext } from '../../presentation/chip/chip-context'
import { type SelectedOption, useSelectContext } from './select-context'

type SelectChipRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export interface SelectChipOwnProps {
  /** The chosen option the chip stands for. Without it the chip has no remove button. */
  option?: SelectedOption
}

export type SelectChipProps = Omit<ComponentProps, 'index'> &
  SelectChipRootAttributes &
  SelectChipOwnProps &
  RefAttributes<HTMLSpanElement>

/**
 * A chip of a chosen option. With an `option` it has a button that removes it; without one it is a
 * plain chip, like the `+N`. Its remove button is `data-loica-chip-remove`, named by the
 * `select.remove` text of the `LocaleProvider`.
 */
export function SelectChip({
  children,
  className,
  option,
  ref,
  style,
}: SelectChipProps): ReactNode {
  const context = useSelectContext('SelectChip')
  const variant = context.isStyled ? 'subtle' : 'unstyled'
  const canRemove = !context.disabled && !context.readOnly

  if (!option) {
    return (
      <Chip
        className={className}
        data-loica-select-chip=""
        ref={ref}
        size={context.size}
        style={style}
        variant={variant}
      >
        {children}
      </Chip>
    )
  }

  return (
    <ChipRemoveLabelContext.Provider value={context.labels.remove(option.label)}>
      <Chip
        className={className}
        data-loica-select-chip=""
        icon={option.icon}
        onRemove={canRemove ? () => context.remove(option.value) : undefined}
        ref={ref}
        size={context.size}
        style={style}
        variant={variant}
      >
        {children ?? <span aria-hidden="true">{option.label}</span>}
      </Chip>
    </ChipRemoveLabelContext.Provider>
  )
}
