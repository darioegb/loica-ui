---
'@loica-ui/react': patch
---

`DatePicker` no longer calls `onValueChange` with the date the user typed when the parent changes the value after it, such as the `reset()` of a form or a "Clear" button outside the field. Before, the old date came back into the form.
