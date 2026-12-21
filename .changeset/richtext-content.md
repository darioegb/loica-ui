---
'@loica-ui/react': minor
---

New `RichTextContent` component: it shows the content of a `RichTextEditor` as read-only text. It is a server component that reads the HTML with the parser of `sanitizeRichText` and draws React elements, never inserted HTML, so a page that only shows the content ships no JavaScript and no script, handler or unsafe link in the HTML can reach it. It takes the same `allowedFormats`, `linkPolicy` (with the `rel` and `target` for every link) and `maxLength` as the editor.
