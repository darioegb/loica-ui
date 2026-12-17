---
'@loica-ui/react': major
---

Remove two names that 1.x kept only so that nobody broke. See [Upgrading to 2.0](https://github.com/darioegb/loica-ui/blob/main/apps/docs/stories/upgrading-2-0.mdx).

- `NumberInput` no longer takes `format` and `parse`: use `formatValue` and `parseValue`. `numberFormat(locale, options)` no longer returns `format` and `parse` either, only `formatValue` and `parseValue`.
- The fields (`Input`, `Textarea`, `Select`, `NumberInput`) no longer read `--field-min-width`: set `--loica-field-min-width` on the field or on a parent. Write the zero with a unit (`0px`). The `Table` sets `--loica-field-min-width` on its cells from `--table-field-min-width`, which stays.
