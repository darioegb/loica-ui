---
'@loica-ui/react': minor
---

`CommandPalette` takes `search` and `onSearchChange`, the names `Select` and `Autocomplete` already use for the text of the search, with the meaning `query` and `onQueryChange` have. `query` and `onQueryChange` still work and are marked as deprecated, and the new names win when both are set; they stay for the rest of 1.x and go away in 2.0 (#547).
