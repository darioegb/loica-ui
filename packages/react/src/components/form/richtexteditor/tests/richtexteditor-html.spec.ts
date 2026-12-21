import { describe, expect, it } from 'vitest'
import { parseHtml } from '../richtexteditor-html'
import { fromHtml, parseDom } from '../richtexteditor-parse'
import { toHtml } from '../richtexteditor-serialize'

const own = (html: string): string => toHtml(parseDom(parseHtml(html), false).doc)
const browser = (html: string): string => toHtml(fromHtml(html))

const CORPUS: Record<string, string> = {
  paragraphs: '<p>One</p><p>Two <b>bold</b> and <i>italic</i></p>',
  'text without tags': 'just text',
  'text around blocks': 'before<p>inside</p>after',
  headings: '<h1>A</h1><h2>B</h2><h3>C</h3><h4>D</h4><h6>E</h6>',
  'implied paragraph ends': '<p>one<p>two<div>three</div><p>four',
  'unclosed list items': '<ul><li>one<li>two<li>three</ul>',
  'nested lists': '<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>',
  'ordered list': '<ol><li>first</li><li>second</li></ol><p>after</p>',
  'definition list': '<dl><dt>Term<dd>Meaning<dt>Other<dd>More</dl>',
  quote: '<blockquote><p>quoted</p><p>twice</p></blockquote>',
  'plain quote': '<blockquote>quoted</blockquote>',
  code: '<pre>a &lt; b\n  c</pre>',
  'inline code': '<p>use <code>x &amp;&amp; y</code> here</p>',
  links:
    '<p><a href="https://a.test/?a=1&amp;b=2">go</a> <a href="javascript:alert(1)">bad</a> <a href="/rel">rel</a></p>',
  'unclosed link': '<p><a href="https://a.test">one<p>two</p>',
  'link around blocks': '<a href="https://a.test"><div>one</div><div>two</div></a>',
  'nested links': '<a href="https://a.test/1">one <a href="https://a.test/2">two</a></a>',
  styles:
    '<p style="text-align:center"><span style="font-weight:700;font-style:italic">x</span> <span style="font-family:Georgia">y</span></p>',
  align: '<p align="right">r</p><div style="text-align: justify">j</div>',
  table: '<table><tr><td>a</td><td>b</td></tr><tr><th>c</th><td>d</td></tr></table>',
  'table with sections':
    '<table><thead><tr><th>h</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table>',
  'unclosed cells': '<table><tr><td>a<td>b<tr><td>c<td>d</table>',
  breaks: '<p>one<br>two<br/>three<br></p>',
  'break only': '<p><br></p><p>x</p>',
  entities:
    '<p>&lt;tag&gt; &amp; &quot;q&quot; &copy; &eacute;&ntilde; &#65;&#x42; &euro; &nbsp;x</p>',
  'unknown entity': '<p>&foo; and &amp;lt;</p>',
  whitespace: '<p>  many   spaces\n and\tlines  </p>',
  comments: '<p>a<!-- hidden -->b</p><!-- x --><p>c</p>',
  'script and style': '<p>a</p><script>alert("<p>no</p>")</script><style>p{}</style><p>b</p>',
  'skipped elements': '<p>a<img src="x"><button>no</button><input value="no">b</p>',
  document:
    '<!DOCTYPE html><html><head><title>T</title><meta charset="utf-8"><style>p{}</style></head><body><p>body</p></body></html>',
  'document without head end': '<html><head><title>T</title><body><p>body</p>',
  fragment: '<html><body><!--StartFragment--><p>x</p><!--EndFragment--></body></html>',
  'google docs':
    '<meta charset="utf-8"><b style="font-weight:normal;" id="docs-internal-guid-1"><p dir="ltr" style="line-height:1.38"><span style="font-size:11pt;font-weight:700">Hi</span><span style="font-size:11pt"> there</span></p></b>',
  word: '<p class=MsoListParagraph style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">1.<span>&nbsp;&nbsp;</span></span>One</p><p class=MsoListParagraph style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">2.</span>Two</p>',
  'word bullets':
    '<p class=MsoListParagraph style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">·</span>Item</p>',
  'attributes without quotes': '<p style=text-align:center>x</p>',
  'attributes with single quotes': "<p style='text-align:center'>x</p>",
  'uppercase tags': '<P>one</P><B>two</B><UL><LI>x</UL>',
  'closing tag without opening': '<p>one</p></div></span>two',
  'misnested but harmless': '<p><b>one</b> two</p>',
  'heading in heading': '<h1>one<h2>two</h2>',
  'less than sign': '<p>1 < 2 and a<b</p>',
  'formatting reopened by a paragraph': '<p><b>one<p>two</p><p>three',
  'formatting reopened by a list': '<ul><li><b>a<li>b</ul><p>c',
  'formatting closed on time': '<p><b>one</b></p><p>two</p>',
  'formatting closed after the paragraph': '<p><b>one</p><p>two</b> three</p>',
  'formatting inside cells': '<table><tr><td><b>x<td>y</table>after',
  'link reopened': '<p><a href="https://a.test">one<p>two</p><p>three',
  'nested formatting': '<p><b><i>one</i> two</b> three</p>',
  'formatting around a block': '<b><div>one</div><div>two</div></b>',
  'formatting with a break': '<p><b>one<br>two</b></p>',
  'formatting with styles': '<p><span style="font-weight:700">one<p>two</p>',
  empty: '',
  'only whitespace': '   \n  ',
  'figure and sections':
    '<article><header><h1>t</h1></header><section><p>s</p></section><footer>f</footer></article>',
  fieldset: '<form><fieldset>a</fieldset><div>b</div></form>',
}

