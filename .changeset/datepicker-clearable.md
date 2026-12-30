---
'@loica-ui/react': minor
---

New `clearable` prop of the `DatePicker`: a button next to the one of the calendar that clears the value and gives the focus back to the field. It shows only while there is a value and the field is not `disabled` or `readOnly`, and its name is the new `datePicker.clear` text of the `LocaleProvider`. In a `DatePickerInput` with its own parts, place it with the new `DatePickerClear`.
