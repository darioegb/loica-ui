---
'@loica-ui/react': patch
---

A `Button` in the `addonBefore` or the `addonAfter` of an `Input` is now part of the field. The addon drew its own box (padding, a muted background and a border) around the button, so a search form looked like a button inside a box. When an addon holds a `Button`, the box is gone and the button takes the corner of the field and shares its border. Addons with text or an icon do not change.
