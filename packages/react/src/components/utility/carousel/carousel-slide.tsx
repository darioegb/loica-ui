'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useContext, useEffect, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { CarouselSlideIndexContext, getSlideId, useCarouselContext } from './carousel-context'
import styles from './carousel.module.css'
import { Styles } from '../../../overlay/styles'

type CarouselSlideRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'aria-label' | 'children' | 'hidden' | 'title'
>

export type CarouselSlideProps = Omit<ComponentProps, 'index'> &
  CarouselSlideRootAttributes &
  RefAttributes<HTMLDivElement>

/** One slide. It has `data-active` while it is the visible one. */
export function CarouselSlide({
  'aria-label': ariaLabel,
  children,
  className,
  ref,
  style,
  ...rest
}: CarouselSlideProps): ReactNode {
  const { baseId, count, index, isStyled, labels } = useCarouselContext('CarouselSlide')
  const position = useContext(CarouselSlideIndexContext)
  if (position === undefined)
    throw new Error('CarouselSlide must be used within a <CarouselSlides>')
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const active = position === index

  useEffect(() => {
    element?.toggleAttribute('inert', !active)
  }, [active, element])

  return (
    <>
      <Styles of={styles} />
      <div
        aria-label={ariaLabel ?? labels.slide(position, count)}
        aria-roledescription={labels.slideRoleDescription}
        className={joinClasses(isStyled && styles.slide, className)}
        data-active={active ? '' : undefined}
        data-loica-carousel-slide=""
        id={getSlideId(baseId, position)}
        ref={mergeRefs(ref, setElement)}
        role="tabpanel"
        style={style}
        tabIndex={active ? 0 : -1}
        {...rest}
      >
        {children}
      </div>
    </>
  )
}
