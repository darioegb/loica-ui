---
'@loica-ui/react': minor
---

The `mask` of `Input` can be a function `(value) => string`, for a value with no fixed pattern such as an ID number or a phone number with an area code of a different length: it receives the text of the field and returns it formatted, and it must give the same result when it formats its own output. `applyMask` takes a function too, and the types `MaskDefinition` and `MaskFormatter` are exported. A masked `Input` that is uncontrolled no longer keeps a state of its own, so it works with `register` of react-hook-form: the default values of the form show formatted, where the field used to show empty. A value written into the DOM without an event, such as the one of `reset()`, is formatted on the next render. `useMask` returns a `ref` for that and a `defaultValue` for an uncontrolled field, so spread both on the input.
