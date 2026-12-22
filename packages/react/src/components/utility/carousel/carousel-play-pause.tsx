'use client'

import type { ButtonHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { PauseIcon, PlayIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useCarouselContext } from './carousel-context'
import styles from './carousel.module.css'
import { Styles } from '../../../overlay/styles'

type CarouselPlayPauseRootAttributes = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'disabled' | 'id' | 'onClick' | 'title'
>

export type CarouselPlayPauseProps = Omit<ComponentProps, 'index'> &
  CarouselPlayPauseRootAttributes &
  RefAttributes<HTMLButtonElement>

/**
 * Pauses and resumes the autoplay. It has `data-playing` while the carousel moves. Write it before
 * the `CarouselSlides` so it is the first stop of the Tab order, as the WAI-ARIA carousel pattern
 * asks: the Carousel still shows it under the slides.
 */
export function CarouselPlayPause({
  children,
  className,
  onClick,
  ref,
  style,
  ...rest
}: CarouselPlayPauseProps): ReactNode {
  const { isStyled, labels, playing, setPlaying } = useCarouselContext('CarouselPlayPause')

  return (
    <>
      <Styles of={styles} />
      <button
        aria-label={playing ? labels.pause : labels.play}
        className={joinClasses(isStyled && styles.arrow, isStyled && styles.playPause, className)}
        data-playing={playing ? '' : undefined}
        data-loica-carousel-play-pause=""
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) setPlaying(!playing)
        }}
        ref={ref}
        style={style}
        type="button"
        {...rest}
      >
        {children ?? (playing ? <PauseIcon /> : <PlayIcon />)}
      </button>
    </>
  )
}
