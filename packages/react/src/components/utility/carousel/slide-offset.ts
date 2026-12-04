export const slideOffset = (scroller: HTMLElement, slide: Element, vertical: boolean): number => {
  const edge = vertical ? 'top' : 'left'
  return (
    slide.getBoundingClientRect()[edge] -
    scroller.getBoundingClientRect()[edge] +
    (vertical ? scroller.scrollTop : scroller.scrollLeft)
  )
}
