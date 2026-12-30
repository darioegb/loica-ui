---
'@loica-ui/react': patch
---

The buttons of the `Paginator` are easier to press on a narrow screen. Below `40rem` they shrank to 22 px (`sm`) and 28 px (`md`) with no space between them; now they are at least 32 px wide in every size and keep their gap, and the row shows fewer pages to make room. When not even the ellipses fit it shows only the current page between the buttons, and a `Paginator` inside a flex container no longer grows past it.
