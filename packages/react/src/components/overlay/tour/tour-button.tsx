'use client'

import type { MouseEvent, ReactNode } from 'react'
import { Button, type ButtonProps } from '../../interaction/button'
import { useTourContext } from './tour-context'

interface TourButtonProps extends ButtonProps {
  action: () => void
  defaultVariant: NonNullable<ButtonProps['variant']>
  label: string
}

export function TourButton({
  action,
  children,
  defaultVariant,
  label,
  onClick,
  ref,
  variant,
  ...rest
}: Readonly<TourButtonProps>): ReactNode {
  const { isStyled } = useTourContext('TourButton')
  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event)
    if (!event.defaultPrevented) action()
  }

  return (
    <Button
      size="sm"
      {...rest}
      onClick={handleClick}
      ref={ref}
      variant={variant ?? (isStyled ? defaultVariant : 'unstyled')}
    >
      {children ?? label}
    </Button>
  )
}
