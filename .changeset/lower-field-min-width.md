---
'@loica-ui/react': minor
---

Lower the default minimum width of `Input`, `Textarea` and `Select` from `18rem` to `12rem`, the floor `NumberInput` already had. A field in a row or a narrow container no longer holds the row open and overflows it (a search form with a button beside the field pushed the button out). Fields that fill their parent look the same. Only a layout where the parent takes its width from the field, such as a shrink-to-fit flex item, gets a narrower field; set `--field-min-width: 18rem` on the field or on a parent to keep the old floor.
