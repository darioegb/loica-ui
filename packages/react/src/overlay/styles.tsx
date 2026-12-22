import type { ReactNode } from 'react'
import { tokensCss } from './tokens-css'

interface Sheet {
  css: string
  deps: () => readonly Readonly<Record<string, string>>[]
  href: string
}

const SHEET = Symbol.for('loica.sheet')

export const DEFAULT_LAYERS = 'base, loica, components, utilities'

export function LayerOrder({ layers }: { layers: string }): ReactNode {
  return (
    <style href="loica-layers" precedence="loica">
      {`@layer ${layers};`}
    </style>
  )
}

function sheetOf(styles: Readonly<Record<string, string>>): Sheet | undefined {
  const sheet: unknown = (styles as unknown as Record<symbol, unknown>)[SHEET]
  return typeof sheet === 'object' && sheet !== null ? (sheet as Sheet) : undefined
}

const ordered = new WeakMap<Sheet, Sheet[]>()

function inOrder(sheet: Sheet): Sheet[] {
  const cached = ordered.get(sheet)
  if (cached) return cached
  const result: Sheet[] = []
  const seen = new Set<Sheet>()
  const visit = (current: Sheet): void => {
    if (seen.has(current)) return
    seen.add(current)
    for (const dep of current.deps()) {
      const depSheet = sheetOf(dep)
      if (depSheet) visit(depSheet)
    }
    result.push(current)
  }
  visit(sheet)
  ordered.set(sheet, result)
  return result
}

export interface StylesProps {
  of: Readonly<Record<string, string>>
}

const elements = new WeakMap<Sheet, ReactNode>()

function elementOf(sheet: Sheet): ReactNode {
  const cached = elements.get(sheet)
  if (cached !== undefined) return cached
  const element = (
    <>
      <LayerOrder layers={DEFAULT_LAYERS} />
      <style href="loica-tokens" precedence="loica">
        {tokensCss}
      </style>
      {inOrder(sheet).map((current) => (
        <style href={current.href} key={current.href} precedence="loica">
          {current.css}
        </style>
      ))}
    </>
  )
  elements.set(sheet, element)
  return element
}

export function Styles({ of }: StylesProps): ReactNode {
  const sheet = sheetOf(of)
  return sheet === undefined ? null : elementOf(sheet)
}
