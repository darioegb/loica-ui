'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { useSelectContentContext } from './select-content-context'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectListRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'aria-label' | 'children'>

export type SelectListProps = Omit<ComponentProps, 'index'> &
  SelectListRootAttributes &
  RefAttributes<HTMLDivElement>

/** The listbox that holds the options. */
export function SelectList({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
}: SelectListProps): ReactNode {
  const context = useSelectContext('SelectList')
  const content = useSelectContentContext('SelectList')
  const { labelling, setListbox } = context
  const explicitLabel = ariaLabel ?? content.ariaLabel
  const mergedRef = useMemo(() => mergeRefs<HTMLDivElement>(setListbox, ref), [ref, setListbox])

  return (
    <>
      <Styles of={styles} />
      <div
        aria-label={explicitLabel ?? labelling.label}
        aria-labelledby={explicitLabel ? undefined : labelling.labelledBy}
        aria-busy={context.loading || undefined}
        aria-multiselectable={context.multiple || undefined}
        className={joinClasses(context.isStyled && styles.list, className)}
        data-loica-select-list=""
        id={context.listboxId}
        ref={mergedRef}
        role="listbox"
        style={style}
      >
        {children}
      </div>
    </>
  )
}
