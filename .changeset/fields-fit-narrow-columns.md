---
'@loica-ui/react': patch
---

Keep a `Select` and a `NumberInput` inside a narrow column, and keep the empty message of a `Table` in view. The `Select` took its minimum width from the width of the screen (`min(18rem, 100vw - 2rem)`), so it overflowed a column narrower than that; it now uses the width of its parent, like the `Input`. The `Select` and the `NumberInput` also read `--field-min-width`, as the `Input` does, so `--field-min-width: 0` plus a `width` sizes them (the Select page and the NumberInput page say so), and a `Table` that sets it for its cells reaches them too. The defaults do not change. In a `Table` that scrolls sideways, the message of a `TableEmpty` stayed centered in the whole table and went out of view; it now stays inside the visible part of the box.
