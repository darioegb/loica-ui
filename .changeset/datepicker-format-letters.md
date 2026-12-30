---
'@loica-ui/react': minor
---

The format of the date that the `DatePicker` shows in the placeholder and reads to screen readers can use the letters of the language, with the new `formatDay`, `formatMonth` and `formatYear` texts of `datePicker` in the `LocaleProvider`. The bundled languages have them, so with their messages the placeholder changes: `dd/mm/aaaa` in Spanish and Portuguese, `jj/mm/aaaa` in French, `gg/mm/aaaa` in Italian and `TT.MM.JJJJ` in German. `displayFormat` still takes `dd`, `mm` and `yyyy`, and a `placeholder` of your own is not touched.
