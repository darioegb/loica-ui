import type { Meta, StoryObj } from '@storybook/react-vite'
import { defaultTheme } from '../../../../theme'
import { RichTextContent } from '..'

const colorSchemes = Object.keys(defaultTheme.colors)

const SAMPLE = `<h2>Release notes</h2>
<p>The editor keeps <strong>bold</strong>, <em>italic</em>, <u>underline</u>, <code>code</code> and <a href="https://loica-ui.dev">links</a>.</p>
<p style="text-align:center"><span style="font-family:ui-serif,Georgia,serif;font-size:1.25em">Font family, font size and alignment too.</span></p>
<ul><li>Bulleted lists</li><li>Quotes and code blocks</li></ul>
<blockquote>Pasting from Word or Google Docs keeps only what the editor understands.</blockquote>
<pre>const answer = 42</pre>`

const SHORT =
  '<h3>Note</h3><p>Some <strong>formatted</strong> text with <a href="https://loica-ui.dev">a link</a>.</p>'

const UNSAFE =
  '<h2>Hello</h2><p onclick="steal()">Text with <a href="javascript:steal()">an unsafe link</a>, <a href="https://loica-ui.dev">a safe one</a>, <img src=x onerror="steal()"> and <script>steal()</script></p>'

/**
 * Shows the content of a `RichTextEditor` as read-only text, drawn as plain elements.
 *
 * It is a server component: the HTML is read with a parser of its own and drawn as React elements, so it renders on the
 * server, ships no JavaScript to the browser (a page that only shows the content doesn't load the editor) and is good
 * for search engines, which see the text in the first response. The HTML is never inserted as a string, so it needs no
 * `dangerouslySetInnerHTML`.
 *
 * ### Cleaning
 *
 * The component follows the rules of the editor. Only what the editor can write is drawn: paragraphs, headings, lists,
 * quotes, code blocks, bold, italic, underline, code, links, fonts, sizes and alignments. A script, a style, an event
 * handler or an unknown tag is left out, and a link whose address is not allowed is drawn as text. **allowedFormats**,
 * **linkPolicy** and **maxLength** are the ones of the editor, and the `rel` and `target` of the policy go on every
 * link, so the page can be stricter than what was stored. It gives the same markup as `sanitizeRichText`, the function
 * that cleans the HTML on the server before it is stored, which takes the same options.
 *
 * The server is still the place to clean what it stores: this component protects the page, not the database.
 *
 * ### Limits
 *
 * The HTML is read with a parser that follows the HTML spec for what the editor writes and for the usual pastes from
 * Word and Google Docs. It does not rearrange tags that cross each other, it decodes the usual named entities and the
 * numeric ones, and it flattens nesting beyond 128 levels. It has no variants beyond `unstyled`: it only draws text, so
 * there is no state or fill to change.
 */
export default {
  title: 'Components/RichTextContent',
  component: RichTextContent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      toc: {
        title: 'On this page',
        disable: false,
      },
    },
    layout: 'padded',
  },
  argTypes: {
    allowedFormats: { control: false },
    className: { control: false },
    colorScheme: {
      control: 'select',
      options: colorSchemes,
    },
    linkPolicy: { control: false },
    maxLength: { control: 'number' },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    style: { control: false },
    value: { control: 'text' },
    variant: {
      control: 'radio',
      options: ['default', 'unstyled'],
    },
  },
  args: {
    value: SAMPLE,
  },
} satisfies Meta<typeof RichTextContent>

type Story = StoryObj<typeof RichTextContent>

/**
 * Give it the HTML the `RichTextEditor` reports as **value**.
 */
export const Default: Story = {}

/**
 * Use the **variant** prop to pick how the content looks. `unstyled` drops the Loica styles so you can style it
 * yourself.
 */
export const Variants: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent value={html} />
<RichTextContent value={html} variant="unstyled" />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <RichTextContent value={SHORT} />
      <RichTextContent value={SHORT} variant="unstyled" />
    </div>
  ),
}

