'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { useSelectOptionContext } from './select-option-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectOptionIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectOptionIconProps = Omit<ComponentProps, 'index'> &
  SelectOptionIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The icon of an option. Its `children` replace the `icon` of the option. */
export function SelectOptionIcon({
  children,
  className,
  ref,
  style,
}: SelectOptionIconProps): ReactNode {
  const { isStyled } = useSelectContext('SelectOptionIcon')
  const option = useSelectOptionContext('SelectOptionIcon')
  const content = children ?? option.icon
  if (!content)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.optionIcon, className)}
        data-loica-select-option-icon=""
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
