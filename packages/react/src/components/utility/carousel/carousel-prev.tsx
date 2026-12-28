import type { ReactNode } from 'react'
import { CarouselArrow, type CarouselArrowProps } from './carousel-arrow'

export type CarouselPrevProps = CarouselArrowProps

/** The button that goes to the previous slide. */
export function CarouselPrev(props: CarouselPrevProps): ReactNode {
  return <CarouselArrow {...props} direction="prev" part="CarouselPrev" />
}
