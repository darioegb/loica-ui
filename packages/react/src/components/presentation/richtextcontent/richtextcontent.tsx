import type { ComponentPropsWithoutRef, CSSProperties, ForwardedRef } from 'react'
import { forwardRef, useMemo } from 'react'
import type { ColorScheme, Size } from '../../../theme'
import { schemeVar } from '../../../theme'
import { createNormalizer } from '../../form/richtexteditor/richtexteditor-normalize'
import type { RichTextRestrictions } from '../../form/richtexteditor/richtexteditor-normalize'
import { readHtml } from '../../form/richtexteditor/richtexteditor-parse'
import type {
  RichTextFormat,
  RichTextLinkPolicy,
} from '../../form/richtexteditor/richtexteditor-types'
import { joinClasses } from '../../../overlay/class-names'
import { renderDoc } from './richtextcontent-render'
import styles from './richtextcontent.module.css'

export type RichTextContentVariant = 'default' | 'unstyled'

export interface RichTextContentOwnProps {
  /**
   * The formats to show, by the names of the tools of the `RichTextEditor`. Anything else in `value` is drawn as plain
   * text, so the page can be stricter than what was stored. Leave it out to show everything the editor can write.
   */
  allowedFormats?: readonly RichTextFormat[]
  /**
   * Color scheme of the links, from the theme palette.
   *
   * @default 'primary'
   */
  colorScheme?: ColorScheme
  /**
   * Which addresses a link may have, and the `rel` and `target` it gets. A link that doesn't comply is drawn as plain
   * text. With a `target` and no `rel`, the `rel` is `noopener noreferrer`.
   */
  linkPolicy?: RichTextLinkPolicy
  /** The most characters of text to draw, counted like the `maxLength` of the `RichTextEditor`. The rest is left out. */
  maxLength?: number
  /**
   * Size of the text.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * The content, as the HTML that `RichTextEditor` reports or any HTML you want cleaned. It is read, filtered to what
   * the editor can write and drawn as elements, never inserted as HTML, so a script, an event handler or an unsafe link in
   * it has no way in.
   *
   * @default ''
   */
  value?: string
  /**
   * Visual variant. `unstyled` drops the Loica styles so you can bring your own.
   *
   * @default 'default'
   */
  variant?: RichTextContentVariant
}

export type RichTextContentProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> &
  RichTextContentOwnProps

/**
 * Shows the content of a `RichTextEditor` as read-only text. It is a server component: the HTML is read with a parser of
 * its own and drawn as React elements, so it renders on the server with no JavaScript for the browser to load and the
 * same markup comes out on both sides. It follows the same rules as the editor and `sanitizeRichText`: only what the
 * editor can write is drawn, `allowedFormats`, `linkPolicy` and `maxLength` apply, and links get the `rel` and `target`
 * of the policy.
 *
 * @since 1.10
 */
export const RichTextContent = forwardRef<HTMLDivElement, RichTextContentProps>(
  (
    {
      allowedFormats,
      className,
      colorScheme = 'primary',
      linkPolicy,
      maxLength,
      size = 'md',
      style,
      value = '',
      variant = 'default',
      ...rest
    }: RichTextContentProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const isStyled = variant !== 'unstyled'
    const restrictions = JSON.stringify({ allowedFormats, linkPolicy, maxLength })
    const content = useMemo(() => {
      const options = JSON.parse(restrictions) as RichTextRestrictions
      const normalizer = createNormalizer(options)
      const doc = readHtml(value, options.linkPolicy)
      return renderDoc(normalizer ? normalizer.doc(doc) : doc, options.linkPolicy)
    }, [value, restrictions])

    return (
      <div
        ref={ref}
        className={joinClasses(isStyled && styles.base, isStyled && styles[size], className)}
        data-loica-richtextcontent=""
        style={
          { '--richtextcontent-link': schemeVar(colorScheme, 'text'), ...style } as CSSProperties
        }
        {...rest}
      >
        {content}
      </div>
    )
  },
)

RichTextContent.displayName = 'RichTextContent'
