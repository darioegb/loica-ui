---
'@loica-ui/react': minor
---

A controlled `NumberInput` keeps showing what the user types while the field has focus, even when `onValueChange` does not take that number, and goes back to `value` when the field loses focus or on <kbd>Enter</kbd>. A field that cannot be empty (or a value you refuse) can now be emptied and rewritten with no draft of your own in the app. A `value` you set to another number while the user types, such as a clamped one or a reset, still shows at once, and `aria-valuenow` follows `value`.
