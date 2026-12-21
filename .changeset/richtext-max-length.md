---
'@loica-ui/react': minor
---

`RichTextEditor` takes **maxLength**, the most characters of text the content can have, counted like the `maxLength` of an input with one for each break between paragraphs. Typing and pasting stop at the limit without cutting the end of the content, and a `value` that is longer loses its end.
