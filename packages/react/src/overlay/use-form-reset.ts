'use client'

import { useEffect, useRef } from 'react'

export function useFormReset(element: Element | null | undefined, reset: () => void): void {
  const latest = useRef(reset)
  latest.current = reset

  useEffect(() => {
    const form = element?.closest('form')
    if (!form) return undefined
    const handle = (): void => latest.current()
    form.addEventListener('reset', handle)
    return () => form.removeEventListener('reset', handle)
  }, [element])
}
