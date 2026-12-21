import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { sanitizeRichText } from '../../../form/richtexteditor'
import { RichTextContent } from '..'

const SAMPLE =
  '<h1>One</h1><h2 style="text-align:center">Two</h2><h3>Three</h3><p>a <strong>b</strong> <em>c</em> <u>d</u> <code>e</code> <span style="font-family:ui-serif,Georgia,serif;font-size:1.25em">f</span> <a href="https://a.test/?x=1&amp;y=2">g</a></p><ul><li>one</li><li>two</li></ul><ol><li>first</li></ol><blockquote>q</blockquote><pre><code>x &lt; y\nz</code></pre><p>line<br>break</p><p><br></p>'

const markup = (element: React.ReactElement): string =>
  renderToStaticMarkup(element)
    .replace(/^<div[^>]*>/, '')
    .replace(/<\/div>$/, '')
    .replace(/<br\/>/g, '<br>')

describe('RichTextContent component', () => {
  it('draws the same markup the editor writes and sanitizeRichText gives', () => {
    expect(markup(<RichTextContent value={SAMPLE} />)).toBe(sanitizeRichText(SAMPLE))
    const options = { allowedFormats: ['bold', 'heading2', 'link'] as const, maxLength: 20 }
    expect(markup(<RichTextContent {...options} value={SAMPLE} />)).toBe(
      sanitizeRichText(SAMPLE, options),
    )
    const linkPolicy = { schemes: ['https'], relative: false, target: '_blank' }
    expect(markup(<RichTextContent linkPolicy={linkPolicy} value={SAMPLE} />)).toBe(
      sanitizeRichText(SAMPLE, { linkPolicy }),
    )
  })

  it('renders headings, lists, quotes, code and links as elements', () => {
    render(<RichTextContent value={SAMPLE} />)
    expect(screen.getByRole('heading', { level: 1, name: 'One' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Two' })).toHaveStyle('text-align: center')
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(screen.getAllByRole('list')).toHaveLength(2)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('link', { name: 'g' })).toHaveAttribute(
      'href',
      'https://a.test/?x=1&y=2',
    )
    expect(screen.getByText('b').tagName).toBe('STRONG')
    expect(screen.getByText('c').tagName).toBe('EM')
    expect(screen.getByText('d').tagName).toBe('U')
    expect(screen.getByText('f')).toHaveAttribute(
      'style',
      expect.stringContaining('font-size: 1.25em'),
    )
    expect(screen.getByText('q').tagName).toBe('BLOCKQUOTE')
    expect(document.querySelector('pre code')?.textContent).toBe('x < y\nz')
  })

  it('draws nothing but text for a script, a handler or an unsafe link', () => {
    const { container } = render(
      <RichTextContent
        value={
          '<p onclick="x()">a<script>alert(1)</script><img src=x onerror=alert(1)><a href="javascript:alert(1)">b</a><iframe src="//e"></iframe></p>'
        }
      />,
    )
    expect(container.querySelector('script, img, iframe, a')).toBeNull()
    expect(container.innerHTML).not.toMatch(/onclick|onerror|javascript|alert/)
    expect(screen.getByText('ab')).toBeInTheDocument()
  })

  it('writes the text it was given as text, not as markup', () => {
    const { container } = render(<RichTextContent value={'<p>&lt;b&gt;not bold&lt;/b&gt;</p>'} />)
    expect(container.querySelector('b')).toBeNull()
    expect(container).toHaveTextContent('<b>not bold</b>')
  })

  it('applies the link policy and writes rel and target', () => {
    render(
      <RichTextContent
        linkPolicy={{ schemes: ['https'], relative: false, target: '_blank' }}
        value={
          '<p><a href="https://a.test">ok</a> <a href="/p">relative</a> <a href="http://b.test">http</a></p>'
        }
      />,
    )
    const link = screen.getByRole('link', { name: 'ok' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByText(/relative/)).toBeInTheDocument()
  })

  it('takes the rel of the policy as it is', () => {
    render(
      <RichTextContent
        linkPolicy={{ rel: 'noopener noreferrer nofollow', target: '_blank' }}
        value='<p><a href="https://a.test">ok</a></p>'
      />,
    )
    expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer nofollow')
    render(<RichTextContent linkPolicy={{ rel: 'nofollow' }} value='<p><a href="/x">two</a></p>' />)
    expect(screen.getByRole('link', { name: 'two' })).toHaveAttribute('rel', 'nofollow')
    expect(screen.getByRole('link', { name: 'two' })).not.toHaveAttribute('target')
  })

  it('leaves a link with no rel or target alone', () => {
    render(<RichTextContent value='<p><a href="https://a.test">ok</a></p>' />)
    const link = screen.getByRole('link')
    expect(link).not.toHaveAttribute('rel')
    expect(link).not.toHaveAttribute('target')
  })

  it('shows only the allowed formats', () => {
    const { container } = render(<RichTextContent allowedFormats={['heading2']} value={SAMPLE} />)
    expect(
      container.querySelector('h1, h3, strong, em, u, code, a, ul, ol, blockquote, pre'),
    ).toBeNull()
    expect(screen.getAllByRole('heading')).toHaveLength(3)
    expect(container.querySelectorAll('h2')).toHaveLength(3)
  })

  it('cuts the text at maxLength', () => {
    const { container } = render(<RichTextContent maxLength={5} value="<p>abc</p><p>def</p>" />)
    expect(container.textContent).toBe('abcd')
  })

  it('shows an empty value as an empty paragraph, and a missing one too', () => {
    const { container, rerender } = render(<RichTextContent value="" />)
    expect(container.innerHTML).toContain('<p><br></p>')
    rerender(<RichTextContent />)
    expect(container.innerHTML).toContain('<p><br></p>')
  })

  it('updates when the value changes', () => {
    const { rerender } = render(<RichTextContent value="<p>one</p>" />)
    expect(screen.getByText('one')).toBeInTheDocument()
    rerender(<RichTextContent value="<p>two</p>" />)
    expect(screen.queryByText('one')).toBeNull()
    expect(screen.getByText('two')).toBeInTheDocument()
  })

  it('applies the base and size classes and the data attribute', () => {
    render(<RichTextContent data-testid="content" size="lg" value="<p>a</p>" />)
    const element = screen.getByTestId('content')
    expect(element).toHaveClass('base', 'lg')
    expect(element).toHaveAttribute('data-loica-richtextcontent', '')
  })

  it('exposes the color scheme of the links as a CSS variable the style can override', () => {
    const { rerender } = render(
      <RichTextContent colorScheme="success" data-testid="content" value="<p>a</p>" />,
    )
    expect(screen.getByTestId('content')).toHaveStyle(
      '--richtextcontent-link: var(--loica-color-success-text)',
    )
    rerender(
      <RichTextContent
        data-testid="content"
        style={{ '--richtextcontent-link': 'red' } as React.CSSProperties}
        value="<p>a</p>"
      />,
    )
    expect(screen.getByTestId('content')).toHaveStyle('--richtextcontent-link: red')
  })

  it('keeps the custom className and passes the rest to the root', () => {
    render(<RichTextContent aria-label="Notes" className="custom" id="notes" value="<p>a</p>" />)
    const element = screen.getByLabelText('Notes')
    expect(element).toHaveClass('base', 'custom')
    expect(element).toHaveAttribute('id', 'notes')
  })

  it('drops the Loica classes when unstyled', () => {
    render(
      <RichTextContent
        className="custom"
        data-testid="content"
        value="<p>a</p>"
        variant="unstyled"
      />,
    )
    const element = screen.getByTestId('content')
    expect(element).toHaveAttribute('class', 'custom')
  })

  it('forwards the ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<RichTextContent ref={ref} value="<p>a</p>" />)
    expect(ref.current).toBe(document.querySelector('[data-loica-richtextcontent]'))
  })

  it('draws the same thing on the server and in the browser', () => {
    const host = document.createElement('div')
    host.innerHTML = renderToStaticMarkup(<RichTextContent value={SAMPLE} />)
    const { container } = render(<RichTextContent value={SAMPLE} />)
    const plain = (html: string): string =>
      html.replace(/style="[^"]*"/g, (style) => style.replace(/[\s;]/g, ''))
    expect(plain(container.innerHTML)).toBe(plain(host.innerHTML))
  })
})
