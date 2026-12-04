---
'@loica-ui/react': minor
---

`NumberInput` takes `jumpKeys`. It is `true` by default, so <kbd>Home</kbd> and <kbd>End</kbd> still jump to `min` and `max`; with `jumpKeys={false}` they move the caret as in any text field, which suits a quantity whose `max` is the stock. A new `Quantity` story shows it.
