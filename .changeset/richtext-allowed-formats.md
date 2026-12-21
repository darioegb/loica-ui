---
'@loica-ui/react': minor
---

`RichTextEditor` takes **allowedFormats** and **linkPolicy**. `allowedFormats` lists the formats the content can have, by the names of the tools: the toolbar hides the rest, the keyboard and typing shortcuts ignore them, and what is pasted or given as `value` loses them, so a pasted `<h1 style="text-align:center">` becomes a heading that the list allows. `linkPolicy` limits the `schemes` of a link and whether it can be `relative`. The link field now marks an address the editor would not keep (a `javascript:` one, for instance) as invalid instead of accepting it and dropping it from the HTML.
