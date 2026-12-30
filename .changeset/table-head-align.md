---
'@loica-ui/react': patch
---

`TableHead` follows its `align`. The rule that starts the text of a head came after the ones of `align` and won over them, so `align="center"` and `align="end"` did nothing, and in the `striped` variant they did nothing in the cells of the footer either. A head or a footer cell that already had `align` now moves to that side, over the cells of its column.
