'use client'

import type { RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'
import { DEFAULT_HEIGHT } from './datagrid-layout'

export interface Viewport {
  height: number
  width: number
}

export function useViewport(
  rootRef: RefObject<HTMLElement | null>,
  height: number | string,
): Viewport {
  const [viewport, setViewport] = useState<Viewport>({
    height: typeof height === 'number' ? height : DEFAULT_HEIGHT,
    width: 0,
  })

  useEffect(() => {
    const element = rootRef.current
    if (!element) return undefined
    const measure = (): void => {
      const { clientHeight, clientWidth } = element
      if (clientHeight === 0) return
      setViewport((current) =>
        current.height === clientHeight && current.width === clientWidth
          ? current
          : { height: clientHeight, width: clientWidth },
      )
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [rootRef])

  return viewport
}

export function useEndReached(
  onEndReached: (() => void) | undefined,
  position: { count: number; firstRow: number; rowHeight: number; viewportHeight: number },
): void {
  const { count, firstRow, rowHeight, viewportHeight } = position
  const reachedFor = useRef(-1)
  useEffect(() => {
    if (!onEndReached || count === 0 || reachedFor.current === count) return
    const screen = Math.ceil(viewportHeight / rowHeight)
    if (firstRow + screen * 2 < count) return
    reachedFor.current = count
    onEndReached()
  }, [count, firstRow, onEndReached, rowHeight, viewportHeight])
}
