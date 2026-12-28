---
'@loica-ui/react': patch
---

`Slider`, `PinInput`, `NumberInput`, `TimePicker`, `ColorPicker`, `Rating` and `FileUpload` go back to their `defaultValue` when their form is reset, like `Select` and `Autocomplete` already did. That covers a reset button, `form.reset()` and the reset React 19 does after a form action. Before, they kept showing and sending the value the user had chosen; a `Rating` sent its default but still showed the stars of the new value. `FileUpload` also clears its rejected files. As in `Select` and `Autocomplete`, a reset calls `onValueChange` with the default, and a controlled control is left alone (#548).
