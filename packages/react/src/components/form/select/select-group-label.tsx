'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { useSelectGroupContext } from './select-group-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectGroupLabelRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type SelectGroupLabelProps = Omit<ComponentProps, 'index'> &
  SelectGroupLabelRootAttributes &
  RefAttributes<HTMLDivElement>

/** The title of a group. */
export function SelectGroupLabel({
  children,
  className,
  ref,
  style,
}: SelectGroupLabelProps): ReactNode {
  const { isStyled } = useSelectContext('SelectGroupLabel')
  const { labelId } = useSelectGroupContext('SelectGroupLabel')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.groupLabel, className)}
        data-loica-select-group-label=""
        id={labelId}
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
