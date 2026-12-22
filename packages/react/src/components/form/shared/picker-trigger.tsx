'use client'

import type { ButtonHTMLAttributes, CSSProperties, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { Button } from '../../interaction/button'
import styles from './picker-trigger.module.css'
import { Styles } from '../../../overlay/styles'

export interface PickerTriggerOwnProps {
  className?: string
  controls?: string
  disabled: boolean
  icon: ReactNode
  label: string
  onClick: () => void
  open: boolean
  style?: CSSProperties
  unstyled?: boolean
}

export type PickerTriggerProps = PickerTriggerOwnProps &
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'id' | 'title'> &
  RefAttributes<HTMLButtonElement>

export function PickerTrigger({
  className,
  controls,
  disabled,
  icon,
  label,
  onClick,
  open,
  ref,
  style,
  unstyled = false,
  ...rest
}: Readonly<PickerTriggerProps>): ReactNode {
  return (
    <>
      <Styles of={styles} />
      <Button
        aria-controls={open ? controls : undefined}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className={joinClasses(!unstyled && styles.trigger, className)}
        data-open={open ? '' : undefined}
        disabled={disabled}
        onClick={onClick}
        ref={ref}
        shape="pill"
        style={style}
        variant={unstyled ? 'unstyled' : 'icon'}
        {...rest}
      >
        {icon}
      </Button>
    </>
  )
}
