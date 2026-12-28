import type { ComponentPropsWithRef, ReactNode } from 'react'

export type DescriptionDetailsProps = ComponentPropsWithRef<'dd'>

/**
 * The value of a term: text, a badge, an avatar, anything. It is a `dd`, and has no margin of its own.
 *
 * @since 1.2
 */
export function DescriptionDetails(props: DescriptionDetailsProps): ReactNode {
  return <dd data-loica-description-details="" {...props} />
}
