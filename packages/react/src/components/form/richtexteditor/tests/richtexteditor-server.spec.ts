// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { getRichTextLength, htmlToMarkdown, sanitizeRichText } from '..'

describe('the helpers of the RichTextEditor in Node', () => {
  it('has no DOM to rely on', () => {
    expect(typeof DOMParser).toBe('undefined')
    expect(typeof document).toBe('undefined')
  })

  it('sanitizes, measures and converts to Markdown', () => {
    const html =
      '<h2>Hi</h2><p onclick="x()">a <b>b</b> <a href="javascript:x()">c</a><script>x</script></p>'
    expect(sanitizeRichText(html)).toBe('<h2>Hi</h2><p>a <strong>b</strong> c</p>')
    expect(getRichTextLength(html)).toBe(2 + 1 + 5)
    expect(htmlToMarkdown('<h2>Hi</h2><p>a <b>b</b> <a href="https://a.test">c</a></p>')).toBe(
      '## Hi\n\na **b** [c](https://a.test)',
    )
  })
})