describe('parseHtml', () => {
  for (const [name, html] of Object.entries(CORPUS)) {
    it(`reads ${name} like the DOM`, () => {
      expect(own(html)).toBe(browser(html))
    })
  }

  it('builds a tree with the attributes, the parents and the siblings', () => {
    const root = parseHtml('<p id="a" ID="b" class=x>one<br>two</p>')
    const paragraph = root.childNodes[0] as ReturnType<typeof parseHtml>
    expect(root.tagName).toBe('BODY')
    expect(paragraph.tagName).toBe('P')
    expect(paragraph.getAttribute('id')).toBe('a')
    expect(paragraph.getAttribute('CLASS')).toBe('x')
    expect(paragraph.getAttribute('missing')).toBeNull()
    expect(paragraph.textContent).toBe('onetwo')
    const [first, br, last] = Array.from(paragraph.childNodes)
    expect(first.nextSibling).toBe(br)
    expect(br.nextSibling).toBe(last)
    expect(last.nextSibling).toBeNull()
    expect(br.parentNode).toBe(paragraph)
  })

  it('decodes entities in text and attributes, and leaves what it does not know', () => {
    const root = parseHtml(
      '<a title="a &amp; b &#x41; &nope;">&lt;&#9731;&#0;&#xD800;&#128512;&#133;&amp</a>',
    )
    const link = root.childNodes[0] as ReturnType<typeof parseHtml>
    expect(link.getAttribute('title')).toBe('a & b A &nope;')
    expect(link.textContent).toBe('<\u2603\uFFFD\uFFFD\u{1F600}\u2026&amp')
  })

  it('does not read the content of a script or a style as markup', () => {
    const root = parseHtml('<script>if (a < b) { x = "</p>" }</script><style>a > b {}</style>after')
    const [script, style, after] = Array.from(root.childNodes)
    expect((script as ReturnType<typeof parseHtml>).textContent).toBe('if (a < b) { x = "</p>" }')
    expect((style as ReturnType<typeof parseHtml>).textContent).toBe('a > b {}')
    expect((after as unknown as { data: string }).data).toBe('after')
    expect(own('<script>x</SCRIPT >after')).toBe('<p>after</p>')
    expect(own('<script>never closed <p>x</p>')).toBe('<p><br></p>')
  })

  it('reads the content of a title or a textarea as text', () => {
    const root = parseHtml('<title>a &amp; <b>b</title><textarea><p>&lt;</textarea>')
    expect((root.childNodes[0] as ReturnType<typeof parseHtml>).textContent).toBe('a & <b>b')
    expect((root.childNodes[1] as ReturnType<typeof parseHtml>).textContent).toBe('<p><')
  })

  it('gives up on a tag that is cut off', () => {
    expect(own('<p>one</p><p class="a')).toBe('<p>one</p>')
    expect(own('<p>one</p><p class=')).toBe('<p>one</p>')
    expect(own('<p>one</p></p')).toBe('<p>one</p>')
    expect(own('<p>one</p><!-- open')).toBe('<p>one</p>')
    expect(own('<p>one</p><!doctype')).toBe('<p>one</p>')
  })

  it('treats the odd comments and declarations like a browser', () => {
    expect(own('a<!-->b<!--->c<!-- d -->e')).toBe(browser('a<!-->b<!--->c<!-- d -->e'))
    expect(own('<p>a</p><?xml version="1.0"?><p>b</p>')).toBe('<p>a</p><p>b</p>')
    expect(own('<p>a</p></><p>b</p>')).toBe('<p>a</p><p>b</p>')
    expect(own('<p>a</p></3><p>b</p>')).toBe('<p>a</p><p>b</p>')
  })

  it('keeps a lone less-than sign as text', () => {
    expect(own('a < b')).toBe('<p>a &lt; b</p>')
    expect(own('a <3 b')).toBe('<p>a &lt;3 b</p>')
  })

  it('turns a closing br into a break', () => {
    expect(own('<p>a</br>b</p>')).toBe(browser('<p>a</br>b</p>'))
  })

  it('reads attributes with odd spacing and quotes', () => {
    const root = parseHtml('<a  href = "x"   title=\'y\'  data-a=b/c  hidden  / >t</a>')
    const link = root.childNodes[0] as ReturnType<typeof parseHtml>
    expect(link.getAttribute('href')).toBe('x')
    expect(link.getAttribute('title')).toBe('y')
    expect(link.getAttribute('data-a')).toBe('b/c')
    expect(link.getAttribute('hidden')).toBe('')
  })

  it('flattens the nesting that is too deep instead of overflowing the stack', () => {
    const depth = 50000
    const html = `${'<div>'.repeat(depth)}deep${'</div>'.repeat(depth)}<p>after</p>`
    expect(() => own(html)).not.toThrow()
    expect(own(html)).toContain('deep')
    const spans = `${'<span>'.repeat(depth)}text`
    expect(own(spans)).toBe('<p>text</p>')
  })

  it('reads a large document in a fair time', () => {
    const html = '<p>a <b>b</b> <a href="https://a.test">c</a></p>'.repeat(20000)
    const started = Date.now()
    parseDom(parseHtml(html), false)
    expect(Date.now() - started).toBeLessThan(3000)
  })

  it('ignores the html and body tags and closes the head by itself', () => {
    expect(
      own('<html lang=en><head><title>t</title></head><body class=x><p>a</p></body></html>b'),
    ).toBe('<p>a</p><p>b</p>')
    expect(own('<head><title>t</title>text')).toBe(browser('<head><title>t</title>text'))
  })
})
