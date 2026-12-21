'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { useSelectOptionContext } from './select-option-context'

type SelectOptionTextRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectOptionTextProps = Omit<ComponentProps, 'index'> &
  SelectOptionTextRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The text of an option. */
export function SelectOptionText({
  children,
  className,
  ref,
  style,
}: SelectOptionTextProps): ReactNode {
  const { textId, textRef } = useSelectOptionContext('SelectOptionText')
  const mergedRef = useMemo(() => mergeRefs<HTMLSpanElement>(textRef, ref), [ref, textRef])

  return (
    <span
      className={className}
      data-loica-select-option-text=""
      id={textId}
      ref={mergedRef}
      style={style}
    >
      {children}
    </span>
  )
}
