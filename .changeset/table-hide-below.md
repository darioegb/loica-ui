---
'@loica-ui/react': minor
---

`TableHead` and `TableCell` take `hideBelow`, a breakpoint of the theme (`sm`, `md`, `lg`, `xl` or `2xl`). The cell is hidden on a screen narrower than it, so the secondary columns of a table can leave a phone with no media query or Tailwind class of your own. Give it to the head and to every cell of the column; it works in every variant, `unstyled` included, and a `display` class of yours wins over it. A new `HiddenColumns` story shows it.
