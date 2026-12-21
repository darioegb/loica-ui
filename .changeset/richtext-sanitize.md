---
'@loica-ui/react': minor
---

`sanitizeRichText(html, options)` cleans HTML with the rules of the `RichTextEditor` and runs on the server: it keeps what the editor can write, drops everything else and writes it back with the markup of the editor. It takes the same `allowedFormats`, `linkPolicy` and `maxLength` as the editor, and the new `rel` and `target` of the `linkPolicy` go on every link it writes. `getRichTextLength(html)` counts the text the way `maxLength` does, to validate a length on the server. Where there is no `DOMParser` (Node, a Server Action, an edge runtime) the HTML is read with a parser of its own that follows the HTML spec for what the editor produces and for the usual pastes from Word and Google Docs; `htmlToMarkdown` uses it too, so it no longer needs a browser.
