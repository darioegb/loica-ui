'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { type SelectedOption, useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectValueTextRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectValueTextProps = Omit<ComponentProps, 'index'> &
  SelectValueTextRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The text of the chosen option inside the combobox. */
export function SelectValueText({
  children,
  className,
  ref,
  style,
}: SelectValueTextProps): ReactNode {
  const { isStyled } = useSelectContext('SelectValueText')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.valueText, className)}
        data-loica-select-value-text=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}

export type SelectValueIconProps = Omit<ComponentProps, 'index'> &
  SelectValueTextRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The icon of the chosen option inside the combobox. */
export function SelectValueIcon({
  children,
  className,
  ref,
  style,
}: SelectValueIconProps): ReactNode {
  const { isStyled } = useSelectContext('SelectValueIcon')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.valueIcon, className)}
        data-loica-select-value-icon=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}

export interface SelectValueOptionOwnProps {
  /** The chosen option it shows. */
  option: SelectedOption
}

export type SelectValueOptionProps = Omit<ComponentProps, 'index'> &
  SelectValueTextRootAttributes &
  SelectValueOptionOwnProps &
  RefAttributes<HTMLSpanElement>

/**
 * The chosen option inside the combobox, with its icon and its text. Its `children` replace them.
 */
export function SelectValueOption({
  children,
  className,
  option,
  ref,
  style,
}: SelectValueOptionProps): ReactNode {
  const { isStyled } = useSelectContext('SelectValueOption')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.value, className)}
        data-loica-select-value-option=""
        ref={ref}
        style={style}
      >
        {children ?? (
          <>
            {option.icon ? <SelectValueIcon>{option.icon}</SelectValueIcon> : null}
            <SelectValueText>{option.label}</SelectValueText>
          </>
        )}
      </span>
    </>
  )
}
