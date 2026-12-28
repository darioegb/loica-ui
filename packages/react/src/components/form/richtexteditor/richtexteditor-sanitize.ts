import { docLength } from './richtexteditor-length'
import type { RichTextRestrictions } from './richtexteditor-normalize'
import { createNormalizer } from './richtexteditor-normalize'
import { readHtml } from './richtexteditor-parse'
import { toHtml } from './richtexteditor-serialize'

/** What `sanitizeRichText` allows: the same options the `RichTextEditor` takes. */
export type RichTextSanitizeOptions = RichTextRestrictions

/**
 * Cleans HTML with the rules of the `RichTextEditor`: it keeps what the editor can write (paragraphs, headings, lists,
 * quotes, code blocks, bold, italic, underline, code, links, fonts, sizes and alignments) and drops everything else,
 * scripts, styles, event handlers and unknown tags included, and writes it back with the markup of the editor. Text is
 * escaped and a link keeps its `href` only if the `linkPolicy` accepts it. It takes the same `allowedFormats`,
 * `linkPolicy` and `maxLength` as the editor, and the `rel` and `target` of the policy go on every link.
 *
 * It reads the HTML with a parser of its own, never the `DOMParser`, so it runs on a server (Node, a Server Action, an
 * edge runtime) and gives the same result there and in a browser. The parser follows the HTML spec for what the editor
 * produces and for the usual pastes from Word and Google Docs, but it is not a full browser: tags that cross each
 * other are not rearranged, only the usual named entities are decoded, and nesting beyond 128 levels is flattened. It
 * reads the whole string, so limit the size of what it receives.
 *
 * @since 1.10
 */
export const sanitizeRichText = (html: string, options: RichTextSanitizeOptions = {}): string => {
  const doc = readHtml(html, options.linkPolicy)
  const normalizer = createNormalizer(options)
  return toHtml(normalizer ? normalizer.doc(doc) : doc, options.linkPolicy)
}

/**
 * The length of the text of some HTML, counted the way the `maxLength` of the `RichTextEditor` counts it: UTF-16 units,
 * with one for each break between paragraphs. Markup does not count, so it is the number to check on the server against
 * the limit the user saw. Like `sanitizeRichText`, it runs on the server.
 *
 * @since 1.10
 */
export const getRichTextLength = (html: string): number => docLength(readHtml(html))