/**
 * Use the **size** prop to change the size of the text.
 */
export const Sizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent size="sm" value={html} />
<RichTextContent size="md" value={html} />
<RichTextContent size="lg" value={html} />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RichTextContent size="sm" value={SHORT} />
      <RichTextContent size="md" value={SHORT} />
      <RichTextContent size="lg" value={SHORT} />
    </div>
  ),
}

/**
 * Use the **colorScheme** prop to pick the color of the links from the theme.
 */
export const Colors: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent colorScheme="primary" value={html} />
<RichTextContent colorScheme="success" value={html} />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-2">
      {colorSchemes.map((scheme) => (
        <RichTextContent
          colorScheme={scheme as keyof typeof defaultTheme.colors}
          key={scheme}
          value={`<p>${scheme}: <a href="https://loica-ui.dev">a link</a></p>`}
        />
      ))}
    </div>
  ),
}

/**
 * Everything that is not what the editor can write is left out: the script, the handlers, the image and the unsafe
 * link of this value never reach the page.
 */
export const Sanitized: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent
  value={'<h2>Hello</h2><p onclick="steal()">Text with <a href="javascript:steal()">an unsafe link</a>, <a href="https://loica-ui.dev">a safe one</a>, <img src=x onerror="steal()"> and <script>steal()</script></p>'}
/>`,
      },
    },
  },
  args: { value: UNSAFE },
}

/**
 * **allowedFormats** lists the formats to show, by the names of the tools of the editor, and **linkPolicy** limits the
 * `schemes` of a link and whether it can be `relative`. Here only `bold` and `heading2` are shown, so the rest is plain
 * text, and the links must be `https` and open in a new tab, with the `rel` the policy sets.
 */
export const Restricted: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent
  allowedFormats={['bold', 'heading2', 'link']}
  linkPolicy={{ schemes: ['https'], relative: false, rel: 'noopener noreferrer nofollow', target: '_blank' }}
  value={html}
/>`,
      },
    },
  },
  args: {
    allowedFormats: ['bold', 'heading2', 'link'],
    linkPolicy: {
      schemes: ['https'],
      relative: false,
      rel: 'noopener noreferrer nofollow',
      target: '_blank',
    },
    value:
      '<h1>A title</h1><h2>A heading</h2><p><strong>Bold</strong>, <em>italic</em> and <a href="https://loica-ui.dev">a link</a>, and <a href="http://insecure.test">an http one</a>.</p>',
  },
}

/**
 * **maxLength** draws only the first characters of the text, counted like the `maxLength` of the editor. Use it for a
 * preview.
 */
export const MaxLength: Story = {
  args: { maxLength: 60, value: SAMPLE },
}

/**
 * Some examples of RichTextContent with Tailwind classes. With `variant="unstyled"` only the elements are left, so the
 * classes bring the whole look.
 */
export const Tailwind: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent
  className="rounded-lg border border-border bg-surface p-4 text-foreground [&_a]:text-primary-text [&_a]:underline [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:ps-6"
  value={html}
  variant="unstyled"
/>`,
      },
    },
  },
  render: () => (
    <RichTextContent
      className="rounded-lg border border-border bg-surface p-4 text-foreground [&_a]:text-primary-text [&_a]:underline [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:ps-6"
      value={SHORT.replace('<h3>', '<h2>').replace('</h3>', '</h2>')}
      variant="unstyled"
    />
  ),
}

/**
 * Some examples of RichTextContent with Bootstrap classes. The elements keep their own tags, so Bootstrap styles the
 * headings, the links and the lists, and your classes bring the box.
 */
export const Bootstrap: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RichTextContent
  className="border rounded p-3 bg-body"
  value={html}
  variant="unstyled"
/>`,
      },
    },
  },
  render: () => (
    <RichTextContent
      className="border rounded p-3 bg-body"
      value={SHORT}
      variant="unstyled"
    />
  ),
}
