'use client'

import type { ReactNode } from 'react'
import { useAnchorElement } from '../../../link/use-anchor-element'

export type TextPart = string | { href: string }

const ADDRESS = /\b(?:https?:\/\/|mailto:)[^\s<>"']+/gi
const BARE_SCHEME = /^(?:https?:\/\/|mailto:)$/i
const PUNCTUATION = /[.,;:!?'"]$/

const countOf = (text: string, character: string): number => text.split(character).length - 1

const hasUnpaired = (text: string): boolean =>
  (text.endsWith(')') && countOf(text, ')') > countOf(text, '(')) ||
  (text.endsWith(']') && countOf(text, ']') > countOf(text, '['))

const trimAddress = (address: string): string => {
  let end = address
  while (PUNCTUATION.test(end) || hasUnpaired(end)) end = end.slice(0, -1)
  return end
}

/**
 * Splits a text in plain strings and the web and mail addresses it has. Only `http`, `https` and `mailto` count, so an
 * address with any other scheme, such as `javascript:`, stays plain text.
 */
export function splitLinks(text: string): TextPart[] {
  const parts: TextPart[] = []
  let from = 0
  for (const match of text.matchAll(ADDRESS)) {
    const address = trimAddress(match[0])
    if (BARE_SCHEME.test(address)) continue
    const at = match.index ?? 0
    if (at > from) parts.push(text.slice(from, at))
    parts.push({ href: address })
    from = at + address.length
  }
  if (from < text.length) parts.push(text.slice(from))
  return parts
}

function BoardLink({ href }: Readonly<{ href: string }>): ReactNode {
  const Anchor = useAnchorElement({ href, target: '_blank' })
  return (
    <Anchor href={href} rel="noopener noreferrer" target="_blank">
      {href}
    </Anchor>
  )
}

export function BoardLinkedText({ text }: Readonly<{ text: string }>): ReactNode {
  return splitLinks(text).map((part, index) =>
    typeof part === 'string' ? part : <BoardLink href={part.href} key={`${index}-${part.href}`} />,
  )
}
