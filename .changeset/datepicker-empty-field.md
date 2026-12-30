---
'@loica-ui/react': patch
---

`DatePicker` clears its value when the user empties the field: it calls `onValueChange` with `{ startDate: null, endDate: null }`. Before, the field looked empty but the form kept the previous date and sent it. If your handler assumed that `startDate` was never `null` again after a date was chosen, it can now get it.
