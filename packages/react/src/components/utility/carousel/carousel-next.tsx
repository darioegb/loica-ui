import type { ReactNode } from 'react'
import { CarouselArrow, type CarouselArrowProps } from './carousel-arrow'

export type CarouselNextProps = CarouselArrowProps

/** The button that goes to the next slide. */
export function CarouselNext(props: CarouselNextProps): ReactNode {
  return <CarouselArrow {...props} direction="next" part="CarouselNext" />
}
