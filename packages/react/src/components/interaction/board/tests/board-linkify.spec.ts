import { splitLinks } from '../board-linkify'

describe('splitLinks', () => {
  it('keeps a text with no address as it is', () => {
    expect(splitLinks('Just a note')).toEqual(['Just a note'])
    expect(splitLinks('')).toEqual([])
  })

  it('finds web and mail addresses between plain text', () => {
    expect(splitLinks('See https://loica.dev/docs and mailto:hi@loica.dev now')).toEqual([
      'See ',
      { href: 'https://loica.dev/docs' },
      ' and ',
      { href: 'mailto:hi@loica.dev' },
      ' now',
    ])
    expect(splitLinks('http://localhost:6006')).toEqual([{ href: 'http://localhost:6006' }])
  })

  it('leaves the punctuation that ends a sentence out of the address', () => {
    expect(splitLinks('Read https://loica.dev, then https://loica.dev/a?b=1.')).toEqual([
      'Read ',
      { href: 'https://loica.dev' },
      ', then ',
      { href: 'https://loica.dev/a?b=1' },
      '.',
    ])
  })

  it('keeps the parenthesis of an address and drops the one that closes a sentence', () => {
    expect(splitLinks('https://en.wikipedia.org/wiki/Loica_(bird)')).toEqual([
      { href: 'https://en.wikipedia.org/wiki/Loica_(bird)' },
    ])
    expect(splitLinks('(see https://loica.dev)')).toEqual([
      '(see ',
      { href: 'https://loica.dev' },
      ')',
    ])
    expect(splitLinks('[https://loica.dev]')).toEqual(['[', { href: 'https://loica.dev' }, ']'])
  })

  it('does not link other schemes, nor a scheme with nothing after it', () => {
    expect(splitLinks('javascript:alert(1)')).toEqual(['javascript:alert(1)'])
    expect(splitLinks('data:text/html,<b>x</b>')).toEqual(['data:text/html,<b>x</b>'])
    expect(splitLinks('see https:// and mailto:')).toEqual(['see https:// and mailto:'])
  })
})
