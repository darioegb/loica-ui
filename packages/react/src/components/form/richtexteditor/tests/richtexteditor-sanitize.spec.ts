import { describe, expect, it, vi } from 'vitest'
import { getRichTextLength, sanitizeRichText } from '..'

describe('sanitizeRichText', () => {
  it('keeps what the editor writes', () => {
    const html =
      '<h2>Title</h2><p style="text-align:center">a <strong>b</strong> <em>c</em> <u>d</u> <code>e</code> <a href="https://a.test/?x=1&amp;y=2">f</a></p><ul><li>one</li><li>two</li></ul><ol><li>1</li></ol><blockquote>q</blockquote><pre><code>x &lt; y</code></pre>'
    expect(sanitizeRichText(html)).toBe(html)
  })

  it('drops scripts, styles, handlers, unknown tags and unsafe links', () => {
    const dirty =
      '<p onclick="x()">a<script>alert(1)</script><style>p{}</style><img src=x onerror=alert(1)><iframe src="//evil"></iframe></p><a href="javascript:alert(1)">b</a><a href=" JaVa\nScRiPt:alert(1)">c</a><form action="/x"><input name=a><button>go</button></form>'
    const clean = sanitizeRichText(dirty)
    expect(clean).toBe('<p>a</p><p>bc</p><p><br></p>')
    expect(clean).not.toMatch(/script|onclick|onerror|onload|javascript|iframe|svg/i)
  })

  it('escapes the text and the attributes it writes', () => {
    const clean = sanitizeRichText(
      '<p>&lt;script&gt;alert(1)&lt;/script&gt; <a href="https://a.test/&quot; onmouseover=&quot;x">y</a></p>',
    )
    expect(clean).toBe(
      '<p>&lt;script&gt;alert(1)&lt;/script&gt; <a href="https://a.test/&quot; onmouseover=&quot;x">y</a></p>',
    )
    expect(clean).not.toContain('<script')
    expect(sanitizeRichText('<p title="&quot;&gt;&lt;script&gt;">x</p>')).toBe('<p>x</p>')
  })

  it('does not let a payload through that depends on how a tag is closed', () => {
    for (const payload of [
      '<img src=x onerror=alert(1)//',
      '<scr<script>ipt>alert(1)</scr</script>ipt>',
      '<a href="x" onclick="alert(1)"<b>y</b>',
      '<p/onmouseover=alert(1)>x',
      '<svg><script>alert(1)</script></svg>',
      '<math><mi xlink:href="javascript:alert(1)">x</mi></math>',
      '<noscript><p title="</noscript><img src=x onerror=alert(1)>">',
      '<!--><img src=x onerror=alert(1)>-->',
      '<style><!--</style><img src=x onerror=alert(1)>-->',
      '<textarea></textarea><img src=x onerror=alert(1)>',
      '<title></title><img src=x onerror=alert(1)>',
    ]) {
      expect(sanitizeRichText(payload)).not.toMatch(
        /<(?!\/?(p|a|strong|em|u|code|ul|ol|li|h[1-3]|blockquote|pre|br)\b)/i,
      )
      expect(sanitizeRichText(payload)).not.toMatch(/\son\w+=|javascript:/i)
    }
  })

  it('only ever writes the tags and attributes of the editor, whatever it is given', () => {
    const fragments = [
      '<script>alert(1)</script>',
      '<img src=x onerror=alert(1)>',
      '<a href="javascript:alert(1)">x</a>',
      '<a href="https://ok.test" onclick="x()" style="x:expression(1)">y</a>',
      '<p style="background:url(javascript:1);text-align:center">z</p>',
      '<svg><p></svg><script>1</script>',
      '<math><style></style></math>',
      '<noscript><p title="</noscript><img src=x onerror=1>">',
      '<style>a{}</style>',
      '<!-- <img src=x onerror=1> -->',
      '<iframe srcdoc="<script>1</script>"></iframe>',
      '<form action=javascript:1><button formaction=javascript:1>x</button></form>',
      '<table><td onclick=1>c</table>',
      '<b onmouseover=1><i>q</b></i>',
      '<h1 id=x class=y>h</h1>',
      '<li>one<li>two',
      '<a href=" &#106;avascript:1">e</a>',
      '<a href="java&#9;script:1">t</a>',
      '</p></div></a>',
      '<p <b>x</b>',
      '&lt;script&gt;1&lt;/script&gt;',
      '<textarea><img src=x onerror=1></textarea>',
      '<title><img src=x onerror=1></title>',
      '<object data="javascript:1"></object><embed src="javascript:1">',
      '<base href="javascript:1"><link rel=stylesheet href="javascript:1">',
      '<a href="https://ok.test/"><b><i>deep</a>',
      '<pre onclick=1>a\nb</pre>',
      '<blockquote cite="javascript:1">b</blockquote>',
      '<font face=x color=red>f</font>',
      '<span style="font-size:1.25em;font-family:ui-serif,Georgia,serif">s</span>',
    ]
    const allowedTag = /^(p|a|strong|em|u|code|ul|ol|li|h[123]|blockquote|pre|br|span)$/
    for (const first of fragments) {
      for (const second of fragments) {
        const clean = sanitizeRichText(first + second)
        for (const tag of clean.matchAll(/<\/?([a-z][a-z\d]*)([^>]*)>/gi)) {
          expect(tag[1], clean).toMatch(allowedTag)
          const attributes = [...tag[2].matchAll(/\s([a-z-]+)=/gi)].map((match) => match[1])
          for (const name of attributes) expect(['href', 'style', 'rel', 'target']).toContain(name)
        }
        expect(clean, clean).not.toMatch(/javascript:|<script|<img|onerror|onclick|expression/i)
      }
    }
  })

  it('applies allowedFormats like the editor does to a paste', () => {
    const clean = sanitizeRichText(
      '<h1 style="text-align:center;font-family:Georgia">Title</h1><p><b>x</b> <u>y</u></p><ul><li>z</li></ul>',
      { allowedFormats: ['heading2', 'heading3'] },
    )
    expect(clean).toBe('<h2>Title</h2><p>x y</p><p>z</p>')
  })

  it('applies the link policy and writes rel and target on every link', () => {
    const html =
      '<p><a href="https://a.test">a</a> <a href="http://b.test">b</a> <a href="mailto:c@c.test">c</a> <a href="/d">d</a> <a href="//e.test">e</a></p>'
    expect(
      sanitizeRichText(html, {
        linkPolicy: { schemes: ['https'], relative: false, target: '_blank' },
      }),
    ).toBe(
      '<p><a href="https://a.test" rel="noopener noreferrer" target="_blank">a</a> b c d e</p>',
    )
    expect(
      sanitizeRichText('<p><a href="https://a.test">a</a></p>', {
        linkPolicy: { rel: 'noopener noreferrer nofollow', target: '_blank' },
      }),
    ).toBe(
      '<p><a href="https://a.test" rel="noopener noreferrer nofollow" target="_blank">a</a></p>',
    )
    expect(
      sanitizeRichText('<p><a href="https://a.test">a</a></p>', {
        linkPolicy: { rel: 'nofollow' },
      }),
    ).toBe('<p><a href="https://a.test" rel="nofollow">a</a></p>')
    expect(sanitizeRichText('<p><a href="https://a.test">a</a></p>')).toBe(
      '<p><a href="https://a.test">a</a></p>',
    )
  })

  it('keeps the links of the schemes the policy adds', () => {
    expect(
      sanitizeRichText('<p><a href="sms:123">a</a> <a href="https://a.test">b</a></p>', {
        linkPolicy: { schemes: ['sms'] },
      }),
    ).toBe('<p><a href="sms:123">a</a> b</p>')
  })

  it('escapes a rel and a target that carry markup', () => {
    expect(
      sanitizeRichText('<p><a href="https://a.test">a</a></p>', {
        linkPolicy: { rel: '"><script>', target: '" onclick="x' },
      }),
    ).toBe(
      '<p><a href="https://a.test" rel="&quot;&gt;&lt;script&gt;" target="&quot; onclick=&quot;x">a</a></p>',
    )
  })

  it('cuts the text at maxLength', () => {
    expect(sanitizeRichText('<p>abc</p><p>def</p>', { maxLength: 5 })).toBe('<p>abc</p><p>d</p>')
    expect(sanitizeRichText('<p>abc <strong>def</strong></p>', { maxLength: 5 })).toBe(
      '<p>abc <strong>d</strong></p>',
    )
  })

  it('returns an empty paragraph for nothing', () => {
    expect(sanitizeRichText('')).toBe('<p><br></p>')
    expect(sanitizeRichText('<script>x</script>')).toBe('<p><br></p>')
  })

  it('never reads the HTML with the DOMParser, so it gives the same result everywhere', () => {
    const original = globalThis.DOMParser
    const html = '<p>a<p>b<table><td>c<td>d</table><b>e<p>f'
    const result = sanitizeRichText(html)
    const parser = vi.fn(() => {
      throw new Error('DOMParser used')
    })
    vi.stubGlobal('DOMParser', parser)
    try {
      expect(sanitizeRichText(html)).toBe(result)
      expect(getRichTextLength(html)).toBeGreaterThan(0)
    } finally {
      vi.stubGlobal('DOMParser', original)
    }
    expect(parser).not.toHaveBeenCalled()
  })

  it('gives the same result twice', () => {
    const once = sanitizeRichText('<div><b>a</b><p>b<br>c<ul><li>d<li>e</ul>')
    expect(sanitizeRichText(once)).toBe(once)
  })
})

describe('getRichTextLength', () => {
  it('counts the text the way maxLength does', () => {
    expect(getRichTextLength('')).toBe(0)
    expect(getRichTextLength('<p>abc</p>')).toBe(3)
    expect(getRichTextLength('<p>ab</p><p>c <b>d</b></p>')).toBe(2 + 1 + 3)
    expect(getRichTextLength('<p>a<br>b</p>')).toBe(3)
    expect(getRichTextLength('<p>&lt;&amp;</p>')).toBe(2)
    expect(getRichTextLength('<ul><li>a</li><li>b</li></ul>')).toBe(3)
  })
})
