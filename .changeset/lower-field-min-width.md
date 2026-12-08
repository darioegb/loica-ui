---
'@loica-ui/react': minor
---

Lower the default minimum width of `Input`, `Textarea` and `Select` from `18rem` to `12rem`, the floor `NumberInput` already had. A field in a row or a narrow container no longer holds the row open and overflows it (a search form with a button beside the field pushed the button out). The floor is the new `--loica-field-min-width` token (`fields.minWidth` in the theme), which `NumberInput` reads too, and `--field-min-width` on a single field still wins over it. Fields that fill their parent look the same. Only a layout where the parent takes its width from the field, such as a shrink-to-fit flex item, gets a narrower field; set `--loica-field-min-width: 18rem` in your theme, or `--field-min-width: 18rem` on a field or a parent, to keep the old floor.
