'use client'

import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { Button } from '../../interaction/button'
import { useDatePickerContext } from './datepicker-context'
import styles from './datepicker.module.css'
import { Styles } from '../../../overlay/styles'

type PartProps = Omit<ComponentProps, 'index'>

export type DatePickerFooterProps = PartProps &
  Pick<HTMLAttributes<HTMLDivElement>, 'children'> &
  RefAttributes<HTMLDivElement>
export type DatePickerCancelProps = PartProps &
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> &
  RefAttributes<HTMLButtonElement>
export type DatePickerApplyProps = PartProps &
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> &
  RefAttributes<HTMLButtonElement>

/** The footer button that closes the calendar and discards the change. */
export function DatePickerCancel({
  children,
  className,
  ref,
  style,
}: DatePickerCancelProps): ReactNode {
  const { closeAndRestoreFocus, labels, variant } = useDatePickerContext('DatePickerCancel')
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <Button
        className={joinClasses(isStyled && styles.footerButton, className)}
        data-loica-datepicker-cancel=""
        onClick={closeAndRestoreFocus}
        ref={ref}
        style={style}
        variant={isStyled ? 'ghost' : 'unstyled'}
      >
        {children ?? labels.cancel}
      </Button>
    </>
  )
}

/** The footer button that applies the change and closes the calendar. */
export function DatePickerApply({
  children,
  className,
  ref,
  style,
}: DatePickerApplyProps): ReactNode {
  const { colorScheme, labels, onApply, variant } = useDatePickerContext('DatePickerApply')
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <Button
        className={joinClasses(isStyled && styles.footerButtonApply, className)}
        colorScheme={colorScheme}
        data-loica-datepicker-apply=""
        onClick={onApply}
        ref={ref}
        style={style}
        variant={isStyled ? 'solid' : 'unstyled'}
      >
        {children ?? labels.apply}
      </Button>
    </>
  )
}

/** The row of actions shown with `showFooter`. */
export function DatePickerFooter({
  children,
  className,
  ref,
  style,
}: DatePickerFooterProps): ReactNode {
  const { variant } = useDatePickerContext('DatePickerFooter')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(variant !== 'unstyled' && styles.footerActions, className)}
        data-loica-datepicker-footer=""
        ref={ref}
        style={style}
      >
        {children ?? (
          <>
            <DatePickerCancel />
            <DatePickerApply />
          </>
        )}
      </div>
    </>
  )
}
