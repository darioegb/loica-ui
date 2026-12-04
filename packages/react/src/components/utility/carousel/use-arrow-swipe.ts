'use client'

import type { PointerEvent } from 'react'
import { useCallback, useEffect, useRef } from 'react'
import type { CarouselContextValue } from './carousel-context'
import { slideOffset } from './slide-offset'

const slop = 10
const distance = 30
const settleDelay = 700

interface Drag {
  dragging: boolean
  index: number
  scroll: number
  scroller: HTMLElement
  snap: string
  x: number
  y: number
}

export interface ArrowSwipe {
  handlers: {
    onPointerCancel: (event: PointerEvent<HTMLElement>) => void
    onPointerDown: (event: PointerEvent<HTMLElement>) => void
    onPointerMove: (event: PointerEvent<HTMLElement>) => void
    onPointerUp: (event: PointerEvent<HTMLElement>) => void
  }
  consumeSwipe: () => boolean
}

/**
 * The buttons over the slides sit beside the scroller, so a touch that starts on one does not
 * scroll it. This makes the slides follow the finger from there and settle on a slide when it lifts.
 */
export function useArrowSwipe(carousel: CarouselContextValue): ArrowSwipe {
  const { count, index, loop, orientation, setIndex } = carousel
  const overlay = carousel.controls === 'overlay'
  const vertical = orientation === 'vertical'
  const drag = useRef<Drag | null>(null)
  const swiped = useRef(false)
  const restore = useRef<(() => void) | null>(null)

  const settle = useCallback((): void => {
    restore.current?.()
    restore.current = null
  }, [])
  useEffect(() => settle, [settle])

  const finish = useCallback(
    (along: number, across: number, rtl: boolean): void => {
      const current = drag.current
      drag.current = null
      if (!current) return
      const committed = Math.abs(along) >= distance && Math.abs(along) >= Math.abs(across)
      if (!current.dragging && !committed) return
      swiped.current = true
      const forward = rtl ? along > 0 : along < 0
      let target = committed ? current.index + (forward ? 1 : -1) : current.index
      if (target < 0) target = loop ? count - 1 : 0
      else if (target >= count) target = loop ? 0 : count - 1
      const { scroller } = current
      const slide = scroller.children.item(target)
      if (current.dragging && slide) {
        const reduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        scroller.scrollTo({
          behavior: reduced ? 'auto' : 'smooth',
          [vertical ? 'top' : 'left']: slideOffset(scroller, slide, vertical),
        })
        const done = (): void => {
          clearTimeout(timer)
          scroller.removeEventListener('scrollend', done)
          scroller.style.scrollSnapType = current.snap
          restore.current = null
        }
        const timer = setTimeout(done, settleDelay)
        scroller.addEventListener('scrollend', done)
        restore.current = done
      }
      setIndex(target)
    },
    [count, loop, setIndex, vertical],
  )

  const delta = (event: PointerEvent<HTMLElement>, start: Drag): [number, number] => {
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    return vertical ? [dy, dx] : [dx, dy]
  }
  const isRtl = (event: PointerEvent<HTMLElement>): boolean =>
    !vertical && getComputedStyle(event.currentTarget).direction === 'rtl'

  const handlers: ArrowSwipe['handlers'] = {
    onPointerCancel: (event) => {
      const current = drag.current
      if (current) finish(0, 0, isRtl(event))
    },
    onPointerDown: (event) => {
      swiped.current = false
      settle()
      drag.current = null
      if (!overlay || event.pointerType === 'mouse') return
      const scroller = event.currentTarget
        .closest('[data-loica-carousel]')
        ?.querySelector<HTMLElement>('[data-loica-carousel-slides]')
      if (!scroller) return
      drag.current = {
        dragging: false,
        index,
        scroll: vertical ? scroller.scrollTop : scroller.scrollLeft,
        scroller,
        snap: scroller.style.scrollSnapType,
        x: event.clientX,
        y: event.clientY,
      }
    },
    onPointerMove: (event) => {
      const current = drag.current
      if (!current) return
      const [along, across] = delta(event, current)
      if (!current.dragging) {
        if (Math.abs(along) < slop || Math.abs(along) < Math.abs(across)) return
        current.dragging = true
        current.scroller.style.scrollSnapType = 'none'
      }
      if (vertical) current.scroller.scrollTop = current.scroll - along
      else current.scroller.scrollLeft = current.scroll - along
    },
    onPointerUp: (event) => {
      const current = drag.current
      if (!current) return
      const [along, across] = delta(event, current)
      finish(along, across, isRtl(event))
    },
  }

  return {
    consumeSwipe: () => {
      const was = swiped.current
      swiped.current = false
      return was
    },
    handlers,
  }
}
