'use client'

import type { ButtonHTMLAttributes, ForwardedRef, ReactNode } from 'react'
import { forwardRef, useEffect, useRef } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { getSlideId, useCarouselContext } from './carousel-context'
import styles from './carousel.module.css'

export interface CarouselArrowOwnProps {
  /** Replaces the arrow. `children` replaces all of the content of the button. */
  icon?: ReactNode
  /**
   * The accessible name of the button. It wins over the `carousel.previous` and `carousel.next`
   * texts of the `LocaleProvider`.
   */
  label?: string
}

type CarouselArrowRootAttributes = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'disabled' | 'id' | 'onClick' | 'title'
>

export type CarouselArrowProps = Omit<ComponentProps, 'index'> &
  CarouselArrowRootAttributes &
  CarouselArrowOwnProps

interface CarouselArrowInternalProps extends CarouselArrowProps {
  direction: 'next' | 'prev'
  part: string
}

const swipeDistance = 30

const defaultIcon = (isNext: boolean, vertical: boolean): ReactNode => {
  if (vertical) return isNext ? <ChevronDownIcon /> : <ChevronUpIcon />
  return isNext ? <ChevronRightIcon /> : <ChevronLeftIcon />
}

export const CarouselArrow = forwardRef<HTMLButtonElement, CarouselArrowInternalProps>(
  (
    {
      children,
      className,
      direction,
      disabled,
      icon,
      label,
      onClick,
      part,
      style,
      ...rest
    }: CarouselArrowInternalProps,
    ref: ForwardedRef<HTMLButtonElement>,
  ): ReactNode => {
    const carousel = useCarouselContext(part)
    const isNext = direction === 'next'
    const atEdge = isNext ? carousel.index >= carousel.count - 1 : carousel.index <= 0
    const blocked = disabled || carousel.count < 2 || (!carousel.loop && atEdge)
    const activated = useRef(false)
    const swipeStart = useRef<{ x: number; y: number } | null>(null)
    const swiped = useRef(false)
    const { baseId, index } = carousel

    useEffect(() => {
      if (!blocked || !activated.current) return
      activated.current = false
      const frame = requestAnimationFrame(() =>
        document.getElementById(getSlideId(baseId, index))?.focus({ preventScroll: true }),
      )
      return () => cancelAnimationFrame(frame)
    }, [baseId, blocked, index])

    return (
      <button
        aria-controls={`${carousel.baseId}-slides`}
        aria-label={label ?? (isNext ? carousel.labels.next : carousel.labels.previous)}
        className={joinClasses(
          carousel.isStyled && styles.arrow,
          carousel.isStyled && styles[direction],
          className,
        )}
        data-direction={direction}
        data-orientation={carousel.orientation}
        data-loica-carousel-arrow=""
        data-loica-carousel-next={isNext ? '' : undefined}
        data-loica-carousel-prev={isNext ? undefined : ''}
        disabled={blocked}
        onClick={(event) => {
          if (swiped.current) {
            swiped.current = false
            return
          }
          onClick?.(event)
          if (event.defaultPrevented) return
          activated.current = true
          if (isNext) carousel.next()
          else carousel.prev()
        }}
        onPointerCancel={() => {
          swipeStart.current = null
        }}
        onPointerDown={(event) => {
          swiped.current = false
          swipeStart.current =
            carousel.controls === 'overlay' && event.pointerType !== 'mouse'
              ? { x: event.clientX, y: event.clientY }
              : null
        }}
        onPointerUp={(event) => {
          const start = swipeStart.current
          swipeStart.current = null
          if (!start) return
          const vertical = carousel.orientation === 'vertical'
          const along = vertical ? event.clientY - start.y : event.clientX - start.x
          const across = vertical ? event.clientX - start.x : event.clientY - start.y
          if (Math.abs(along) < swipeDistance || Math.abs(along) < Math.abs(across)) return
          swiped.current = true
          const rtl = !vertical && getComputedStyle(event.currentTarget).direction === 'rtl'
          if (rtl ? along > 0 : along < 0) carousel.next()
          else carousel.prev()
        }}
        ref={ref}
        style={style}
        type="button"
        {...rest}
      >
        {children ?? icon ?? defaultIcon(isNext, carousel.orientation === 'vertical')}
      </button>
    )
  },
)

CarouselArrow.displayName = 'CarouselArrow'
